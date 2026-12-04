import { ArrowDownLeft, ArrowUpRight, Pencil, Trash2 } from "lucide-react";

const money = (amount) => `${amount >= 0 ? "+" : "-"}₹${Math.abs(Number(amount)).toLocaleString("en-IN")}`;
const dateText = (value) => new Date(value).toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", hour12: true });

export default function TransactionTable({ transactions, onEdit, onDelete, compact = false }) {
  if (!transactions.length) return <div className="empty-state"><span>No transactions found</span><small>Add a transaction to see it here.</small></div>;
  return <div className="table-wrap"><table className="transactions-table">
    <thead><tr><th>Transaction Name</th><th>Category</th><th>Date</th><th>Amount</th><th aria-label="Actions"/></tr></thead>
    <tbody>{transactions.map((item) => <tr key={item.id}>
      <td><div className="transaction-name"><span className={`direction-icon ${Number(item.amount) >= 0 ? "positive" : "negative"}`}>{Number(item.amount) >= 0 ? <ArrowUpRight size={16}/> : <ArrowDownLeft size={16}/>}</span>{item.name}</div></td>
      <td>{item.category}</td><td>{dateText(item.date)}</td>
      <td className={Number(item.amount) >= 0 ? "amount-positive" : "amount-negative"}>{money(Number(item.amount))}</td>
      <td><div className="row-actions"><button className="icon-button edit" onClick={() => onEdit(item)} aria-label="Edit transaction"><Pencil size={16}/></button><button className="icon-button delete" onClick={() => onDelete(item.id)} aria-label="Delete transaction"><Trash2 size={16}/></button></div></td>
    </tr>)}</tbody>
  </table></div>;
}