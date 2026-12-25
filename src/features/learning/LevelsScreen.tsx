import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import cellUrl from '../../components/illustrations/CellDiagram/cell.svg';
import styles from './LevelsScreen.module.scss';

// Три примера уровней организации (макет 02f): атомарный → молекулярный →
// макромолекулярный → органный → клеточный.
const ROWS: { tone: 'purple' | 'peach' | 'teal'; cells: string[] }[] = [
  { tone: 'purple', cells: ['C, H, O, N, P', 'ДНК и белки', 'Хроматин', 'Ядро с хромосомами'] },
  { tone: 'peach', cells: ['C, H, O, N', 'Актин и тубулин', 'Активные нити и микротрубочки', 'Цитоскелет'] },
  { tone: 'teal', cells: ['C, H, O, N, P', 'Фосфолипиды и мембранные белки', 'Липидный бислой с белками', 'Мембранная везикула'] },
];

const COLUMNS = ['Атомарный', 'Молекулярный', 'Макромолекулярный', 'Органный'];

/** Экран «02f / Уровни организации в клетке» уровня 1. */
export function LevelsScreen() {
  const navigate = useNavigate();

  return (
    <ScreenLayout
      headerTitle="Обобщённая животная клетка"
      align="left"
      eyebrow="Конспект / Состав клетки · 3 из 3"
      title="Уровни организации в клетке"
      subtitle="Проследите три примера: от атомов и молекул до структур, которые работают вместе в клетке."
      activeStages={1}
      footerNav
      backLabel="К молекулам"
      nextLabel="К структурам"
      onBack={() => navigate('/learning/molecular')}
      onNext={() => navigate('/learning/structure/1')}
    >
      <div className={styles.grid}>
        <div className={styles.levels}>
          <div className={styles.headRow}>
            {COLUMNS.map((column, i) => (
              <span key={column} className={styles.colTitle}>
                {`0${i + 1} / ${column}`}
              </span>
            ))}
          </div>

          {ROWS.map((row) => (
            <div key={row.tone} className={styles.row}>
              {row.cells.map((label, i) => (
                <span key={label} className={styles.step}>
                  <span className={[styles.box, styles[row.tone]].join(' ')}>{label}</span>
                  {i < row.cells.length - 1 && <span className={styles.arrow}>→</span>}
                </span>
              ))}
            </div>
          ))}

          <p className={styles.note}>
            Читайте слева направо: из атомов состоят молекулы, из молекул образуются более крупные
            структуры.
          </p>
        </div>

        <aside className={styles.cellPanel}>
          <img src={cellUrl} alt="Животная клетка" />
          <h2 className={styles.cellTitle}>Животная клетка</h2>
          <p className={styles.cellNote}>Структуры действуют вместе</p>
        </aside>
      </div>
    </ScreenLayout>
  );
}
