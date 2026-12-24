/** Карточка подробного конспекта. */
export interface DetailCard {
  title: string;
  text: string;
}

/** Чип элемента: символ и название. */
export interface ElementChip {
  symbol: string;
  name: string;
}

/** Блок элементов внутри группы. */
export interface ElementBlock {
  label?: string;
  chips?: ElementChip[];
  /** Число колонок сетки чипов. */
  columns?: number;
  /** Строки текста под чипами. */
  lines?: string[];
}

/** Группа элементов — колонка страницы «Справки». */
export interface ElementGroup {
  title: string;
  share: string;
  blocks: ElementBlock[];
}

/** Шкала массовой доли. */
export interface FractionScale {
  from: number;
  to: number;
  max: number;
  ticks: string[];
}

/** Строка списка «Органические вещества». */
export interface SubstanceRow {
  title: string;
  share?: string;
  scale?: FractionScale;
  text: string;
}

/** Данные страницы «Молекулярный состав» (макет 02e). */
export interface MolecularData {
  inorganic: {
    title: string;
    water: { title: string; share: string; note: string; scale: FractionScale; text: string };
    salts: { title: string; ionLines: string[]; leadIn: string; chips: string[] };
  };
  organic: { title: string; caption: string; rows: SubstanceRow[] };
}

/** Страница-подробность конспекта (макет 02a–02e). */
export interface DetailPage {
  eyebrow: string;
  title: string;
  subtitle: string;
  stepLabel: string;
  cards?: DetailCard[];
  /** Ключ схемы из макета. */
  diagram?: 'er' | 'mitochondria' | 'cytoskeleton';
  /** Подпись дерева классификации («По массовой доле в клетке»). */
  treeLabel?: string;
  /** Группы элементов для раскладки «Справки». */
  elements?: ElementGroup[];
  /** Данные раскладки «Молекулярный состав». */
  molecular?: MolecularData;
  /** Сноски внизу страницы. */
  footnotes?: string[];
  /** Подпись справа от переключателя формата, например «ПОДРОБНЕЕ / 01 ИЗ 03». */
  moreCaption?: string;
  /** Куда ведёт «Назад»; для возврата к конспекту — view. */
  backTo: string;
  backView?: 'notes';
  backLabel?: string;
  nextLabel?: string;
  nextTo?: string;
  /** Этап маршрута, отмечаемый завершённым при переходе по nextTo. */
  nextCompleteStage?: number;
}

