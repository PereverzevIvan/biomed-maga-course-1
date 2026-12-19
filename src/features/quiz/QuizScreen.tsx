import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { AtlasDiagram } from '../../components/illustrations/AtlasDiagram/AtlasDiagram';
import { Button } from '../../components/ui/Button/Button';
import { atlasStructures, quizStructures } from '../../data/atlas';
import { MARKER_POSITIONS } from '../atlas/markerPositions';
import { useProgress } from '../progress/progressStore';
import styles from './QuizScreen.module.scss';

// В задании проверяются структуры 01–12; 13 показан на схеме для справки.
const TOTAL = quizStructures.length;

const pad = (id: number) => String(id).padStart(2, '0');

const byId = (id: number) => atlasStructures.find((s) => s.id === id);

/** Пара «название + функция» для одной органеллы. */
interface Pair {
  name: number | null;
  func: number | null;
}

/** Этапы задания: выбор номера → название → функция → проверка. */
type Step = 'pick' | 'name' | 'func' | 'check';

const parsePos = (id: number) => {
  const { left, top } = MARKER_POSITIONS[id];
  return { x: parseFloat(left), y: parseFloat(top) };
};

/** Три структуры, ближайшие к выбранной по расположению на схеме. */
function nearestIds(id: number): number[] {
  const pos = parsePos(id);
  return atlasStructures
    .filter((s) => s.id !== id)
    .map((s) => {
      const other = parsePos(s.id);
      return { id: s.id, dist: (other.x - pos.x) ** 2 + (other.y - pos.y) ** 2 };
    })
    .sort((a, b) => a.dist - b.dist)
    .slice(0, 3)
    .map((entry) => entry.id);
}

/** Варианты в фиксированном порядке: верный ответ вставлен по кругу. */
function withCorrect(correct: number, pool: number[]): number[] {
  const order = [...pool];
  order.splice(correct % 4, 0, correct);
  return order;
}

