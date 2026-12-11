import type { ReactNode } from 'react';
import styles from './Button.module.scss';

export type ButtonVariant = 'primary' | 'teal' | 'outline';

export interface ButtonProps {
  variant?: ButtonVariant;
  disabled?: boolean;
  onClick?: () => void;
  /** Дополнительные классы (например, ширина на всю колонку). */
  className?: string;
  children: ReactNode;
}

/** Кнопка из UI-кита (макет → «UI-kit / Жизнь клетки» → Button / Primary states).
 *  Состояния: Default / Hover / Pressed / Focus / Disabled. */
export function Button({ variant = 'primary', disabled, onClick, className, children }: ButtonProps) {
  const classes = [styles.root, styles[variant], disabled ? styles.disabled : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <button type="button" className={classes} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}