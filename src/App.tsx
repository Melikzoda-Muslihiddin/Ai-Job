import { Provider } from 'jotai';
import { RouterProvider } from 'react-router';
import { router } from './router/index.tsx'

import { Toaster } from 'sonner';

import { ThemeProvider } from './context/ThemeContext.tsx';

function App() {
  return (
    <Provider>
      <ThemeProvider>
        <Toaster position="top-right" richColors />
        <RouterProvider router={router} />
      </ThemeProvider>
    </Provider>
  );
}

export default App;
