import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { AnswerCard } from '../../components/ui/AnswerCard/AnswerCard';
import { Button } from '../../components/ui/Button/Button';
import { Modal } from '../../components/ui/Modal/Modal';
import { MembraneScheme } from '../../components/illustrations/MembraneScheme/MembraneScheme';
import { labStages } from '../../data/stages';
import { useScreenNav } from '../../app/navigation';
import { useProgress } from '../progress/progressStore';
import phospholipidUrl from '../../components/illustrations/MembraneParts/svg/phospholipid.svg';
import {
  MEMBRANE_CHAINS_IDS,
  MEMBRANE_CHOLESTEROL_IDS,
  MEMBRANE_PROTEINS,
  MEMBRANE_SLOT_X,
  partById,
} from '../../components/illustrations/MembraneParts/membraneParts';
import type { LipidLayer } from '../../components/illustrations/MembraneParts/BilayerLipids';
import { AssemblyCanvas } from './AssemblyCanvas';
import { MembraneCanvas } from './MembraneCanvas';
import styles from './MembraneLabScreen.module.scss';

const SLOT_COUNT = MEMBRANE_SLOT_X.length;
const correctRow = (headUp: boolean) => Array<boolean>(SLOT_COUNT).fill(headUp);

type CheckState = 'idle' | 'error' | 'success';

const STAGE_TITLES: Record<number, string> = {
  1: 'Собери фосфолипидный бислой',
  2: 'Трансмембранный и периферический белки',
  3: 'Разместить холестерин среди фосфолипидов',
  4: 'Углеводные цепи',
  5: 'Избирательная проницаемость мембраны',
};

const STAGE_SUBTITLES: Record<number, string> = {
  1: 'Расположи фосфолипиды в два слоя: головки — к среде, хвосты — внутрь бислоя.',
  2: 'Первый проходит через бислой; второй связан с поверхностью мембраны или выступает белка.',
  3: 'Кольцевая часть находится среди хвостов, полярная группа близка к головкам.',
  4: 'Добавь цепи к подходящим белку и липиду.',
  5: 'Выберите объяснение.',
};

// Варианты объяснения избирательной проницаемости (макет «16 / Объяснение»).
const EXPLANATIONS = [
  'Мембрана — непроницаемая стенка.',
  'Гидрофобная середина бислоя затрудняет прохождение заряженных ионов. Для переноса многих других веществ нужны мембранные белки: каналы, переносчики и насосы.',
  'Все белки мембраны — каналы.',
];
const CORRECT_EXPLANATION = 1;

// Чек-лист финального экрана (макет «17 / Готово»).
const FINAL_CHECKLIST = [
  'Фосфолипидный бислой',
  'Два типа белков',
  'Холестерин',
  'Наружные углеводные цепи',
  'Объяснение проницаемости',
];

// Склонение «фосфолипид» и согласование глагола для заголовка ошибки.
function flippedPhrase(n: number): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  const few = mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14);
  const noun = mod10 === 1 && mod100 !== 11 ? 'фосфолипид' : few ? 'фосфолипида' : 'фосфолипидов';
  const verb = n === 1 ? 'перевёрнут' : few ? 'перевёрнуты' : 'перевёрнуто';
  return `${n} ${noun} ${verb}`;
}

/** Схема детали в сайдбаре (макет 10): фосфолипид с выносками. */
function PartDiagram({ orientation }: { orientation: 'up' | 'down' }) {
  const headY = orientation === 'up' ? 22 : 86;
  const tailY = orientation === 'up' ? 70 : 40;
  return (
    <svg
      className={styles.partDiagram}
      viewBox="0 0 230 110"
      role="img"
      aria-label="Фосфолипид: гидрофильная головка и два гидрофобных хвоста"
    >
      <image
        href={phospholipidUrl}
        x={10}
        y={5}
        width={35}
        height={98.5}
        transform={orientation === 'down' ? 'translate(0 108.5) scale(1 -1)' : undefined}
      />
      <line className={styles.leader} x1={47} y1={headY} x2={82} y2={headY} />
      <text className={styles.partLabel} x={88} y={headY + 4}>
        Гидрофильная головка
      </text>
      <line className={styles.leader} x1={40} y1={tailY} x2={82} y2={tailY} />
      <text className={styles.partLabel} x={88} y={tailY + 4}>
        Два гидрофобных хвоста
      </text>
    </svg>
  );
}

