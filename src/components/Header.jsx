import { Plus } from "lucide-react";

export default function Header({ title, onAdd, actionLabel = "Add Transaction" }) {
  return <header className="page-header"><h1>{title}</h1>{onAdd && <button className="primary-button" onClick={onAdd}><Plus size={17}/>{actionLabel}</button>}</header>;
}