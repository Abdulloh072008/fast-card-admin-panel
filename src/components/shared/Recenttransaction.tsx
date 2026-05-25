import { Badge } from "../../components/ui/badge";

const transactions = [
  { name: "Jagarnath S.", date: "24.05.2023", amount: "$124.97", status: "Paid" },
  { name: "Anand G.",     date: "23.05.2023", amount: "$35.42",  status: "Pending" },
  { name: "Kartik S.",    date: "23.05.2023", amount: "$99.90",  status: "Paid" },
  { name: "Rakesh S.",    date: "22.05.2023", amount: "$144.94", status: "Pending" },
  { name: "Anup S.",      date: "22.05.2023", amount: "$70.52",  status: "Paid" },
  { name: "Jimmy P.",     date: "22.05.2023", amount: "$70.52",  status: "Paid" },
];

export default function RecentTransactions() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Recent Transactions</h3>
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-100">
            {["Name", "Date", "Amount", "Status"].map((h) => (
              <th key={h} className="text-left text-[11px] font-medium text-gray-400 pb-2.5">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.name + tx.date} className="border-b border-gray-50 last:border-0">
              <td className="py-2.5 text-xs font-medium text-gray-700">{tx.name}</td>
              <td className="py-2.5 text-xs text-gray-400">{tx.date}</td>
              <td className="py-2.5 text-xs text-gray-700">{tx.amount}</td>
              <td className="py-2.5">
                <Badge className={
                  tx.status === "Paid"
                    ? "bg-emerald-50 text-emerald-600 border-0 text-[10px] px-2 py-0.5 rounded-full"
                    : "bg-amber-50 text-amber-600 border-0 text-[10px] px-2 py-0.5 rounded-full"
                }>
                  {tx.status}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}