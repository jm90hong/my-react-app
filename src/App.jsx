import { Routes, Route, BrowserRouter } from "react-router-dom";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import LifeCyclePage from "./pages/LifeCyclePage";
import TodoPage from "./pages/TodoPage";
import './res/css/global.css';
import PlusPage from "./pages/PlusPage";
import MinusPage from "./pages/MinusPage";
import TodoListPage from "./pages/TodoListPage";


function App() {
  return (
    <BrowserRouter>
      <Routes>
          {/* Home */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/lifecycle" element={<LifeCyclePage />} />
          <Route path="/todo/:id" element={<TodoPage />} />
          <Route path="/plus" element={<PlusPage />} />
          <Route path="/minus" element={<MinusPage />} />
          <Route path="/todos" element={<TodoListPage />} />
      </Routes>
  </BrowserRouter>
  );
}

export default App;