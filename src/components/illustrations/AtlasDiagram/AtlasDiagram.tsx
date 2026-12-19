import atlasUrl from './atlas.png';
import styles from './AtlasDiagram.module.scss';

export interface AtlasDiagramProps {
  alt?: string;
}

/** Схема клетки из макета «03 / Атлас клетки»: иллюстрация, чипы с номерами
 *  и выносные линии к структурам. Вектор экспортирован из Figma (узел 100:907). */
export function AtlasDiagram({ alt = 'Схема обобщённой животной клетки с маркерами структур' }: AtlasDiagramProps) {
  return <img src={atlasUrl} alt={alt} className={styles.root} />;
}