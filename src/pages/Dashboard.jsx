import { useMemo, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Wallet, Plus } from "lucide-react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from "chart.js";
import Header from "../components/Header";
import TransactionTable from "../components/TransactionTable";
import TransactionModal from "../components/TransactionModal";
import { useApp } from "../context/AppContext";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function Dashboard() {
  const { transactions, addTransaction, editTransaction, removeTransaction, loading, error } = useApp();
  const [modal, setModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const credit = transactions.filter((item)=>Number(item.amount)>0).reduce((sum,item)=>sum+Number(item.amount),0);
  const debit = Math.abs(transactions.filter((item)=>Number(item.amount)<0).reduce((sum,item)=>sum+Number(item.amount),0));
  const balance = credit - debit;
  const chartData = useMemo(() => ({
    labels: ["Sat","Sun","Mon","Tue","Wed","Thu","Fri"],
    datasets: [
      { label: "Debit", data: [340,260,250,530,380,400,460], backgroundColor: "#4d76ed", borderRadius: 8, barThickness: 23 },
      { label: "Credit", data: [620,480,350,310,560,260,570], backgroundColor: "#f6a800", borderRadius: 8, barThickness: 23 },
    ],
  }), []);
  const openEdit = (item) => { setSelected(item); setModal(true); };
  const save = async (values) => { if (selected) await editTransaction(selected.id, values); else await addTransaction(values); setSelected(null); };
  return <><Header title="Accounts" onAdd={()=>{setSelected(null);setModal(true);}}/>
    <div className="page-content">
      {error && <div className="notice error-notice">{error}</div>}
      {loading && <div className="notice">Loading transactions...</div>}
      <section className="summary-grid">
        <div className="summary-card credit-card"><div><strong>₹{credit.toLocaleString("en-IN")}</strong><span>Credit</span></div><div className="summary-art"><Wallet size={64}/><ArrowDownLeft size={25}/></div></div>
        <div className="summary-card debit-card"><div><strong>₹{debit.toLocaleString("en-IN")}</strong><span>Debit</span></div><div className="summary-art"><Wallet size={64}/><ArrowUpRight size={25}/></div></div>
      </section>
      <section className="section-block"><div className="section-title-row"><h2>Last Transaction</h2><span className="balance-pill">Balance ₹{balance.toLocaleString("en-IN")}</span></div>
        <div className="panel"><TransactionTable transactions={transactions.slice(0,3)} onEdit={openEdit} onDelete={removeTransaction} compact/></div>
      </section>
      <section className="section-block"><h2>Debit &amp; Credit Overview</h2><div className="panel chart-panel"><div className="chart-summary">Track your income and expenses at a glance</div><div className="chart-area"><Bar data={chartData} options={{ responsive:true, maintainAspectRatio:false, plugins:{legend:{position:"top",align:"end",labels:{usePointStyle:true,boxWidth:8,boxHeight:8}}}, scales:{x:{grid:{display:false},border:{display:false}},y:{beginAtZero:true,grid:{color:"#edf0f5"},border:{display:false},ticks:{color:"#9aa7bb"}}}}}/></div></div></section>
    </div>
    <TransactionModal open={modal} initialValue={selected} onClose={()=>{setModal(false);setSelected(null);}} onSave={save}/>
  </>;
}