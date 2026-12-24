import cellUrl from './cell.svg';
import styles from './CellDiagram.module.scss';

export interface CellDiagramProps {
  alt?: string;
}

/** Научная схема обобщённой животной клетки.
 *  Вектор экспортирован из Figma (Макет 1, asset «Asset / Животная клетка»). */
export function CellDiagram({ alt = 'Учебная схема обобщённой животной клетки' }: CellDiagramProps) {
  return <img src={cellUrl} alt={alt} className={styles.root} />;
}