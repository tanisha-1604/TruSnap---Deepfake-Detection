import { Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import UploadDashboard from './components/UploadDashboard';
import AnalyzingScreen from './components/AnalyzingScreen';
import AnalysisReport from './components/AnalysisReport';
import Methodology from './components/Methodology';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/upload" element={<UploadDashboard />} />
      <Route path="/analyzing" element={<AnalyzingScreen />} />
      <Route path="/report" element={<AnalysisReport />} />
      <Route path="/methodology" element={<Methodology />} />
    </Routes>
  );
}

export default App;
