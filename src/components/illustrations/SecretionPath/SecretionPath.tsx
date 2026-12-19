import secretionUrl from './secretion-path.png';
import styles from './SecretionPath.module.scss';

export interface SecretionPathProps {
  alt?: string;
}

/** Иллюстрация секреторного пути белка для экрана введения уровня 02
 *  (вырезана из макета «00 · Введение» уровня два). */
export function SecretionPath({
  alt = 'Секреторный путь белка: от ядра через везикулу к плазматической мембране',
}: SecretionPathProps) {
  return <img src={secretionUrl} alt={alt} className={styles.root} />;
}