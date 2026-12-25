import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { moreLinks, noteSections, referenceLinks } from '../../data/notes';
import { useScreenNav } from '../../app/navigation';
import { NotesTabs } from './NotesTabs';
import styles from './LearningScreen.module.scss';

/** Экран «02 / Обучение · Конспект» первого уровня: мини-конспект,
 *  ссылки на подробности и переход к атласу клетки.
 *  TODO: экраны-подробности 02a–02c по ссылкам «Подробнее». */
export function LearningScreen() {
  const { goBack } = useScreenNav();
  const navigate = useNavigate();

  return (
    <ScreenLayout
      eyebrow="01 / Обучение"
      title="Мини-конспект для ученика"
      subtitle="Образовательный контент первого уровня"
      activeStages={1}
      stepLabel="Шаг 1 из 5 · Обучение"
      // Цепочка конспекта повторяет порядок вкладок NotesTabs: конспект →
      // структуры 01–13 → атомарный состав → молекулярный состав → итог.
      nextLabel="Плазматическая мембрана"
      onBack={goBack}
      onNext={() => navigate('/learning/structure/1')}
    >
      <div className={styles.notesView}>
        <NotesTabs />

        <div className={styles.notesGrid}>
          {noteSections.map((section) => (
            <article key={section.title} className={styles.noteCard}>
              <h2 className={styles.noteTitle}>{section.title}</h2>
              <p className={styles.noteText}>{section.text}</p>
            </article>
          ))}
        </div>

        <div className={styles.moreLinks}>
          {moreLinks.map((link) => (
            <button
              key={link.slug}
              type="button"
              className={styles.moreLink}
              onClick={() => navigate(`/learning/${link.slug}`)}
            >
              {link.label} →
            </button>
          ))}
        </div>

        <div className={styles.moreLinks}>
          {referenceLinks.map((link) => (
            <button
              key={link.slug}
              type="button"
              className={styles.moreLink}
              onClick={() => navigate(`/learning/${link.slug}`)}
            >
              {link.label} →
            </button>
          ))}
        </div>

        <button
          type="button"
          className={styles.atlasLink}
          onClick={() => navigate('/atlas')}
        >
          Атлас клетки · 13 структур и их функции →
        </button>

        <p className={styles.notesCaption}>Функции 13 структур — в атласе.</p>
      </div>
    </ScreenLayout>
  );
}
