import type { ReactNode } from 'react';
import type { AnswerState } from '../../../types';

export interface TagProps {
  state?: AnswerState;
  children: ReactNode;
}

/** Тег-ответ (макет → Design System → Tag / Answer).
 *  TODO: вёрстка. */
export function Tag(_props: TagProps) {
  return null;
}
