import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { useScreenNav } from '../../app/navigation';

/** Экраны «20 / Мой прогресс» и «21 / Финал».
 *  TODO: сводка прогресса и финальный экран. */
export function ProgressScreen() {
  const { goBack } = useScreenNav();

  return (
    <ScreenLayout
      eyebrow="04 / Прогресс"
      title="Мой прогресс"
      subtitle="Твой путь по лаборатории и результаты этапов."
      activeStages={4}
      stepLabel="Шаг 4 из 4 · Мой прогресс"
      onBack={goBack}
    >
      {/* TODO: прогресс по этапам */}
    </ScreenLayout>
  );
}