import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { AtlasDiagram } from '../../components/illustrations/AtlasDiagram/AtlasDiagram';
import { atlasStructures } from '../../data/atlas';
import { MARKER_POSITIONS } from './markerPositions';
import { useScreenNav } from '../../app/navigation';
import { useProgress } from '../progress/progressStore';
import styles from './AtlasScreen.module.scss';

const pad = (id: number) => String(id).padStart(2, '0');

/** Экран «03 / Атлас клетки»: схема с маркерами 01–12 и выносными линиями
 *  (вшиты в SVG) и навигатор структур. */
export function AtlasScreen() {
  const navigate = useNavigate();
  const { goNext } = useScreenNav();
  const { completeStage } = useProgress();
  const [selectedId, setSelectedId] = useState<number>(3);

  const selected = atlasStructures.find((structure) => structure.id === selectedId);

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
        completeStage(2);
        goNext?.();
      }}
    >
      <div className={styles.body}>
        <div className={styles.diagramColumn}>
          <div className={styles.diagramWrap}>
            <AtlasDiagram />

            {atlasStructures.map((structure) => (
              <button
                key={structure.id}
                type="button"
                className={
                  structure.id === selectedId
                    ? `${styles.markerHot} ${styles.markerHotSelected}`
                    : styles.markerHot
                }
                style={MARKER_POSITIONS[structure.id]}
                onClick={() => setSelectedId(structure.id)}
                aria-label={structure.name}
                title={structure.name}
              />
            ))}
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
                Выбери одну из 12 структур. Позиция 13 показывает перенос белка.
              </p>
            )}
          </div>
        </div>
      </div>
    </ScreenLayout>
  );
}