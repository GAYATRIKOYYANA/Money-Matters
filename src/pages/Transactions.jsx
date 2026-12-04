import { useMemo, useState } from "react";
import Header from "../components/Header";
import TransactionTable from "../components/TransactionTable";
import TransactionModal from "../components/TransactionModal";
import { useApp } from "../context/AppContext";

export default function Transactions() {
  const { transactions, addTransaction, editTransaction, removeTransaction, loading, error } = useApp();
  const [filter, setFilter] = useState("all");
  const [modal, setModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const visible = useMemo(() => transactions.filter((item) => filter === "all" || item.type === filter || (filter === "credit" && Number(item.amount)>0) || (filter === "debit" && Number(item.amount)<0)), [transactions, filter]);
  const save = async (values) => { if (selected) await editTransaction(selected.id, values); else await addTransaction(values); setSelected(null); };
  const edit = (item) => { setSelected(item); setModal(true); };
  return <><Header title="Transactions" onAdd={()=>{setSelected(null);setModal(true);}}/><div className="page-content">
    {error && <div className="notice error-notice">{error}</div>}{loading && <div className="notice">Loading transactions...</div>}
    <div className="panel transactions-panel">
      <div className="tabs">{[["all","All Transactions"],["debit","Debit"],["credit","Credit"]].map(([value,label])=><button key={value} className={filter===value?"active":""} onClick={()=>setFilter(value)}>{label}</button>)}</div>
      <TransactionTable transactions={visible} onEdit={edit} onDelete={removeTransaction}/>
    </div>
  </div><TransactionModal open={modal} initialValue={selected} onClose={()=>{setModal(false);setSelected(null);}} onSave={save}/></>;
}