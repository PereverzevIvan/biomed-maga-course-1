// Данные лабораторных модулей уровня 02 «Почта клетки» (экраны M1–M6 макета).
// Иллюстрации — векторные экспорты, уже лежащие в проекте (папка illustrations/notes).
import ribosome from '../figma-assets/9b9ca0046459ebb2.svg';
import ribosomeEr from '../figma-assets/e3a12a80557ec47b.svg';
import cellPolypeptide from '../figma-assets/a068713a67ed6a8f.svg';
import polypeptide from '../../../components/illustrations/notes/polypeptide.svg';
import budding from '../../../components/illustrations/notes/budding.svg';
import transportVesicle from '../../../components/illustrations/notes/transport-vesicle.svg';
import golgiFusion from '../../../components/illustrations/notes/golgi-fusion.svg';
import golgiCisternae from '../../../components/illustrations/notes/golgi-cisternae.svg';
import exocytosis from '../../../components/illustrations/notes/exocytosis.svg';

/** Вариант ответа с буквой-меткой. */
export interface LabAnswer {
  letter: string;
  text: string;
}

/** Карточка-изображение для задания на последовательность. */
export interface LabCard {
  image: string;
  label: string;
}

/** Зона для задания на раскладывание (рибосома и т.п.). */
export interface LabZone {
  label: string;
  image: string;
}

/** Перетаскиваемый элемент задания на раскладывание. */
export interface LabItem {
  label: string;
  /** Индекс зоны, куда элемент нужно перенести. */
  zone: number;
}

/** Контекст рабочего поля: две клетки, карточка белка или схема. */
export interface LabContext {
  kind: 'cells' | 'protein' | 'diagram';
  /** Заголовки/подписи карточек (для cells). */
  cells?: { title: string; text: string; image: string }[];
  /** Карточка белка (для protein). */
  protein?: { name: string; text: string; question: string; image: string };
  /** Схема (для diagram). */
  diagram?: { image: string; alt: string; caption: string };
}

export type LabTask =
  | { kind: 'choice'; context?: LabContext; answers: LabAnswer[]; correct: number }
  | { kind: 'order'; cards: LabCard[]; correctOrder: number[] }
  | { kind: 'match'; zones: LabZone[]; items: LabItem[] };

export interface LabInstruction {
  title: string;
  description: string;
  hint: string;
}

export interface LabData {
  /** Номер модуля: 1–6. */
  id: number;
  title: string;
  subtitle: string;
  instruction: LabInstruction;
  task: LabTask;
}

