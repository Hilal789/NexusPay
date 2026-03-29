import { CreditCard, Smartphone, Banknote, QrCode, Wifi, ShieldCheck } from 'lucide-react';

const Services = () => {
  const servicesList = [
    { title: "Domestic Money Transfer", desc: "Instantly transfer money across the country with 99.9% uptime.", icon: Banknote, color: "text-emerald-500", bg: "bg-emerald-100 dark:bg-emerald-500/20" },
    { title: "Aadhar Enabled Payment", desc: "Cash withdrawal and balance enquiry using Aadhaar authentication.", icon: ShieldCheck, color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-500/20" },
    { title: "Micro ATM", desc: "Portable card swipe machines enabling cash withdrawals easily.", icon: CreditCard, color: "text-purple-500", bg: "bg-purple-100 dark:bg-purple-500/20" },
    { title: "Mobile & DTH Recharge", desc: "Instant recharge services for all major telecom operators.", icon: Smartphone, color: "text-pink-500", bg: "bg-pink-100 dark:bg-pink-500/20" },
    { title: "Bharat Bill Payment", desc: "Pay electricity, water, gas, and fastag bills from a unified platform.", icon: Wifi, color: "text-orange-500", bg: "bg-orange-100 dark:bg-orange-500/20" },
    { title: "UPI & QR Payments", desc: "Accept contactless payments instantly directly into your bank.", icon: QrCode, color: "text-indigo-500", bg: "bg-indigo-100 dark:bg-indigo-500/20" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">API Services</h1>
          <p className="text-gray-500 dark:text-gray-400">Manage and integrate payment solutions into your workflow.</p>
        </div>
        <button className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition shadow-sm">
          Browse API Docs
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {servicesList.map((srv, idx) => (
          <div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition group cursor-pointer">
            <div className={`w-14 h-14 rounded-2xl ${srv.bg} ${srv.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
              <srv.icon size={28} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{srv.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{srv.desc}</p>
            <div className="flex items-center text-sm font-semibold text-primary-600 dark:text-primary-400 group-hover:underline">
              Activate Service &rarr;
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
