import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "@/pages/HomePage";
import ModulePage from "@/pages/ModulePage";

export default function App() {
  return (
    <Router basename="/sanxiaxiang">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/qinqiang" element={<ModulePage />} />
        <Route path="/piying" element={<ModulePage />} />
        <Route path="/jianzhi" element={<ModulePage />} />
      </Routes>
    </Router>
  );
}
