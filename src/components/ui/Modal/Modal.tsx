import { useEffect, type ReactNode } from 'react';
import styles from './Modal.module.scss';

export interface ModalProps {
  /** Заголовок окна; используется и как aria-label. */
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/** Модальное окно поверх затемнения: закрытие по Esc, клику на фон
 *  и по кнопке «Закрыть». */
export function Modal({ title, onClose, children }: ModalProps) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <button type="button" className={styles.close} onClick={onClose}>
            Закрыть
          </button>
        </div>
        <div className={styles.body}>{children}</div>
      </div>
    </div>
  );
}