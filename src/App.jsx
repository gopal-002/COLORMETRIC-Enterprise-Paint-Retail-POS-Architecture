import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainShopPage from './MainShopPage';
import PaintCalculator from './PaintCalculator'; 
import ExplorePage from './ExplorePage'; 
// Fix: Change the path to match your actual filename "MonthlyMilestone.jsx"
import MonthlyMilestone from './MonthlyMilestone'; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainShopPage />} />
        <Route path="/calculate" element={<PaintCalculator />} />
        <Route path="/explore" element={<ExplorePage />} /> 
        
        {/* Update this route to use the new component name */}
        <Route path="/milestones" element={<MonthlyMilestone />} /> 
      </Routes>
    </Router>
  );
}

export default App;