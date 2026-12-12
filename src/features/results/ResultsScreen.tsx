import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { Button } from '../../components/ui/Button/Button';
import { CellDiagram } from '../../components/illustrations/CellDiagram/CellDiagram';
import { useScreenNav } from '../../app/navigation';
import { useProgress } from '../progress/progressStore';
import { TASK_STAGE_COUNT } from '../../data/stages';
import styles from './ResultsScreen.module.scss';

/** Экран «19 / Результаты»: реальные итоги заданий.
 *  Цифры берутся из хранилища прогресса (их фиксируют сами экраны
 *  заданий), поэтому до выполнения заданий показываются нули и прочерки,
 *  а не данные макета. */
export function ResultsScreen() {
  const navigate = useNavigate();
  const { goBack, goNext } = useScreenNav();
  const { quiz, lab, doneCount } = useProgress();

  const levelDone = doneCount === TASK_STAGE_COUNT;
  const quizCorrect = quiz?.correct ?? 0;
  const firstTry = quiz?.firstTryCorrect ?? 0;
  const labDone = lab?.stagesDone ?? 0;

  const stats = [
    {
      score: quiz ? `${quizCorrect} / 12` : '— / 12',
      title: 'Названия структур',
      caption: !quiz
        ? 'Задание не выполнено'
        : quizCorrect === 12
          ? 'Все структуры определены'
          : `Ошибочных пар: ${12 - quizCorrect}`,
    },
    {
      score: quiz ? `${firstTry} / 12` : '— / 12',
      title: 'С первой проверки',
      caption: !quiz
        ? 'Задание не выполнено'
        : firstTry === quizCorrect
          ? 'Без исправлений'
          : `Исправлено пар: ${quizCorrect - firstTry}`,
    },
    {
      score: lab ? `${labDone} / 5` : '— / 5',
      title: 'Этапов лаборатории',
      caption: lab?.done ? 'Мембрана собрана' : 'Лаборатория не завершена',
    },
  ];

  const card = levelDone
    ? {
        title: 'Закрепи материал',
        text: 'Открой атлас для самостоятельной проверки — все задания пройдены.',
        label: 'Открыть атлас',
        to: '/atlas',
      }
    : quiz && quizCorrect < 12
      ? {
          title: 'Исправь оставшиеся пары',
          text: `В задании ещё ${12 - quizCorrect} пар(ы) не верны — вернись и исправь их.`,
          label: 'Повторить пары',
          to: '/quiz',
        }
      : {
          title: 'Продолжи маршрут',
          text: 'Незавершённые этапы отмечены в «Моём прогрессе».',
          label: 'Мой прогресс',
          to: '/progress',
        };

  return (
    <ScreenLayout
      eyebrow="РЕЗУЛЬТАТЫ / УРОВЕНЬ 01"
      title="Результаты заданий"
      subtitle={
        levelDone
          ? 'Оба задания и дополнительный этап завершены.'
          : 'Итоги по фактически пройденным этапам.'
      }
      activeStages={5}
      stepLabel={
        quiz
          ? `Проверка задания · ${quizCorrect} / 12 верно`
          : 'Задания ещё не выполнены'
      }
      nextLabel="Завершить уровень"
      onBack={goBack}
      onNext={goNext}
    >
      <div className={styles.banner}>
        <div className={styles.bannerText}>
          <p className={styles.bannerEyebrow}>
            {levelDone ? 'УРОВЕНЬ ЗАВЕРШЁН' : 'УРОВЕНЬ НЕ ЗАВЕРШЁН'}
          </p>
          <h2 className={styles.bannerTitle}>
            {levelDone ? '12 структур животной клетки' : `Завершено этапов: ${doneCount} из 5`}
          </h2>
          <p className={styles.bannerCaption}>
            {levelDone
              ? 'Все пары исправлены, модель мембраны собрана, её проницаемость объяснена.'
              : 'Цифры ниже — реальные: они появятся по мере выполнения заданий.'}
          </p>
        </div>
        <div className={styles.bannerImage}>
          <CellDiagram />
        </div>
      </div>

      <div className={styles.stats}>
        {stats.map((stat) => (
          <div key={stat.title} className={styles.stat}>
            <span className={styles.statScore}>{stat.score}</span>
            <div>
              <h2 className={styles.statTitle}>{stat.title}</h2>
              <p className={styles.statCaption}>{stat.caption}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.card}>
        <div>
          <h2 className={styles.cardTitle}>{card.title}</h2>
          <p className={styles.cardText}>{card.text}</p>
        </div>
        <Button variant="outline" onClick={() => navigate(card.to)}>
          {card.label}
        </Button>
      </div>
    </ScreenLayout>
  );
}
