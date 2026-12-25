import { useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { ScreenLayout } from '../../../components/layout/ScreenLayout/ScreenLayout';
import { Button } from '../../../components/ui/Button/Button';
import { LEVEL2_LINKS } from '../level2Header';
import { completeStage, completedCount } from '../level2Progress';
import { checkpoints, findQuiz, questions, type QuizItem } from './quizData';
import styles from './QuizScreen.module.scss';

type Status = 'idle' | 'correct' | 'error';

/** Обёртка: ключ сбрасывает состояние при смене экрана. */
export function QuizScreen({ kind }: { kind: QuizItem['kind'] }) {
  const { id } = useParams();
  return <QuizView key={kind + id} kind={kind} id={id} />;
}

function QuizView({ kind, id }: { kind: QuizItem['kind']; id?: string }) {
  const navigate = useNavigate();
  const item = findQuiz(kind, id);

  const [selected, setSelected] = useState<number | null>(null);
  const [status, setStatus] = useState<Status>('idle');

  if (!item) return <Navigate to={kind === 'checkpoint' ? '/level2/check/0' : '/level2/quiz/0'} replace />;

  const list = kind === 'checkpoint' ? checkpoints : questions;
  const pos = list.findIndex((entry) => entry.id === item.id);
  const prev = pos > 0 ? list[pos - 1] : undefined;
  const next = pos < list.length - 1 ? list[pos + 1] : undefined;

  const isLast = !next;
  const nextRoute = () => {
    // Чекпоинты идут после проверки маршрута: check/0…3, затем вопросы.
    if (next) return kind === 'checkpoint' ? `/level2/check/${next.id}` : `/level2/quiz/${next.id}`;
    return kind === 'checkpoint' ? '/level2/quiz/0' : '/level2/results';
  };

  const handlePrimary = () => {
    if (status === 'correct') {
      navigate(nextRoute());
      return;
    }
    if (status === 'error') {
      setStatus('idle');
      return;
    }
    if (selected !== null) {
      const ok = selected === item.correct;
      setStatus(ok ? 'correct' : 'error');
      // Этап 3 завершается прохождением симуляции, а не контрольными вопросами.
      if (ok && kind === 'question' && isLast) completeStage(4);
    }
  };

  const nextLabel = status === 'correct' ? (isLast ? 'Завершить' : 'Далее') : status === 'error' ? 'Исправить' : 'Проверить';

  const renderOptions = () => (
    <div className={styles.options}>
      {item.options.map((option, i) => (
        <button
          key={option.text}
          type="button"
          className={[
            styles.option,
            selected === i ? styles.optionSelected : '',
            status !== 'idle' && i === item.correct ? styles.optionCorrect : '',
            status === 'error' && selected === i ? styles.optionError : '',
          ]
            .filter(Boolean)
            .join(' ')}
          onClick={() => {
            setSelected(i);
            setStatus('idle');
          }}
        >
          {option.letter && <span className={styles.optionLetter}>{option.letter}</span>}
          <span>{option.text}</span>
        </button>
      ))}
    </div>
  );

  const hintText =
    status === 'correct' ? item.correctHint : status === 'error' ? item.errorHint : item.hint;

  return (
    <ScreenLayout
      headerTitle="Почта клетки"
      headerLinks={LEVEL2_LINKS}
      totalStages={4}
      activeStages={completedCount()}
      align="left"
      eyebrow={item.eyebrow}
      title={item.title}
      subtitle={
        status === 'correct'
          ? 'Верное решение.'
          : status === 'error'
            ? 'Ошибка. Попробуй ещё раз.'
            : item.subtitle
      }
      footerNav
      backLabel="Назад"
      nextLabel={nextLabel}
      onBack={() =>
        navigate(
          prev
            ? `/${kind === 'checkpoint' ? 'level2/check' : 'level2/quiz'}/${prev.id}`
            : kind === 'checkpoint'
              ? '/level2/route'
              : '/level2/overview',
        )
      }
      onNext={selected !== null || status !== 'idle' ? handlePrimary : undefined}
    >
      <div className={styles.grid}>
        {kind === 'checkpoint' ? (
          <>
            <div className={styles.state}>
              <img src={item.stateImage} alt="" />
              <p className={styles.stateText}>{item.stateText}</p>
            </div>

            <aside className={styles.choice}>
              <h2 className={styles.choiceTitle}>{item.choiceTitle}</h2>
              {renderOptions()}
              <p className={styles.hint}>{hintText}</p>
              {item.noteTo && (
                <Button variant="outline" className={styles.choiceButton} onClick={() => navigate(item.noteTo!)}>
                  К мини-конспекту
                </Button>
              )}
            </aside>
          </>
        ) : (
          <>
            <div className={styles.answers}>
              <h2 className={styles.question}>{item.questionText}</h2>
              {renderOptions()}
              <p className={styles.hint}>{hintText}</p>
            </div>

            <aside className={styles.diagram}>
              <img src={item.diagramImage} alt="" />
              <p className={styles.diagramTitle}>Вспомни изученный процесс</p>
              <p className={styles.diagramNote}>Схема условная.</p>
            </aside>
          </>
        )}
      </div>
    </ScreenLayout>
  );
}
