import mitoSchemaUrl from './mito-schema.svg';
import styles from './MitochondriaSchema.module.scss';

export interface MitochondriaSchemaProps {
  alt?: string;
}

/** Карточка «Подробная схема» из макета 02b: заголовок, схема митохондрии
 *  с выносками и бирюзовый баннер. Вектор экспортирован из Figma. */
export function MitochondriaSchema({ alt = 'Схема митохондрии: наружная и внутренняя мембраны, кристы' }: MitochondriaSchemaProps) {
  return <img src={mitoSchemaUrl} alt={alt} className={styles.root} />;
}