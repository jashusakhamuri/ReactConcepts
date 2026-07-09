import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import Footer from './components/Footer.jsx';

import Home from './pages/Home.jsx';
import CheatSheet from './pages/CheatSheet.jsx';
import UseStatePage from './pages/UseStatePage.jsx';
import UseEffectPage from './pages/UseEffectPage.jsx';
import UseRefPage from './pages/UseRefPage.jsx';
import UseReducerPage from './pages/UseReducerPage.jsx';
import UseContextPage from './pages/UseContextPage.jsx';
import UseMemoPage from './pages/UseMemoPage.jsx';
import UseCallbackPage from './pages/UseCallbackPage.jsx';
import UseLayoutEffectPage from './pages/UseLayoutEffectPage.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-col">
        <div className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cheat-sheet" element={<CheatSheet />} />
            <Route path="/use-state" element={<UseStatePage />} />
            <Route path="/use-effect" element={<UseEffectPage />} />
            <Route path="/use-ref" element={<UseRefPage />} />
            <Route path="/use-reducer" element={<UseReducerPage />} />
            <Route path="/use-context" element={<UseContextPage />} />
            <Route path="/use-memo" element={<UseMemoPage />} />
            <Route path="/use-callback" element={<UseCallbackPage />} />
            <Route path="/use-layout-effect" element={<UseLayoutEffectPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </div>
  );
}
