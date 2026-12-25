// Модель мембраны для этапов 2–5: бислой из частей MembraneParts
// и добавляемые компоненты (белки, холестерин, углеводные цепи).
import { MembraneBackdrop } from '../../components/illustrations/MembraneParts/MembraneBackdrop';
import { BilayerLipids } from '../../components/illustrations/MembraneParts/BilayerLipids';
import {
  CHAIN_CALLOUTS,
  MEMBRANE_CHAINS_IDS,
  MEMBRANE_CHOLESTEROL_IDS,
  MEMBRANE_PROTEINS,
  partById,
} from '../../components/illustrations/MembraneParts/membraneParts';
import { PROTEIN_URLS } from '../../components/illustrations/MembraneParts/proteinAssets';
import { CHOLESTEROL_URLS } from '../../components/illustrations/MembraneParts/cholesterolAssets';
import { CHAIN_URLS } from '../../components/illustrations/MembraneParts/chainAssets';
import styles from './MembraneCanvas.module.scss';

export interface MembraneCanvasProps {
  /** Текущий этап лабораторной (1–5). */
  stage: number;
  /** Ориентация головки по слотам наружного / цитоплазматического ряда. */
  outerHeadUp: boolean[];
  innerHeadUp: boolean[];
  /** Слоты этапа 2: индекс белка из каталога или null (слот пуст). */
  placedProteins: (number | null)[];
  /** Слоты с белком не того типа — подсвечиваются при проверке. */
  wrongProteinSlots: Set<number>;
  /** Выбранная в каталоге деталь этапа 2 — её слот подсвечивается. */
  selectedProtein: number | null;
  /** Разрешено ли взаимодействие с установленными белками (только этап 2 до проверки). */
  proteinsInteractive: boolean;
  /** Размещённый холестерин / углеводные цепи. */
  cholesterol: boolean[];
  selectedCholesterol: number | null;
  chains: boolean[];
  selectedChain: number | null;
  onPlaceProtein: (slot: number) => void;
  onRemoveProtein: (slot: number) => void;
  onPlace: (kind: 'cholesterol' | 'chain', index: number) => void;
}

export function MembraneCanvas({
  stage,
  outerHeadUp,
  innerHeadUp,
  placedProteins,
  wrongProteinSlots,
  selectedProtein,
  proteinsInteractive,
  cholesterol,
  selectedCholesterol,
  chains,
  selectedChain,
  onPlaceProtein,
  onRemoveProtein,
  onPlace,
}: MembraneCanvasProps) {
  return (
    <svg className={styles.canvas} viewBox="0 0 960 400" role="img" aria-label="Модель мембраны">
      <MembraneBackdrop />
      <BilayerLipids outerHeadUp={outerHeadUp} innerHeadUp={innerHeadUp} />

      {MEMBRANE_PROTEINS.map((slotPart, slot) => {
        const part = partById(slotPart.id);
        const x = part.x - part.padding;
        const y = part.y - part.padding;
        const w = part.w + part.padding * 2;
        const h = part.h + part.padding * 2;

        const placedIndex = placedProteins[slot];
        if (placedIndex !== null) {
          const placed = MEMBRANE_PROTEINS[placedIndex];
          const wrong = wrongProteinSlots.has(slot);
          return (
            <g
              key={slotPart.id}
              className={proteinsInteractive ? styles.placedClickable : undefined}
              onClick={proteinsInteractive ? () => onRemoveProtein(slot) : undefined}
            >
              <image href={PROTEIN_URLS[placed.id]} x={x} y={y} width={w} height={h} />
              {wrong && <rect className={styles.slotError} x={x - 4} y={y - 4} width={w + 8} height={h + 8} rx={10} />}
              {slotPart.callout && (
                <text
                  className={styles.callout}
                  x={part.x + part.w / 2}
                  y={slotPart.callout.side === 'top' ? part.y - 10 : part.y + part.h + 20}
                  textAnchor="middle"
                >
                  {slotPart.callout.text}
                </text>
              )}
            </g>
          );
        }
        if (stage !== 2) return null;
        return (
          <rect
            key={slotPart.id}
            className={selectedProtein === slot ? `${styles.slot} ${styles.slotActive}` : styles.slot}
            x={x}
            y={y}
            width={w}
            height={h}
            rx={10}
            onClick={() => onPlaceProtein(slot)}
          />
        );
      })}

      {MEMBRANE_CHOLESTEROL_IDS.map((id, index) => {
        const part = partById(id);
        const x = part.x - part.padding;
        const y = part.y - part.padding;
        const w = part.w + part.padding * 2;
        const h = part.h + part.padding * 2;

        if (cholesterol[index]) {
          return <image key={id} href={CHOLESTEROL_URLS[id]} x={x} y={y} width={w} height={h} />;
        }
        if (stage !== 3) return null;
        return (
          <rect
            key={id}
            className={selectedCholesterol === index ? `${styles.slot} ${styles.slotActive}` : styles.slot}
            x={x}
            y={y}
            width={w}
            height={h}
            rx={8}
            onClick={() => onPlace('cholesterol', index)}
          />
        );
      })}

      {MEMBRANE_CHAINS_IDS.map((id, index) => {
        const part = partById(id);
        const x = part.x - part.padding;
        const y = part.y - part.padding;
        const w = part.w + part.padding * 2;
        const h = part.h + part.padding * 2;

        if (chains[index]) {
          return (
            <g key={id}>
              <image href={CHAIN_URLS[id]} x={x} y={y} width={w} height={h} />
              <text className={styles.callout} x={part.x + part.w / 2} y={part.y - 10} textAnchor="middle">
                {CHAIN_CALLOUTS[id]}
              </text>
            </g>
          );
        }
        if (stage !== 4) return null;
        return (
          <rect
            key={id}
            className={selectedChain === index ? `${styles.slot} ${styles.slotActive}` : styles.slot}
            x={x}
            y={y}
            width={w}
            height={h}
            rx={8}
            onClick={() => onPlace('chain', index)}
          />
        );
      })}
    </svg>
  );
}