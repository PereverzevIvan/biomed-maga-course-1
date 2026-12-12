// Фон холста мембраны: водная среда (верх и низ) и внутренность бислоя.
// Части подключаются как <image> — каждый SVG-файл остаётся изолированным
// документом со своими id градиентов.
import bgAqueousUrl from './svg/bg-aqueous.svg';
import bgInteriorUrl from './svg/bg-interior.svg';
import styles from './MembraneParts.module.scss';

interface MembraneBackdropProps {
  /** Подпись нижней зоны; по указанию дизайнера — «Цитоплазма», без «воды». */
  bottomLabel?: string;
}

export function MembraneBackdrop({ bottomLabel = 'Цитоплазма' }: MembraneBackdropProps) {
  return (
    <>
      <image href={bgAqueousUrl} x={-4} y={13} width={968} height={374} />
      <image href={bgInteriorUrl} x={-4} y={136} width={968} height={178} />
      <text className={styles.zoneLabel} x={16} y={32}>
        Внеклеточная среда
      </text>
      <text className={styles.zoneLabel} x={16} y={380}>
        {bottomLabel}
      </text>
    </>
  );
}