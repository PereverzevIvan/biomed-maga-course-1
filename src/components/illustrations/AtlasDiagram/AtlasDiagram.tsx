import cellUrl from '../CellDiagram/cell.svg';
import styles from './AtlasDiagram.module.scss';

export interface AtlasDiagramProps {
  alt?: string;
}

/** Схема обобщённой животной клетки (Новое изображение из «Макета 1»,
 *  asset «Asset / Животная клетка»). Номерные чипы накладываются поверх
 *  отдельным слоем (CellMarkers). */
export function AtlasDiagram({ alt = 'Схема обобщённой животной клетки' }: AtlasDiagramProps) {
  return <img src={cellUrl} alt={alt} className={styles.root} />;
}