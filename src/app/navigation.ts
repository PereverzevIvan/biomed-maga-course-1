import { useLocation, useNavigate } from 'react-router-dom';

/** Порядок экранов для последовательной навигации «назад / продолжить». */
export const SCREEN_PATHS = [
  '/',
  '/learning',
  '/atlas',
  '/quiz',
  '/membrane',
  '/lab',
  '/synthesis',
  '/results',
  '/progress',
  '/final',
] as const;

/** Последовательная навигация между экранами каркаса. */
export function useScreenNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const index = (SCREEN_PATHS as readonly string[]).indexOf(pathname);

  return {
    goBack: index > 0 ? () => navigate(SCREEN_PATHS[index - 1]) : undefined,
    goNext:
      index >= 0 && index < SCREEN_PATHS.length - 1
        ? () => navigate(SCREEN_PATHS[index + 1])
        : undefined,
  };
}