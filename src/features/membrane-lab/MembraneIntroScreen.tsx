import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { MembraneScheme } from '../../components/illustrations/MembraneScheme/MembraneScheme';
import { useScreenNav } from '../../app/navigation';
import styles from './MembraneIntroScreen.module.scss';

/** Экран «09 / Мембрана · Введение»: как устроена плазматическая мембрана
 *  перед сборкой. Иллюстрация — ассет UI-кита (векторный оригинал, узел 100:357),
 *  справа — карточка «Главное о мембране». */
export function MembraneIntroScreen() {
  const { goBack, goNext } = useScreenNav();

  return (
    <ScreenLayout
      eyebrow="04 / Мембрана · перед сборкой"
      title="Как устроена плазматическая мембрана"
      subtitle="Собери мембрану"
      activeStages={4}
      stepLabel="Шаг 4 из 5 · Сборка мембраны"
      backLabel="Назад"
      onBack={goBack}
      nextLabel="В лабораторию"
      onNext={goNext}
    >
      <div className={styles.grid}>
        <figure className={styles.figure}>
          <MembraneScheme />
          <figcaption className={styles.caption}>
            Подписи, формы и условные размеры служат учебными ориентирами.
          </figcaption>
        </figure>

        <aside className={styles.card}>
          <h2 className={styles.cardTitle}>Фосфолипидный бислой</h2>
          <p className={styles.cardText}>
            Головки обоих слоёв обращены к водной среде, хвосты направлены внутрь.
          </p>

          <h2 className={styles.cardTitle}>Гликопротеины и гликолипиды</h2>
          <p className={styles.cardText}>
            На наружной поверхности мембраны к некоторым белкам и липидам присоединены
            углеводные цепи: так формируются гликопротеины и гликолипиды.
          </p>

          <h3 className={styles.cardLabel}>Жидкостно-мозаичная модель</h3>
          <p className={styles.cardHint}>Подвижность отдельных компонентов ограничена.</p>
        </aside>
      </div>
    </ScreenLayout>
  );
}