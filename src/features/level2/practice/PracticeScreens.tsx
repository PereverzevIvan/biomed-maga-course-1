import { useState, useEffect } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { ScreenLayout } from '../../../components/layout/ScreenLayout/ScreenLayout';
import { Button } from '../../../components/ui/Button/Button';
import { CellDiagram } from '../../../components/illustrations/CellDiagram/CellDiagram';
import { LEVEL2_LINKS } from '../level2Header';
import { markModule, completedCount, markSimulation, isSimulationComplete, completeStage } from '../level2Progress';
import { pathProcesses } from '../path/pathData';
import transcription from '../../../components/illustrations/notes/nuclear-transcription.svg';
import pore from '../../../components/illustrations/notes/nuclear-pore-export.svg';
import ribosome from '../figma-assets/9b9ca0046459ebb2.svg';
import vesicle from '../figma-assets/2212378c011cacb4.svg';
import golgi from '../figma-assets/2315f554ce98b842.svg';
import atp from '../figma-assets/atp.svg';
import motorprotein from '../figma-assets/motor-protein.svg';
import styles from './PracticeScreens.module.scss';

const phases = ['Синтез белка','Обработка в ЭПР','Транспорт из ЭПР','Аппарат Гольджи','Везикула','Экзоцитоз'];
function Chips({ active }: { active: number }) {
  return <div className={styles.chips}>{phases.map((title,i) => <span className={i===active ? styles.active : ''} key={title}>{i+1} {title}</span>)}</div>;
}

const sortCases = [
  { title: 'Рецептор ЛПНП', desc: 'Связывает частицы липопротеинов низкой плотности снаружи клетки и участвует в их поглощении.', correct: 2, why: 'Рецептор должен встроиться в плазматическую мембрану, чтобы взаимодействовать с молекулами снаружи клетки.' },
  { title: 'Катепсин D', desc: 'Расщепляет белки в кислой среде внутриклеточного компартмента.', correct: 0, why: 'Катепсин D — лизосомный фермент. После сортировки он направляется через эндосомы к лизосоме.' }
];
const sortAnswers = ['Через эндосомы к лизосоме','Во внеклеточную среду','В плазматическую мембрану'];
export function SortingScreen() {
  const { id } = useParams();
  const index = Number(id)-2;
  if (index!==0 && index!==1) return <Navigate to="/level2/sort/2" replace />;
  return <SortingView key={id} index={index} />;
}
function SortingView({index}:{index:number}) {
  const navigate=useNavigate();
  const [picked,setPicked]=useState<number|null>(null);
  const c=sortCases[index]; const correct=picked===c.correct;
  return <ScreenLayout headerTitle="Почта клетки" headerLinks={LEVEL2_LINKS} totalStages={4} activeStages={completedCount()}
      align="left" eyebrow="03 / Лаборатория · Этап 4 из 6" title="Сортировка белков"
      subtitle={`Пример ${index+2} из 3 · белок прошёл обработку в аппарате Гольджи.`}
      footerNav onBack={()=>navigate(index===0?'/level2/lab/04':'/level2/sort/2')}
      onNext={picked===null?undefined:()=>{if(!correct){setPicked(null);return;} if(index===1){markModule(4);navigate('/level2/experiments');}else navigate('/level2/sort/3');}}
      nextLabel={picked===null?'Выбери ответ':correct?'Далее':'Исправить'}>
    <Chips active={3}/>
    <div className={styles.split}>
      <section className={styles.field}>
        <div className={styles.protein}><img src={golgi} alt="Аппарат Гольджи"/><div><h2>{c.title}</h2><p>{c.desc}</p><p>Куда должен направиться этот белок после сортировки?</p></div></div>
        {sortAnswers.map((answer,i)=><button key={answer} type="button" className={[styles.answer,picked===i?(correct?styles.correct:styles.wrong):''].join(' ')} onClick={()=>setPicked(i)}><strong>{String.fromCharCode(65+i)}</strong> {answer}</button>)}
      </section>
      <aside className={styles.dark}><h2>{picked===null?'Что нужно сделать?':correct?'✓ Верно':'Попробуй ещё раз'}</h2><p>{picked===null?'Прочитай описание функции белка и выбери, в какой части клетки или во внеклеточной среде он окажется.':correct?c.why:'Назначение белка подсказывает, какой компартмент должен его получить.'}</p><p>Пример {index+2} из 3</p><Button variant="outline" onClick={()=>navigate('/level2/notes/10')}>Открыть конспект</Button></aside>
    </div>
  </ScreenLayout>;
}

