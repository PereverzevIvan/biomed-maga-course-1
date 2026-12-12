import { Link } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { useScreenNav } from '../../app/navigation';
import styles from './ProgressScreen.module.scss';

// Этапы маршрута для экрана «20 / Мой прогресс» (макет).
const STAGES = [
  { title: 'Обучение', caption: 'Видео / конспект', badge: 'Материал изучен', to: '/learning' },
  { title: 'Атлас и функции', caption: '12 структур животной клетки', badge: '12 / 12 после исправления', to: '/atlas' },
  { title: 'Лаборатория', caption: 'Фосфолипидный бислой и компоненты', badge: '5 / 5 этапов', to: '/lab' },
  { title: 'Объяснение', caption: 'Избирательная проницаемость', badge: 'Объяснение выбрано', to: '/lab' },
];

/** Экран «20 / Мой прогресс»: сводка по этапам маршрута. */
export function ProgressScreen() {
  const { goBack, goNext } = useScreenNav();

  return (
    <ScreenLayout
      eyebrow="МОЙ ПРОГРЕСС"
      title="Пройденные этапы"
      subtitle="Все основные этапы завершены."
      activeStages={4}
      stepLabel="Прогресс по этапам"
      nextLabel="Завершить"
      onBack={goBack}
      onNext={goNext}
    >
      <div className={styles.banner}>
        <span className={styles.bannerScore}>4 / 4</span>
        <div className={styles.bannerBody}>
          <p className={styles.bannerTitle}>Основных этапа завершено</p>
          <div className={styles.bar}>
            <div className={styles.barFill} />
          </div>
        </div>
      </div>

      <ol className={styles.rows}>
        {STAGES.map((stage) => (
          <li key={stage.title} className={styles.row}>
            <span className={styles.check} aria-hidden="true">
              ✓
            </span>
            <div className={styles.rowText}>
              <h2 className={styles.rowTitle}>{stage.title}</h2>
              <p className={styles.rowCaption}>{stage.caption}</p>
            </div>
            <Link className={styles.badge} to={stage.to}>
              {stage.badge} ↗
            </Link>
          </li>
        ))}
      </ol>

      <p className={styles.note}>Дополнительно: синтез и обработка компонентов — пройдено.</p>
    </ScreenLayout>
  );
}