import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { Button } from '../../components/ui/Button/Button';
import { LEVEL2_LINKS } from './level2Header';
import { completedCount } from './level2Progress';
import ribosomeEr from '../../components/illustrations/notes/ribosome-er.svg';
import golgiCisternae from '../../components/illustrations/notes/golgi-cisternae.svg';
import exocytosis from '../../components/illustrations/notes/exocytosis.svg';
import styles from './LearningOverviewScreen.module.scss';

// Разделы обзорного экрана обучения (макет «01a»).
const SECTIONS = [
  'Рибосомы',
  'Шероховатый ЭПР',
  'Транспортная везикула',
  'Аппарат Гольджи',
  'Секреторная везикула',
  'Плазматическая мембрана',
];

/** Экран «01a» уровня 02: обзор секреторного пути и переход к мини-конспектам. */
export function LearningOverviewScreen() {
  const navigate = useNavigate();

  const openNotes = () => navigate('/level2/notes/01');

  return (
    <ScreenLayout
      headerTitle="Почта клетки"
      headerLinks={LEVEL2_LINKS}
      totalStages={4}
      activeStages={completedCount()}
      eyebrow="01 / Обучение"
      title="Секреторный путь белка"
      subtitle="Изучи процесс по мини-конспектам."
      footerNav
      backLabel="Назад"
      nextLabel="К конспектам"
      onBack={() => navigate('/level2')}
      onNext={openNotes}
    >
      <div className={styles.grid}>
        <section className={styles.overview}>
          <h2 className={styles.overviewTitle}>
            От синтеза
            <br />
            до секреции
          </h2>

          <div className={styles.tiles}>
            <div className={styles.tile}>
              <img src={ribosomeEr} alt="Рибосома на мембране ЭПР" />
            </div>
            <div className={styles.tile}>
              <img src={golgiCisternae} alt="Цистерны аппарата Гольджи" />
            </div>
            <div className={styles.tile}>
              <img src={exocytosis} alt="Экзоцитоз" />
            </div>
          </div>
        </section>

        <aside className={styles.side}>
          <h2 className={styles.sideTitle}>В этом разделе</h2>
          <ol className={styles.sectionList}>
            {SECTIONS.map((title, index) => (
              <li key={title} className={styles.sectionItem}>
                <span className={styles.sectionNumber}>{String(index + 1).padStart(2, '0')}</span>
                {title}
              </li>
            ))}
          </ol>

          <Button variant="outline" className={styles.sideButton} onClick={openNotes}>
            Открыть конспекты
          </Button>
        </aside>
      </div>
    </ScreenLayout>
  );
}