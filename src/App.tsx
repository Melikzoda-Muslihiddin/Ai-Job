import { Provider } from 'jotai';
import { RouterProvider } from 'react-router';
import { router } from './router/index.tsx';

import { Toaster } from 'sonner';

function App() {
  return (
    <Provider>
      <Toaster position="top-right" richColors />
      <RouterProvider router={router} />
    </Provider>
  );
}

export default App;
