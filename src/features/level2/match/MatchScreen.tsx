import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../../components/layout/ScreenLayout/ScreenLayout';
import { LEVEL2_LINKS } from '../level2Header';
import { completeStage, completedCount } from '../level2Progress';
import styles from './MatchScreen.module.scss';

/** Структуры и процессы (левая колонка). */
const STRUCTURES = [
  { id: '01', label: 'Рибосома' },
  { id: '02', label: 'Шероховатый ЭПР' },
  { id: '03', label: 'Транспортная везикула' },
  { id: '04', label: 'Аппарат Гольджи' },
  { id: '05', label: 'Секреторная везикула' },
  { id: '06', label: 'Экзоцитоз' },
];

/** Функции (правая колонка, вперемешку); correct — индекс подходящей структуры. */
const FUNCTIONS = [
  { label: 'Модифицирует и сортирует белки', correct: 3 },
  { label: 'Синтезирует белковую цепь по мРНК', correct: 0 },
  { label: 'Слияние мембран и выделение белка', correct: 5 },
  { label: 'Переносит белок из ЭПР к Гольджи', correct: 2 },
  { label: 'Начальная обработка и сворачивание', correct: 1 },
  { label: 'Переносит белок к мембране', correct: 4 },
];

/** Правильная пара: структура i → функция CORRECT[i]. */
const CORRECT = [1, 4, 3, 0, 5, 2];

type Status = 'idle' | 'correct' | 'error';

/** Экран «02a / Задание · Сопоставление»: соединить структуры и функции.
 *  Выбор нажатием: название → подходящая функция. */
export function MatchScreen() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<number | null>(null);
  const [assignments, setAssignments] = useState<(number | null)[]>(Array(STRUCTURES.length).fill(null));
  const [status, setStatus] = useState<Status>('idle');

  const allMatched = assignments.every((a) => a !== null);
  const structureOf = (fn: number) => assignments.findIndex((a) => a === fn);

  const handlePrimary = () => {
    if (status === 'correct') {
      navigate('/level2/modules');
      return;
    }
    if (status === 'error') {
      setStatus('idle');
      return;
    }
    const wrongExists = assignments.some((a, i) => a !== null && a !== CORRECT[i]);
    if (wrongExists) {
      setStatus('error');
    } else if (allMatched) {
      setStatus('correct');
      completeStage(2);
    }
  };

  const nextLabel = status === 'correct' ? 'К лабораторной' : status === 'error' ? 'Исправить' : 'Проверить';

  const hintText =
    status === 'correct'
      ? '✓ Верно. Все структуры соотнесены с функциями.'
      : status === 'error'
        ? '× Есть ошибки. Пересмотри пары и исправь.'
        : 'Выбери название, затем подходящую функцию.';

  return (
    <ScreenLayout
      headerTitle="Почта клетки"
      headerLinks={LEVEL2_LINKS}
      totalStages={4}
      activeStages={completedCount()}
      align="left"
      eyebrow="02 / Задание"
      title="Что происходит с белком?"
      subtitle="Соотнеси структуры и процессы с их функциями."
      footerNav
      backLabel="Назад"
      nextLabel={nextLabel}
      onBack={() => navigate('/level2/path')}
      onNext={allMatched || status !== 'idle' ? handlePrimary : undefined}
    >
      <div className={styles.grid}>
        <section className={styles.column}>
          <h2 className={styles.columnTitle}>Структура или процесс</h2>
          {STRUCTURES.map((structure, i) => {
            const fn = assignments[i];
            return (
              <button
                key={structure.id}
                type="button"
                className={[
                  styles.row,
                  selected === i ? styles.rowSelected : '',
                  status === 'error' && fn !== null && fn !== CORRECT[i]
                    ? styles.rowError
                    : fn !== null
                      ? styles.rowMatched
                      : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => setSelected(selected === i ? null : i)}
              >
                <span className={styles.rowId}>{structure.id}</span>
                <span className={styles.rowLabel}>{structure.label}</span>
                {fn !== null && <span className={styles.rowPair}>→ {FUNCTIONS[fn].label}</span>}
              </button>
            );
          })}
        </section>

        <section className={styles.column}>
          <h2 className={styles.columnTitle}>Функция</h2>
          {FUNCTIONS.map((fn, j) => {
            const st = structureOf(j);
            return (
              <button
                key={fn.label}
                type="button"
                className={[
                  styles.row,
                  status === 'error' && st !== -1 && j !== CORRECT[st]
                    ? styles.rowError
                    : st !== -1
                      ? styles.rowMatched
                      : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => {
                  if (selected === null) return;
                  setAssignments((prev) => {
                    const next = [...prev];
                    const from = next.indexOf(j);
                    if (from !== -1) next[from] = null;
                    next[selected] = j;
                    return next;
                  });
                  setSelected(null);
                  setStatus('idle');
                }}
              >
                <span className={styles.rowLabel}>{fn.label}</span>
                {st !== -1 && <span className={styles.rowPair}>{STRUCTURES[st].id}</span>}
              </button>
            );
          })}
        </section>
      </div>

      <p className={styles.hint}>{hintText}</p>
    </ScreenLayout>
  );
}