/** Лаборатория «09–17»: интерактивная сборка мембраны из пяти этапов. */
export function MembraneLabScreen() {
  const navigate = useNavigate();
  const { goBack } = useScreenNav();
  const { completeStage, recordLab } = useProgress();

  const [stage, setStage] = useState(1);
  // Этап 1: бислой собирается из деталей; хранится ориентация головки
  // по слотам для каждого ряда (null — слой ещё не добавлен).
  const [outerHeadUp, setOuterHeadUp] = useState<boolean[] | null>(null);
  const [innerHeadUp, setInnerHeadUp] = useState<boolean[] | null>(null);
  const [orientation, setOrientation] = useState<'up' | 'down'>('up');
  const [check, setCheck] = useState<CheckState>('idle');
  const [wrongKeys, setWrongKeys] = useState<Set<number>>(new Set());
  // Этап 2: пользователь сам выбирает, какой белок в какой слот;
  // проверка сравнивает тип белка с типом слота.
  const [placedProteins, setPlacedProteins] = useState<(number | null)[]>(() =>
    Array(MEMBRANE_PROTEINS.length).fill(null),
  );
  const [selectedProtein, setSelectedProtein] = useState<number | null>(null);
  const [proteinCheck, setProteinCheck] = useState<CheckState>('idle');
  const [wrongProteinSlots, setWrongProteinSlots] = useState<Set<number>>(new Set());
  const [cholesterol, setCholesterol] = useState<boolean[]>(() =>
    Array(MEMBRANE_CHOLESTEROL_IDS.length).fill(false),
  );
  const [selectedCholesterol, setSelectedCholesterol] = useState<number | null>(null);
  const [chains, setChains] = useState<boolean[]>(() => Array(MEMBRANE_CHAINS_IDS.length).fill(false));
  const [selectedChain, setSelectedChain] = useState<number | null>(null);
  const [explanation, setExplanation] = useState<number | null>(null);
  const [explanationError, setExplanationError] = useState(false);
  const [finished, setFinished] = useState(false);
  // Модальное окно с исходной иллюстрацией мембраны (UI-kit, узел 100:357).
  const [showOriginal, setShowOriginal] = useState(false);

  const bilayerDone = check === 'success';
  const proteinsDone = proteinCheck === 'success';
  // Белки интерактивны только на этапе 2 до успешной проверки:
  // на следующих этапах собранная мембрана остаётся нетронутой.
  const proteinsInteractive = stage === 2 && !proteinsDone;
  const placedProteinCount = placedProteins.filter((part) => part !== null).length;
  const allProteinsPlaced = placedProteinCount === MEMBRANE_PROTEINS.length;
  const cholesterolDone = cholesterol.every(Boolean);
  const chainsDone = chains.every(Boolean);

  /** Слот добавляет слой пачками в текущей ориентации детали. */
  const addLayer = (layer: LipidLayer) => {
    const headUp = orientation === 'up';
    if (layer === 'outer') setOuterHeadUp(correctRow(headUp));
    else setInnerHeadUp(correctRow(headUp));
    setCheck('idle');
    setWrongKeys(new Set());
  };

  /** «Добавить бислой» — по одному ряду за нажатие: сначала наружный, затем внутренний. */
  const addBilayer = () => {
    if (outerHeadUp === null) setOuterHeadUp(correctRow(true));
    else if (innerHeadUp === null) setInnerHeadUp(correctRow(false));
    setCheck('idle');
    setWrongKeys(new Set());
  };

  /** Клик по фосфолипиду переворачивает его по одному. */
  const flipLipid = (layer: LipidLayer, index: number) => {
    if (check === 'success') return;
    const toggle = (prev: boolean[]) => prev.map((v, i) => (i === index ? !v : v));
    if (layer === 'outer') setOuterHeadUp((prev) => (prev ? toggle(prev) : prev));
    else setInnerHeadUp((prev) => (prev ? toggle(prev) : prev));
    setCheck('idle');
    setWrongKeys(new Set());
  };

  const checkBilayer = () => {
    if (!outerHeadUp || !innerHeadUp) return;
    const wrong: number[] = [];
    outerHeadUp.forEach((up, index) => {
      if (!up) wrong.push(index);
    });
    innerHeadUp.forEach((up, index) => {
      if (up) wrong.push(100 + index);
    });

    if (wrong.length === 0) {
      setCheck('success');
      setWrongKeys(new Set());
    } else {
      setCheck('error');
      setWrongKeys(new Set(wrong));
    }
  };

  /** Выбранный белок встаёт в слот; повторный клик по белку снимает его. */
  const placeProtein = (slot: number) => {
    if (selectedProtein === null || placedProteins[slot] !== null) return;
    setPlacedProteins((prev) => prev.map((v, i) => (i === slot ? selectedProtein : v)));
    setProteinCheck('idle');
    setWrongProteinSlots(new Set());
  };

  const removeProtein = (slot: number) => {
    setPlacedProteins((prev) => prev.map((v, i) => (i === slot ? null : v)));
    setProteinCheck('idle');
    setWrongProteinSlots(new Set());
  };

  /** Ошибка — белок не того типа, что предполагает слот. */
  const checkProteins = () => {
    const wrong = new Set<number>();
    placedProteins.forEach((part, slot) => {
      if (part !== null && MEMBRANE_PROTEINS[part].type !== MEMBRANE_PROTEINS[slot].type) wrong.add(slot);
    });

    if (wrong.size === 0) {
      setProteinCheck('success');
      setWrongProteinSlots(new Set());
    } else {
      setProteinCheck('error');
      setWrongProteinSlots(wrong);
    }
  };

  const place = (kind: 'cholesterol' | 'chain', index: number) => {
    if (kind === 'cholesterol') setCholesterol((prev) => prev.map((v, i) => (i === index ? true : v)));
    if (kind === 'chain') setChains((prev) => prev.map((v, i) => (i === index ? true : v)));
  };

  const isQuiz = stage === 5 && !finished;
  const isDone = stage === 5 && finished;

  // Этап считается завершённым, когда выполнены все его действия;
  // только тогда футерная кнопка «Продолжить» активируется.
  const stageDone =
    stage === 1
      ? bilayerDone
      : stage === 2
        ? proteinsDone
        : stage === 3
          ? cholesterolDone
          : stage === 4
            ? chainsDone
            : finished;

  // Реальный прогресс лаборатории уходит в хранилище прогресса:
  // экран «Результаты» показывает эти цифры, а не зашитые в макет.
  useEffect(() => {
    recordLab(stage - (stageDone ? 0 : 1), isDone);
  }, [stage, stageDone, isDone, recordLab]);

  // Этап 4 отмечается завершённым только после удачной сборки мембраны.
  useEffect(() => {
    if (isDone) completeStage(4);
  }, [isDone, completeStage]);

  const checkExplanation = () => {
    if (explanation === null) return;
    if (explanation === CORRECT_EXPLANATION) {
      setExplanationError(false);
      setFinished(true);
    } else {
      setExplanationError(true);
    }
  };

  const title = isDone
    ? 'Модель плазматической мембраны собрана'
    : stage === 1 && check === 'error'
      ? 'Ориентация фосфолипидов'
      : STAGE_TITLES[stage];

  const subtitle = isDone
    ? '5 из 5 этапов завершены.'
    : stage === 1 && check === 'error'
      ? `${flippedPhrase(wrongKeys.size)}. Исправь только подсвеченные участки.`
      : STAGE_SUBTITLES[stage];

  return (
    <ScreenLayout
      eyebrow={isDone ? '04 / Лаборатория · Завершено' : `03 / Лаборатория · Этап ${stage} из 5`}
      title={title}
      subtitle={subtitle}
      activeStages={4}
      stepLabel={
        isDone
          ? 'Дополнительный этап: синтез и обработка компонентов'
          : isQuiz
            ? 'Шаг 4 из 5 · Объяснение избирательной проницаемости'
            : 'Шаг 4 из 5 · Мембрана'
      }
      nextLabel={isDone ? 'К синтезу' : isQuiz ? 'Проверить' : 'Продолжить'}
      onBack={goBack}
      onNext={
        isDone
          ? () => navigate('/synthesis')
          : isQuiz
            ? explanation !== null
              ? checkExplanation
              : undefined
            : stageDone
              ? () => setStage(stage + 1)
              : undefined
      }
    >
      <div className={styles.toolbar}>
        <Button variant="outline" onClick={() => setShowOriginal(true)}>
          Исходная схема мембраны
        </Button>
      </div>

      {stage < 5 && (
        <>
          <ol className={styles.stepper}>
            {labStages.map((labStage) => {
              const state =
                labStage.id < stage ? styles.stepDone : labStage.id === stage ? styles.stepActive : styles.stepTodo;
              return (
                <li key={labStage.id} className={`${styles.step} ${state}`}>
                  <span className={styles.stepNumber}>{labStage.id < stage ? '✓' : labStage.id}</span>
                  {labStage.title}
                </li>
              );
            })}
          </ol>

          <div className={styles.grid}>
            <div className={styles.canvasCard}>
              {stage === 1 ? (
                <AssemblyCanvas
                  outerHeadUp={outerHeadUp}
                  innerHeadUp={innerHeadUp}
                  wrongKeys={wrongKeys}
                  onAddLayer={addLayer}
                  onFlip={flipLipid}
                />
              ) : (
                <MembraneCanvas
                  stage={stage}
                  outerHeadUp={outerHeadUp ?? correctRow(true)}
                  innerHeadUp={innerHeadUp ?? correctRow(false)}
                  placedProteins={placedProteins}
                  wrongProteinSlots={wrongProteinSlots}
                  selectedProtein={selectedProtein}
                  proteinsInteractive={proteinsInteractive}
                  cholesterol={cholesterol}
                  selectedCholesterol={selectedCholesterol}
                  chains={chains}
                  selectedChain={selectedChain}
                  onPlaceProtein={placeProtein}
                  onRemoveProtein={removeProtein}
                  onPlace={place}
                />
              )}
              <p className={styles.canvasCaption}>Учебная модель · положение и размеры компонентов условны.</p>
            </div>

            <aside className={styles.sideCard}>
              {stage === 1 && check === 'idle' && (
                <>
                  <h2 className={styles.sideTitle}>Детали для сборки</h2>
                  <p className={styles.sideText}>
                    У типичного фосфолипида есть гидрофильная головка, взаимодействующая с водой, и два
                    гидрофобных хвоста, плохо взаимодействующих с водой.
                  </p>
                  <PartDiagram orientation={orientation} />
                  <div className={styles.toggleGroup} role="group" aria-label="Ориентация детали для сборки">
                    <button
                      type="button"
                      className={orientation === 'up' ? `${styles.toggleButton} ${styles.toggleActive}` : styles.toggleButton}
                      aria-pressed={orientation === 'up'}
                      onClick={() => setOrientation('up')}
                    >
                      Головка вверх
                    </button>
                    <button
                      type="button"
                      className={orientation === 'down' ? `${styles.toggleButton} ${styles.toggleActive}` : styles.toggleButton}
                      aria-pressed={orientation === 'down'}
                      onClick={() => setOrientation('down')}
                    >
                      Головка вниз
                    </button>
                  </div>
                  <p className={styles.sideHint}>
                    Кнопка «Добавить бислой» добавляет по одному слою за нажатие: сначала наружный,
                    затем внутренний. Клик по слоту добавляет тот же слой в текущей ориентации детали,
                    повторный клик заменяет слой. Клик по фосфолипиду переворачивает его по одному.
                  </p>
                  {(outerHeadUp === null || innerHeadUp === null) && (
                    <Button variant="teal" onClick={addBilayer}>
                      Добавить бислой
                    </Button>
                  )}
                  {outerHeadUp !== null && innerHeadUp !== null && (
                    <Button onClick={checkBilayer}>Проверить ориентацию</Button>
                  )}
                </>
              )}

              {stage === 1 && check === 'error' && (
                <>
                  <h2 className={styles.sideTitle}>! Проверь ориентацию</h2>
                  <p className={styles.sideText}>
                    Какая часть молекулы лучше взаимодействует с водой? Поверни головку в сторону среды,
                    а хвосты — внутрь бислоя.
                  </p>
                  <div className={styles.feedback}>Остальная сборка сохранена.</div>
                  <Button onClick={checkBilayer}>Проверить снова</Button>
                </>
              )}

              {stage === 1 && bilayerDone && (
                <>
                  <h2 className={styles.sideTitle}>✓ Бислой собран</h2>
                  <p className={styles.sideText}>
                    Головки обоих слоёв обращены к водной среде, хвосты направлены внутрь.
                  </p>
                  <p className={styles.sideHint}>Нажми «Продолжить» внизу, чтобы добавить белки.</p>
                </>
              )}

              {stage === 2 && !proteinsDone && (
                <>
                  <h2 className={styles.sideTitle}>Детали для сборки</h2>
                  <p className={styles.sideText}>
                    Трансмембранные белки проходят через оба слоя; периферические связаны с поверхностью
                    мембраны. Выбери деталь и кликни по подходящему слоту — при проверке ошибочные
                    позиции подсветятся.
                  </p>
                  <div className={styles.catalog}>
                    {MEMBRANE_PROTEINS.map((protein, index) => (
                      <button
                        key={protein.id}
                        type="button"
                        className={
                          selectedProtein === index ? `${styles.chip} ${styles.chipActive}` : styles.chip
                        }
                        aria-pressed={selectedProtein === index}
                        onClick={() => setSelectedProtein(index)}
                      >
                        {protein.label}
                      </button>
                    ))}
                  </div>
                  <div className={styles.progress}>Размещено: {placedProteinCount} из {MEMBRANE_PROTEINS.length}</div>
                  {proteinCheck === 'error' ? (
                    <>
                      <div className={styles.feedback}>
                        Белок не соответствует слоту. Кликни по подсвеченному белку, чтобы снять его,
                        и поставь подходящий.
                      </div>
                      <Button onClick={checkProteins}>Проверить снова</Button>
                    </>
                  ) : (
                    <>
                      <p className={styles.sideHint}>
                        Клик по названию подсвечивает слот, клик по слоту ставит выбранный белок,
                        клик по установленному белку снимает его.
                      </p>
                      {allProteinsPlaced && <Button onClick={checkProteins}>Проверить сборку</Button>}
                    </>
                  )}
                </>
              )}

              {stage === 2 && proteinsDone && (
                <>
                  <h2 className={styles.sideTitle}>✓ Белки на месте</h2>
                  <p className={styles.sideText}>
                    Первый проходит через бислой; второй связан с поверхностью мембраны или выступает белка.
                  </p>
                  <p className={styles.sideHint}>Нажми «Продолжить» внизу, чтобы добавить холестерин.</p>
                </>
              )}

              {stage === 3 && !cholesterolDone && (
                <>
                  <h2 className={styles.sideTitle}>Детали для сборки</h2>
                  <p className={styles.sideText}>
                    Холестерин встраивается между фосфолипидами: кольцевой частью — к хвостам, полярной
                    группой — к головкам. Выбери деталь и кликни по её слоту.
                  </p>
                  <div className={styles.catalog}>
                    {MEMBRANE_CHOLESTEROL_IDS.map((id, index) => (
                      <button
                        key={id}
                        type="button"
                        className={
                          selectedCholesterol === index ? `${styles.chip} ${styles.chipActive}` : styles.chip
                        }
                        aria-pressed={selectedCholesterol === index}
                        onClick={() => setSelectedCholesterol(index)}
                      >
                        {partById(id).label}
                      </button>
                    ))}
                  </div>
                  <div className={styles.progress}>Размещено: {cholesterol.filter(Boolean).length} из {cholesterol.length}</div>
                  <p className={styles.sideHint}>
                    Клик по названию подсвечивает слот, клик по слоту встраивает холестерин.
                  </p>
                </>
              )}

              {stage === 3 && cholesterolDone && (
                <>
                  <h2 className={styles.sideTitle}>✓ Холестерин встроен</h2>
                  <p className={styles.sideText}>
                    Кольцевая часть находится среди хвостов, полярная группа близка к головкам.
                  </p>
                  <p className={styles.sideHint}>Нажми «Продолжить» внизу, чтобы добавить углеводные цепи.</p>
                </>
              )}

              {stage === 4 && !chainsDone && (
                <>
                  <h2 className={styles.sideTitle}>Детали для сборки</h2>
                  <p className={styles.sideText}>
                    Углеводные цепи выступают во внеклеточную среду: цепь на белке образует
                    гликопротеин, цепь на липиде — гликолипид. Выбери деталь и кликни по её слоту.
                  </p>
                  <div className={styles.catalog}>
                    {MEMBRANE_CHAINS_IDS.map((id, index) => (
                      <button
                        key={id}
                        type="button"
                        className={selectedChain === index ? `${styles.chip} ${styles.chipActive}` : styles.chip}
                        aria-pressed={selectedChain === index}
                        onClick={() => setSelectedChain(index)}
                      >
                        {partById(id).label}
                      </button>
                    ))}
                  </div>
                  <div className={styles.progress}>Размещено: {chains.filter(Boolean).length} из {chains.length}</div>
                  <p className={styles.sideHint}>
                    Клик по названию подсвечивает слот, клик по слоту добавляет цепь.
                  </p>
                </>
              )}

              {stage === 4 && chainsDone && (
                <>
                  <h2 className={styles.sideTitle}>✓ Цепи связаны</h2>
                  <p className={styles.sideText}>
                    Цепи выступают во внеклеточную среду; показаны примеры гликопротеина и гликолипида.
                  </p>
                  <p className={styles.sideHint}>Нажми «Продолжить» внизу, чтобы перейти к объяснению.</p>
                </>
              )}
            </aside>
          </div>
        </>
      )}

      {isQuiz && (
        <div className={styles.explainGrid}>
          <div className={styles.darkCard}>
            <p className={styles.darkFormula}>O₂ / Na⁺</p>
            <h2 className={styles.darkTitle}>Сравни кислород и ион натрия</h2>
            <p className={styles.darkText}>
              Некоторые небольшие неполярные молекулы, например кислород, могут проходить через
              липидную часть.
            </p>
            <p className={styles.darkFoot}>Роль гидрофобной середины бислоя и мембранных белков.</p>
          </div>

          <div className={styles.explainCard}>
            {EXPLANATIONS.map((text, index) => (
              <AnswerCard
                key={text}
                label={text}
                state={
                  explanationError && explanation === index
                    ? 'error'
                    : explanation === index
                      ? 'selected'
                      : 'default'
                }
                onSelect={() => {
                  setExplanation(index);
                  setExplanationError(false);
                }}
              />
            ))}
            <p className={styles.sideHint}>
              {explanationError
                ? 'Неверно: заряженному иону мешает гидрофобная середина. Попробуй снова.'
                : explanation !== null
                  ? 'Выбран один ответ. Проверь, чтобы завершить лабораторию.'
                  : 'Выбери объяснение.'}
            </p>
          </div>
        </div>
      )}

      {isDone && (
        <div className={styles.grid}>
          <div className={styles.canvasCard}>
            <MembraneCanvas
              stage={5}
              outerHeadUp={correctRow(true)}
              innerHeadUp={correctRow(false)}
              placedProteins={MEMBRANE_PROTEINS.map((_, index) => index)}
              wrongProteinSlots={new Set()}
              selectedProtein={null}
              proteinsInteractive={false}
              cholesterol={Array(MEMBRANE_CHOLESTEROL_IDS.length).fill(true)}
              selectedCholesterol={null}
              chains={Array(MEMBRANE_CHAINS_IDS.length).fill(true)}
              selectedChain={null}
              onPlaceProtein={() => {}}
              onRemoveProtein={() => {}}
              onPlace={() => {}}
            />
            <p className={styles.canvasCaption}>
              Заданные места элементов в учебной схеме сборки — педагогическое упрощение.
            </p>
          </div>

          <aside className={`${styles.sideCard} ${styles.sideCardSuccess}`}>
            <h2 className={styles.scoreTitle}>✓ 5 / 5</h2>
            <h3 className={styles.sideTitle}>Правильное положение компонентов</h3>
            <ul className={styles.checklist}>
              {FINAL_CHECKLIST.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
          </aside>
        </div>
      )}

      {showOriginal && (
        <Modal title="Исходная схема мембраны" onClose={() => setShowOriginal(false)}>
          <MembraneScheme />
        </Modal>
      )}
    </ScreenLayout>
  );
}