// Склонения числительных для заголовков проверки.
const pairsGenitive = (n: number): string => {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'одной пары';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${['двух', 'трёх', 'четырёх'][mod10 - 2]} пар`;
  }
  return `${n} пар`;
};

const pairsNominative = (n: number): string => {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'пару';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'пары';
  return 'пар';
};

/** Экран «04–08 / Задание А»: сопоставить номер, название и функцию,
 *  затем проверить ответы и исправить ошибки.
 *  Алгоритм: выбор номера → название (4 варианта) → функция (4 варианта)
 *  → возврат к выбору номера; «Проверить» открывает экран проверки. */
export function QuizScreen() {
  const navigate = useNavigate();
  const { completeStage, recordQuizCheck } = useProgress();
  const [answers, setAnswers] = useState<Record<number, Pair>>(() =>
    Object.fromEntries(quizStructures.map((s) => [s.id, { name: null, func: null }])),
  );
  const [step, setStep] = useState<Step>('pick');
  const [current, setCurrent] = useState<number | null>(null);
  const [selectedError, setSelectedError] = useState<number | null>(null);

  const completeCount = quizStructures.filter(
    (s) => answers[s.id].name !== null && answers[s.id].func !== null,
  ).length;
  const allComplete = completeCount === TOTAL;
  const firstIncomplete = quizStructures.find(
    (s) => answers[s.id].name === null || answers[s.id].func === null,
  );

  // Ошибки: выбранное не совпадает с номером структуры на схеме.
  const errors = quizStructures.filter(
    (s) => answers[s.id].name !== s.id || answers[s.id].func !== s.id,
  );
  const correctCount = TOTAL - errors.length;

  // Варианты названий и функций: верный ответ + три ближайшие по расположению.
  const options = useMemo(() => {
    if (current === null) return { names: [], funcs: [] };
    const pool = nearestIds(current);
    return { names: withCorrect(current, pool), funcs: withCorrect(current, pool) };
  }, [current]);

  const chooseName = (structureId: number) => {
    if (current === null) return;
    setAnswers((prev) => ({ ...prev, [current]: { ...prev[current], name: structureId } }));
    setStep('func');
  };

  const chooseFunc = (structureId: number) => {
    if (current === null) return;
    setAnswers((prev) => ({ ...prev, [current]: { ...prev[current], func: structureId } }));
    // После функции пользователь возвращается к выбору номера (этап 1).
    setStep('pick');
    setCurrent(null);
  };

  const openNumber = (id: number) => {
    setCurrent(id);
    setStep('name');
  };

  const openCheck = () => {
    recordQuizCheck(correctCount);
    setSelectedError(errors[0]?.id ?? null);
    setStep('check');
  };

  const title =
    step === 'name' && current !== null
      ? `Какая структура отмечена номером ${pad(current)}?`
      : step === 'func' && current !== null
        ? `Какова функция структуры под номером ${pad(current)}?`
        : step === 'check'
          ? errors.length > 0
            ? `Исправление ${pairsGenitive(errors.length)}`
            : 'Названия и функции сопоставлены'
          : allComplete
            ? 'Все 12 пар выбраны'
            : 'Кто за что отвечает?';

  const subtitle =
    step === 'name'
      ? 'Выбери название для структуры под этим номером.'
      : step === 'func'
        ? 'Соотнеси структуру с её основной функцией. Названия уже выбраны.'
        : step === 'check'
          ? errors.length > 0
            ? `${correctCount} из 12 функций верны. Исправьте ${errors.length} ${pairsNominative(errors.length)}.`
            : 'Все 12 названий и функций сопоставлены.'
          : allComplete
            ? 'Все пары готовы: отправь ответы на проверку.'
            : 'Назови структуры 01–12, затем соотнеси их с функциями. Номер 13 показан для справки.';

  const stepLabel =
    step === 'name'
      ? 'Выбор названия · состояние выбранного ответа'
      : step === 'func'
        ? 'Выбор функции · до проверки'
        : step === 'check'
          ? errors.length > 0
            ? `Проверка · ${correctCount} / 12 верно · без штрафа за исправления`
            : 'Шаг 3 из 5 завершён · 12 / 12 верно'
          : 'Шаг 3 из 5 · Сборка клетки';

  const onBack = () => {
    if (step === 'check') {
      setStep('pick');
      setSelectedError(null);
    } else if (step === 'func') setStep('name');
    else if (step === 'name') {
      setStep('pick');
      setCurrent(null);
    } else navigate('/atlas');
  };

  // Кнопка отправки: проверка → исправление первой ошибки → следующий шаг.
  const onNext =
    step === 'check'
      ? errors.length > 0
        ? () => openNumber(errors[0].id)
        : () => {
            completeStage(3);
            navigate('/membrane');
          }
      : allComplete
        ? openCheck
        : undefined;

  const nextLabel = step === 'check' ? (errors.length > 0 ? 'Исправить' : 'Следующий шаг') : 'Проверить';

  const otherError = errors.find((s) => s.id !== selectedError);

  return (
    <ScreenLayout
      eyebrow={
        step === 'check'
          ? errors.length > 0
            ? '03 / Задание А · Проверка'
            : '03 / Задание А · Исправление'
          : '03 / Задание А · Названия'
      }
      title={title}
      subtitle={subtitle}
      activeStages={3}
      stepLabel={stepLabel}
      backLabel="Назад"
      onBack={onBack}
      nextLabel={nextLabel}
      onNext={onNext}
    >
      {step === 'check' ? (
        errors.length > 0 ? (
          <div className={styles.body}>
            <section className={styles.card}>
              <h2 className={styles.cardTitle}>Твои ответы</h2>
              <div className={styles.answersGrid}>
                {quizStructures.map((structure) => {
                  const ok =
                    answers[structure.id].name === structure.id &&
                    answers[structure.id].func === structure.id;
                  const content = (
                    <>
                      <span className={ok ? styles.answerIconOk : styles.answerIconErr}>
                        {ok ? '✓' : '!'}
                      </span>
                      {pad(structure.id)} {structure.name}
                    </>
                  );
                  return ok ? (
                    <div key={structure.id} className={styles.answerRowOk}>
                      {content}
                    </div>
                  ) : (
                    <button
                      key={structure.id}
                      type="button"
                      className={
                        selectedError === structure.id
                          ? `${styles.answerRowErr} ${styles.answerRowActive}`
                          : styles.answerRowErr
                      }
                      onClick={() => setSelectedError(structure.id)}
                    >
                      {content}
                    </button>
                  );
                })}
              </div>
            </section>

            <aside className={styles.card}>
              {selectedError !== null && (
                <>
                  <h2 className={styles.cardTitle}>
                    {pad(selectedError)} {byId(selectedError)?.name}
                  </h2>
                  <p className={styles.hint}>Твой ответ</p>
                  {answers[selectedError].name !== selectedError && (
                    <p className={styles.answerText}>{byId(answers[selectedError].name as number)?.name}</p>
                  )}
                  {answers[selectedError].func !== selectedError && (
                    <p className={styles.answerText}>{byId(answers[selectedError].func as number)?.func}</p>
                  )}
                  <div className={styles.correctBlock}>
                    <p className={styles.correctText}>
                      Правильный ответ: {pad(selectedError)} {byId(selectedError)?.name} —{' '}
                      {byId(selectedError)?.func}
                    </p>
                  </div>
                  {otherError && (
                    <p className={styles.hint}>
                      {pad(otherError.id)} {otherError.name} — тоже требует исправления.
                    </p>
                  )}
                </>
              )}
            </aside>
          </div>
        ) : (
          <div className={styles.body}>
            <section className={styles.card}>
              <h2 className={styles.cardTitle}>Твои ответы</h2>
              <div className={styles.answersColumn}>
                {atlasStructures.map((structure) => (
                  <div key={structure.id} className={styles.answerRowOk}>
                    <span className={styles.answerIconOk}>✓</span>
                    <div>
                      <p className={styles.answerTitle}>
                        {pad(structure.id)} {structure.name}
                      </p>
                      <p className={styles.answerText}>{structure.func}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <aside className={styles.successCard}>
              <p className={styles.successScore}>12 / 12</p>
              <h2 className={styles.successTitle}>Структуры изучены</h2>
              <p className={styles.successHint}>
                Объясните хотя бы три выбранные функции своими словами.
              </p>
              <Button variant="outline" onClick={() => navigate('/atlas')}>
                Вернуться в атлас
              </Button>
              <p className={styles.successCaption}>Далее — лаборатория мембраны.</p>
            </aside>
          </div>
        )
      ) : step === 'pick' ? (
        <div className={styles.body}>
          <div className={styles.diagramWrap}>
            <AtlasDiagram />
            {atlasStructures.map((structure) =>
              structure.reference ? (
                <span
                  key={structure.id}
                  className={styles.markerHot}
                  style={MARKER_POSITIONS[structure.id]}
                  aria-label={`Номер ${pad(structure.id)} — справка`}
                />
              ) : (
                <button
                  key={structure.id}
                  type="button"
                  className={
                    structure.id === current
                      ? `${styles.markerHot} ${styles.markerHotSelected}`
                      : styles.markerHot
                  }
                  style={MARKER_POSITIONS[structure.id]}
                  onClick={() => openNumber(structure.id)}
                  aria-label={`Номер ${pad(structure.id)}`}
                />
              ),
            )}
          </div>

          <aside className={styles.card}>
            <h2 className={styles.cardTitle}>12 структур · названия</h2>
            <div className={styles.slots}>
              {quizStructures.map((structure) => {
                const answer = answers[structure.id];
                return (
                  <button
                    key={structure.id}
                    type="button"
                    className={
                      answer.name !== null
                        ? `${styles.slot} ${styles.slotFilled}`
                        : styles.slot
                    }
                    onClick={() => openNumber(structure.id)}
                  >
                    <span className={styles.slotNumber}>{pad(structure.id)}</span>
                    {answer.name !== null ? byId(answer.name)?.name : 'Выбрать ↓'}
                  </button>
                );
              })}
            </div>
            <p className={styles.progress}>
              {allComplete
                ? '12 / 12 · Можно отправлять на проверку'
                : `${completeCount} из 12 пар выбрано`}
            </p>
            <p className={styles.hint}>
              {allComplete
                ? 'Кнопка «Проверить» внизу отправит ответы на проверку.'
                : `Выбери номер ${pad(firstIncomplete?.id ?? 1)}, чтобы продолжить.`}
            </p>
          </aside>
        </div>
      ) : (
        <div className={styles.body}>
          <div className={styles.diagramWrap}>
            <AtlasDiagram />
            {atlasStructures.map((structure) =>
              structure.reference ? (
                <span
                  key={structure.id}
                  className={styles.markerHot}
                  style={MARKER_POSITIONS[structure.id]}
                  aria-label={`Номер ${pad(structure.id)} — справка`}
                />
              ) : (
                <button
                  key={structure.id}
                  type="button"
                  className={
                    structure.id === current
                      ? `${styles.markerHot} ${styles.markerHotSelected}`
                      : styles.markerHot
                  }
                  style={MARKER_POSITIONS[structure.id]}
                  onClick={() => openNumber(structure.id)}
                  aria-label={`Номер ${pad(structure.id)}`}
                />
              ),
            )}
          </div>

          <aside className={styles.card}>
            <h2 className={styles.cardTitle}>
              {pad(current as number)} {step === 'name' ? 'Выбери название' : 'Выбери функцию'}
            </h2>
            <div className={styles.options}>
              {options[step === 'name' ? 'names' : 'funcs'].map((id) => {
                const structure = byId(id);
                const active = answers[current as number][step] === id;
                return (
                  <button
                    key={id}
                    type="button"
                    className={active ? `${styles.option} ${styles.optionActive}` : styles.option}
                    onClick={() => (step === 'name' ? chooseName(id) : chooseFunc(id))}
                  >
                    <span className={styles.radio} aria-hidden="true" />
                    {step === 'name' ? structure?.name : structure?.func}
                  </button>
                );
              })}
            </div>
            {answers[current as number][step] !== null && (
              <p className={styles.progress}>Ответ выбран</p>
            )}
            <p className={styles.hint}>
              {step === 'name'
                ? 'После названия спросим функцию этой структуры.'
                : 'После функции вернёмся к выбору номера.'}
            </p>
          </aside>
        </div>
      )}
    </ScreenLayout>
  );
}