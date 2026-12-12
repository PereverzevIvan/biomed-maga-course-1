import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { Button } from '../../components/ui/Button/Button';
import { CellDiagram } from '../../components/illustrations/CellDiagram/CellDiagram';
import { useScreenNav } from '../../app/navigation';
import styles from './ResultsScreen.module.scss';

// Статистика экрана «19 / Результаты» (макет).
const STATS = [
  { score: '12 / 12', title: 'Названия структур', caption: 'Все структуры определены' },
  { score: '10 / 12', title: 'С первой проверки', caption: 'Две пары исправлены' },
  { score: '5 / 5', title: 'Этапов лаборатории', caption: 'Мембрана собрана' },
];

/** Экран «19 / Результаты»: сводка по заданиям и лаборатории. */
export function ResultsScreen() {
  const navigate = useNavigate();
  const { goBack, goNext } = useScreenNav();

  return (
    <ScreenLayout
      eyebrow="РЕЗУЛЬТАТЫ / УРОВЕНЬ 01"
      title="Результаты заданий"
      subtitle="Оба задания и дополнительный этап завершены."
      activeStages={4}
      stepLabel="Итог после исправления · 12 / 12 функций верно"
      nextLabel="Мой прогресс"
      onBack={goBack}
      onNext={goNext}
    >
      <div className={styles.banner}>
        <div className={styles.bannerText}>
          <p className={styles.bannerEyebrow}>УРОВЕНЬ ЗАВЕРШЁН</p>
          <h2 className={styles.bannerTitle}>12 структур животной клетки</h2>
          <p className={styles.bannerCaption}>
            Все пары исправлены, модель мембраны собрана, её проницаемость объяснена.
          </p>
        </div>
        <div className={styles.bannerImage}>
          <CellDiagram />
        </div>
      </div>

      <div className={styles.stats}>
        {STATS.map((stat) => (
          <div key={stat.title} className={styles.stat}>
            <span className={styles.statScore}>{stat.score}</span>
            <div>
              <h2 className={styles.statTitle}>{stat.title}</h2>
              <p className={styles.statCaption}>{stat.caption}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.card}>
        <div>
          <h2 className={styles.cardTitle}>Закрепи различие: ядрышко и рибосомы</h2>
          <p className={styles.cardText}>
            Вернись к двум исправленным парам или открой атлас для самостоятельной проверки.
          </p>
        </div>
        <Button variant="outline" onClick={() => navigate('/quiz')}>
          Повторить пары
        </Button>
      </div>
    </ScreenLayout>
  );
}