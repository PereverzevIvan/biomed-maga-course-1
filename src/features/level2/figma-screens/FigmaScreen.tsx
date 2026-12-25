import { useLayoutEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { completedCount } from '../level2Progress';
import { NoteScreen } from '../notes/NoteScreen';
import Home from './Home';
import Video from './Video';
import NotesMenu from './NotesMenu';
import Modules from './Modules';
import Note01 from './Note01';
import Note04 from './Note04';
import Note05 from './Note05';
import Note06 from './Note06';
import Note07 from './Note07';
import './frames.css';
import './surface.scss';
import '@fontsource/nunito/latin-400.css';
import '@fontsource/nunito/cyrillic-400.css';
import '@fontsource/nunito/latin-700.css';
import '@fontsource/nunito/cyrillic-700.css';
import '@fontsource/nunito/latin-800.css';
import '@fontsource/nunito/cyrillic-800.css';

const pages = {
  home: [Home, '/level2/overview'],
  video: [Video, '/level2/notes'],
  notes: [NotesMenu, '/level2/notes/01'],
  modules: [Modules, '/level2/lab/01'],
  '01': [Note01, '/level2/notes/02'],
  '04': [Note04, '/level2/notes/05'],
  '05': [Note05, '/level2/notes/06'],
  '06': [Note06, '/level2/notes/07'],
  '07': [Note07, '/level2/notes/08'],
} as const;
type Page = keyof typeof pages;

/** Fixed 1440 × 960 learning canvas. Scale proportionally rather than stretch diagrams. */
export function FigmaScreen({ page }: { page: Page }) {
  const navigate = useNavigate();
  const host = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const element = host.current;
    if (!element) return;
    const update = () => setScale(Math.min(1, Math.max(0.55, element.clientWidth / 1440)));
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    return () => observer.disconnect();
  }, []);
  const [View, next] = pages[page];
  function activate(to: string) {
    if (to !== '#') navigate(to);
  }
  return <div className="figma-surface" ref={host}>
    <div className="figma-viewport" style={{ width: 1440 * scale, height: 960 * scale }}>
      <div className="figma-canvas" style={{ transform: `scale(${scale})` }}>
        <View activate={activate} primary={() => activate(next)} progress={completedCount()} />
      </div>
    </div>
  </div>;
}
export function FigmaNoteRoute() {
  const { id } = useParams();
  if (id === '01' || id === '04' || id === '05' || id === '06' || id === '07') {
    return <FigmaScreen page={id} />;
  }
  return <NoteScreen />;
}
