import membraneUrl from './membrane.svg';
import styles from './MembraneDiagram.module.scss';

export interface MembraneDiagramProps {
  alt?: string;
}

/** Схема фосфолипидного бислоя с белками и углеводными цепями.
 *  Вектор экспортирован из Figma (asset «Иллюстрация / Мембрана»). */
export function MembraneDiagram({ alt = 'Схема фосфолипидного бислоя' }: MembraneDiagramProps) {
  return <img src={membraneUrl} alt={alt} className={styles.root} />;
}