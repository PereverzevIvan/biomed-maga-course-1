import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { CellDiagram } from '../../components/illustrations/CellDiagram/CellDiagram';
import { Button } from '../../components/ui/Button/Button';
import { routeSteps } from '../../data/stages';
import styles from './StartScreen.module.scss';

/** Куда ведёт каждый шаг маршрута (порядок совпадает с routeSteps). */
const ROUTE_TARGETS = ['/learning', '/atlas', '/lab', '/quiz'];

/** Экран «00 / Старт»: приветствие, схема клетки и маршрут из 4 заданий. */
export function StartScreen() {
  const navigate = useNavigate();

  return (
    <ScreenLayout
      activeStages={0}
      footerNote="На учебной схеме показана обобщённая животная клетка с ядром."
    >
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>Интерактивная биолоборатория / Уровень 01</p>
          <h1 className={styles.title}>Обобщённая животная клетка</h1>
          <p className={styles.subtitle}>
            Найдите 12 структур животной клетки и соберите модель плазматической мембраны.
          </p>
          <Button onClick={() => navigate('/learning')}>Начать игру →</Button>
          <p className={styles.note}>Для школьников старших классов</p>
        </div>

        <div className={styles.heroDiagram}>
          <CellDiagram />
        </div>
      </div>

      <section className={styles.route}>
        <h2 className={styles.routeTitle}>Задания</h2>
        <ol className={styles.routeList}>
          {routeSteps.map((step, index) => (
            <li key={step.id}>
              <button
                type="button"
                className={styles.routeCard}
                onClick={() => navigate(ROUTE_TARGETS[index])}
              >
                <span className={styles.routeMarker}>{String(step.id).padStart(2, '0')}</span>
                <span className={styles.routeBody}>
                  <span className={styles.routeName}>{step.title}</span>
                  <span className={styles.routeCaption}>{step.caption}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </section>
    </ScreenLayout>
  );
}