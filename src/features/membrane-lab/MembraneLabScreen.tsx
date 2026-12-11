import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { Button } from '../../components/ui/Button/Button';
import { labStages } from '../../data/stages';
import { useScreenNav } from '../../app/navigation';
import { LIPIDS_PER_ROW, MembraneCanvas } from './MembraneCanvas';
import styles from './MembraneLabScreen.module.scss';

// Четыре перевёрнутых фосфолипида — как в макете «12 / Лаборатория · Ошибка».
const TOP_FLIPPED_INIT: boolean[] = Array.from({ length: LIPIDS_PER_ROW }, (_, i) => i === 3 || i === 9);
const BOTTOM_FLIPPED_INIT: boolean[] = Array.from({ length: LIPIDS_PER_ROW }, (_, i) => i === 5 || i === 12);

type CheckState = 'idle' | 'error' | 'success';

const STAGE_TITLES: Record<number, string> = {
  1: 'Собери фосфолипидный бислой',
  2: 'Добавь белки мембраны',
  3: 'Добавь холестерин',
  4: 'Добавь углеводные цепи',
  5: 'Как работает мембрана',
};

const STAGE_SUBTITLES: Record<number, string> = {
  1: 'Выбери фосфолипиды и заполни два ряда. Головки должны смотреть в водную среду.',
  2: 'Нажми на слоты, чтобы встроить транспортные белки в бислой.',
  3: 'Нажми на слоты, чтобы разместить молекулы холестерина между фосфолипидами.',
  4: 'Нажми на слоты, чтобы добавить углеводные цепи на внешней стороне мембраны.',
  5: 'Посмотри, из каких частей состоит собранная мембрана и что она делает.',
};

