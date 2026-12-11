import membraneUrl from './membrane.svg';
import styles from './MembraneIllustration.module.scss';

export interface MembraneIllustrationProps {
  alt?: string;
}

/** Схема плазматической мембраны из UI-кита макета
 *  («Asset / Плазматическая мембрана», векторный оригинал, узел 100:357):
 *  фосфолипидный бислой, транспортные и периферические белки,
 *  холестерин и углеводные цепи. Вектор экспортирован из Figma. */
export function MembraneIllustration({
  alt = 'Схема плазматической мембраны: фосфолипидный бислой с белками, холестерином и углеводными цепями',
}: MembraneIllustrationProps) {
  return <img src={membraneUrl} alt={alt} className={styles.root} />;
}