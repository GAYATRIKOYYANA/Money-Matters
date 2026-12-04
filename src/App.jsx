import { Navigate, Route, Routes } from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Profile from "./pages/Profile";
import Login from "./pages/Login";

function ProtectedLayout() {
  const { user } = useApp();
  if (!user) return <Navigate to="/login" replace/>;
  return <div className="app-shell"><Sidebar/><main className="main-area"><Routes>
    <Route path="/" element={<Dashboard/>}/><Route path="/transactions" element={<Transactions/>}/><Route path="/profile" element={<Profile/>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></main></div>;
}

function AppRoutes() {
  const { user } = useApp();
  return <Routes><Route path="/login" element={user ? <Navigate to="/" replace/> : <Login/>}/><Route path="/*" element={<ProtectedLayout/>}/></Routes>;
}

export default function App() {
  return <AppProvider><AppRoutes/></AppProvider>;
}