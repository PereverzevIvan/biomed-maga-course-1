import erSchemaUrl from './er-schema.png';
import styles from './ErSchema.module.scss';

export interface ErSchemaProps {
  alt?: string;
}

/** Карточка «Подробная схема» из макета 02a: заголовок, схема ЭПР
 *  с выносками и бирюзовый баннер. Вектор экспортирован из Figma
 *  (текст переведён в кривые). */
export function ErSchema({ alt = 'Схема ЭПР: ядро, цистерны, гладкий и шероховатый ЭПР' }: ErSchemaProps) {
  return <img src={erSchemaUrl} alt={alt} className={styles.root} />;
}