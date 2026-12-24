import { useState } from 'react';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { useScreenNav } from '../../app/navigation';
import cellUrl from '../../components/illustrations/CellDiagram/cell.svg';
import styles from './SynthesisScreen.module.scss';

interface SynthesisCard {
  eyebrow: string;
  title: string;
  text: string;
  /** Фрагмент схемы клетки: ширина изображения и смещение в окне 204×124. */
  crop: { width: number; left: number; top: number };
}

const CARDS: SynthesisCard[] = [
  {
    eyebrow: '01 / РИБОСОМЫ',
    title: 'Синтез белка',
    text: 'Соединяют аминокислоты в порядке, заданном информационной РНК.',
    crop: { width: 534.6, left: -77.4, top: -218.1 },
  },
  {
    eyebrow: '02 / ШЕРОХОВАТАЯ ЭПР',
    title: 'Начальная обработка',
    text: 'Обеспечивает сворачивание и начальную обработку многих секретируемых и мембранных белков.',
    crop: { width: 516.8, left: -136, top: -418.9 },
  },
  {
    eyebrow: '03 / АППАРАТ ГОЛЬДЖИ',
    title: 'Сортировка',
    text: 'Изменяет, сортирует и направляет белки и липиды к месту назначения.',
    crop: { width: 620.2, left: -416.2, top: -163.2 },
  },
];

const ANSWERS = [
  { label: 'Аппарат Гольджи', correct: true },
  { label: 'Рибосомы', correct: false },
];

/** Экран «18 / Синтез компонентов»: мини-справка о структурах и контрольный вопрос. */
export function SynthesisScreen() {
  const { goBack, goNext } = useScreenNav();
  const [selected, setSelected] = useState<number | null>(null);

  const answeredCorrectly = selected !== null && ANSWERS[selected].correct;

  return (
    <ScreenLayout
      eyebrow="05 / ДОПОЛНИТЕЛЬНЫЙ ЭТАП"
      title="Рибосомы, ЭПР и аппарат Гольджи"
      subtitle="Сопоставьте структуры с функциями."
      activeStages={5}
      stepLabel="Функции структур"
      nextLabel="К результатам"
      onBack={goBack}
      onNext={answeredCorrectly ? () => goNext?.() : undefined}
    >
      <div className={styles.cards}>
        {CARDS.map((card) => (
          <article key={card.eyebrow} className={styles.card}>
            <p className={styles.cardEyebrow}>{card.eyebrow}</p>
            <div className={styles.crop}>
              <img
                src={cellUrl}
                alt=""
                style={{ width: card.crop.width, left: card.crop.left, top: card.crop.top }}
              />
            </div>
            <h2 className={styles.cardTitle}>{card.title}</h2>
            <p className={styles.cardText}>{card.text}</p>
          </article>
        ))}
      </div>

      <div className={styles.bottom}>
        <div className={styles.lipidCard}>
          <h2 className={styles.cardTitle}>Гладкий ЭПР</h2>
          <p className={styles.cardText}>
            Образует многие липиды с помощью ферментов сети гладких трубочек. Синтез липидов не
            ограничивается только гладким ЭПР.
          </p>
          <p className={styles.note}>Шероховатый и гладкий ЭПР не называть одним и тем же.</p>
        </div>

        <div className={styles.questionCard}>
          <h2 className={styles.questionTitle}>Кто изменяет и сортирует белки и липиды?</h2>
          <div className={styles.answers}>
            {ANSWERS.map((answer, index) => (
              <button
                key={answer.label}
                type="button"
                className={selected === index ? `${styles.answer} ${styles.answerActive}` : styles.answer}
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
              >
                {answer.label}
              </button>
            ))}
          </div>
          {selected !== null && !answeredCorrectly && (
            <p className={styles.feedback}>
              Неверно: сортировкой белков и липидов занимается аппарат Гольджи.
            </p>
          )}
        </div>
      </div>
    </ScreenLayout>
  );
}