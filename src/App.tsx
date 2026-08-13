import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";

/* PAGES */
import { Home } from "./pages/Home";
import { Meal } from "./pages/Meal";
import { NotFound } from "./pages/NotFound";

export function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/meal/:id" element={<Meal />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="border-t border-pantry-700 py-6 mt-10">
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.16em] text-pantry-600">
          Dados via TheMealDB - Desafio 3 - Explorador de Receitas
        </p>
      </footer>
    </div>
  );
}
