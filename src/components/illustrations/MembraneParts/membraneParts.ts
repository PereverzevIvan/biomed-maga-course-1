// Части иллюстрации мембраны из UI-кита макета (узел 100:358 «Frame»).
// Иллюстрация декомпозирована на отдельные SVG (./svg/) для пошаговой сборки мембраны.
//
// Координаты (x, y, w, h) — позиция части на холсте 960×400 (viewBox membrane.svg).
// Каждый SVG содержит bounding box части плюс отступ `padding` под штрихи:
//   left = x - padding, top = y - padding,
//   width = w + 2 * padding, height = h + 2 * padding.
// Сумма всех частей в этих позициях воспроизводит полную иллюстрацию.
export interface MembranePart {
  /** Имя файла SVG без расширения. */
  id: string;
  /** Название части (как в дереве Figma). */
  label: string;
  /** Позиция и размер на холсте 960×400. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Отступ под штрихи внутри SVG. */
  padding: number;
}

export const MEMBRANE_PARTS: MembranePart[] = [
  { id: 'bg-aqueous', label: 'Водная среда (верх и низ)', x: 0.0, y: 17.0, w: 960.0, h: 366.0, padding: 4 },
  { id: 'bg-interior', label: 'Внутренность бислоя', x: 0.0, y: 140.0, w: 960.0, h: 170.0, padding: 4 },
  { id: 'phospholipids-external', label: 'Фосфолипиды · наружный слой', x: 2.5, y: 126.5, w: 955.0, h: 90.5, padding: 4 },
  { id: 'phospholipids-cytoplasmic', label: 'Фосфолипиды · цитоплазматический слой', x: 2.5, y: 233.0, w: 955.0, h: 90.5, padding: 4 },
  { id: 'cholesterol-left', label: 'Холестерин · левый', x: 314.39, y: 173.96, w: 36.74, h: 99.42, padding: 4 },
  { id: 'cholesterol-right', label: 'Холестерин · правый', x: 722.05, y: 186.13, w: 37.11, h: 99.08, padding: 4 },
  { id: 'protein-transmembrane-channel', label: 'Белок · трансмембранный канал', x: 461.0, y: 106.0, w: 81.0, h: 227.0, padding: 4 },
  { id: 'protein-peripheral-cytoplasmic-1', label: 'Белок · периферический, цитоплазма 1', x: 194.0, y: 305.0, w: 76.0, h: 49.0, padding: 4 },
  { id: 'chain-protein', label: 'Углеводная цепь · на белке (гликопротеин)', x: 453.5, y: 25.5, w: 85.0, h: 91.5, padding: 4 },
  { id: 'chain-lipid', label: 'Углеводная цепь · на липиде (гликолипид)', x: 744.5, y: 66.5, w: 64.0, h: 60.5, padding: 4 },
  { id: 'protein-transmembrane-extra', label: 'Белок · трансмембранный дополнительный', x: 612.57, y: 106.2, w: 81.0, h: 227.0, padding: 4 },
  { id: 'protein-integral', label: 'Белок · интегральный в одном слое', x: 138.79, y: 109.1, w: 40.5, h: 113.5, padding: 4 },
  { id: 'protein-peripheral-extracellular-1', label: 'Белок · периферический, внеклеточная поверхность 1', x: 266.84, y: 95.52, w: 76.0, h: 49.0, padding: 4 },
  { id: 'protein-peripheral-extracellular-2', label: 'Белок · периферический, внеклеточная поверхность 2', x: 827.15, y: 99.87, w: 68.4, h: 44.1, padding: 4 },
  { id: 'protein-peripheral-cytoplasmic-2', label: 'Белок · периферический, цитоплазма 2', x: 646.46, y: 305.1, w: 85.12, h: 54.88, padding: 4 },
  { id: 'protein-peripheral-cytoplasmic-3', label: 'Белок · периферический, цитоплазма 3', x: 817.15, y: 305.87, w: 68.4, h: 44.1, padding: 4 },
  { id: 'phospholipid', label: 'Фосфолипид (наружный слой)', x: 2.5, y: 126.5, w: 27.0, h: 90.5, padding: 4 },
];