const experiments=[
  ['Контрольный опыт','Везикула переместилась к мембране'],
  ['Без микротрубочки','Нет движения по микротрубочке'],
  ['Без моторного белка','Направленное движение нарушено'],
  ['Без доступной АТФ','Мотор не поддерживает движение'],
];
const parameters=['Микротрубочка','Моторный белок','АТФ'];
export function ExperimentScreen() {
  const navigate=useNavigate();
  const [index,setIndex]=useState(0);
  const [disabled,setDisabled]=useState(false);
  const [state,setState]=useState<'ready'|'running'|'observed'>('ready');
  const [observed,setObserved]=useState<number[]>([]);
  useEffect(()=>{
    if(state !== 'running') return;
    const timer=setTimeout(()=>{setObserved(prev=>prev.includes(index)?prev:[...prev,index]);setState('observed');},1700);
    return ()=>clearTimeout(timer);
  },[state,index]);
  const final=index===4;
  const next=()=>{
    if(final){markModule(5);navigate('/level2/lab/06');return;}
    if(state==='observed'){setIndex(i=>i+1);setDisabled(false);setState('ready');}
    else if(state==='ready'&&(index===0||disabled))setState('running');
  };
  return <ScreenLayout headerTitle="Почта клетки" headerLinks={LEVEL2_LINKS} totalStages={4} activeStages={completedCount()}
    align="left" eyebrow="03 / Лаборатория · Этап 5 из 6" title={final?'Эксперимент завершён':'Исследуй транспорт везикулы'}
    subtitle="Измени один параметр, запусти модель и сравни результат с исходным."
    footerNav onBack={()=>{if(index===0){navigate('/level2/sort/3');}else{setIndex(i=>i-1);setDisabled(false);setState('ready');}}}
    onNext={state==='running'||(!final&&index>0&&!disabled&&state==='ready')?undefined:next}
    nextLabel={final?'К экзоцитозу':state==='observed'?'Следующий опыт':state==='running'?'Наблюдай':'Запустить модель'}>
    <Chips active={4}/>
    <div className={styles.split}>
      <section className={styles.field}>
        <h2>{final?'Сравни результаты четырёх опытов':`Опыт ${index+1} из 4 · ${experiments[index][0]}`}</h2>
        {final?<div className={styles.experimentTable}>{experiments.map(([name,result],i)=><div key={name}><strong>0{i+1} · {name}</strong><p>{result}</p></div>)}</div>:<>
          
<div className={styles.model} aria-label="Упрощённая модель транспорта везикулы">
  <span className={styles.start}>Старт</span>
  <span className={styles.end}>К мембране</span>

  <div className={styles.membrane}>
    <span>Плазматическая мембрана</span>
  </div>

  <div
    className={`${styles.microtubule} ${
      index === 1 && disabled ? styles.hiddenTrack : ''
    }`}
  />

  <div
    className={`${styles.cargo} ${
      // Везикула едет к мембране и остаётся там до конца наблюдения
      // (state !== 'ready'), кроме опытов с выключенным параметром.
      state !== 'ready' &&
      !(index === 1 && disabled) &&
      !(index === 2 && disabled) &&
      !(index === 3 && disabled)
        ? styles.moving
        : ''
    }`}
  >
    <img src={vesicle} alt="Секреторная везикула" />

    {!(index === 2 && disabled) && (
      <img
        className={styles.motorImage}
        src={motorprotein}
        alt="Моторный белок кинезин"
      />
    )}

    <img
      className={`${styles.atpImage} ${
        index === 3 && disabled ? styles.atpInactive : ''
      }`}
      src={atp}
      alt="Молекула АТФ"
    />
  </div>
</div>

          <div className={styles.switches}>{parameters.map((param,i)=><button key={param} type="button" disabled={index!==i+1||state!=='ready'} aria-pressed={!(index===i+1&&disabled)} onClick={()=>setDisabled(v=>!v)}><b>{param}</b><span>{index===i+1&&disabled?'ВЫКЛ':'ВКЛ'}</span><small>{index===i+1?'Измени условие':'Фиксированное условие'}</small></button>)}</div>
          <p aria-live="polite">{state==='running'?'Наблюдай за перемещением везикулы…':state==='observed'?experiments[index][1]:index===0?'Все условия выполнены. Запусти контрольный опыт.':`Отключи только параметр «${parameters[index-1]}».`}</p>
          <small>Один механизм транспорта · схема не в масштабе</small>
        </>}
      </section>
      <aside className={styles.dark}>
        <h2>{final?'Вывод эксперимента':'Таблица наблюдений'}</h2>
        {final?<><strong className={styles.big}>4 / 4</strong><p>Для показанного моторного транспорта необходимы микротрубочка, функционирующий моторный белок и доступная АТФ.</p><p>Это упрощённая модель одного механизма, а не всех способов движения везикул.</p><Button variant="outline" onClick={()=>{setIndex(0);setObserved([]);setState('ready');setDisabled(false);}}>Повторить опыты</Button></>:<>
        <div className={styles.observations}>{experiments.map(([name,result],i)=><div key={name}><strong>{observed.includes(i)?'✓':'○'} {name}</strong><p>{observed.includes(i)?result:'Ещё не проверено'}</p></div>)}</div><p>Завершено {observed.length} / 4 опытов</p></>}
      </aside>
    </div>
  </ScreenLayout>;
}

