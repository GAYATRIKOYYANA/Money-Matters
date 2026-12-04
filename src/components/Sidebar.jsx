import { NavLink, useNavigate } from "react-router-dom";
import { ChartNoAxesCombined, House, ReceiptText, UserRound, LogOut, WalletCards } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Sidebar() {
  const { user, logout } = useApp();
  const navigate = useNavigate();
  const leave = async () => { await logout(); navigate("/login"); };
  return (
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark"><WalletCards size={22}/></span><span><b>Money</b> <strong>Matters</strong></span></div>
      <nav className="nav-links">
        <NavLink to="/" end><House size={20}/>Dashboard</NavLink>
        <NavLink to="/transactions"><ReceiptText size={20}/>Transactions</NavLink>
        <NavLink to="/profile"><UserRound size={20}/>Profile</NavLink>
      </nav>
      <div className="sidebar-user">
        <img src={user?.avatar || "https://i.pravatar.cc/100?img=47"} alt="User avatar"/>
        <div className="user-copy"><b>{user?.name || "User"}</b><span>{user?.email || "user@example.com"}</span></div>
        <button className="icon-button" onClick={leave} title="Log out"><LogOut size={18}/></button>
      </div>
    </aside>
  );
}