import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../../components/layout/ScreenLayout/ScreenLayout';
import { Button } from '../../../components/ui/Button/Button';
import { LEVEL2_LINKS } from '../level2Header';
import { level2Modules } from './modulesData';
import styles from './ModulesScreen.module.scss';

/** Экран «01 · Оглавление» уровня 02: хаб лабораторной с шестью модулями
 *  секреторного пути. Выбор модуля открывает его лабораторную. */
export function ModulesScreen() {
  const navigate = useNavigate();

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
      onBack={() => navigate('/level2')}
      onNext={() => navigate('/level2/module/1')}
    >
      <div className={styles.grid}>
        {level2Modules.map((module) => (
          <article key={module.id} className={styles.card}>
            <p className={styles.cardEyebrow}>Модуль {module.id}</p>
            <h2 className={styles.cardTitle}>{module.title}</h2>
            <p className={styles.cardQuestion}>{module.question}</p>
            <Button
              variant="teal"
              className={styles.cardButton}
              onClick={() => navigate(module.to)}
            >
              {module.actionLabel}
            </Button>
          </article>
        ))}
      </div>
    </ScreenLayout>
  );
}
