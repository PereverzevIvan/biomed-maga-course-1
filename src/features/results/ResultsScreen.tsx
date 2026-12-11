import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { useScreenNav } from '../../app/navigation';

/** Экраны «18 / Синтез компонентов» и «19 / Результаты».
 *  TODO: синтез и сводка результатов. */
export function ResultsScreen() {
  const { goBack, goNext } = useScreenNav();

  return (
    <ScreenLayout
      eyebrow="04 / Результаты"
      title="Результаты"
      subtitle="Посмотри, что получилось, и переходи к прогрессу."
      activeStages={4}
      stepLabel="Шаг 4 из 4 · Результаты"
      nextLabel="Мой прогресс"
      onBack={goBack}
      onNext={goNext}
    >
      {/* TODO: результаты прохождения */}
    </ScreenLayout>
  );
}