const intro=[
  {name:'Транскрипция', image:transcription, label:'ДНК остаётся в ядре', text:'В ядре по ДНК образуется РНК, которая проходит созревание.'},
  {name:'Экспорт мРНК', image:pore, label:'Переносится мРНК', text:'Зрелая мРНК проходит через комплекс ядерной поры в цитозоль.'},
  {name:'Трансляция', image:ribosome, label:'Образуется полипептид', text:'Рибосома начинает синтез цепи по мРНК. С этого момента начинается путь белка.'}
];
export function IntroductionScreen() {
  const {id}=useParams(); const i=Number(id)-1; const navigate=useNavigate();
  if(i<0||i>2||!Number.isInteger(i))return <Navigate to="/level2/introduction/1" replace/>;
  return <ScreenLayout headerTitle="Почта клетки" headerLinks={LEVEL2_LINKS} totalStages={4} activeStages={completedCount()}
    align="left" eyebrow="03 / Самостоятельная работа · Введение" title="Сначала информация, затем белок"
    subtitle="Коротко вспомним, что происходит до начала секреторного пути." footerNav
    onBack={()=>navigate(i>0?`/level2/introduction/${i}`:'/level2/lab/06')}
    onNext={()=>navigate(i===2?'/level2/simulation/1':`/level2/introduction/${i+2}`)} nextLabel={i===2?'К симуляции':'Продолжить'}>
    <div className={styles.introGrid}>{intro.map((item,k)=><article key={item.name} className={`${styles.card} ${i===k?styles.activeCard:''}`}><h2>0{k+1} {item.name}</h2><img src={item.image} alt={item.name}/><p>{item.label}</p></article>)}</div>
    <div className={styles.banner}><h2>{intro[i].name}</h2><p>{intro[i].text}</p></div>
    <Button variant="outline" onClick={()=>navigate('/level2/simulation/1')}>Пропустить вступление</Button>
  </ScreenLayout>;
}

