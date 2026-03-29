import { useState } from 'react';
import { Filter, Download, ChevronLeft, ChevronRight, CheckCircle2, XCircle, Clock } from 'lucide-react';

const DUMMY_TRANSACTIONS = Array.from({ length: 12 }).map((_, i) => ({
  id: `TRX-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
  date: new Date(Date.now() - Math.random() * 10000000000).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }),
  merchant: ['Airtel Recharge', 'Jio Postpaid', 'Electricity Board', 'Fastag Recharge', 'Domestic Transfer'][Math.floor(Math.random() * 5)],
  amount: (Math.random() * 5000 + 100).toFixed(2),
  type: Math.random() > 0.5 ? 'Credit' : 'Debit',
  status: ['Success', 'Pending', 'Failed'][Math.floor(Math.random() * 3)],
}));

const StatusBadge = ({ status }) => {
  const styles = {
    Success: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400",
    Pending: "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400",
    Failed: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400",
  };
  const Icons = {
    Success: CheckCircle2,
    Pending: Clock,
    Failed: XCircle,
  };
  const Icon = Icons[status];
  
  return (
    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full flex items-center gap-1.5 w-max ${styles[status]}`}>
      <Icon size={14} />
      {status}
    </span>
  );
};

const Transactions = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Transactions Table</h1>
          <p className="text-gray-500 dark:text-gray-400">View and manage all payment logs in one place.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 rounded-lg shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition font-medium text-sm">
            <Filter size={16} /> Filters
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 rounded-lg shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition font-medium text-sm">
            <Download size={16} /> Export
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden flex flex-col">
        {/* Table Search */}
        <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
          <input 
            type="text" 
            placeholder="Search by ID or description..." 
            className="w-full sm:max-w-xs px-4 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Responsive Table Wrapper */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50 dark:bg-gray-900/50 text-gray-500 dark:text-gray-400 uppercase text-xs font-semibold">
              <tr>
                <th className="px-6 py-4 tracking-wider">Transaction ID</th>
                <th className="px-6 py-4 tracking-wider">Date</th>
                <th className="px-6 py-4 tracking-wider">Description</th>
                <th className="px-6 py-4 tracking-wider">Amount</th>
                <th className="px-6 py-4 tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50 text-gray-700 dark:text-gray-300">
              {DUMMY_TRANSACTIONS.map((trx) => (
                <tr key={trx.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors">
                  <td className="px-6 py-4 font-mono font-medium text-primary-600 dark:text-primary-400">{trx.id}</td>
                  <td className="px-6 py-4">{trx.date}</td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900 dark:text-white">{trx.merchant}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{trx.type}</div>
                  </td>
                  <td className="px-6 py-4 font-semibold">₹ {trx.amount}</td>
                  <td className="px-6 py-4"><StatusBadge status={trx.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Dummy */}
        <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-sm text-gray-500 dark:text-gray-400">Showing 1 to 12 of 97 entries</span>
          <div className="flex items-center gap-1">
            <button className="p-1 rounded-md text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 transition disabled:opacity-50"><ChevronLeft size={20} /></button>
            <button className="px-3 py-1 rounded-md bg-primary-600 text-white font-medium">1</button>
            <button className="px-3 py-1 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 font-medium transition">2</button>
            <button className="px-3 py-1 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 font-medium transition">3</button>
            <button className="p-1 rounded-md text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 transition disabled:opacity-50"><ChevronRight size={20} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transactions;
