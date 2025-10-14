import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Modules from './pages/Modules';
import MCCDetail from './pages/MCCDetail';
import FicheMcc from './pages/FicheMcc';
import KanbanOrder from './pages/KanbanOrder';
import KanbanOrderPrint from './pages/KanbanOrderPrint';
import SuiviOFs from './pages/SuiviOFs';
import OrdresFabrication from './pages/OrdresFabrication';
import PlanningOFs from './pages/PlanningOFs';
import ParametresGeneraux from './pages/ParametresGeneraux';
import ImportExcel from './pages/ImportExcel';
import GestionUsers from './pages/GestionUsers';
import ListeMoules from './pages/ListeMoules';

function App() {
  return (
    <Router>
      <div className="app">
        <Sidebar />
        <Routes>
          <Route path="/modules" element={<Modules />} />
          <Route path="/mcc/:id" element={<MCCDetail />} />
          <Route path="/fiche-mcc/:id" element={<FicheMcc />} />
          <Route path="/kanban-order" element={<KanbanOrder />} />
          <Route path="/print-mcc/:id" element={<KanbanOrderPrint />} />
          <Route path="/suivi-ofs" element={<SuiviOFs />} />
          <Route path="/ordres-fabrication" element={<OrdresFabrication />} />
          <Route path="/planning-ofs" element={<PlanningOFs />} />
          <Route path="/parametres-generaux" element={<ParametresGeneraux />} />
          <Route path="/importation" element={<ImportExcel />} />
          <Route path="/gestion-users" element={<GestionUsers />} />
          <Route path="/liste-modeles" element={<ListeMoules />} />
          <Route path="/" element={<Modules />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
