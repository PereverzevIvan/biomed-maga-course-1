// Исходная схема мембраны из UI-кита с надписями-выносками.
// Координаты подписей — в системе холста 960×400 (как у частей MembraneParts).
import membraneUrl from '../MembraneIllustration/membrane.svg';
import styles from './MembraneScheme.module.scss';

interface SchemeLabel {
  text: string;
  x: number;
  y: number;
  /** Выноска [x1, y1, x2, y2] от текста к части. */
  leader?: [number, number, number, number];
}

const LABELS: SchemeLabel[] = [
  { text: 'Внеклеточная среда', x: 16, y: 32 },
  { text: 'Цитоплазма', x: 16, y: 380 },
  { text: 'Фосфолипид', x: 200, y: 55, leader: [230, 62, 232, 126] },
  { text: 'Гликопротеин', x: 350, y: 40, leader: [442, 46, 458, 55] },
  { text: 'Трансмембранный белок', x: 560, y: 45, leader: [640, 52, 650, 104] },
  { text: 'Гликолипид', x: 815, y: 55, leader: [812, 62, 798, 80] },
  { text: 'Периферический белок', x: 120, y: 385, leader: [235, 378, 225, 356] },
  { text: 'Холестерин', x: 690, y: 385, leader: [735, 378, 740, 287] },
];

export function MembraneScheme() {
  return (
    <div className={styles.root}>
      <img
        src={membraneUrl}
        alt="Схема плазматической мембраны с подписями компонентов"
        className={styles.image}
      />
      <svg className={styles.overlay} viewBox="0 0 960 400" aria-hidden="true">
        {LABELS.map((label) => (
          <g key={label.text}>
            {label.leader && (
              <line
                className={styles.leader}
                x1={label.leader[0]}
                y1={label.leader[1]}
                x2={label.leader[2]}
                y2={label.leader[3]}
              />
            )}
            <text className={styles.label} x={label.x} y={label.y}>
              {label.text}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}