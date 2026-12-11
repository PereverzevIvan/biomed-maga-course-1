import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { AtlasDiagram } from '../../components/illustrations/AtlasDiagram/AtlasDiagram';
import { atlasStructures } from '../../data/atlas';
import { MARKER_POSITIONS } from '../atlas/markerPositions';
import styles from './QuizScreen.module.scss';

const TOTAL = atlasStructures.length;

const pad = (id: number) => String(id).padStart(2, '0');

const byId = (id: number) => atlasStructures.find((s) => s.id === id);

/** Пара «название + функция» для одной органеллы. */
interface Pair {
  name: number | null;
  func: number | null;
}

/** Этапы задания для одной органеллы: выбор номера → название → функция. */
type Step = 'pick' | 'name' | 'func';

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

/** Экран «04–06 / Задание А»: сопоставить номер, название и функцию.
 *  Алгоритм: выбор номера на схеме → название (4 варианта) → функция
 *  (4 варианта) → возврат к выбору номера.
 *  TODO: экраны проверки и исправления (07–08). */
export function QuizScreen() {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<Record<number, Pair>>(() =>
    Object.fromEntries(atlasStructures.map((s) => [s.id, { name: null, func: null }])),
  );
  const [step, setStep] = useState<Step>('pick');
  const [current, setCurrent] = useState<number | null>(null);

  const completeCount = atlasStructures.filter(
    (s) => answers[s.id].name !== null && answers[s.id].func !== null,
  ).length;
  const allComplete = completeCount === TOTAL;
  const firstIncomplete = atlasStructures.find(
    (s) => answers[s.id].name === null || answers[s.id].func === null,
  );

  // Варианты названий и функций: верный ответ + три ближайшие по расположению.
  const options = useMemo(() => {
    if (current === null) return { names: [], funcs: [] };
    const pool = nearestIds(current);
    return {
      names: withCorrect(current, pool),
      funcs: withCorrect(current, pool),
    };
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

  const title =
    step === 'name' && current !== null
      ? `Какая структура отмечена номером ${pad(current)}?`
      : step === 'func' && current !== null
        ? `Какова функция структуры под номером ${pad(current)}?`
        : allComplete
          ? 'Все 12 пар выбраны'
          : 'Кто за что отвечает?';

  const subtitle =
    step === 'name'
      ? 'Выбери название для структуры под этим номером.'
      : step === 'func'
        ? 'Соотнеси структуру с её основной функцией. Названия уже выбраны.'
        : allComplete
          ? 'Все пары готовы: отправь ответы на проверку.'
          : 'Сначала назови структуры по номерам. Затем соотнеси каждую с её функцией.';

  const stepLabel =
    step === 'name'
      ? 'Выбор названия · состояние выбранного ответа'
      : step === 'func'
        ? 'Выбор функции · до проверки'
        : 'Шаг 2 из 4 · Названия структур';

  const onBack = () => {
    if (step === 'func') setStep('name');
    else if (step === 'name') {
      setStep('pick');
      setCurrent(null);
    } else navigate('/atlas');
  };

  return (
    <ScreenLayout
      eyebrow="02 / Задание А · Названия"
      title={title}
      subtitle={subtitle}
      activeStages={2}
      stepLabel={stepLabel}
      backLabel="Назад"
      onBack={onBack}
      // Отправка на проверку доступна только когда выбраны все пары.
      // TODO: заменить переход на экран проверки (макет 07), когда он будет свёрстан.
      nextLabel="Проверить"
      onNext={allComplete ? () => navigate('/lab') : undefined}
    >
      <div className={styles.body}>
        <div className={styles.diagramWrap}>
          <AtlasDiagram />
          {atlasStructures.map((structure) => (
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
          ))}
        </div>

        <aside className={styles.card}>
          {step === 'pick' ? (
            <>
              <h2 className={styles.cardTitle}>12 структур · названия</h2>
              <div className={styles.slots}>
                {atlasStructures.map((structure) => {
                  const answer = answers[structure.id];
                  return (
                    <button
                      key={structure.id}
                      type="button"
                      className={styles.slot}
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
            </>
          ) : (
            <>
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
            </>
          )}
        </aside>
      </div>
    </ScreenLayout>
  );
}