const pointData=[
  {letter:'D',name:'Рибосомы',marker:6},{letter:'H',name:'Шероховатый ЭПР',marker:5},
  {letter:'B',name:'Транспортная везикула',marker:13},{letter:'I',name:'Аппарат Гольджи',marker:10},
  {letter:'A',name:'Секреторная везикула',marker:14},{letter:'G',name:'Плазматическая мембрана',marker:1},
  {letter:'F',name:'Митохондрия',marker:7},{letter:'C',name:'Ядрышко',marker:4},{letter:'E',name:'Лизосома',marker:11},
];
// Позиции букв на схеме клетки (cell.svg): каждая буква стоит на своей
// органелле — проценты от размеров изображения.
const ROUTE_COORDS: Record<string, { left: string; top: string }> = {
  D: { left: '28%', top: '48%' }, // рибосомы
  H: { left: '50%', top: '89%' }, // шероховатый ЭПР
  B: { left: '50%', top: '43%' }, // транспортная везикула
  I: { left: '67%', top: '41%' }, // аппарат Гольджи
  A: { left: '75%', top: '60%' }, // секреторная везикула
  G: { left: '50%', top: '3%' }, // плазматическая мембрана
  F: { left: '23%', top: '47%' }, // митохондрия
  C: { left: '40%', top: '64%' }, // ядрышко
  E: { left: '75%', top: '39%' }, // лизосома
};
const coords=pointData.map(p=>ROUTE_COORDS[p.letter]);
function RouteMap({route,onChoose,wrongAt}:{route:number[];onChoose?:(i:number)=>void;wrongAt?:number}) {
  return <div className={styles.map}>
    <CellDiagram/>
    <svg className={styles.connections} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {Array.from({length:Math.max(route.length-1,0)},(_,k)=><line key={k} x1={parseFloat(coords[route[k]].left)} y1={parseFloat(coords[route[k]].top)} x2={parseFloat(coords[route[k+1]].left)} y2={parseFloat(coords[route[k+1]].top)} />)}
    </svg>
    {pointData.map((p,i)=>{
      const pos=route.indexOf(i);
      const wrong=wrongAt!==undefined&&pos===wrongAt;
      return <button key={p.letter} className={[styles.point,pos>=0?styles.chosen:'',wrong?styles.pointWrong:''].filter(Boolean).join(' ')} style={coords[i]} aria-label={`${p.letter} · ${p.name}`} disabled={!onChoose} type="button" onClick={()=>onChoose?.(i)}>{p.letter}{pos>=0?`·${pos+1}`:''}</button>;
    })}
  </div>;
}

/** Последствия для клетки, если этап маршрута пропущен или заменён. */
const STAGE_CONSEQUENCES = [
  'Без синтеза на рибосомах белка не существует: секреторный путь не начинается.',
  'Без обработки в ЭПР полипептид не сворачивается в функциональный белок и не получает начальную модификацию.',
  'Без транспортной везикулы белок не покидает ЭПР и не доходит до аппарата Гольджи.',
  'Без аппарата Гольджи белок не модифицируется, не сортируется и не упаковывается в везикулы.',
  'Без секреторной везикулы обработанный белок не доходит до мембраны клетки.',
  'Без слияния с мембраной белок не выходит за пределы клетки: секреция не происходит.',
];