/** Лаборатория «09–17»: интерактивная сборка мембраны из пяти этапов. */
export function MembraneLabScreen() {
  const navigate = useNavigate();
  const { goBack, goNext } = useScreenNav();

  const [stage, setStage] = useState(1);
  const [topFlipped, setTopFlipped] = useState(TOP_FLIPPED_INIT);
  const [bottomFlipped, setBottomFlipped] = useState(BOTTOM_FLIPPED_INIT);
  const [check, setCheck] = useState<CheckState>('idle');
  const [errorKeys, setErrorKeys] = useState<Set<number>>(new Set());
  const [proteins, setProteins] = useState<boolean[]>([false, false, false]);
  const [cholesterol, setCholesterol] = useState<boolean[]>([false, false, false, false]);
  const [chains, setChains] = useState<boolean[]>([false, false, false]);
  const [finished, setFinished] = useState(false);

  const bilayerDone = check === 'success';
  const proteinsDone = proteins.every(Boolean);
  const cholesterolDone = cholesterol.every(Boolean);
  const chainsDone = chains.every(Boolean);

  const flipLipid = (row: 0 | 1, index: number) => {
    setCheck('idle');
    setErrorKeys(new Set());
    if (row === 0) {
      setTopFlipped((prev) => prev.map((v, i) => (i === index ? !v : v)));
    } else {
      setBottomFlipped((prev) => prev.map((v, i) => (i === index ? !v : v)));
    }
  };

  const place = (kind: 'protein' | 'cholesterol' | 'chain', index: number) => {
    if (kind === 'protein') setProteins((prev) => prev.map((v, i) => (i === index ? true : v)));
    if (kind === 'cholesterol') setCholesterol((prev) => prev.map((v, i) => (i === index ? true : v)));
    if (kind === 'chain') setChains((prev) => prev.map((v, i) => (i === index ? true : v)));
  };

  const checkBilayer = () => {
    const wrong: number[] = [];
    topFlipped.forEach((flipped, index) => flipped && wrong.push(index));
    bottomFlipped.forEach((flipped, index) => flipped && wrong.push(100 + index));

    if (wrong.length === 0) {
      setCheck('success');
      setErrorKeys(new Set());
    } else {
      setCheck('error');
      setErrorKeys(new Set(wrong));
    }
  };

  const goToStage = (next: number) => {
    setStage(next);
    setCheck('idle');
    setErrorKeys(new Set());
  };

  const title = check === 'error' ? 'Не все молекулы ориентированы верно' : STAGE_TITLES[stage];

  return (
    <ScreenLayout
      eyebrow={`03 / Лаборатория · Этап ${stage} из 5`}
      title={title}
      subtitle={
        check === 'error'
          ? 'Четыре фосфолипида перевёрнуты. Исправь только подсвеченные.'
          : STAGE_SUBTITLES[stage]
      }
      activeStages={3}
      stepLabel="Шаг 3 из 4 · Мембрана"
      nextLabel="Продолжить"
      onBack={goBack}
      onNext={goNext}
    >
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
          <MembraneCanvas
            stage={stage}
            topFlipped={topFlipped}
            bottomFlipped={bottomFlipped}
            proteins={proteins}
            cholesterol={cholesterol}
            chains={chains}
            errorKeys={errorKeys}
            onFlip={flipLipid}
            onPlace={place}
          />
          <p className={styles.canvasCaption}>Учебная модель · положение и размеры компонентов условны.</p>
        </div>

        <aside className={styles.sideCard}>
          {stage === 1 && !bilayerDone && (
            <>
              <h2 className={styles.sideTitle}>
                {check === 'error' ? '! Проверь ориентацию' : 'Детали для сборки'}
              </h2>
              <p className={styles.sideText}>
                {check === 'error'
                  ? 'Головки оказались внутри гидрофобной области. Нажми на подсвеченные фосфолипиды, чтобы перевернуть их.'
                  : 'У фосфолипида есть гидрофильная головка и два гидрофобных хвоста. Головки смотрят в воду, хвосты — внутрь.'}
              </p>
              {check === 'error' && (
                <div className={styles.feedback}>
                  ! Часть фосфолипидов перевёрнута. Исправь только подсвеченные.
                </div>
              )}
              <Button onClick={checkBilayer}>{check === 'error' ? 'Проверить снова' : 'Проверить сборку'}</Button>
            </>
          )}

          {stage === 1 && bilayerDone && (
            <>
              <h2 className={styles.sideTitle}>✓ Бислой собран</h2>
              <p className={styles.sideText}>
                Головки обоих слоёв обращены к водной среде, хвосты направлены внутрь.
              </p>
              <Button variant="teal" onClick={() => goToStage(2)}>
                Добавить белки
              </Button>
            </>
          )}

          {stage === 2 && (
            <>
              <h2 className={styles.sideTitle}>Белки мембраны</h2>
              <p className={styles.sideText}>
                Транспортные белки проходят через бислой и переносят вещества через мембрану.
              </p>
              <div className={styles.progress}>Размещено: {proteins.filter(Boolean).length} из {proteins.length}</div>
              {proteinsDone ? (
                <Button variant="teal" onClick={() => goToStage(3)}>
                  Добавить холестерин
                </Button>
              ) : (
                <p className={styles.sideHint}>Нажми на пунктирные слоты в модели мембраны.</p>
              )}
            </>
          )}

          {stage === 3 && (
            <>
              <h2 className={styles.sideTitle}>Холестерин</h2>
              <p className={styles.sideText}>
                Молекулы холестерина встраиваются между фосфолипидами и делают мембрану устойчивой.
              </p>
              <div className={styles.progress}>Размещено: {cholesterol.filter(Boolean).length} из {cholesterol.length}</div>
              {cholesterolDone ? (
                <Button variant="teal" onClick={() => goToStage(4)}>
                  Добавить углеводные цепи
                </Button>
              ) : (
                <p className={styles.sideHint}>Нажми на пунктирные слоты в модели мембраны.</p>
              )}
            </>
          )}

          {stage === 4 && (
            <>
              <h2 className={styles.sideTitle}>Углеводные цепи</h2>
              <p className={styles.sideText}>
                Цепи из сахаров на внешней стороне мембраны работают как «адреса» для клеток организма.
              </p>
              <div className={styles.progress}>Размещено: {chains.filter(Boolean).length} из {chains.length}</div>
              {chainsDone ? (
                <Button variant="teal" onClick={() => goToStage(5)}>
                  К объяснению
                </Button>
              ) : (
                <p className={styles.sideHint}>Нажми на пунктирные слоты в модели мембраны.</p>
              )}
            </>
          )}

          {stage === 5 && !finished && (
            <>
              <h2 className={styles.sideTitle}>Жидко-мозаичная модель</h2>
              <p className={styles.sideText}>
                Собранная мембрана — это двойной слой фосфолипидов с встроенными белками, холестерином
                и углеводными цепями. Она отделяет клетку от среды, контролирует транспорт веществ
                и распознаёт «свои» клетки.
              </p>
              <Button onClick={() => setFinished(true)}>Завершить сборку</Button>
            </>
          )}

          {stage === 5 && finished && (
            <>
              <h2 className={styles.sideTitle}>✓ Мембрана собрана</h2>
              <p className={styles.sideText}>
                Бислой, белки, холестерин и углеводные цепи на месте. Отличная работа!
              </p>
              <Button variant="teal" onClick={() => navigate('/results')}>
                К результатам
              </Button>
            </>
          )}
        </aside>
      </div>
    </ScreenLayout>
  );
}