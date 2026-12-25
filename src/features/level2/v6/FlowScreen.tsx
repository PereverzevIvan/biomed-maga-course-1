import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Header } from '../../../components/layout/Header/Header';
import { Button } from '../../../components/ui/Button/Button';
import { concepts, questions, route, simulator, stageTitles, wrongHints } from './flowData';
import {
  completionCount, firstIncomplete,
  markProgress, readProgress, stageDone, writeProgress, type FlowProgress, type FlowStage,
} from './progress';
import '@fontsource/nunito/latin-400.css';
import '@fontsource/nunito/cyrillic-400.css';
import '@fontsource/nunito/latin-700.css';
import '@fontsource/nunito/cyrillic-700.css';
import '@fontsource/nunito/latin-800.css';
import '@fontsource/nunito/cyrillic-800.css';
import styles from './FlowScreen.module.scss';

const base = '/level2';
const paths = {
  home: base, video: base + '/video', notes: (i: number) => base + '/notes/' + (i + 1),
  route: (i: number) => base + '/path/' + (i + 1), quiz: (i: number) => base + '/quiz/' + (i + 1),
  sim: (i: number) => base + '/simulator/' + (i + 1),
  finish: base + '/finish', results: base + '/results', progress: base + '/progress', sources: base + '/sources',
};
const headerLinks = [{ label: 'Путь белка', to: paths.route(0) }];
const artFiles = import.meta.glob('./art/*.svg', { eager: true, import: 'default', query: '?url' }) as Record<string, string>;
const illustrations = [
  [['free', 'Свободная рибосома'], ['rib', 'Рибосома на мембране ЭПР']],
  [['fold', 'Клетка А · контроль качества'], ['wrong', 'Клетка Б · нарушение']],
  [['receive', 'А · Слияние'], ['inside', 'Б · Белок в ЭПР'], ['ves', 'В · Везикула'], ['bud', 'Г · Отпочковывание']],
  [['golgi', 'Аппарат Гольджи · три адреса']],
  [['motor', 'А · Направленное движение'], ['dock', 'Б · Закрепление у мембраны']],
  [['dock', 'Подход'], ['fuse', 'Слияние'], ['release', 'Выделение']],
] as const;
const successHeadings = ['Этап завершён', 'Верный прогноз', 'Верный порядок', 'Верная сортировка', 'Верный вывод', 'Верно!'];
const simulatorReasons = [
  'Груз должен оставаться в просвете мембранного пузырька.',
  'Слияние обеспечивает передачу груза между мембранными отделами.',
  'Для секреции груз сортируется в пузырёк, направляемый к мембране.',
  'Моторные белки используют АТФ; везикула остаётся целой.',
  'Слияние открывает пору, через которую растворимый груз выходит.',
];
type Mark = (stage: FlowStage, index: number) => void;

function Art({ name, label = '', className = '' }: { name: string; label?: string; className?: string }) {
  return <img className={`${styles.art} ${className}`} src={artFiles[`./art/${name}.svg`]} alt={label} />;
}

function Panel({ children, kind = 'light', className = '' }: {
  children: ReactNode; kind?: 'light' | 'mint' | 'dark'; className?: string;
}) {
  return <section className={`${styles.panel} ${styles[kind]} ${className}`}>{children}</section>;
}

