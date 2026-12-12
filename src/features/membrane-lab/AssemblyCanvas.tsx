// Экран «10 / Лаборатория · Начало»: сборка бислоя из детали phospholipid.svg.
// Пустой слой — пунктирный слот «+ Добавить … слой»; установленные липиды
// кликабельны (переворот по одному); при проверке ошибочные липиды
// объединяются в участки с красной рамкой (как в макете «12 / Ошибка»).
import { MembraneBackdrop } from '../../components/illustrations/MembraneParts/MembraneBackdrop';
import { BilayerLipids, type LipidLayer } from '../../components/illustrations/MembraneParts/BilayerLipids';
import { BILAYER_GEOMETRY as G, MEMBRANE_SLOT_X } from '../../components/illustrations/MembraneParts/membraneParts';
import styles from './AssemblyCanvas.module.scss';

interface AssemblyCanvasProps {
  outerHeadUp: boolean[] | null;
  innerHeadUp: boolean[] | null;
  /** Ключи неверно ориентированных липидов: outer — 0..25, inner — 100..125. */
  wrongKeys: Set<number>;
  onAddLayer: (layer: LipidLayer) => void;
  onFlip: (layer: LipidLayer, index: number) => void;
}

const LAYERS: LipidLayer[] = ['outer', 'inner'];

const SLOT_LABEL: Record<LipidLayer, string> = {
  outer: '+ Добавить наружный слой',
  inner: '+ Добавить внутренний слой',
};

/** Соседние неверные липиды слоя собираются в «участки» (макет 12). */
function wrongGroups(wrongKeys: Set<number>, layer: LipidLayer): number[][] {
  const offset = layer === 'outer' ? 0 : 100;
  const groups: number[][] = [];
  MEMBRANE_SLOT_X.forEach((_, index) => {
    if (!wrongKeys.has(offset + index)) return;
    const last = groups[groups.length - 1];
    if (last && index === last[last.length - 1] + 1) last.push(index);
    else groups.push([index]);
  });
  return groups;
}

export function AssemblyCanvas({
  outerHeadUp,
  innerHeadUp,
  wrongKeys,
  onAddLayer,
  onFlip,
}: AssemblyCanvasProps) {
  return (
    <svg className={styles.canvas} viewBox="0 0 960 400" role="img" aria-label="Сборка фосфолипидного бислоя">
      <MembraneBackdrop />

      {LAYERS.map((layer) => {
        const headUp = layer === 'outer' ? outerHeadUp : innerHeadUp;
        if (headUp !== null) return null;
        const top = (layer === 'outer' ? G.outerTop : G.innerTop) - G.padding;
        return (
          <g key={layer} className={styles.slotGroup} onClick={() => onAddLayer(layer)}>
            <rect
              className={styles.slot}
              x={24}
              y={top - 4}
              width={912}
              height={G.partH + G.padding * 2 + 8}
              rx={10}
            />
            <text className={styles.slotLabel} x={480} y={top + G.partH / 2 + 5} textAnchor="middle">
              {SLOT_LABEL[layer]}
            </text>
          </g>
        );
      })}

      <BilayerLipids outerHeadUp={outerHeadUp} innerHeadUp={innerHeadUp} onFlip={onFlip} />

      {LAYERS.map((layer) =>
        wrongGroups(wrongKeys, layer).map((group, groupIndex) => {
          const top = layer === 'outer' ? G.outerTop : G.innerTop;
          const x1 = MEMBRANE_SLOT_X[group[0]] - 8;
          const x2 = MEMBRANE_SLOT_X[group[group.length - 1]] + G.partW + 8;
          const labelY = layer === 'outer' ? top - 16 : top + G.partH + 26;
          return (
            <g key={`${layer}-${groupIndex}`}>
              <rect
                className={styles.errorRect}
                x={x1}
                y={top - 8}
                width={x2 - x1}
                height={G.partH + 16}
                rx={10}
              />
              {groupIndex === 0 && (
                <text className={styles.errorLabel} x={(x1 + x2) / 2} y={labelY} textAnchor="middle">
                  Головки оказались внутри
                </text>
              )}
            </g>
          );
        }),
      )}
    </svg>
  );
}