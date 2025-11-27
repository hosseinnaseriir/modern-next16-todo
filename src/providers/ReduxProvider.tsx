'use client';

import { Provider } from 'react-redux';
import { store } from '@/store/store';
import type { ChildrenProps } from '@/types/common.types';

export function ReduxProvider({ children }: ChildrenProps) {
  return <Provider store={store}>{children}</Provider>;
}

