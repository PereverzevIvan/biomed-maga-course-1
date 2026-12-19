import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { CellDiagram } from '../../components/illustrations/CellDiagram/CellDiagram';
import { Button } from '../../components/ui/Button/Button';
import { moreLinks, noteSections, referenceLinks, videoSections } from '../../data/notes';
import { useScreenNav } from '../../app/navigation';
import { useProgress } from '../progress/progressStore';
import { FormatToggle, type LearningView } from './FormatToggle';
import { NotesTabs } from './NotesTabs';
import styles from './LearningScreen.module.scss';

/** Экраны «01 / Обучение · Видео» и «02 / Обучение · Конспект».
 *  Переключение формата — сегментированный переключатель.
 *  TODO: экраны-подробности 02a–02c по ссылкам «Подробнее». */
export function LearningScreen() {
  const { goBack, goNext } = useScreenNav();
  const { completeStage } = useProgress();
  const location = useLocation();
  const navigate = useNavigate();
  // При возврате с подробностей открываем конспект, а не видео.
  const [view, setView] = useState<LearningView>(
    (location.state as { view?: LearningView } | null)?.view ?? 'video',
  );

  return (
    <ScreenLayout
      eyebrow="01 / Обучение"
      title={
        view === 'video'
          ? 'Клетка — город с работающей инфраструктурой'
          : 'Мини-конспект для ученика'
      }
      subtitle={
        view === 'video'
          ? 'Что такое клетка, её структуры и плазматическая мембрана.'
          : 'Образовательный контент первого уровня'
      }
      activeStages={1}
      stepLabel={view === 'video' ? 'Шаг 1 из 5 · Знакомство с клеткой' : 'Шаг 1 из 5 · Обучение'}
      // Цепочка конспекта: конспект → ЭПР → митохондрии → цитоскелет →
      // атомарный состав → молекулярный состав → атлас клетки.
      nextLabel={view === 'notes' ? 'ЭПР' : 'Открыть атлас'}
      onBack={goBack}
      onNext={() => {
        if (view === 'notes') {
          navigate('/learning/er');
          return;
        }
        completeStage(1);
        goNext?.();
      }}
    >
      {view === 'video' ? (
        <div className={styles.videoGrid}>
          <div className={styles.playerCard}>
            <div className={styles.playerCover}>
              <CellDiagram />
            </div>
            <h2 className={styles.playerTitle}>Клетка: знакомство со структурами</h2>
            <p className={styles.playerNote}>Видео пока недоступно</p>
          </div>

          <aside className={styles.sideCard}>
            <FormatToggle view={view} onChange={setView} />
            <h2 className={styles.sideTitle}>В этом разделе</h2>
            <ol className={styles.sectionList}>
              {videoSections.map((title, index) => (
                <li key={title} className={styles.sectionItem}>
                  <span className={styles.sectionNumber}>{String(index + 1).padStart(2, '0')}</span>
                  {title}
                </li>
              ))}
            </ol>
            <p className={styles.sideNoteTitle}>Видео не приложено</p>
            <p className={styles.sideNote}>Материал доступен в конспекте.</p>
            <Button variant="outline" className={styles.sideButton} onClick={() => setView('notes')}>
              Открыть конспект
            </Button>
          </aside>
        </div>
      ) : (
        <div className={styles.notesView}>
          <FormatToggle view={view} onChange={setView} />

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
            onClick={() => {
              completeStage(1);
              navigate('/atlas');
            }}
          >
            Атлас клетки · 12 структур и их функции →
          </button>

          <p className={styles.notesCaption}>Функции 12 структур — в атласе.</p>
        </div>
      )}
    </ScreenLayout>
  );
}