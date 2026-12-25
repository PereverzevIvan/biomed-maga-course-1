import { SortingScreen, ExperimentScreen, IntroductionScreen, RouteScreen, SimulationScreen, SimulationCompleteScreen, SourcesScreen } from '../features/level2/practice/PracticeScreens';
import { Level2HomeScreen } from '../features/level2/Level2HomeScreen';
import { LearningOverviewScreen } from '../features/level2/LearningOverviewScreen';
import { ModulesScreen } from '../features/level2/modules/ModulesScreen';
import { NoteScreen } from '../features/level2/notes/NoteScreen';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProgressProvider } from '../features/progress/ProgressContext';
import { LevelSelectScreen } from '../features/levels/LevelSelectScreen';
import { StartScreen } from '../features/start/StartScreen';
import { LabScreen } from '../features/level2/lab/LabScreen';
import { PathScreen } from '../features/level2/path/PathScreen';
import { QuizScreen as Level2QuizScreen } from '../features/level2/quiz/QuizScreen';
import { MatchScreen } from '../features/level2/match/MatchScreen';
import { Level2SummaryScreen } from '../features/level2/Level2SummaryScreen';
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
          <Route path="/level2" element={<Level2HomeScreen />} />
          <Route path="/level2/overview" element={<LearningOverviewScreen />} />
          <Route path="/level2/notes" element={<Navigate to="/level2/notes/01" replace />} />
          <Route path="/level2/notes/:id" element={<NoteScreen />} />
          <Route path="/level2/modules" element={<ModulesScreen />} />
          <Route path="/level2/lab/:id" element={<LabScreen />} />
          <Route path="/level2/sort/:id" element={<SortingScreen />} />
          <Route path="/level2/experiments" element={<ExperimentScreen />} />
          <Route path="/level2/introduction/:id" element={<IntroductionScreen />} />
          <Route path="/level2/route" element={<RouteScreen />} />
          <Route path="/level2/simulation/:id" element={<SimulationScreen />} />
          <Route path="/level2/simulation-complete" element={<SimulationCompleteScreen />} />
          <Route path="/level2/sources" element={<SourcesScreen />} />
          <Route path="/level2/path" element={<PathScreen />} />
          <Route path="/level2/match" element={<MatchScreen />} />
          <Route path="/level2/results" element={<Level2SummaryScreen mode="results" />} />
          <Route path="/level2/progress" element={<Level2SummaryScreen mode="progress" />} />
          <Route path="/level2/check/:id" element={<Level2QuizScreen kind="checkpoint" />} />
          <Route path="/level2/quiz/:id" element={<Level2QuizScreen kind="question" />} />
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