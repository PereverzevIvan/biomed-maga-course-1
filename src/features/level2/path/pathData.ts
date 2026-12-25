// Данные экрана «02 / Путь белка · Секреторный путь» уровня 02: шесть процессов
// секреторного пути (макет, фрейм 128:3643). Иллюстрации — экспорты из проекта.
import ribosomeEr from '../../../components/illustrations/notes/ribosome-er.svg';
import folding from '../../../components/illustrations/notes/folding.svg';
import transportVesicle from '../../../components/illustrations/notes/transport-vesicle.svg';
import golgiCisternae from '../../../components/illustrations/notes/golgi-cisternae.svg';
import secretoryVesicle from '../../../components/illustrations/notes/secretory-vesicle.svg';
import exocytosis from '../../../components/illustrations/notes/exocytosis.svg';

export interface PathProcess {
  /** Порядковый номер процесса: «01»…«06». */
  id: string;
  title: string;
  image: string;
  /** Описание для карточки процесса. */
  description: string;
  /** Маршрут к соответствующему мини-конспекту. */
  noteTo: string;
}

/** Шесть процессов секреторного пути в игровом порядке. */
export const pathProcesses: PathProcess[] = [
  {
    id: '01',
    title: 'Синтез белка',
    image: ribosomeEr,
    description:
      'Рибосомы синтезируют белок; сигнал ЭПР помогает направить комплекс к мембране шероховатого ЭПР.',
    noteTo: '/level2/notes/04',
  },
  {
    id: '02',
    title: 'Обработка в ЭПР',
    image: folding,
    description:
      'В просвете ЭПР белок сворачивается, формируются дисульфидные связи и углеводные цепи; контроль качества задерживает ошибки.',
    noteTo: '/level2/notes/06',
  },
  {
    id: '03',
    title: 'Транспорт из ЭПР',
    image: transportVesicle,
    description:
      'Мембрана ЭПР отпочковывается, образуя транспортную везикулу, которая переносит белок к аппарату Гольджи.',
    noteTo: '/level2/notes/08',
  },
  {
    id: '04',
    title: 'Аппарат Гольджи',
    image: golgiCisternae,
    description:
      'Белок проходит цистерны аппарата Гольджи: модификация, сортировка и направленная отправка к месту назначения.',
    noteTo: '/level2/notes/09',
  },
  {
    id: '05',
    title: 'Секреторная везикула',
    image: secretoryVesicle,
    description:
      'Секреторная везикула переносит зрелый белок вдоль цитоскелета к плазматической мембране.',
    noteTo: '/level2/notes/11',
  },
  {
    id: '06',
    title: 'Экзоцитоз',
    image: exocytosis,
    description:
      'Везикула сливается с плазматической мембраной, и растворимое содержимое выходит во внеклеточную среду.',
    noteTo: '/level2/notes/13',
  },
];
