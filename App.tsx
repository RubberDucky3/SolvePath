
import React from 'react';
import { MemoryRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ProblemExplorer from './components/ProblemExplorer';
import SolutionDetail from './components/SolutionDetail';
import ResearchLibrary from './components/ResearchLibrary';
import ImpactTracker from './components/ImpactTracker';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/explore" element={<ProblemExplorer />} />
          <Route path="/solution/:id" element={<SolutionDetail />} />
          <Route path="/library" element={<ResearchLibrary />} />
          <Route path="/impact" element={<ImpactTracker />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
