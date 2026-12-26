import { useLocation, useNavigate } from 'react-router-dom';
import { atlasStructures } from '../../data/atlas';
import styles from './NotesTabs.module.scss';

export interface NotesTab {
  label: string;
  path: string;
  /** Для возврата в основной конспект открываем вид «Конспект». */
  view?: 'notes';
}

// Единая навигация теоретических материалов: сначала конспект, затем все
// структурные элементы клетки (01–13), в конце атомарный и молекулярный составы
// и уровни организации клетки.
const NOTES_TABS: NotesTab[] = [
  { label: 'Конспект', path: '/learning', view: 'notes' },
  ...atlasStructures.map((structure) => ({
    label: structure.name,
    path: `/learning/structure/${structure.id}`,
  })),
  { label: 'Атомарный состав', path: '/learning/atomic' },
  { label: 'Молекулярный состав', path: '/learning/molecular' },
  { label: 'Уровни организации', path: '/learning/levels' },
];

/** Переключатель теоретических материалов: активная вкладка = текущая страница. */
export function NotesTabs() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <nav className={styles.tabs} aria-label="Страницы конспекта">
      {NOTES_TABS.map((tab) => {
        const active = tab.path === pathname;
        return (
          <button
            key={tab.path}
            type="button"
            className={active ? `${styles.tab} ${styles.tabActive}` : styles.tab}
            aria-current={active ? 'page' : undefined}
            onClick={() => navigate(tab.path, tab.view ? { state: { view: tab.view } } : undefined)}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}
