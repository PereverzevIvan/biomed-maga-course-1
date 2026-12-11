import erSchemaUrl from './er-schema.svg';
import styles from './ErSchema.module.scss';

export interface ErSchemaProps {
  alt?: string;
}

/** Карточка «Подробная схема» из макета 02a: заголовок, схема ЭПС
 *  с выносками и бирюзовый баннер. Вектор экспортирован из Figma
 *  (текст переведён в кривые). */
export function ErSchema({ alt = 'Схема ЭПС: ядро, цистерны, гладкая и шероховатая ЭПС' }: ErSchemaProps) {
  return <img src={erSchemaUrl} alt={alt} className={styles.root} />;
}