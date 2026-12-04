import Header from "../components/Header";
import { useApp } from "../context/AppContext";

export default function Profile() {
  const { user } = useApp();
  return <><Header title="Profile"/><div className="page-content"><section className="panel profile-panel">
    <img src={user?.avatar || "https://i.pravatar.cc/100?img=47"} alt="Profile"/>
    <div><h2>{user?.name || "User"}</h2><p className="muted">{user?.email || "user@example.com"}</p></div>
    <div className="profile-details"><div><span>Full name</span><b>{user?.name || "User"}</b></div><div><span>Email address</span><b>{user?.email || "user@example.com"}</b></div><div><span>Account</span><b>Personal</b></div></div>
  </section></div></>;
}