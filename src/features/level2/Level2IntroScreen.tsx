import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { Button } from '../../components/ui/Button/Button';
import { SecretionPath } from '../../components/illustrations/SecretionPath/SecretionPath';
import type { HeaderLink } from '../../components/layout/Header/Header';
import styles from './Level2IntroScreen.module.scss';

// Шапка уровня 02: свой заголовок и навигация (макет «00 · Введение»).
const LEVEL2_LINKS: HeaderLink[] = [
  { label: 'Атлас клетки', to: '/atlas' },
  { label: 'Путь белка', to: '/level2' },
  { label: 'Мой прогресс', to: '/progress', badge: true },
];

// Задания уровня 02 (макет); пока экраны не реализованы — карточки статичны.
const TASKS = [
  { id: 1, title: 'Изучи основы', caption: 'Видео или мини-конспекты' },
  { id: 2, title: 'Открой путь белка', caption: '6 процессов и их функции' },
  { id: 3, title: 'Пройди лабораторию', caption: '6 этапов секреторного пути' },
  { id: 4, title: 'Проверь себя', caption: 'Результат и прогресс' },
];

/** Экран «00 · Введение» уровня 02 «Почта клетки»: приветствие и обзор заданий. */
export function Level2IntroScreen() {
  return (
    <ScreenLayout
      headerTitle="Почта клетки"
      headerLinks={LEVEL2_LINKS}
      footerNote="Показан типичный секреторный путь растворимого белка, а не всех белков клетки."
    >
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>Интерактивная биология / Уровень 02</p>
          <h1 className={styles.title}>Почта клетки</h1>
          <h2 className={styles.subtitle}>Проследи путь белка</h2>
          <p className={styles.lead}>
            Узнай, как органеллы взаимодействуют при синтезе, обработке и выделении белка за пределы
            клетки.
          </p>
          <Button disabled>Начать игру →</Button>
          <p className={styles.note}>Уровень в разработке: сейчас доступен экран введения.</p>
        </div>

        <div className={styles.heroIllustration}>
          <SecretionPath />
        </div>
      </div>

      <section className={styles.tasks}>
        <h2 className={styles.tasksTitle}>Задания</h2>
        <ol className={styles.tasksList}>
          {TASKS.map((task) => (
            <li key={task.id} className={styles.taskCard}>
              <span className={styles.taskMarker}>{String(task.id).padStart(2, '0')}</span>
              <span className={styles.taskBody}>
                <span className={styles.taskName}>{task.title}</span>
                <span className={styles.taskCaption}>{task.caption}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>
    </ScreenLayout>
  );
}