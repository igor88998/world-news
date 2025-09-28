import React from 'react';

import { QueryProvider } from './providers';
import { AppRouter } from './router';

export const App: React.FC = () => {
  return (
    <QueryProvider>
      <AppRouter />
    </QueryProvider>
  );
};

export default App;
