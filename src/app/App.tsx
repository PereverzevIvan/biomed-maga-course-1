import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ProgressProvider } from '../features/progress/ProgressContext';
import { LevelSelectScreen } from '../features/levels/LevelSelectScreen';
import { StartScreen } from '../features/start/StartScreen';
import { Level2IntroScreen } from '../features/level2/Level2IntroScreen';
import { VideoLectureScreen } from '../features/level2/VideoLectureScreen';
import { NoteScreen } from '../features/level2/notes/NoteScreen';
import { LearningScreen } from '../features/learning/LearningScreen';
import { DetailRoute } from '../features/learning/DetailScreen';
import { AtlasScreen } from '../features/atlas/AtlasScreen';
import { QuizScreen } from '../features/quiz/QuizScreen';
import { MembraneIntroScreen } from '../features/membrane-lab/MembraneIntroScreen';
import { MembraneLabScreen } from '../features/membrane-lab/MembraneLabScreen';
import { SynthesisScreen } from '../features/synthesis/SynthesisScreen';
import { ResultsScreen } from '../features/results/ResultsScreen';
import { ProgressScreen } from '../features/progress/ProgressScreen';
import { FinalScreen } from '../features/progress/FinalScreen';

// Маршруты соответствуют экранам макета «Screens / Core» (00–21).
export default function App() {
  return (
    <BrowserRouter>
      <ProgressProvider>
        <Routes>
          <Route path="/" element={<LevelSelectScreen />} />
          <Route path="/level1" element={<StartScreen />} />
          <Route path="/level2" element={<Level2IntroScreen />} />
          <Route path="/level2/video" element={<VideoLectureScreen />} />
          <Route path="/level2/notes/:id" element={<NoteScreen />} />
          <Route path="/learning" element={<LearningScreen />} />
          <Route path="/learning/:slug" element={<DetailRoute />} />
          <Route path="/atlas" element={<AtlasScreen />} />
          <Route path="/quiz" element={<QuizScreen />} />
          <Route path="/membrane" element={<MembraneIntroScreen />} />
          <Route path="/lab" element={<MembraneLabScreen />} />
          <Route path="/synthesis" element={<SynthesisScreen />} />
          <Route path="/results" element={<ResultsScreen />} />
          <Route path="/progress" element={<ProgressScreen />} />
          <Route path="/final" element={<FinalScreen />} />
        </Routes>
      </ProgressProvider>
    </BrowserRouter>
  );
}