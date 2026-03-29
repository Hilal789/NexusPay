import { ArrowRight, ShieldCheck, Zap, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Next-Gen Fintech Infrastructure
          </h1>
          <p className="text-lg text-primary-100 mb-8 leading-relaxed">
            Empower your business with secure, scalable, and lightning-fast payment solutions. Just like iServeU, built for the modern edge.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/dashboard" className="px-6 py-3 bg-white text-primary-700 font-bold rounded-xl shadow-lg hover:bg-primary-50 transition flex items-center gap-2">
              Go to Dashboard <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        
        {/* Decorative background vectors */}
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-primary-500/30 rounded-full blur-3xl" />
        <div className="absolute right-40 -bottom-40 w-96 h-96 bg-primary-900/40 rounded-full blur-3xl" />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { icon: Zap, title: "Lightning Fast", desc: "Process thousands of transactions per second seamlessly." },
          { icon: ShieldCheck, title: "Bank-Grade Security", desc: "Encrypted at every layer to keep financial data fully secure." },
          { icon: Globe, title: "Global Reach", desc: "Accept payments from anywhere in the world effortlessly." }
        ].map((feature, idx) => (
          <div key={idx} className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-xl flex items-center justify-center mb-4">
              <feature.icon size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{feature.title}</h3>
            <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
