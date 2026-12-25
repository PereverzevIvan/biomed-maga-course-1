import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { AtlasDiagram } from '../../components/illustrations/AtlasDiagram/AtlasDiagram';
import { atlasStructures } from '../../data/atlas';
import { CellMarkers } from './CellMarkers';
import { useScreenNav } from '../../app/navigation';
import { useProgress } from '../progress/progressStore';
import styles from './AtlasScreen.module.scss';

const pad = (id: number) => String(id).padStart(2, '0');

/** Экран «03 / Атлас клетки»: схема с маркерами 01–13 и выносными линиями
 *  (вшиты в SVG) и навигатор структур. */
export function AtlasScreen() {
  const navigate = useNavigate();
  const { goNext } = useScreenNav();
  const { completeStage } = useProgress();
  const [selectedId, setSelectedId] = useState<number>(3);

  const selected = atlasStructures.find((structure) => structure.id === selectedId);

  // Этап 2 считается пройденным, когда пользователь побывал на странице атласа.
  useEffect(() => {
    completeStage(2);
  }, [completeStage]);

  return (
    <ScreenLayout
      eyebrow="02 / Атлас клетки"
      title="Исследуй клетку изнутри"
      subtitle="Выбери структуру справа, чтобы узнать её основную функцию."
      activeStages={2}
      stepLabel="Шаг 2 из 5 · Просмотр атласа"
      nextLabel="К заданию"
      backLabel="К конспекту"
      onBack={() => navigate('/learning', { state: { view: 'notes' } })}
      onNext={() => {
        goNext?.();
      }}
    >
      <div className={styles.body}>
        <div className={styles.diagramColumn}>
          <div className={styles.diagramWrap}>
            <AtlasDiagram />
            <CellMarkers activeId={selectedId} onSelect={setSelectedId} />
          </div>
          <p className={styles.caption}>
            Учебная схема: положение и размеры структур условны. Цитоплазма — не только светлая
            жидкость на рисунке: в неё входят цитозоль и органеллы вне ядра.
          </p>
        </div>

        <div className={styles.sideColumn}>
          <div className={styles.navigator}>
            {atlasStructures.map((structure) => (
              <button
                key={structure.id}
                type="button"
                className={
                  structure.id === selectedId
                    ? `${styles.navItem} ${styles.navItemSelected}`
                    : styles.navItem
                }
                onClick={() => setSelectedId(structure.id)}
              >
                <span className={styles.navNumber}>{pad(structure.id)}</span>
                {structure.name}
              </button>
            ))}
          </div>

          <div className={styles.detail}>
            {selected ? (
              <>
                <h2 className={styles.detailTitle}>
                  {pad(selected.id)} {selected.name}
                </h2>
                <p className={styles.detailText}>{selected.func}</p>
              </>
            ) : (
              <p className={styles.detailText}>
                Нажимай на названия, чтобы изучить все 13 структур.
              </p>
            )}
          </div>
        </div>
      </div>
    </ScreenLayout>
  );
}