function Shell({ children, progress, eyebrow, title, subtitle, centered = false, centeredEyebrow = false, back, onBack, secondary, next, nextLabel = 'Продолжить', onNext, noArrow = false }: {
  children: ReactNode; progress: FlowProgress; eyebrow?: string; title?: string; subtitle?: string;
  centered?: boolean; centeredEyebrow?: boolean; back?: string; onBack?: () => void; secondary?: ReactNode; next?: string; nextLabel?: string; onNext?: () => void; noArrow?: boolean;
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const currentStage = /^\/level2\/(video|notes)/.test(location.pathname) ? 1 :
    /^\/level2\/path/.test(location.pathname) ? 2 : /^\/level2\/quiz/.test(location.pathname) ? 3 :
    /^\/level2\/simulator/.test(location.pathname) ? 4 : 0;
  const displayedStages = location.pathname === paths.progress ? completionCount(progress) : Math.max(currentStage, completionCount(progress));
  return <div className={styles.screen}>
    <Header title="Почта клетки" totalStages={4} activeStages={displayedStages} links={headerLinks}
      progressLabel="Мой прогресс" progressTo={paths.progress} />
    <main className={styles.content}>
      {eyebrow && <div className={`${styles.eyebrow} ${centeredEyebrow ? styles.eyebrowCenter : ''}`}>{eyebrow}</div>}
      {title && <div className={centered ? styles.headingCenter : styles.heading}>
        <h1>{title}</h1>{subtitle && <p>{subtitle}</p>}
      </div>}
      {children}
      {(back || onBack || next || onNext || secondary) && <footer className={styles.footer}>
        <div className={styles.footerLeft}>
          {(back || onBack) && <Button variant="outline" onClick={onBack ?? (() => navigate(back!))}>← Назад</Button>}
          {secondary}
        </div>
        {(next || onNext) && <Button onClick={onNext ?? (() => navigate(next!))}>{nextLabel}{noArrow ? '' : ' →'}</Button>}
      </footer>}
    </main>
  </div>;
}

function Home({ progress }: { progress: FlowProgress }) {
  const navigate = useNavigate();
  return <Shell progress={progress}>
    <div className={styles.homeBody}>
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <div className={styles.eyebrow}>Интерактивная биология / Уровень 02</div>
          <h1>Почта клетки</h1><h2>Проследи путь белка</h2>
          <p>Узнай, как органеллы взаимодействуют при синтезе, обработке и выделении белка за пределы клетки.</p>
          <Button onClick={() => navigate(paths.video)}>Начать игру →</Button>
          <small>Для школьников средних и старших классов</small>
        </div>
        <Art name="intro" label="Синтез белка на рибосоме, ЭПР, транспортная везикула и аппарат Гольджи" className={styles.heroIllustration}/>
      </div>
      <h2 className={styles.sectionTitle}>Задания</h2>
      <ol className={styles.fourGrid}>
        {[
          ['Изучи основы', 'Видео или мини-конспекты'],
          ['Открой путь белка', '6 процессов и их функции'],
          ['Пройди лабораторию', '6 этапов секреторного пути'],
          ['Проверь себя', 'Результат и прогресс'],
        ].map(([title, detail], i) => <li key={title} className={styles.courseTask}><span className={styles.taskMarker}>0{i + 1}</span><div><h3>{title}</h3><p>{detail}</p></div></li>)}
      </ol>
      <p className={styles.homeNote}>Показан типичный секреторный путь растворимого белка, а не всех белков клетки.</p>
    </div>
  </Shell>;
}

function Video({ progress }: { progress: FlowProgress }) {
  return <Shell progress={progress} eyebrow="01 / Обучение · Видео-лекция" title="Секреторный путь белка"
    subtitle="Видеолекция знакомит с принципами, на которых основан маршрут груза внутри клетки."
    back={paths.home} next={paths.notes(0)} nextLabel="К конспектам">
    <div className={styles.split}>
      <Panel kind="mint" className={styles.videoPoster}>
        <h2>От синтеза до секреции</h2>
        <div className={styles.introPair}><Art name="rib" label="Рибосома на мембране ЭПР"/><Art name="golgi" label="Аппарат Гольджи"/></div>
        <p>Как клетка обеспечивает направленную доставку белков</p>
        <small>Место для видеозаписи лекции</small>
      </Panel>
      <Panel className={styles.videoPlan}>
        <div className={styles.tabs}><span className={styles.currentTab}>Видео</span><Link to={paths.notes(0)}>Конспекты</Link></div>
        <h2>В этом разделе</h2>
        {[
          ['Белок и его адрес','Что такое полипептид, сигнальная последовательность и назначение белка.'],
          ['Мембранная система','Чем различаются ЭПР, аппарат Гольджи и везикулы.'],
          ['Механизмы транспорта','Упаковка, энергия АТФ, цитоскелет и слияние мембран.'],
        ].map(([title, text]) => <div className={styles.planItem} key={title}><h3>{title}</h3><p>{text}</p></div>)}
      </Panel>
    </div>
  </Shell>;
}

function Notes({ index, progress, mark }: { index: number; progress: FlowProgress; mark: Mark }) {
  const navigate = useNavigate();
  const note = concepts[index];
  const [params] = useSearchParams();
  const returnTo = params.get('return');
  const safeReturn = returnTo && /^\/level2\/quiz\/[1-6]$/.test(returnTo) ? returnTo : undefined;
  return <Shell progress={progress} eyebrow={`01 / Мини-конспекты · ${index + 1} / 3`} title={note.title} subtitle={note.sub}
    back={safeReturn ?? (index === 0 ? paths.video : paths.notes(index - 1))} nextLabel={safeReturn ? 'К заданию' : index === concepts.length - 1 ? 'К пути белка' : 'Продолжить'}
    onNext={() => { mark('notes', index); navigate(safeReturn ?? (index === concepts.length - 1 ? paths.route(0) : paths.notes(index + 1))); }}>
    <div className={styles.threeGrid}>{note.cards.map(([title, body, art], i) =>
      <Panel key={title} kind={i === 1 ? 'mint' : 'light'} className={styles.noteCard}>
        <Art name={art} label={title}/><h2>{title}</h2><p>{body}</p>
      </Panel>)}</div>
    <Panel kind="dark" className={styles.takeaway}><h2>Главное</h2><p>{note.takeaway}</p></Panel>
  </Shell>;
}

function Path({ index, progress, mark }: { index: number; progress: FlowProgress; mark: Mark }) {
  const navigate = useNavigate();
  const selected = route[index];
  useEffect(() => { mark('route', index); }, [index, mark]);
  return <Shell progress={progress} eyebrow={`02 / Путь белка · ${index + 1} из 6`}
    title="Секреторный путь: наглядный образец" subtitle="Нажми на этап, чтобы проследить, где находится белок и что с ним происходит."
    centered back={index === 0 ? paths.notes(2) : paths.route(index - 1)}
    next={index === 5 ? paths.quiz(0) : paths.route(index + 1)} nextLabel={index === 5 ? 'К заданиям' : 'Следующий этап'}>
    <div className={styles.pathSplit}>
      <Panel kind="mint" className={styles.pathGrid}>
        {route.map((step, i) => <button key={step.n} type="button" aria-pressed={i === index}
          className={`${styles.pathCard} ${i === index ? styles.pathActive : ''}`} onClick={() => navigate(paths.route(i))}>
          <Art name={step.a}/><span><b>0{i + 1}</b>{step.n}</span>
        </button>)}
      </Panel>
      <Panel className={styles.pathDetail}>
        <h2>0{index + 1} · {selected.n}</h2><Art name={selected.a} label={selected.n}/>
        <h3>Где находится белок?</h3><strong>{selected.where}</strong><p>{selected.now}</p>
        <p className={styles.nextDetail}>Дальше: {selected.next}</p>
      </Panel>
    </div>
  </Shell>;
}

function Quiz({ index, progress, mark }: { index: number; progress: FlowProgress; mark: Mark }) {
  const navigate = useNavigate();
  const q = questions[index];
  const [params, setParams] = useSearchParams();
  const answer = params.get('answer');
  const recorded = answer !== null && /^\d+$/.test(answer) ? Number(answer) : null;
  const selected = answer === 'retry' ? null : recorded !== null && recorded < q.opts.length &&
    (recorded !== q.ans || progress.questions.includes(index)) ? recorded : progress.questions.includes(index) ? q.ans : null;
  const setSelected = (choice: number | null) => setParams({ answer: choice === null ? 'retry' : String(choice) }, { replace: true });
  const good = selected === q.ans;
  const bad = selected !== null && !good;
  const choose = (choice: number) => { setSelected(choice); if (choice === q.ans) mark('questions', index); };
  return <Shell progress={progress} eyebrow={`03 / Лаборатория · Этап ${index + 1} из 6`} title={q.question} subtitle={q.prompt}
    back={index === 0 ? paths.route(5) : paths.quiz(index - 1)}
    onBack={selected !== null ? () => setSelected(null) : undefined}
    noArrow={bad}
    nextLabel={bad ? 'Повторить' : index === 5 ? 'К симулятору' : 'Следующий этап'}
    onNext={selected === null ? undefined : () => {
      if (bad) setSelected(null);
      else navigate(index === 5 ? paths.sim(0) : paths.quiz(index + 1));
    }}>
    <div className={styles.stageBar}>{stageTitles.map((name, i) => <span key={name}
      className={i === index ? styles.activeStage : undefined}>{i + 1} {name}</span>)}</div>
    <div className={styles.quizSplit}>
      <Panel kind="mint" className={styles.quizPanel}>
        <div className={styles.quizArt} style={{ gridTemplateColumns: `repeat(${illustrations[index].length}, minmax(0, 1fr))` }}>
          {illustrations[index].map(([name,label]) => <div className={styles.quizFigure} key={name}><h3>{label}</h3><Art name={name} label={label}/></div>)}
        </div>
        <div className={styles.options}>{q.opts.map((option, i) => <button type="button" key={option}
          disabled={selected !== null} aria-pressed={selected === i}
          className={`${styles.option} ${selected === i ? good ? styles.correct : styles.incorrect : ''}`}
          onClick={() => choose(i)}><span className={styles.optionMarker}>{selected === i ? good ? '✓' : '✕' : ['А','Б','В'][i]}</span><span>{option}</span></button>)}</div>
      </Panel>
      <Panel kind="dark" className={styles.feedback}>
        <div aria-live="polite">
          <h2>{selected === null ? 'Что нужно сделать?' : good ? '✓ ' + successHeadings[index] : '✕ Попробуй ещё раз'}</h2>
          <p>{selected === null ? q.prompt : good ? q.good : wrongHints[index][selected] || q.bad}</p>
        </div>
        <p className={styles.hint}>{selected === null ? 'Выбери один вариант ответа. При ошибке получишь объяснение и сможешь повторить.' :
          good ? 'Можно перейти к следующему этапу.' : 'Вернись к заданию и выбери другой вариант.'}</p>
        <Button variant="outline" onClick={() => navigate(paths.notes(Math.floor(index / 2)) + '?return=' + encodeURIComponent(paths.quiz(index)))}>Открыть конспект</Button>
      </Panel>
    </div>
  </Shell>;
}

function Simulator({ index, progress, mark }: { index: number; progress: FlowProgress; mark: Mark }) {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const error = params.get('error') === '1';
  const setError = (value: boolean) => setParams(value ? { error: '1' } : {}, { replace: true });
  const step = simulator[index];
  const choose = (i: number) => {
    if (i !== step.right) { setError(true); return; }
    mark('simulator', index);
    navigate(index === simulator.length - 1 ? paths.finish : paths.sim(index + 1));
  };
  return <Shell progress={progress} eyebrow={`04 / Симулятор · Шаг ${index + 1} из 5`}
    title={error ? 'Транспорт остановился' : step.title} subtitle={error ? 'Неверное действие не продвигает белок по маршруту.' : step.sub}
    back={index === 0 ? paths.quiz(5) : paths.sim(index - 1)}
    onBack={error ? () => setError(false) : undefined}
    onNext={error ? () => setError(false) : undefined} nextLabel="Повторить">
    <div className={styles.split}>
      <Panel kind="mint" className={styles.simVisual}>
        <h2>{step.where}</h2><Art name={step.art} label={step.where}/>
        {error ? <p>Белок находится на том же этапе. Попробуй выбрать подходящее транспортное действие.</p> :
          <div className={styles.simSteps}>{simulator.map((_, i) => <span key={i} className={i <= index ? styles.simActive : undefined}>Шаг {i + 1}</span>)}</div>}
      </Panel>
      <Panel kind="dark" className={styles.simControls}>
        {error ? <div aria-live="polite" className={styles.simError}><div className={styles.errorBanner}>✕ Маршрут нарушен</div>
          <h2>Подумай ещё раз</h2><p>Сопоставь место, где сейчас находится груз, с подходящим способом транспортировки.</p>
          <p>{simulatorReasons[index]}</p><strong>Повтори шаг, чтобы продолжить маршрут.</strong></div> :
          <><h2>Выбери действие</h2><p>{step.q}</p><div className={styles.options}>{step.a.map((option, i) =>
            <button type="button" className={styles.option} key={option} onClick={() => choose(i)}>{option}</button>)}</div></>}
      </Panel>
    </div>
  </Shell>;
}

function Finish({ progress }: { progress: FlowProgress }) {
  if (!stageDone(progress, 'simulator')) return <Navigate to={paths.sim(firstIncomplete(progress, 'simulator'))} replace/>;
  return <Shell progress={progress} eyebrow="05 / Результат" title="Белок доставлен!"
    subtitle={completionCount(progress) === 4 ? "Ты прошёл теорию, лабораторию и симулятор секреторного пути." : "Ты завершил симулятор секреторного пути."} back={paths.sim(4)} next={paths.results} nextLabel="Посмотреть итоги">
    <div className={styles.split}>
      <Panel kind="mint" className={styles.simVisual}><h2>Экзоцитоз завершён</h2>
        <Art name="release" label="Растворимый белок выделился во внешнюю среду"/>
        <p>Растворимый белок выделился во внешнюю среду. Мембрана везикулы стала частью плазматической мембраны.</p>
      </Panel>
      <Panel kind="dark" className={styles.outcomes}><h2>Теперь ты умеешь</h2>
        {['Объяснять, как белок поступает в ЭПР и созревает.', 'Восстанавливать маршрут через аппарат Гольджи.',
          'Различать перенос везикул, сортировку и экзоцитоз.'].map(item => <Panel key={item} kind="mint"><b>✓</b><strong>{item}</strong></Panel>)}
      </Panel>
    </div>
  </Shell>;
}

const summaryStages: { key: FlowStage; title: string; description: string; path: (i: number) => string }[] = [
  { key: 'notes', title: 'Теория', description: 'Видеолекция и мини-конспекты', path: paths.notes },
  { key: 'route', title: 'Путь белка и задание', description: 'Шесть этапов секреторного маршрута', path: paths.route },
  { key: 'questions', title: 'Лаборатория', description: 'Практические задания с обратной связью', path: paths.quiz },
  { key: 'simulator', title: 'Симулятор транспорта', description: 'Доставка белка до плазматической мембраны', path: paths.sim },
];

function ProgressOverview({ count, result = false }: { count: number; result?: boolean }) {
  return <div className={`${styles.progressOverview} ${result ? styles.resultOverview : ''}`}>
    <strong className={styles.progressCount}>{count} / 4</strong>
    <div><h2>Основных этапа завершено</h2>
      <div className={styles.progressTrack} role="progressbar" aria-label="Прогресс курса" aria-valuemin={0} aria-valuenow={count} aria-valuemax={4}>
        <span style={{ width: `${count * 25}%` }} /></div>
    </div>
  </div>;
}
function Results({ progress }: { progress: FlowProgress }) {
  const navigate = useNavigate();
  const count = completionCount(progress);
  const complete = count === 4;
  return <Shell progress={progress} eyebrow="04 / Результаты" centered title={complete ? 'Уровень завершён!' : 'Результаты уровня'}
    subtitle={complete ? 'Ты изучил секреторный путь и самостоятельно воспроизвёл его.' : 'Заверши оставшиеся этапы курса.'}
    back={stageDone(progress, 'simulator') ? paths.finish : paths.home} next={paths.home} nextLabel="Главная страница" noArrow
    secondary={<Button variant="outline" onClick={() => navigate(paths.sources)}>Научные источники</Button>}>
    <ProgressOverview count={count} result/>
    <div className={styles.summaryRows}>
      {summaryStages.map(({ key, title, description }) => <div key={key} className={styles.summaryRow}>
        <span className={stageDone(progress,key) ? styles.completedMark : styles.pendingMark}>{stageDone(progress,key) ? '✓' : '○'}</span>
        <strong>{key === 'route' ? 'Путь белка' : title} · {description}</strong>
      </div>)}
    </div>
  </Shell>;
}

function ProgressScreen({ progress, resume }: { progress: FlowProgress; resume: string }) {
  const count = completionCount(progress);
  const firstMissing = summaryStages.find(({ key }) => !stageDone(progress,key));
  const continuePath = resume !== paths.home ? resume : firstMissing?.key === 'notes' && progress.notes.length === 0 ? paths.video :
    firstMissing ? firstMissing.path(firstIncomplete(progress, firstMissing.key)) : paths.home;
  return <Shell progress={progress} eyebrow="Мой прогресс" centeredEyebrow centered title="Пройденные этапы"
    subtitle={count === 4 ? 'Все основные этапы завершены.' : 'Продолжи с того места, где остановился.'}
    back={resume} next={count === 4 ? paths.home : continuePath} nextLabel={count === 4 ? 'На главную' : 'Продолжить'}>
    <ProgressOverview count={count}/>
    <div className={styles.summaryRows}>
      {summaryStages.map(({ key, title }) => {
        const done = stageDone(progress, key);
        const active = !done && (progress[key].length > 0 || firstMissing?.key === key);
        return <div key={key} className={`${styles.summaryRow} ${styles.progressRow}`}>
          <span className={done ? styles.completedMark : styles.pendingMark}>{done ? '✓' : '○'}</span>
          <strong>{title}</strong><span>{done ? 'Завершено' : active ? 'В процессе' : 'Ещё не начато'}</span>
        </div>;
      })}
    </div>
  </Shell>;
}

function Sources({ progress }: { progress: FlowProgress }) {
  return <Shell progress={progress} eyebrow="Справка" centered title="Научные источники"
    subtitle="Схемы условны, масштаб и траектории не воспроизводят реальную клетку."
    back={paths.results} next={paths.results} nextLabel="Вернуться">
    <Panel className={styles.sources}>
      <h2>Основные источники научной проверки</h2>
      <p>1. Беркинблит М. Б., Фуралев В. А., Глаголев С. М. Общая биология: учебник для 10 класса. Ч. 1. 1999. § 7, с. 58–63. <a href="https://djvu.online/file/v8gx11ocYtH5u" target="_blank" rel="noreferrer">https://djvu.online/file/v8gx11ocYtH5u</a></p>
      <p>2. Юрина Н. А., Радостина А. И. Гистология: учебник. М.: Медицина, 1995. С. 18–19. <a href="https://djvu.online/file/U2JtesVd6XNtU" target="_blank" rel="noreferrer">https://djvu.online/file/U2JtesVd6XNtU</a></p>
      <p>Дополнительно: OpenStax Biology 2e, § 4.4; Alberts et al., Molecular Biology of the Cell, 4th ed., главы 6, 12, 13.</p>
      {[
        ['Экспорт РНК', 'NBK26932'], ['ЭПР', 'NBK26841'], ['Везикулярный транспорт', 'NBK26941'], ['Секреция', 'NBK26892'],
      ].map(([label, id]) => <p key={id}>{label}: <a href={`https://www.ncbi.nlm.nih.gov/books/${id}/`} target="_blank" rel="noreferrer">ncbi.nlm.nih.gov/books/{id}/</a></p>)}
    </Panel>
  </Shell>;
}

function Indexed({ total, fallback, render }: { total: number; fallback: string; render: (index: number) => ReactNode }) {
  const { id } = useParams();
  if (!id || !/^\d+$/.test(id)) return <Navigate to={fallback} replace/>;
  const index = Number(id) - 1;
  if (index < 0 || index >= total) return <Navigate to={fallback} replace/>;
  return render(index);
}

export function Level2Flow() {
  const [progress, setProgress] = useState(readProgress);
  // A stable callback avoids loops in the interactive map's visit tracking.
  const mark = useCallback<Mark>((stage, index) => setProgress(current => markProgress(current, stage, index)), []);
  useEffect(() => { writeProgress(progress); }, [progress]);
  const location = useLocation();
  const returnTo: unknown = location.state?.returnTo;
  const resume = typeof returnTo === 'string' && /^\/level2(?:\/(?:video|notes\/[1-3]|path\/[1-6]|quiz\/[1-6]|simulator\/[1-5]|finish|results|sources))?(?:\?.*)?$/.test(returnTo)
    ? returnTo : paths.home;
  return <Routes>
    <Route index element={<Home progress={progress}/>}/>
    <Route path="video" element={<Video progress={progress}/>}/>
    <Route path="notes/:id" element={<Indexed total={3} fallback={paths.notes(0)} render={i => <Notes key={i} index={i} progress={progress} mark={mark}/>}/>}/>
    <Route path="path" element={<Navigate to={paths.route(0)} replace/>}/>
    <Route path="path/:id" element={<Indexed total={6} fallback={paths.route(0)} render={i => <Path index={i} progress={progress} mark={mark}/>}/>}/>
    <Route path="quiz/:id" element={<Indexed total={6} fallback={paths.quiz(0)} render={i => <Quiz key={i} index={i} progress={progress} mark={mark}/>}/>}/>
    <Route path="simulator/:id" element={<Indexed total={5} fallback={paths.sim(0)} render={i => {
      if (!stageDone(progress, 'questions')) return <Navigate to={paths.quiz(firstIncomplete(progress,'questions'))} replace/>;
      const next = firstIncomplete(progress, 'simulator');
      if (i > next && !stageDone(progress,'simulator')) return <Navigate to={paths.sim(next)} replace/>;
      return <Simulator key={i} index={i} progress={progress} mark={mark}/>;
    }}/>}/>
    <Route path="finish" element={<Finish progress={progress}/>}/>
    <Route path="results" element={<Results progress={progress}/>}/>
    <Route path="progress" element={<ProgressScreen progress={progress} resume={resume}/>}/>
    <Route path="sources" element={<Sources progress={progress}/>}/>
    <Route path="overview" element={<Navigate to={paths.video} replace/>}/>
    <Route path="modules" element={<Navigate to={paths.quiz(0)} replace/>}/>
    <Route path="lab/:id" element={<Navigate to={paths.quiz(0)} replace/>}/>
    <Route path="match" element={<Navigate to={paths.route(0)} replace/>}/>
    <Route path="check/:id" element={<Navigate to={paths.quiz(0)} replace/>}/>
    <Route path="*" element={<Navigate to={base} replace/>}/>
  </Routes>;
}
