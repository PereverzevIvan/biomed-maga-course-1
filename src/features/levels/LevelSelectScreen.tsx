import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { Button } from '../../components/ui/Button/Button';
import styles from './LevelSelectScreen.module.scss';

/** Уровни исследования для приветственного экрана выбора. */
const LEVELS = [
  {
    id: 1,
    title: 'Обобщённая животная клетка',
    text: 'Найди 12 структур клетки и собери модель плазматической мембраны.',
    to: '/level1',
  },
  {
    id: 2,
    title: 'Почта клетки',
    text: 'Проследи путь белка: от синтеза на рибосоме до экзоцитоза.',
    to: '/level2',
  },
];

/** Приветственный экран: выбор уровня прохождения. */
export function LevelSelectScreen() {
  const navigate = useNavigate();

  return (
    <ScreenLayout
      eyebrow="Интерактивная биология"
      title="Выбери уровень"
      subtitle="Две лаборатории: от устройства клетки до секреторного пути белка."
      headerLinks={[]}
      showStages={false}
    >
      <div className={styles.levels}>
        {LEVELS.map((level) => (
          <article key={level.id} className={styles.card}>
            <p className={styles.levelEyebrow}>Уровень {String(level.id).padStart(2, '0')}</p>
            <h2 className={styles.levelTitle}>{level.title}</h2>
            <p className={styles.levelText}>{level.text}</p>
            <Button onClick={() => navigate(level.to)}>Играть →</Button>
          </article>
        ))}
      </div>
    </ScreenLayout>
  );
}