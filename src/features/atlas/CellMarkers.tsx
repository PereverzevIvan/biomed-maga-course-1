import { atlasStructures } from '../../data/atlas';
import { CHIP_POSITIONS, MARKER_POSITIONS } from './markerPositions';
import styles from './CellMarkers.module.scss';

const pad = (id: number) => String(id).padStart(2, '0');

// Изображение клетки занимает центральные 72% ширины схемы (коридоры по 14%
// слева и справа под чипы); по вертикали изображение равно высоте схемы.
const IMG_LEFT = 14;
const IMG_WIDTH = 72;

/** Точка привязки органеллы на рисунке в координатах схемы (0–100). */
function anchor(id: number): { x: number; y: number } {
  const { left, top } = MARKER_POSITIONS[id];
  return {
    x: IMG_LEFT + (IMG_WIDTH * parseFloat(left)) / 100,
    y: parseFloat(top),
  };
}

export interface CellMarkersProps {
  /** Активная структура (подсвечивается). */
  activeId: number | null;
  onSelect: (id: number) => void;
  /** Подпись для aria-label (по умолчанию — название структуры). */
  ariaLabel?: (id: number) => string;
}

/** Номерные чипы 01–13 в боковых коридорах за пределами рисунка, соединённые
 *  с органеллами ломаными выносными линиями. Используются атласом и заданием. */
export function CellMarkers({ activeId, onSelect, ariaLabel }: CellMarkersProps) {
  return (
    <>
      <svg
        className={styles.lines}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {atlasStructures.map((structure) => {
          const chip = CHIP_POSITIONS[structure.id];
          const cx = parseFloat(chip.left);
          const cy = parseFloat(chip.top);
          const point = anchor(structure.id);
          const elbow = cx + (point.x - cx) * 0.45;
          return (
            <polyline
              key={structure.id}
              className={
                structure.id === activeId ? `${styles.line} ${styles.lineActive}` : styles.line
              }
              points={`${cx},${cy} ${elbow},${cy} ${point.x},${point.y}`}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>

      {atlasStructures.map((structure) => (
        <button
          key={structure.id}
          type="button"
          className={
            structure.id === activeId ? `${styles.chip} ${styles.chipActive}` : styles.chip
          }
          style={CHIP_POSITIONS[structure.id]}
          onClick={() => onSelect(structure.id)}
          aria-label={ariaLabel ? ariaLabel(structure.id) : structure.name}
          title={structure.name}
        >
          {pad(structure.id)}
        </button>
      ))}
    </>
  );
}
