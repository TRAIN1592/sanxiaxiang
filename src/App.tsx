import { HashRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "@/pages/HomePage";
import ModulePage from "@/pages/ModulePage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:moduleId" element={<ModulePage />} />
      </Routes>
    </Router>
  );
}
