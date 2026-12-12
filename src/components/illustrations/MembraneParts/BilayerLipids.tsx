// Ряды фосфолипидного бислоя, собранные из детали phospholipid.svg.
// Деталь рендерится как <image>: id градиентов (paint0_linear_0_1) не коллидируют
// между инстансами, а userSpaceOnUse-градиенты не съезжают при переносе части.
import phospholipidUrl from './svg/phospholipid.svg';
import { BILAYER_GEOMETRY as G, MEMBRANE_SLOT_X } from './membraneParts';
import styles from './MembraneParts.module.scss';

export type LipidLayer = 'outer' | 'inner';

interface BilayerLipidsProps {
  /** Ориентация головки по слотам; null — слой ещё не добавлен. */
  outerHeadUp: boolean[] | null;
  innerHeadUp: boolean[] | null;
  /** Клик по фосфолипиду переворачивает его (этап 1 сборки). */
  onFlip?: (layer: LipidLayer, index: number) => void;
}

const rowTop = (layer: LipidLayer) => (layer === 'outer' ? G.outerTop : G.innerTop);
const rowCenter = (layer: LipidLayer) => rowTop(layer) + G.partH / 2;

export function BilayerLipids({ outerHeadUp, innerHeadUp, onFlip }: BilayerLipidsProps) {
  const rows: Array<[LipidLayer, boolean[] | null]> = [
    ['outer', outerHeadUp],
    ['inner', innerHeadUp],
  ];

  return (
    <>
      {rows.map(([layer, headUp]) =>
        headUp === null ? null : (
          <g key={layer}>
            {headUp.map((up, index) => (
              <image
                key={index}
                href={phospholipidUrl}
                x={MEMBRANE_SLOT_X[index] - G.padding}
                y={rowTop(layer) - G.padding}
                width={G.partW + G.padding * 2}
                height={G.partH + G.padding * 2}
                // Деталь нарисована головкой вверх; «головка вниз» —
                // вертикальное отражение вокруг центра ряда.
                transform={up ? undefined : `translate(0 ${2 * rowCenter(layer)}) scale(1 -1)`}
                className={onFlip ? styles.lipidClickable : undefined}
                onClick={onFlip ? () => onFlip(layer, index) : undefined}
              />
            ))}
          </g>
        ),
      )}
    </>
  );
}