export const detailPages: Record<string, DetailPage> = {
  er: {
    eyebrow: '01 / Обучение · Конспект подробнее',
    title: 'Эндоплазматический ретикулум (ЭПР)',
    subtitle: 'Эндоплазматический ретикулум (ЭПР) состоит из связанных мембранных полостей.',
    stepLabel: 'Обучение · Подробнее 1 из 3',
    moreCaption: 'ПОДРОБНЕЕ / 01 ИЗ 03',
    diagram: 'er',
    cards: [
      {
        title: 'Шероховатый ЭПР',
        text: 'На шероховатом ЭПР находятся рибосомы; с ней связаны синтез и начальная обработка многих секретируемых и мембранных белков.',
      },
      {
        title: 'Гладкий ЭПР',
        text: 'На гладком ЭПР прикреплённых рибосом нет: он участвует, в частности, в синтезе липидов и регуляции запасов кальция.',
      },
    ],
    backLabel: 'К конспекту',
    backTo: '/learning',
    backView: 'notes',
    nextLabel: 'Митохондрии',
    nextTo: '/learning/mitochondria',
  },
  mitochondria: {
    eyebrow: '01 / Обучение · Конспект подробнее',
    title: 'Митохондрии',
    subtitle: 'Митохондрии обеспечивают образование значительной части АТФ при клеточном дыхании.',
    stepLabel: 'Обучение · Подробнее 2 из 3',
    moreCaption: 'ПОДРОБНЕЕ / 02 ИЗ 03',
    diagram: 'mitochondria',
    cards: [
      {
        title: 'Митохондрии',
        text: 'Образуют АТФ на своей внутренней мембране во время клеточного дыхания.',
      },
      {
        title: 'Подсказки к структуре',
        text: 'Посмотрите, откуда отходят внутренние складки. Вспомните органеллу, на внутренней мембране которой образуется АТФ.',
      },
    ],
    backLabel: 'К конспекту',
    backTo: '/learning',
    backView: 'notes',
    nextLabel: 'Цитоскелет',
    nextTo: '/learning/cytoskeleton',
  },
  cytoskeleton: {
    eyebrow: '01 / Обучение · Конспект подробнее',
    title: 'Цитоскелет',
    subtitle:
      'Цитоскелет — система белковых нитей и трубочек, поддерживающая форму клетки и участвующая во внутриклеточном транспорте.',
    stepLabel: 'Обучение · Подробнее 3 из 3',
    moreCaption: 'ПОДРОБНЕЕ / 03 ИЗ 03',
    diagram: 'cytoskeleton',
    cards: [
      {
        title: 'Активные микрофиламенты',
        text: '~6-7 нм · движение, изменение формы. Тонкие нити, которые участвуют в движении и изменении формы клетки.',
      },
      {
        title: 'Промежуточные филаменты',
        text: '~10 нм · механическая прочность. Придают клетке механическую прочность.',
      },
      {
        title: 'Микротрубочки',
        text: '~24-25 нм · транспорт и деление. Полые трубочки из тубулина направляют транспорт внутри клетки и участвуют в делении.',
      },
    ],
    backLabel: 'К конспекту',
    backTo: '/learning',
    backView: 'notes',
    nextLabel: 'Атомарный состав',
    nextTo: '/learning/atomic',
  },
  atomic: {
    eyebrow: 'Справка / Химический состав · 1 из 2',
    title: 'Атомарный состав',
    subtitle:
      'Животная клетка состоит из тех же химических элементов и биомолекул, что и другие эукариотические клетки, но отличается специфическим набором молекул (например, запасает углеводы в виде гликогена, а не крахмала).',
    stepLabel: 'Справка · Химический состав · 1 из 2',
    treeLabel: 'По массовой доле в клетке',
    elements: [
      {
        title: 'Макроэлементы',
        share: '≈98–99%',
        blocks: [
          {
            label: 'Органогены · ≈98%',
            columns: 4,
            chips: [
              { symbol: 'O', name: 'кислород' },
              { symbol: 'C', name: 'углерод' },
              { symbol: 'H', name: 'водород' },
              { symbol: 'N', name: 'азот' },
            ],
            lines: ['Основа воды и органических молекул.'],
          },
          {
            label: 'Другие макроэлементы',
            columns: 7,
            chips: [
              { symbol: 'P', name: 'фосфор' },
              { symbol: 'S', name: 'сера' },
              { symbol: 'K', name: 'калий' },
              { symbol: 'Na', name: 'натрий' },
              { symbol: 'Ca', name: 'кальций' },
              { symbol: 'Mg', name: 'магний' },
              { symbol: 'Cl', name: 'хлор' },
            ],
            lines: [
              'Участвуют в передаче импульсов, буферных системах, строении мембран, костей и нуклеиновых кислот.',
            ],
          },
        ],
      },
      {
        title: 'Микроэлементы',
        share: '≈0,1%',
        blocks: [
          {
            columns: 3,
            chips: [
              { symbol: 'Fe', name: 'железо' },
              { symbol: 'Zn', name: 'цинк' },
              { symbol: 'Cu', name: 'медь' },
              { symbol: 'Mn', name: 'марганец' },
              { symbol: 'I', name: 'йод' },
              { symbol: 'Co', name: 'кобальт' },
            ],
            lines: ['и др.', 'Входят в состав ферментов, гормонов и дыхательных пигментов.'],
          },
        ],
      },
      {
        title: 'Ультрамикроэлементы',
        share: '<0,01%',
        blocks: [
          {
            columns: 2,
            chips: [
              { symbol: 'Se', name: 'селен' },
              { symbol: 'Mo', name: 'молибден' },
              { symbol: 'Si', name: 'кремний' },
              { symbol: 'F', name: 'фтор' },
              { symbol: 'Li', name: 'литий' },
            ],
            lines: ['и др.'],
          },
        ],
      },
    ],
    footnotes: [
      'Подробнее о химическом составе можно прочитать в справочнике Фоксфорд Учебник.',
      'Массовые доли приблизительные; схема не в масштабе.',
    ],
    backLabel: 'К конспекту',
    backTo: '/learning',
    backView: 'notes',
    nextLabel: 'К молекулам',
    nextTo: '/learning/molecular',
  },
  molecular: {
    eyebrow: 'Справка / Химический состав · 2 из 2',
    title: 'Молекулярный состав',
    subtitle: 'Неорганические и органические вещества',
    stepLabel: 'Справка · Химический состав · 2 из 2',
    molecular: {
      inorganic: {
        title: 'Неорганические вещества',
        water: {
          title: 'Вода',
          share: '75–85%',
          note: 'обычно, по массе клетки',
          scale: { from: 75, to: 85, max: 100, ticks: ['0%', '50%', '100%'] },
          text: 'Универсальный растворитель, среда для биохимических реакций, участник гидролиза и терморегуляции.',
        },
        salts: {
          title: 'Минеральные соли и ионы',
          ionLines: ['Na⁺ · K⁺ · Ca²⁺ · Mg²⁺ · Cl⁻', 'HCO₃⁻ · H₂PO₄⁻ / HPO₄²⁻'],
          leadIn: 'Поддерживают',
          chips: ['Осмотическое давление', 'pH', 'Мембранный потенциал'],
        },
      },
      organic: {
        title: 'Органические вещества',
        caption: 'Массовые доли · единая шкала диапазонов 0–15%',
        rows: [
          {
            title: 'Белки',
            share: '≈10–15%',
            scale: { from: 10, to: 15, max: 15, ticks: ['0%', '15%'] },
            text: 'Полимеры из α-аминокислот; выполняют каталитическую (ферменты), структурную, транспортную, сигнальную, двигательную и защитную функции.',
          },
          {
            title: 'Липиды',
            share: '≈1–5%',
            scale: { from: 1, to: 5, max: 15, ticks: ['0%', '15%'] },
            text: 'Жиры (триацилглицеролы) — источник энергии и теплоизоляции; фосфолипиды и холестерин — основа клеточных мембран; стероидные гормоны.',
          },
          {
            title: 'Углеводы',
            share: '≈0,2–2%',
            scale: { from: 0.2, to: 2, max: 15, ticks: ['0%', '15%'] },
            text: 'Моносахариды (глюкоза, рибоза, дезоксирибоза) — для энергетического обмена и синтеза нуклеотидов. Полисахариды: у животных основной запасной углевод — гликоген; компоненты гликокаликса и межклеточного матрикса.',
          },
          {
            title: 'Нуклеиновые кислоты',
            share: '≈1–2%',
            scale: { from: 1, to: 2, max: 15, ticks: ['0%', '15%'] },
            text: 'ДНК в ядре и митохондриях хранит наследственную информацию. РНК (иРНК, тРНК, рРНК и регуляторные РНК) участвуют в реализации генетической информации и синтезе белка.',
          },
          {
            title: 'Низкомолекулярные биорегуляторы и кофакторы',
            text: 'АТФ и другие нуклеозидтрифосфаты — универсальные переносчики энергии; витамины и коферменты (NAD⁺, FAD и др.); метаболиты и гормоны/медиаторы.',
          },
        ],
      },
    },
    footnotes: [
      'Доли ориентировочные. Приведённые интервалы не суммируются в 100%.',
      'Подробнее: Фоксфорд Учебник',
    ],
    backLabel: 'Атомарный состав',
    backTo: '/learning/atomic',
    nextLabel: 'К итогу',
    nextTo: '/learning/system',
    // Конец цепочки конспекта: открываем атлас и отмечаем этап изученным.
    nextCompleteStage: 1,
  },
};