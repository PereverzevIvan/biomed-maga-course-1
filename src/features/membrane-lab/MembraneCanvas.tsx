// Модель мембраны для этапов 2–5: бислой из частей MembraneParts
// и добавляемые компоненты (белки, холестерин, углеводные цепи).
import { MembraneBackdrop } from '../../components/illustrations/MembraneParts/MembraneBackdrop';
import { BilayerLipids } from '../../components/illustrations/MembraneParts/BilayerLipids';
import { MEMBRANE_PROTEINS, partById } from '../../components/illustrations/MembraneParts/membraneParts';
import { PROTEIN_URLS } from '../../components/illustrations/MembraneParts/proteinAssets';
import styles from './MembraneCanvas.module.scss';

export interface MembraneCanvasProps {
  /** Текущий этап лабораторной (1–5). */
  stage: number;
  /** Ориентация головки по слотам наружного / цитоплазматического ряда. */
  outerHeadUp: boolean[];
  innerHeadUp: boolean[];
  /** Размещённые белки / холестерин / углеводные цепи. */
  proteins: boolean[];
  /** Выбранная в каталоге деталь этапа 2 — её слот подсвечивается. */
  selectedProtein: number | null;
  cholesterol: boolean[];
  chains: boolean[];
  onPlace: (kind: 'protein' | 'cholesterol' | 'chain', index: number) => void;
}

const CHOLESTEROL_X = [120, 320, 620, 840];
const CHAIN_X = [260, 560, 820];

export function MembraneCanvas({
  stage,
  outerHeadUp,
  innerHeadUp,
  proteins,
  selectedProtein,
  cholesterol,
  chains,
  onPlace,
}: MembraneCanvasProps) {
  return (
    <svg className={styles.canvas} viewBox="0 0 960 400" role="img" aria-label="Модель мембраны">
      <MembraneBackdrop />
      <BilayerLipids outerHeadUp={outerHeadUp} innerHeadUp={innerHeadUp} />

      {MEMBRANE_PROTEINS.map((protein, index) => {
        const part = partById(protein.id);
        const x = part.x - part.padding;
        const y = part.y - part.padding;
        const w = part.w + part.padding * 2;
        const h = part.h + part.padding * 2;

        if (proteins[index]) {
          return (
            <g key={protein.id}>
              <image href={PROTEIN_URLS[protein.id]} x={x} y={y} width={w} height={h} />
              {protein.callout && (
                <text
                  className={styles.callout}
                  x={part.x + part.w / 2}
                  y={protein.callout.side === 'top' ? part.y - 10 : part.y + part.h + 20}
                  textAnchor="middle"
                >
                  {protein.callout.text}
                </text>
              )}
            </g>
          );
        }
        if (stage !== 2) return null;
        return (
          <rect
            key={protein.id}
            className={selectedProtein === index ? `${styles.slot} ${styles.slotActive}` : styles.slot}
            x={x}
            y={y}
            width={w}
            height={h}
            rx={10}
            onClick={() => onPlace('protein', index)}
          />
        );
      })}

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