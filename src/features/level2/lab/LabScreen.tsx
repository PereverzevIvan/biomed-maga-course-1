import { useMemo, useState, type DragEvent } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { ScreenLayout } from '../../../components/layout/ScreenLayout/ScreenLayout';
import { Button } from '../../../components/ui/Button/Button';
import { LEVEL2_LINKS } from '../level2Header';
import { markModule, completedCount, isModuleUnlocked } from '../level2Progress';
import { findLab, labs, type LabContext, type LabTask } from './labData';
import styles from './LabScreen.module.scss';

/** Чипы этапов секреторного пути (шапка рабочего поля лабораторной). */
const STAGE_LABELS = [
  'Синтез белка',
  'Обработка в ЭПР',
  'Транспорт из ЭПР',
  'Аппарат Гольджи',
  'Секреторная везикула',
  'Экзоцитоз',
];

type Status = 'idle' | 'correct' | 'error';

/** Длина массива расстановки для задания (порядок / раскладывание). */
function taskLength(task: LabTask): number {
  if (task.kind === 'order') return task.cards.length;
  if (task.kind === 'match') return task.items.length;
  return 0;
}

/** Контекст рабочего поля: две клетки, карточка белка или схема экзоцитоза. */
function ContextView({ context }: { context?: LabContext }) {
  if (!context) return null;

  if (context.kind === 'cells' && context.cells) {
    return (
      <div className={styles.cells}>
        {context.cells.map((cell) => (
          <div key={cell.title} className={styles.cell}>
            <img src={cell.image} alt="" />
            <div>
              <h3 className={styles.cellTitle}>{cell.title}</h3>
              <p className={styles.cellText}>{cell.text}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (context.kind === 'protein' && context.protein) {
    const p = context.protein;
    return (
      <div className={styles.protein}>
        <img src={p.image} alt="" />
        <div>
          <p className={styles.proteinQuestion}>{p.question}</p>
          <h3 className={styles.proteinName}>{p.name}</h3>
          <p className={styles.proteinText}>{p.text}</p>
        </div>
      </div>
    );
  }

  if (context.kind === 'diagram' && context.diagram) {
    return (
      <div className={styles.diagram}>
        <img src={context.diagram.image} alt={context.diagram.alt} />
        <span className={styles.diagramCaption}>{context.diagram.caption}</span>
      </div>
    );
  }

  return null;
}

/** Обёртка: ключ по id сбрасывает состояние задания при переходе между модулями. */
export function LabScreen() {
  const { id } = useParams();
  if (id === "05" || id === "5") return <Navigate to="/level2/experiments" replace />;
  return <LabView key={id} id={id} />;
}

function LabView({ id }: { id?: string }) {
  const navigate = useNavigate();
  const lab = findLab(id);
  const task = lab?.task;

  const [selected, setSelected] = useState<number | null>(null);
  const [placements, setPlacements] = useState<(number | null)[]>(() =>
    task ? Array(taskLength(task)).fill(null) : [],
  );
  const [status, setStatus] = useState<Status>('idle');

  const complete = useMemo(() => {
    if (!task) return false;
    if (task.kind === 'choice') return selected !== null;
    return placements.length === taskLength(task) && placements.every((p) => p !== null);
  }, [task, selected, placements]);

  if (!lab || !task) return <Navigate to="/level2/modules" replace />;

  // Закрытый модуль (предыдущие не завершены) — возврат на хаб модулей.
  if (lab.id > 1 && !isModuleUnlocked(lab.id)) {
    return <Navigate to="/level2/modules" replace />;
  }

  const isCorrect = (): boolean => {
    if (task.kind === 'choice') return selected === task.correct;
    if (task.kind === 'order') return placements.every((p, i) => p === task.correctOrder[i]);
    // match: элемент i должен попасть в зону items[i].zone.
    if (task.kind === 'match') return task.items.every((item, i) => placements[item.zone] === i);
    return false;
  };

  const nextIndex = labs.findIndex((item) => item.id === lab.id) + 1;
  const nextLab = labs[nextIndex];

  const handlePrimary = () => {
    if (status === 'correct') {
      navigate(lab.id === 4 ? '/level2/sort/2' : lab.id === 6 ? '/level2/introduction/1' : nextLab?.id === 5 ? '/level2/experiments' : nextLab ? `/level2/lab/${String(nextLab.id).padStart(2, '0')}` : '/level2/introduction/1');
      return;
    }
    if (status === 'error') {
      setStatus('idle');
      return;
    }
    if (complete) {
      const ok = isCorrect();
      setStatus(ok ? 'correct' : 'error');
      if (ok && lab.id !== 4) markModule(lab.id);
    }
  };

  const nextLabel = status === 'correct' ? 'Следующий этап' : status === 'error' ? 'Исправить' : 'Проверить';

  // Расстановка нажатием: выбрать карточку/элемент → нажать слот/зону.
  const place = (slot: number, item: number | null = selected) => {
    if (item === null) {
      setPlacements((prev) => prev.map((v, i) => i === slot ? null : v));
      setStatus('idle');
      return;
    }
    setPlacements((prev) => {
      const next = [...prev];
      const from = next.indexOf(item);
      if (from !== -1) next[from] = null;
      next[slot] = item;
      return next;
    });
    setSelected(null);
    setStatus('idle');
  };

  const drag = (event: DragEvent, index: number) => { event.dataTransfer.setData('text/plain', String(index)); event.dataTransfer.effectAllowed = 'move'; };
  const drop = (event: DragEvent, slot: number) => { event.preventDefault(); const raw = event.dataTransfer.getData('text/plain'); if (raw !== '' && Number.isInteger(Number(raw)) && Number(raw) >= 0 && Number(raw) < taskLength(task)) place(slot, Number(raw)); };

  const renderField = () => {
    if (task.kind === 'choice') {
      return (
        <>
          <ContextView context={task.context} />
          <div className={styles.answers}>
            {task.answers.map((answer, i) => (
              <button
                key={answer.letter}
                type="button"
                className={[
                  styles.answer,
                  selected === i ? styles.answerSelected : '',
                  status !== 'idle' && i === task.correct ? styles.answerCorrect : '',
                  status === 'error' && selected === i ? styles.answerError : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => {
                  setSelected(i);
                  setStatus('idle');
                }}
              >
                <span className={styles.answerLetter}>{answer.letter}</span>
                <span>{answer.text}</span>
              </button>
            ))}
          </div>
        </>
      );
    }

    if (task.kind === 'order') {
      const placedCards = new Set(placements.filter((p): p is number => p !== null));
      return (
        <>
          <div className={styles.cardsRow}>
            {task.cards.map((card, i) =>
              placedCards.has(i) ? null : (
                <button
                  key={card.label}
                  type="button"
                  className={[styles.card, selected === i ? styles.cardSelected : ''].filter(Boolean).join(' ')}
                  draggable onDragStart={(event) => drag(event, i)}
                  onClick={() => setSelected(selected === i ? null : i)}
                >
                  <img src={card.image} alt="" />
                  <span className={styles.cardLabel}>{card.label}</span>
                </button>
              ),
            )}
          </div>
          <div className={styles.slotsRow}>
            {task.cards.map((_, slot) => {
              const cardIndex = placements[slot];
              return (
                <button key={slot} type="button" className={styles.slot} onDragOver={(event) => event.preventDefault()} onDrop={(event) => drop(event, slot)} onClick={() => place(slot)}>
                  {cardIndex !== null && cardIndex !== undefined ? (
                    <>
                      <img src={task.cards[cardIndex].image} alt="" />
                      <span className={styles.cardLabel}>{task.cards[cardIndex].label}</span>
                    </>
                  ) : (
                    <span className={styles.slotHint}>Этап {slot + 1} · сюда</span>
                  )}
                </button>
              );
            })}
          </div>
          <p className={styles.fieldNote}>Перетащи карточки в слоты. Можно выбрать карточку и слот нажатием.</p>
        </>
      );
    }

    // match: разложить элементы по зонам.
    const placedItems = new Set(placements.filter((p): p is number => p !== null));
    return (
      <>
        <div className={styles.zonesRow}>
          {task.zones.map((zone, zoneIndex) => {
            const itemIndex = placements[zoneIndex];
            return (
              <button key={zone.label} type="button" className={styles.zone} onDragOver={(event) => event.preventDefault()} onDrop={(event) => drop(event, zoneIndex)} onClick={() => place(zoneIndex)}>
                <span className={styles.zoneLabel}>{zone.label}</span>
                <img src={zone.image} alt="" />
                <span className={styles.placedItem}>{itemIndex !== null && itemIndex !== undefined ? task.items[itemIndex].label : 'Перенеси белок сюда'}</span>
              </button>
            );
          })}
        </div>
        <div className={styles.itemsRow}>
          {task.items.map((item, i) =>
            placedItems.has(i) ? null : (
              <button
                key={item.label}
                type="button"
                className={[styles.item, selected === i ? styles.itemSelected : ''].filter(Boolean).join(' ')}
                draggable onDragStart={(event) => drag(event, i)}
                  onClick={() => setSelected(selected === i ? null : i)}
              >
                {item.label}
              </button>
            ),
          )}
        </div>
      </>
    );
  };

  return (
    <ScreenLayout
      headerTitle="Почта клетки"
      headerLinks={LEVEL2_LINKS}
      totalStages={4}
      activeStages={completedCount()}
      align="left"
      eyebrow={`03 / Лаборатория · Этап ${lab.id} из 6`}
      title={lab.title}
      subtitle={lab.subtitle}
      footerNav
      backLabel="Назад"
      nextLabel={nextLabel}
      onBack={() =>
        navigate(lab.id > 1 ? `/level2/lab/${String(lab.id - 1).padStart(2, '0')}` : '/level2/modules')
      }
      onNext={complete || status !== 'idle' ? handlePrimary : undefined}
    >
      <div className={styles.stages}>
        {STAGE_LABELS.map((label, i) => (
          <span
            key={label}
            className={[styles.stage, i + 1 === lab.id ? styles.stageActive : ''].filter(Boolean).join(' ')}
          >
            {i + 1} {label}
          </span>
        ))}
      </div>

      <div className={styles.labGrid}>
        <div className={styles.field}>{renderField()}</div>

        <aside className={styles.panel}>
          <h2 className={styles.panelTitle}>
            {status === 'correct' ? '✓ Этап завершён' : status === 'error' ? '× Исправь ошибку' : lab.instruction.title}
          </h2>

          <p className={styles.panelText}>
            {status === 'correct'
              ? 'Верно. Наблюдай результат и переходи к следующему этапу.'
              : status === 'error'
                ? 'Вернись к рабочему полю и исправь выбор.'
                : lab.instruction.description}
          </p>

          <p className={styles.panelHint}>{lab.instruction.hint}</p>

          <Button variant="outline" className={styles.panelButton} onClick={() => navigate(`/level2/notes/${['05','06','08','10','12','13'][lab.id-1]}`)}>
            Открыть конспект
          </Button>
        </aside>
      </div>
    </ScreenLayout>
  );
}
