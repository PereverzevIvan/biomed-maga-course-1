import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { SecretionPath } from '../../components/illustrations/SecretionPath/SecretionPath';
import { Button } from '../../components/ui/Button/Button';
import { LEVEL2_LINKS } from './level2Header';
import { completedCount } from './level2Progress';
import styles from './Level2HomeScreen.module.scss';

/** Маршрут уровня 02: четыре задания от конспектов до проверки себя. */
const TASKS = [
  { id: '01', name: 'Изучи основы', caption: 'Видео или мини-конспекты', to: '/level2/overview' },
  { id: '02', name: 'Открой путь белка', caption: '6 процессов и их функции', to: '/level2/path' },
  { id: '03', name: 'Пройди лабораторию', caption: '6 этапов секреторного пути', to: '/level2/modules' },
  { id: '04', name: 'Проверь себя', caption: 'Результат и прогресс', to: '/level2/results' },
] as const;

/** Экран «00 / Введение» уровня 02: приветствие, схема секреторного
 *  пути и маршрут из четырёх заданий (общий каркас, как у уровня 01). */
export function Level2HomeScreen() {
  const navigate = useNavigate();

  return (
    <ScreenLayout
      headerTitle="Почта клетки"
      headerLinks={LEVEL2_LINKS}
      totalStages={4}
      activeStages={completedCount()}
      footerNote="Показан типичный секреторный путь растворимого белка, а не всех белков клетки."
    >
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>Интерактивная биология / Уровень 02</p>
          <h1 className={styles.title}>Почта клетки</h1>
          <p className={styles.subtitle}>Проследи путь белка</p>
          <p className={styles.text}>
            Узнай, как органеллы взаимодействуют при синтезе, обработке и выделении белка
            за пределы клетки.
          </p>
          <Button onClick={() => navigate('/level2/overview')}>Начать игру →</Button>
          <p className={styles.note}>Для школьников старших и средних классов</p>
        </div>

        <div className={styles.heroDiagram}>
          <SecretionPath />
        </div>
      </div>

      <section className={styles.route}>
        <h2 className={styles.routeTitle}>Задания</h2>
        <ol className={styles.routeList}>
          {TASKS.map((task) => (
            <li key={task.id}>
              <button
                type="button"
                className={styles.routeCard}
                onClick={() => navigate(task.to)}
              >
                <span className={styles.routeMarker}>{task.id}</span>
                <span className={styles.routeBody}>
                  <span className={styles.routeName}>{task.name}</span>
                  <span className={styles.routeCaption}>{task.caption}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </section>
    </ScreenLayout>
  );
}
