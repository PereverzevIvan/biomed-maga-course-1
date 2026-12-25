import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProgressProvider } from '../features/progress/ProgressContext';
import { LevelSelectScreen } from '../features/levels/LevelSelectScreen';
import { StartScreen } from '../features/start/StartScreen';
import { Level2Flow } from '../features/level2/v6/FlowScreen';
import { LearningScreen } from '../features/learning/LearningScreen';
import { DetailRoute } from '../features/learning/DetailScreen';
import { LevelsScreen } from '../features/learning/LevelsScreen';
import { StructuresScreen } from '../features/learning/StructuresScreen';
import { SystemScreen } from '../features/learning/SystemScreen';
import { CytoskeletonScreen } from '../features/learning/CytoskeletonScreen';
import { ErScreen } from '../features/learning/ErScreen';
import { StructureScreen } from '../features/learning/StructureScreen';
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
          <Route path="/level2/*" element={<Level2Flow />} />
          <Route path="/learning" element={<LearningScreen />} />
          <Route path="/learning/structure/5" element={<ErScreen />} />
          <Route path="/learning/structure/12" element={<CytoskeletonScreen />} />
          <Route path="/learning/structure/:id" element={<StructureScreen />} />
          <Route path="/learning/mitochondria" element={<Navigate to="/learning/structure/7" replace />} />
          <Route path="/learning/er" element={<Navigate to="/learning/structure/5" replace />} />
          <Route path="/learning/cytoskeleton" element={<Navigate to="/learning/structure/12" replace />} />
          <Route path="/learning/levels" element={<LevelsScreen />} />
          <Route path="/learning/structures" element={<StructuresScreen />} />
          <Route path="/learning/system" element={<SystemScreen />} />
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