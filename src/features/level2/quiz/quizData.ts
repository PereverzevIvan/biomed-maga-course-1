// Данные экранов «03 / Симуляция · Контроль» (S0–S3) и «04 / Проверка знаний»
// (Q1–Q5) уровня 02. Иллюстрации — экспорты из проекта.
import ribosomeEr from '../../../components/illustrations/notes/ribosome-er.svg';
import folding from '../../../components/illustrations/notes/folding.svg';
import transportVesicle from '../../../components/illustrations/notes/transport-vesicle.svg';
import golgiCisternae from '../../../components/illustrations/notes/golgi-cisternae.svg';
import exocytosis from '../../../components/illustrations/notes/exocytosis.svg';

export interface QuizOption {
  /** Буква-метка (для вопросов A/B/C). */
  letter?: string;
  text: string;
}

export interface QuizItem {
  id: string;
  kind: 'checkpoint' | 'question';
  /** Порядковый номер внутри группы (1-based). */
  index: number;
  eyebrow: string;
  title: string;
  subtitle: string;
  // Контрольная точка: состояние процесса слева, выбор справа.
  stateImage?: string;
  stateText?: string;
  choiceTitle?: string;
  // Вопрос: варианты слева, справочная схема справа.
  questionText?: string;
  diagramImage?: string;
  // Общее:
  options: QuizOption[];
  correct: number;
  hint: string;
  correctHint: string;
  errorHint: string;
  noteTo?: string;
}

/** Контрольные точки симуляции (S0–S3). */
export const checkpoints: QuizItem[] = [
  {
    id: '0',
    kind: 'checkpoint',
    index: 1,
    eyebrow: '03 / Симуляция · Контрольная точка 1 из 4',
    title: 'Рибосома и ЭПР',
    subtitle: 'Симуляция приостановлена: предскажи следующий процесс.',
    stateImage: ribosomeEr,
    stateText:
      'Сигнал направляет комплекс к ЭПР. Цепь поступает в просвет одновременно с синтезом.',
    choiceTitle: 'Что произойдёт?',
    options: [
      { text: 'Белок цитозоля без сигнала ЭПР' },
      { text: 'Секретируемый белок с сигналом ЭПР' },
    ],
    correct: 1,
    hint: 'Выбери один вариант.',
    correctHint: 'Для выбранного белка необходимо поступление в ЭПР.',
    errorHint: 'Без сигнала ЭПР комплекс остаётся в цитозоле.',
    noteTo: '/level2/notes/05',
  },
  {
    id: '1',
    kind: 'checkpoint',
    index: 2,
    eyebrow: '03 / Симуляция · Контрольная точка 2 из 4',
    title: 'Обработка в ЭПР',
    subtitle: 'Симуляция приостановлена: выбери, что происходит с белком в просвете ЭПР.',
    stateImage: folding,
    stateText: 'В просвете ЭПР белок сворачивается и получает начальные модификации.',
    choiceTitle: 'Что произойдёт?',
    options: [
      { text: 'Белок сворачивается и проходит контроль качества' },
      { text: 'Белок сразу покидает клетку' },
    ],
    correct: 0,
    hint: 'Выбери один вариант.',
    correctHint: 'Сворачивание и контроль качества — шаг обработки в ЭПР.',
    errorHint: 'Секреция возможна только после обработки и сортировки.',
    noteTo: '/level2/notes/06',
  },
  {
    id: '2',
    kind: 'checkpoint',
    index: 3,
    eyebrow: '03 / Симуляция · Контрольная точка 3 из 4',
    title: 'Транспорт из ЭПР',
    subtitle: 'Симуляция приостановлена: как белок покидает ЭПР?',
    stateImage: transportVesicle,
    stateText: 'Мембрана ЭПР отпочковывается, образуя транспортную везикулу.',
    choiceTitle: 'Что произойдёт?',
    options: [
      { text: 'Белок переносится везикулой к аппарату Гольджи' },
      { text: 'Белок возвращается в цитозоль' },
    ],
    correct: 0,
    hint: 'Выбери один вариант.',
    correctHint: 'Везикула переносит белок между мембранными компартментами.',
    errorHint: 'Растворимый белок остаётся в просвете везикулы, а не в цитозоле.',
    noteTo: '/level2/notes/08',
  },
  {
    id: '3',
    kind: 'checkpoint',
    index: 4,
    eyebrow: '03 / Симуляция · Контрольная точка 4 из 4',
    title: 'Аппарат Гольджи',
    subtitle: 'Симуляция приостановлена: что делает аппарат Гольджи с белком?',
    stateImage: golgiCisternae,
    stateText: 'Белок проходит цистерны аппарата Гольджи.',
    choiceTitle: 'Что произойдёт?',
    options: [
      { text: 'Белок модифицируется, сортируется и отправляется дальше' },
      { text: 'Белок разрушается в цистернах' },
    ],
    correct: 0,
    hint: 'Выбери один вариант.',
    correctHint: 'Гольджи модифицирует и сортирует белки по назначению.',
    errorHint: 'Разрушение — не основной путь для секретируемого белка.',
    noteTo: '/level2/notes/09',
  },
];