export function RouteScreen(){
  const navigate=useNavigate();
  // Маршрут строится кликами в любом порядке: ошибки допустимы.
  const [route,setRoute]=useState<number[]>([]);
  const [message,setMessage]=useState('');
  function choose(i:number){
    if(route.includes(i)){setMessage('Эта структура уже стоит в маршруте. Можно отменить последний шаг.');return;}
    if(route.length>=6){setMessage('В маршруте уже шесть точек. Отмени шаг или сбрось маршрут.');return;}
    setRoute(prev=>[...prev,i]);
    setMessage('');
  }
  // Первая ошибка — позиция, где выбранная точка не совпадает с этапом.
  const wrongAt=route.length===6?route.findIndex((point,k)=>point!==k):-1;
  const report=wrongAt>=0
    ? `Первая ошибка на шаге ${wrongAt+1}: ты выбрал(а) «${pointData[route[wrongAt]].name}», а здесь должен быть «${pointData[wrongAt].name}». ${STAGE_CONSEQUENCES[wrongAt]}${route[wrongAt]>=6?` Кроме того, «${pointData[route[wrongAt]].name}» имеет другое назначение и не входит в маршрут типичного секретируемого белка.`:''}`
    : null;
  const asideMessage=report
    ? report
    : route.length===6
      ? 'Маршрут верный — можно запускать симуляцию.'
      : message||'Нажми на точки на клетке. Порядок можно изменить до запуска.';
  return <ScreenLayout headerTitle="Почта клетки" headerLinks={LEVEL2_LINKS} totalStages={4} activeStages={completedCount()}
    align="left" eyebrow="03 / Проверка" title="Построй путь белка" subtitle="Соедини этапы на клетке — проверь, помнишь ли ты путь белка."
    footerNav onBack={()=>navigate('/level2/simulation-complete')} onNext={route.length===6&&wrongAt<0?()=>navigate('/level2/check/0'):undefined} nextLabel="К проверке">
    <div className={styles.split}>
      <section className={styles.field}><RouteMap route={route} onChoose={choose} wrongAt={wrongAt>=0?wrongAt:undefined}/><small>Условная карта: точки — этапы, линии — порядок, а не физические траектории.</small>
      <div className={styles.legend}>{[...pointData].sort((a,b)=>a.letter.localeCompare(b.letter)).map(p=><button type="button" key={p.letter} onClick={()=>choose(pointData.indexOf(p))}>{p.letter} · {p.name}</button>)}</div></section>
      <aside className={styles.dark}><h2>Твой маршрут · {route.length}/6</h2><div className={styles.routeList}>{phases.map((_,i)=>{
        const picked=i<route.length?route[i]:null;
        const isWrong=wrongAt===i;
        return <div key={i} className={isWrong?styles.routeRowWrong:undefined}>{i+1} &nbsp; {picked!==null?pointData[picked].name:'Выбери точку'}{isWrong?' · ошибка':''}</div>;
      })}</div><p aria-live="polite">{asideMessage}</p>
      <div className={styles.actions}><Button variant="outline" disabled={!route.length} onClick={()=>{setRoute(v=>v.slice(0,-1));setMessage('');}}>Отменить шаг</Button><Button variant="teal" onClick={()=>{setRoute([]);setMessage('');}}>Сбросить</Button></div>
      <Button variant="outline" onClick={()=>setMessage(route.length<6?`Следующий этап: ${pointData[route.length].name}.`:'Маршрут заполнен.')}>Нужна подсказка?</Button></aside>
    </div>
  </ScreenLayout>;
}
export function SimulationScreen(){
  const {id}=useParams();const i=Number(id)-1;
  if(!Number.isInteger(i)||i<0||i>5)return <Navigate to="/level2/simulation/1" replace/>;
  // key по номеру этапа: наблюдение каждого этапа начинается заново.
  return <SimulationView key={id} i={i}/>;
}

/** Экран «03 / Симуляция · Этап N из 6»: пошаговое наблюдение за состоянием
 *  белка. Наблюдение пройдено до последнего шага — только тогда доступен
 *  переход дальше. */
