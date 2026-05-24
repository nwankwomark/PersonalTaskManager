import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CoverPage from "./pages/CoverPage";
import MyTask from "./pages/MyTask";
import NewTask from "./pages/NewTask";
import EditTask from "./pages/EditTask";
import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";
function App() {
  // Base URL FOR API request from our backend
  const baseURL = "https://personaltaskmanager-ls2r.onrender.com";
  return (
    <>
      <BrowserRouter>
        <Toaster position="top-right" />
        <Navbar />
        <Routes>
          <Route path="/" element={<CoverPage />} />
          <Route path="/tasks" element={<MyTask baseURL={baseURL} />} />
          <Route path="/new" element={<NewTask baseURL={baseURL} />} />
          <Route path="/edit/:id" element={<EditTask baseURL={baseURL} />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
// https://personaltaskmanager-ls2r.onrender.com
