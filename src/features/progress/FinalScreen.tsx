import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { Button } from '../../components/ui/Button/Button';
import { useScreenNav } from '../../app/navigation';
import styles from './FinalScreen.module.scss';

/** Экран «21 / Финал»: завершение уровня и самопроверка. */
export function FinalScreen() {
  const navigate = useNavigate();
  const { goBack } = useScreenNav();

  return (
    <ScreenLayout
      eyebrow="ИССЛЕДОВАНИЕ ЗАВЕРШЕНО / УРОВЕНЬ 01"
      activeStages={5}
      stepLabel="Обобщённая животная клетка · Конец уровня"
      nextLabel="На старт"
      onBack={goBack}
      onNext={() => navigate('/')}
    >
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <h1 className={styles.heroTitle}>Задания завершены</h1>
          <p className={styles.heroCaption}>
            Названия и функции 12 структур сопоставлены. Модель плазматической мембраны собрана.
          </p>
          <div className={styles.heroActions}>
            <Button onClick={() => navigate('/atlas')}>Открыть атлас</Button>
            <Button variant="outline" className={styles.heroSecondary} onClick={() => navigate('/results')}>
              Мой результат
            </Button>
          </div>
        </div>

        <div className={styles.levelCard}>
          <span className={styles.levelCheck} aria-hidden="true">
            ✓
          </span>
          <p className={styles.levelTitle}>УРОВЕНЬ 01 ЗАВЕРШЁН</p>
          <p className={styles.levelCaption}>Уровень 01 завершён</p>
        </div>
      </div>

      <div className={styles.selfCheck}>
        <h2 className={styles.selfTitle}>Самопроверка</h2>
        <p className={styles.selfText}>Объясните хотя бы три выбранные функции своими словами.</p>
        <p className={styles.selfHint}>Материал для повторения — в конспекте и атласе.</p>
      </div>
    </ScreenLayout>
  );
}