function SimulationView({i}:{i:number}){
  const navigate=useNavigate();
  const process=pathProcesses[i];
  const total=process.states.length;
  // -1 — наблюдение не запущено; 0..total-1 — текущий шаг.
  const [step,setStep]=useState(-1);
  const observed=step>=total-1;
  useEffect(()=>{
    if(step<0||observed)return;
    const timer=setTimeout(()=>setStep(s=>s+1),1800);
    return ()=>clearTimeout(timer);
  },[step,observed]);
  return <ScreenLayout headerTitle="Почта клетки" headerLinks={LEVEL2_LINKS} totalStages={4} activeStages={completedCount()} align="left"
    eyebrow={`03 / Симуляция · Этап ${i+1} из 6`} title={process.title} subtitle="Наблюдай, как меняется состояние белка."
    footerNav onBack={()=>navigate(i>0?`/level2/simulation/${i}`:'/level2/introduction/3')}
    onNext={observed?()=>{markSimulation(i+1);if(isSimulationComplete())completeStage(3);navigate(i<5?`/level2/simulation/${i+2}`:'/level2/simulation-complete');}:undefined}
    nextLabel={observed?'Продолжить':'Наблюдение не завершено'}>
    <Chips active={i}/><div className={styles.split}><section className={styles.field}>
      <RouteMap route={Array.from({length:i+1},(_,k)=>k)}/>
      {/* Путь белка до текущего этапа: что преодолел и что делает здесь. */}
      <div className={styles.pathSoFar}>
        <h3>Путь белка до этого места</h3>
        <p className={styles.pathLegend}>✓ — этап преодолён, → — текущий этап.</p>
        <ol>
          {pathProcesses.slice(0,i+1).map((p,k)=>(
            <li key={p.id} className={k===i?styles.pathCurrent:undefined}>
              <strong>{k===i?'→':'✓'} {p.id} · {p.title}</strong>
              <p>{p.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
    <aside className={styles.dark}>
      <h2>{process.title}</h2>
      <div className={styles.simDots} aria-hidden="true">{process.states.map((_,k)=><span key={k} className={k<=step?styles.simDotOn:styles.simDot}/>)}</div>
      <p className={styles.simCaption} aria-live="polite">
        {step<0
          ? 'Нажми «Запустить наблюдение» — состояние белка будет меняться по шагам.'
          : process.states[step]}
      </p>
      {step<0
        ? <Button variant="teal" onClick={()=>setStep(0)}>Запустить наблюдение</Button>
        : observed
          ? <p className={styles.simHint}>✓ Наблюдение завершено: можно продолжать.</p>
          : <p className={styles.simHint}>Наблюдение… шаг {step+1} из {total}.</p>}
      <p>{process.description}</p>
      <Button variant="outline" onClick={()=>navigate(process.noteTo)}>К конспекту</Button>
    </aside></div>
  </ScreenLayout>;
}
export function SimulationCompleteScreen(){
  const navigate=useNavigate();
  
  return <ScreenLayout headerTitle="Почта клетки" headerLinks={LEVEL2_LINKS} totalStages={4} activeStages={completedCount()} align="left" eyebrow="03 / Симуляция" title="Белок выделен за пределы клетки" subtitle="Все этапы типичного секреторного пути завершены." footerNav onBack={()=>navigate('/level2/simulation/6')} onNext={()=>navigate('/level2/route')} nextLabel="К маршруту">
    <div className={styles.split}><section className={styles.field}><RouteMap route={[0,1,2,3,4,5]}/><div className={styles.legend}>{pointData.map(p=><span key={p.letter}>{p.letter} · {p.name}</span>)}</div></section><aside className={styles.dark}><h2>✓ 6 из 6 этапов</h2><p>Синтез, начальная обработка, везикулярный перенос, модификация, сортировка и секреция завершены.</p><p>Это путь растворимого секретируемого белка. Другие белки могут оставаться в клетке.</p><Button variant="outline" onClick={()=>navigate('/level2/simulation/1')}>Повторить симуляцию</Button></aside></div>
  </ScreenLayout>;
}
export function SourcesScreen(){
  const navigate=useNavigate();
  return <ScreenLayout headerTitle="Почта клетки" headerLinks={LEVEL2_LINKS} totalStages={4} activeStages={completedCount()} align="left" eyebrow="Справка" title="Научные источники" subtitle="Схемы условны, масштаб и траектории не воспроизводят реальную клетку." footerNav onBack={()=>navigate('/level2/results')}>
    <section className={styles.card}><h2>Основные источники научной проверки</h2><ol><li>Беркинблит М. Б., Фуралев В. А., Глаголев С. М. Общая биология.</li><li>Юрина Н. А., Радостина А. И. Гистология: учебник.</li><li>OpenStax Biology 2e, § 4.4. The Endomembrane System and Proteins.</li></ol><p>Иллюстрации: схемы учебного проекта Cell Lab.</p></section>
  </ScreenLayout>;
}