// X-координаты слотов фосфолипидов в ряду — извлечены из градиентов
// phospholipids-external.svg и phospholipids-cytoplasmic.svg (по одному на липид).
// Пробел 461.5–534.5 зарезервирован под трансмембранный канал.
export const MEMBRANE_SLOT_X: number[] = [
  2.5, 38.5, 74.5, 110.5, 146.5, 182.5, 218.5, 254.5, 290.5, 326.5, 362.5, 398.5, 434.5,
  534.5, 567.5, 600.5, 633.5, 666.5, 699.5, 732.5, 765.5, 798.5, 831.5, 864.5, 897.5, 930.5,
];

// Тип белка: определяет, какой слот ему подходит.
export type MembraneProteinType = 'transmembrane' | 'integral' | 'outer' | 'inner';

// Белки мембраны для этапа 2 (макет «13 / Лаборатория · Белки»):
// id части в MEMBRANE_PARTS, название в каталоге деталей, тип и выноска на холсте.
// Слоты на холсте наследуют тип своей позиции, поэтому пользователь может
// поставить белок не туда — проверка подсветит несоответствие.
export interface MembraneProteinPart {
  id: string;
  label: string;
  type: MembraneProteinType;
  callout?: { text: string; side: 'top' | 'bottom' };
}

export const MEMBRANE_PROTEINS: MembraneProteinPart[] = [
  { id: 'protein-transmembrane-channel', label: 'Трансмембранный канал', type: 'transmembrane', callout: { text: 'Трансмембранный белок', side: 'top' } },
  { id: 'protein-transmembrane-extra', label: 'Трансмембранный дополнительный', type: 'transmembrane' },
  { id: 'protein-integral', label: 'Интегральный белок', type: 'integral' },
  { id: 'protein-peripheral-extracellular-1', label: 'Периферический · наружный 1', type: 'outer', callout: { text: 'Периферический белок', side: 'top' } },
  { id: 'protein-peripheral-extracellular-2', label: 'Периферический · наружный 2', type: 'outer' },
  { id: 'protein-peripheral-cytoplasmic-1', label: 'Периферический · цитоплазма 1', type: 'inner' },
  { id: 'protein-peripheral-cytoplasmic-2', label: 'Периферический · цитоплазма 2', type: 'inner', callout: { text: 'Периферический белок', side: 'bottom' } },
  { id: 'protein-peripheral-cytoplasmic-3', label: 'Периферический · цитоплазма 3', type: 'inner' },
];

// Молекулы холестерина для этапа 3 (макет «14 / Лаборатория · Холестерин»):
// встраиваются между фосфолипидами, id части — в MEMBRANE_PARTS.
export const MEMBRANE_CHOLESTEROL_IDS = ['cholesterol-left', 'cholesterol-right'] as const;

// Углеводные цепи для этапа 4 (макет «15 / Лаборатория · Углеводные цепи»):
// цепь на белке (гликопротеин) и цепь на липиде (гликолипид).
export const MEMBRANE_CHAINS_IDS = ['chain-protein', 'chain-lipid'] as const;

// Выноска на холсте для размещённой цепи (макет 15).
export const CHAIN_CALLOUTS: Record<string, string> = {
  'chain-protein': 'Гликопротеин',
  'chain-lipid': 'Гликолипид',
};

export const partById = (id: string): MembranePart => {
  const part = MEMBRANE_PARTS.find((entry) => entry.id === id);
  if (!part) throw new Error(`Неизвестная часть мембраны: ${id}`);
  return part;
};

// Геометрия рядов бислоя на холсте 960×400.
export const BILAYER_GEOMETRY = {
  /** Верх наружного ряда (головка вверх). */
  outerTop: 126.5,
  /** Верх цитоплазматического ряда (головка вниз). */
  innerTop: 233,
  partW: 27,
  partH: 90.5,
  padding: 4,
} as const;
