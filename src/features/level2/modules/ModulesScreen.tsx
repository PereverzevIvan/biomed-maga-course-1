import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../../components/layout/ScreenLayout/ScreenLayout';
import { Button } from '../../../components/ui/Button/Button';
import { LEVEL2_LINKS } from '../level2Header';
import { completedModules, isModuleUnlocked } from '../level2Progress';
import { level2Modules } from './modulesData';
import styles from './ModulesScreen.module.scss';

/** Экран «01 · Оглавление» уровня 02: хаб лабораторной с шестью модулями
 *  секреторного пути. Выбор модуля открывает его лабораторную; модуль
 *  закрыт, пока не завершены все предыдущие. */
export function ModulesScreen() {
  const navigate = useNavigate();

  // «Продолжить» ведёт к первому незавершённому модулю, а не к первому.
  const nextModule = level2Modules.find((module) => !completedModules().includes(Number(module.id)));

  return (
    <ScreenLayout
      align="left"
      headerTitle="Почта клетки"
      headerLinks={LEVEL2_LINKS}
      totalStages={4}
      eyebrow="Уровень 02 / Модули"
      title="Лаборатория"
      subtitle="Шесть этапов секреторного пути. Изучи процесс, затем воспроизведи его в лабораторной."
      footerNav
      nextDisabled={true}
      onBack={() => navigate('/level2')}
      // После всех модулей цепочка ведёт к вступлению и симуляции пути белка.
      onNext={() => navigate(nextModule ? nextModule.to : '/level2/introduction/1')}
    >
      <div className={styles.grid}>
        {level2Modules.map((module, index) => {
          const unlocked = isModuleUnlocked(Number(module.id));
          return (
            <article
              key={module.id}
              className={unlocked ? styles.card : `${styles.card} ${styles.cardLocked}`}
            >
              <p className={styles.cardEyebrow}>Модуль {module.id}</p>
              <h2 className={styles.cardTitle}>{module.title}</h2>
              <p className={styles.cardQuestion}>{module.question}</p>
              {unlocked ? (
                <Button
                  variant="teal"
                  className={styles.cardButton}
                  onClick={() => navigate(module.to)}
                >
                  {module.actionLabel}
                </Button>
              ) : (
                <>
                  <Button variant="teal" className={styles.cardButton} disabled>
                    Закрыто
                  </Button>
                  <p className={styles.cardLockedNote}>
                    Сначала пройдите модуль {level2Modules[index - 1].id}
                  </p>
                </>
              )}
            </article>
          );
        })}
      </div>
    </ScreenLayout>
  );
}
