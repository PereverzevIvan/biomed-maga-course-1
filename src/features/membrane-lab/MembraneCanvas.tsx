import styles from './MembraneCanvas.module.scss';

export const LIPIDS_PER_ROW = 14;

export interface MembraneCanvasProps {
  /** Текущий этап лабораторной (1–5). */
  stage: number;
  /** Перевёрнутые фосфолипиды верхнего / нижнего ряда. */
  topFlipped: boolean[];
  bottomFlipped: boolean[];
  /** Размещённые белки / холестерин / углеводные цепи. */
  proteins: boolean[];
  cholesterol: boolean[];
  chains: boolean[];
  /** Ключи фосфолипидов с ошибкой ориентации (row * 100 + index). */
  errorKeys: Set<number>;
  onFlip: (row: 0 | 1, index: number) => void;
  onPlace: (kind: 'protein' | 'cholesterol' | 'chain', index: number) => void;
}

const PROTEIN_X = [180, 480, 760];
const CHOLESTEROL_X = [120, 320, 620, 840];
const CHAIN_X = [260, 560, 820];

const lipidX = (index: number) => 40 + index * 66;

interface LipidProps {
  x: number;
  headUp: boolean;
  error: boolean;
  clickable: boolean;
  onClick: () => void;
}

/** Один фосфолипид: гидрофильная головка и два гидрофобных хвоста. */
function Lipid({ x, headUp, error, clickable, onClick }: LipidProps) {
  const headY = headUp ? 150 : 250;
  const dir = headUp ? 1 : -1;
  const tail = (offset: number) =>
    `M${x + offset} ${headY + dir * 10} l${-offset / 3} ${dir * 12} l${offset / 1.5} ${dir * 12} l${-offset / 3} ${dir * 12} l${offset / 1.5} ${dir * 10}`;

  return (
    <g
      className={clickable ? styles.lipidClickable : styles.lipid}
      onClick={clickable ? onClick : undefined}
    >
      {error && <circle className={styles.errorRing} cx={x} cy={200} r={17} />}
      <path className={styles.tail} d={tail(-3)} />
      <path className={styles.tail} d={tail(3)} />
      <circle className={styles.head} cx={x} cy={headY} r={9} />
    </g>
  );
}

/** Интерактивная модель мембраны: зоны, бислой и добавляемые компоненты. */
export function MembraneCanvas({
  stage,
  topFlipped,
  bottomFlipped,
  proteins,
  cholesterol,
  chains,
  errorKeys,
  onFlip,
  onPlace,
}: MembraneCanvasProps) {
  return (
    <svg className={styles.canvas} viewBox="0 0 960 400" role="img" aria-label="Модель мембраны">
      <rect className={styles.hydrophobicBand} x={0} y={140} width={960} height={120} />

      <text className={styles.zoneLabel} x={16} y={28}>
        Внеклеточная среда
      </text>
      <text className={styles.zoneLabel} x={16} y={392}>
        Внутриклеточная среда
      </text>
      <text className={styles.zoneLabel} x={16} y={204}>
        Гидрофобная область
      </text>

      {topFlipped.map((flipped, index) => (
        <Lipid
          key={`t${index}`}
          x={lipidX(index)}
          headUp={!flipped}
          error={errorKeys.has(index)}
          clickable={stage === 1}
          onClick={() => onFlip(0, index)}
        />
      ))}
      {bottomFlipped.map((flipped, index) => (
        <Lipid
          key={`b${index}`}
          x={lipidX(index)}
          headUp={flipped}
          error={errorKeys.has(100 + index)}
          clickable={stage === 1}
          onClick={() => onFlip(1, index)}
        />
      ))}

      {PROTEIN_X.map((x, index) =>
        proteins[index] ? (
          <rect key={`p${index}`} className={styles.protein} x={x - 13} y={118} width={26} height={164} rx={13} />
        ) : stage === 2 ? (
          <rect
            key={`p${index}`}
            className={styles.slot}
            x={x - 13}
            y={118}
            width={26}
            height={164}
            rx={13}
            onClick={() => onPlace('protein', index)}
          />
        ) : null,
      )}

      {CHOLESTEROL_X.map((x, index) =>
        cholesterol[index] ? (
          <rect key={`c${index}`} className={styles.cholesterol} x={x - 5} y={170} width={10} height={60} rx={5} />
        ) : stage === 3 ? (
          <rect
            key={`c${index}`}
            className={styles.slot}
            x={x - 5}
            y={170}
            width={10}
            height={60}
            rx={5}
            onClick={() => onPlace('cholesterol', index)}
          />
        ) : null,
      )}

      {CHAIN_X.map((x, index) =>
        chains[index] ? (
          <g key={`g${index}`} className={styles.chain}>
            <path d={`M${x} 140 V104 M${x} 116 l-11 -13 M${x} 110 l11 -13`} />
            <circle cx={x} cy={100} r={4} />
            <circle cx={x - 13} cy={99} r={4} />
            <circle cx={x + 13} cy={93} r={4} />
          </g>
        ) : stage === 4 ? (
          <g key={`g${index}`} className={styles.slot} onClick={() => onPlace('chain', index)}>
            <circle cx={x} cy={110} r={16} />
          </g>
        ) : null,
      )}
    </svg>
  );
}