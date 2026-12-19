import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { Button } from '../../components/ui/Button/Button';
import { FormatToggle } from '../learning/FormatToggle';
import { LEVEL2_LINKS } from './level2Header';
import ribosomeEr from '../../components/illustrations/notes/ribosome-er.svg';
import golgiCisternae from '../../components/illustrations/notes/golgi-cisternae.svg';
import exocytosis from '../../components/illustrations/notes/exocytosis.svg';
import styles from './VideoLectureScreen.module.scss';

// Разделы обзорной видеолекции (макет «01a · Видеолекция»).
const SECTIONS = [
  'Рибосомы',
  'Шероховатая ЭПС',
  'Транспортная везикула',
  'Аппарат Гольджи',
  'Секреторная везикула',
  'Плазматическая мембрана',
];

/** Экран «01a · Видеолекция» уровня 02: выбор видеолекции или конспектов. */
export function VideoLectureScreen() {
  const navigate = useNavigate();

  const openNotes = () => navigate('/level2/notes/01');

  return (
    <ScreenLayout
      headerTitle="Почта клетки"
      headerLinks={LEVEL2_LINKS}
      eyebrow="01 / Обучение"
      title="Секреторный путь белка"
      subtitle="Посмотри обзор или открой мини-конспекты."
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
              <img src={ribosomeEr} alt="Рибосома на мембране ЭПС" />
            </div>
            <div className={styles.tile}>
              <img src={golgiCisternae} alt="Цистерны аппарата Гольджи" />
            </div>
            <div className={styles.tile}>
              <img src={exocytosis} alt="Экзоцитоз" />
            </div>
          </div>

          <p className={styles.overviewNote}>Видео пока не приложено — материал доступен в конспекте.</p>
        </section>

        <aside className={styles.side}>
          <FormatToggle
            view="video"
            videoLabel="Видео"
            notesLabel="Конспекты"
            onChange={(view) => {
              if (view === 'notes') openNotes();
            }}
          />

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