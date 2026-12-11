import cytoSchemaUrl from './cyto-schema.svg';
import styles from './CytoskeletonSchema.module.scss';

export interface CytoskeletonSchemaProps {
  alt?: string;
}

/** Карточка «Подробная схема» из макета 02c: заголовок, клетка с цитоскелетом,
 *  увеличение белковых нитей и трубочек, бирюзовый баннер.
 *  Вектор экспортирован из Figma. */
export function CytoskeletonSchema({ alt = 'Схема цитоскелета: клетка с белковыми нитями и трубочками' }: CytoskeletonSchemaProps) {
  return <img src={cytoSchemaUrl} alt={alt} className={styles.root} />;
}