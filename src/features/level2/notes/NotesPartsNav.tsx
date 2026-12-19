import { useNavigate } from 'react-router-dom';
import { noteScreens } from './notesData';
import styles from './NotesPartsNav.module.scss';

/** Лента частей цикла мини-конспектов: показывает, на какой части
 *  мы сейчас находимся (идея вкладок конспекта уровня 1). */
export function NotesPartsNav({ currentId }: { currentId: string }) {
  const navigate = useNavigate();

  return (
    <nav className={styles.nav} aria-label="Части мини-конспекта">
      {noteScreens.map((note) => {
        const active = note.id === currentId;
        return (
          <button
            key={note.id}
            type="button"
            className={active ? `${styles.pill} ${styles.pillActive}` : styles.pill}
            aria-current={active ? 'page' : undefined}
            title={note.title}
            onClick={() => navigate(`/level2/notes/${note.id}`)}
          >
            {note.id}
          </button>
        );
      })}
    </nav>
  );
}