/** Шесть лабораторных модулей секреторного пути. */
export const labs: LabData[] = [
  {
    id: 1,
    title: 'Выбери рибосому по назначению белка',
    subtitle: 'Секретируемый белок содержит сигнал ЭПР; фермент гликолиза остаётся в цитозоле.',
    instruction: {
      title: 'Что нужно сделать?',
      description:
        'Секретируемый белок содержит сигнал ЭПР; фермент гликолиза остаётся в цитозоле. Перенеси белки к подходящим рибосомам.',
      hint: 'Вспомни теорию или открой путь белка, если нужна подсказка.',
    },
    task: {
      kind: 'match',
      zones: [
        { label: 'Свободная рибосома', image: ribosome },
        { label: 'Рибосома на мембране ЭПР', image: ribosomeEr },
      ],
      items: [
        { label: 'Секретируемый белок', zone: 1 },
        { label: 'Фермент гликолиза', zone: 0 },
      ],
    },
  },
  {
    id: 2,
    title: 'На каком этапе нарушится путь белка?',
    subtitle: 'Сравни две клетки и предскажи результат для одного и того же секретируемого белка.',
    instruction: {
      title: 'Предскажи результат',
      description:
        'В обеих клетках синтезируется один и тот же белок. В клетке Б нарушена работа шаперонов. Где возникнет первое нарушение его нормального пути?',
      hint: 'Выбери один прогноз.',
    },
    task: {
      kind: 'choice',
      context: {
        kind: 'cells',
        cells: [
          { title: 'Клетка А', text: 'Шапероны ЭПР функционируют нормально.', image: cellPolypeptide },
          { title: 'Клетка Б', text: 'Работа шаперонов ЭПР нарушена.', image: cellPolypeptide },
        ],
      },
      answers: [
        { letter: 'A', text: 'Белок покидает ЭПР, но задерживается в аппарате Гольджи.' },
        { letter: 'B', text: 'Часть белка задерживается в ЭПР, и меньше зрелого белка поступает в Гольджи.' },
        { letter: 'C', text: 'Белок достигает плазматической мембраны, но остаётся в секреторной везикуле.' },
      ],
      correct: 1,
    },
  },
  {
    id: 3,
    title: 'Восстанови образование и перенос везикулы',
    subtitle: 'Перемести четыре изображения в правильной последовательности.',
    instruction: {
      title: 'Что нужно сделать?',
      description: 'Перемести четыре изображения в правильной последовательности.',
      hint: 'Вспомни теорию или открой путь белка, если нужна подсказка.',
    },
    task: {
      kind: 'order',
      cards: [
        { image: golgiFusion, label: 'Слияние с Гольджи' },
        { image: polypeptide, label: 'Полипептидная цепь' },
        { image: transportVesicle, label: 'Транспортная везикула' },
        { image: budding, label: 'Отпочковывание' },
      ],
      // Правильный порядок: цепь → отпочковывание → везикула → слияние с Гольджи.
      correctOrder: [1, 3, 2, 0],
    },
  },
  {
    id: 4,
    title: 'Сортировка белков',
    subtitle: 'Пример 1 из 3 · белок прошёл обработку в аппарате Гольджи.',
    instruction: {
      title: 'Что нужно сделать?',
      description:
        'Прочитай описание функции белка и выбери, в какой части клетки или во внеклеточную среду он направится.',
      hint: 'Пример 1 из 3',
    },
    task: {
      kind: 'choice',
      context: {
        kind: 'protein',
        protein: {
          name: 'Инсулин',
          text: 'Регулирует уровень глюкозы в крови, воздействуя на другие клетки.',
          question: 'Куда должен направиться этот белок после сортировки?',
          image: golgiCisternae,
        },
      },
      answers: [
        { letter: 'A', text: 'Через эндосомы к лизосоме' },
        { letter: 'B', text: 'Во внеклеточную среду' },
        { letter: 'C', text: 'В плазматическую мембрану' },
      ],
      correct: 1,
    },
  },
  {
    id: 5,
    title: 'Транспорт секреторной везикулы',
    subtitle: 'Изучи опыты и определи, от чего зависит направленное перемещение везикулы.',
    instruction: {
      title: 'Что нужно сделать?',
      description:
        'Наблюдай за перемещением везикулы по цитоскелету и измени условия опытов, чтобы найти фактор направленности.',
      hint: 'Сравни результаты четырёх опытов.',
    },
    task: {
      kind: 'choice',
      answers: [
        { letter: 'A', text: 'Направление задаёт цитоскелет и моторный белок.' },
        { letter: 'B', text: 'Везикула движется произвольно.' },
        { letter: 'C', text: 'Везикула движется только по микротрубочкам без моторов.' },
      ],
      correct: 0,
    },
  },
  {
    id: 6,
    title: 'Что происходит при экзоцитозе?',
    subtitle: 'Определи, где будут растворимый и мембранный белки после полного слияния.',
    instruction: {
      title: 'Что нужно сделать?',
      description:
        'Рассмотри модель экзоцитоза и определи расположение белков после полного слияния везикулы с плазматической мембраной.',
      hint: 'Вспомни конспект об экзоцитозе, если нужна подсказка.',
    },
    task: {
      kind: 'choice',
      context: {
        kind: 'diagram',
        diagram: {
          image: exocytosis,
          alt: 'Модель экзоцитоза: слияние секреторной везикулы с плазматической мембраной',
          caption: 'До слияния',
        },
      },
      answers: [
        { letter: 'A', text: 'Растворимый белок выделяется во внеклеточную среду, мембранный остаётся в мембране.' },
        { letter: 'B', text: 'Оба белка остаются в цитозоле.' },
        { letter: 'C', text: 'Оба белка выделяются во внеклеточную среду.' },
      ],
      correct: 0,
    },
  },
];

/** Модуль по номеру; undefined — если номер не найден. */
export function findLab(id: string | undefined): LabData | undefined {
  return labs.find((lab) => lab.id === Number(id));
}
