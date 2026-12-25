import { Button } from '../../../components/ui/Button/Button';

export interface FigmaPageProps {
  activate: (to: string) => void;
  primary: () => void;
  progress: number;
}

// Use the project's existing accessible button; the frame supplies only its position.
export function FrameButton({ className, label = 'Продолжить  →', onClick }: {
  className: string;
  label?: string;
  onClick: () => void;
}) {
  return <Button className={className + ' figma-primary'} onClick={onClick}>{label}</Button>;
}
