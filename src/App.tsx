import { BrowserRouter } from 'react-router-dom';
import { TawkChat } from './components/TawkChat';
import { AppRoutes } from './AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <TawkChat />
      <AppRoutes />
    </BrowserRouter>
  );
}
