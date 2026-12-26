import type { ReactNode } from 'react';
import { Header, type HeaderLink } from '../Header/Header';
import { FooterNav } from '../FooterNav/FooterNav';
import styles from './ScreenLayout.module.scss';

export interface ScreenLayoutProps {
  /** Надзаголовок, например «02 / АТЛАС КЛЕТКИ». */
  eyebrow?: string;
  /** Заголовок шапки (по умолчанию — уровень 01). */
  headerTitle?: string;
  /** Ссылки шапки (по умолчанию — уровень 01). */
  headerLinks?: HeaderLink[];
  /** Показывать точки-индикаторы этапов в шапке. */
  showStages?: boolean;
  /** Заголовок экрана. */
  title?: string;
  /** Подзаголовок под заголовком. */
  subtitle?: string;
  /** Количество активных этапов в шапке (0–4). */
  activeStages?: number;
  /** Общее число точек-индикаторов в шапке (уровень 01 — 5, уровень 02 — 4). */
  totalStages?: number;
  /** Подпись шага в нижней навигации; без неё навигация не рендерится. */
  stepLabel?: string;
  /** Рендерить нижнюю навигацию («← Назад» / «Продолжить →») без подписи шага. */
  footerNav?: boolean;
  /** Выравнивание заголовка экрана (по центру, слева — экраны уровня 02). */
  align?: 'center' | 'left';
  /** Текст кнопки «Назад» (по умолчанию «Назад»). */
  backLabel?: string;
  nextLabel?: string;
  onBack?: () => void;
  onNext?: () => void;
  nextDisabled?: boolean;
  /** Подпись в нижней строке без кнопок (экран «00 / Старт»). */
  footerNote?: string;
  children?: ReactNode;
}

/** Каркас экрана: шапка + кремовая карточка с рабочей областью
 *  и нижней навигацией (макет: 1440×960 на тёмном фоне). */
export function ScreenLayout({
  eyebrow,
  headerTitle,
  headerLinks,
  showStages,
  title,
  subtitle,
  activeStages,
  totalStages,
  stepLabel,
  footerNav,
  align = 'center',
  backLabel,
  nextLabel,
  onBack,
  onNext,
  nextDisabled,
  footerNote,
  children,
}: ScreenLayoutProps) {
  return (
    <div className={styles.screen}>
      <Header
        activeStages={activeStages}
        totalStages={totalStages}
        title={headerTitle}
        links={headerLinks}
        showStages={showStages}
      />

      <div className={styles.card}>
        <main className={[styles.content, align === 'left' ? styles.contentLeft : ''].filter(Boolean).join(' ')}>
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
          {title && <h1 className={styles.title}>{title}</h1>}
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          {children}
        </main>

        {stepLabel || footerNav ? (
          <FooterNav
            stepLabel={stepLabel}
            backLabel={backLabel}
            nextLabel={nextLabel}
            onBack={onBack}
            onNext={onNext}
            nextDisabled={nextDisabled}
          />
        ) : (
          footerNote && <footer className={styles.noteFooter}>{footerNote}</footer>
        )}
      </div>
    </div>
  );
}