/** Вопросы проверки знаний (Q1–Q5). */
export const questions: QuizItem[] = [
  {
    id: '0',
    kind: 'question',
    index: 1,
    eyebrow: '04 / Проверка знаний',
    title: 'Задание 1 из 5',
    subtitle: 'Где синтезируются белки, предназначенные для классической секреции?',
    questionText: 'Где синтезируются белки, предназначенные для классической секреции?',
    options: [
      { letter: 'A', text: 'На рибосомах, связанных с ЭПР' },
      { letter: 'B', text: 'В ядрышке' },
      { letter: 'C', text: 'В просвете лизосомы' },
    ],
    correct: 0,
    diagramImage: ribosomeEr,
    hint: 'Выбери один правильный ответ.',
    correctHint: 'Сигнал ЭПР направляет комплекс к мембране шероховатого ЭПР.',
    errorHint: 'В ядрышке синтезируется рРНК, а не секретируемый белок.',
    noteTo: '/level2/notes/04',
  },
  {
    id: '1',
    kind: 'question',
    index: 2,
    eyebrow: '04 / Проверка знаний',
    title: 'Задание 2 из 5',
    subtitle: 'Куда направляется секреторный белок после аппарата Гольджи?',
    questionText: 'Куда направляется секреторный белок после аппарата Гольджи?',
    options: [
      { letter: 'A', text: 'Секреторной везикулой к плазматической мембране' },
      { letter: 'B', text: 'Обратно в ядро' },
      { letter: 'C', text: 'В митохондрии' },
    ],
    correct: 0,
    diagramImage: golgiCisternae,
    hint: 'Выбери один правильный ответ.',
    correctHint: 'Дальше белок переносит секреторная везикула к мембране.',
    errorHint: 'Ядро и митохондрии — не звенья секреторного пути.',
    noteTo: '/level2/notes/11',
  },
  {
    id: '2',
    kind: 'question',
    index: 3,
    eyebrow: '04 / Проверка знаний',
    title: 'Задание 3 из 5',
    subtitle: 'Что происходит при экзоцитозе с растворимым белком?',
    questionText: 'Что происходит при экзоцитозе с растворимым белком?',
    options: [
      { letter: 'A', text: 'Везикула сливается с мембраной, белок выходит наружу' },
      { letter: 'B', text: 'Белок проходит сквозь липидный бислой' },
      { letter: 'C', text: 'Везикула разрушается в цитозоле' },
    ],
    correct: 0,
    diagramImage: exocytosis,
    hint: 'Выбери один правильный ответ.',
    correctHint: 'Растворимое содержимое выходит через отверстие слияния.',
    errorHint: 'Сквозь бислой растворимый белок не проходит — нужно слияние мембран.',
    noteTo: '/level2/notes/13',
  },
  {
    id: '3',
    kind: 'question',
    index: 4,
    eyebrow: '04 / Проверка знаний',
    title: 'Задание 4 из 5',
    subtitle: 'Зачем ЭПР нужны шапероны?',
    questionText: 'Зачем ЭПР нужны шапероны?',
    options: [
      { letter: 'A', text: 'Помогают сворачиванию и задерживают ошибки' },
      { letter: 'B', text: 'Синтезируют аминокислоты' },
      { letter: 'C', text: 'Переносят белок по цитоскелету' },
    ],
    correct: 0,
    diagramImage: folding,
    hint: 'Выбери один правильный ответ.',
    correctHint: 'Шапероны помогают сворачиванию и контролю качества.',
    errorHint: 'Синтез аминокислот и транспорт по цитоскелету — другие процессы.',
    noteTo: '/level2/notes/06',
  },
  {
    id: '4',
    kind: 'question',
    index: 5,
    eyebrow: '04 / Проверка знаний',
    title: 'Задание 5 из 5',
    subtitle: 'Что определяет направленное движение везикулы по клетке?',
    questionText: 'Что определяет направленное движение везикулы по клетке?',
    options: [
      { letter: 'A', text: 'Цитоскелет и моторный белок' },
      { letter: 'B', text: 'Случайное броуновское движение' },
      { letter: 'C', text: 'Только концентрация белка' },
    ],
    correct: 0,
    diagramImage: transportVesicle,
    hint: 'Выбери один правильный ответ.',
    correctHint: 'Моторные белки движут везикулу по элементам цитоскелета.',
    errorHint: 'Направленный транспорт опирается на цитоскелет и моторы, а не на случайность.',
    noteTo: '/level2/notes/11',
  },
];

/** Все элементы викторины для навигации. */
export const quizFlow: QuizItem[] = [...checkpoints, ...questions];

export function findQuiz(kind: QuizItem['kind'], id: string | undefined): QuizItem | undefined {
  const list = kind === 'checkpoint' ? checkpoints : questions;
  return list.find((item) => item.id === id);
}
