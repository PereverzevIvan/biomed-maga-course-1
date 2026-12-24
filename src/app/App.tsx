import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ProgressProvider } from '../features/progress/ProgressContext';
import { LevelSelectScreen } from '../features/levels/LevelSelectScreen';
import { StartScreen } from '../features/start/StartScreen';
import { Level2IntroScreen } from '../features/level2/Level2IntroScreen';
import { LearningOverviewScreen } from '../features/level2/LearningOverviewScreen';
import { NoteScreen } from '../features/level2/notes/NoteScreen';
import { ModulesScreen } from '../features/level2/modules/ModulesScreen';
import { LabScreen } from '../features/level2/lab/LabScreen';
import { PathScreen } from '../features/level2/path/PathScreen';
import { QuizScreen as Level2QuizScreen } from '../features/level2/quiz/QuizScreen';
import { MatchScreen } from '../features/level2/match/MatchScreen';
import { Level2SummaryScreen } from '../features/level2/Level2SummaryScreen';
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
          <Route path="/level2/overview" element={<LearningOverviewScreen />} />
          <Route path="/level2/notes/:id" element={<NoteScreen />} />
          <Route path="/level2/modules" element={<ModulesScreen />} />
          <Route path="/level2/lab/:id" element={<LabScreen />} />
          <Route path="/level2/path" element={<PathScreen />} />
          <Route path="/level2/match" element={<MatchScreen />} />
          <Route path="/level2/results" element={<Level2SummaryScreen mode="results" />} />
          <Route path="/level2/progress" element={<Level2SummaryScreen mode="progress" />} />
          <Route path="/level2/check/:id" element={<Level2QuizScreen kind="checkpoint" />} />
          <Route path="/level2/quiz/:id" element={<Level2QuizScreen kind="question" />} />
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