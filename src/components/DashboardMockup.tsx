import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Users, DollarSign, Package, BarChart3, PieChart, Activity } from 'lucide-react';

export function MiniChart({ color = '#8B5CF6', height = 40 }: { color?: string; height?: number }) {
  const points = [10, 25, 15, 35, 20, 45, 30, 50, 40, 60, 35, 55, 45, 70, 50, 65, 60, 80, 55, 75, 65, 85, 70, 80, 75, 90, 80, 85, 90, 95];
  const max = Math.max(...points);
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${i * 5} ${height - (p / max) * height}`).join(' ');

  return (
    <svg width={150} height={height} viewBox={`0 0 ${points.length * 5} ${height}`} className="opacity-60">
      <path d={path} fill="none" stroke={color} strokeWidth={1.5} />
    </svg>
  );
}

export function BarChartMini() {
  const bars = [30, 45, 60, 35, 50, 70, 40, 55, 80, 65, 45, 75, 50, 60, 85, 70, 55, 80, 45, 65];
  const max = Math.max(...bars);

  return (
    <div className="flex items-end gap-1 h-[60px]">
      {bars.map((bar, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm transition-all duration-300"
          style={{
            height: `${(bar / max) * 100}%`,
            backgroundColor: `rgba(139, 92, 246, ${0.3 + (bar / max) * 0.7})`,
          }}
        />
      ))}
    </div>
  );
}

export function PieChartMini() {
  const segments = [
    { value: 35, color: 'rgba(139, 92, 246, 0.8)' },
    { value: 25, color: 'rgba(139, 92, 246, 0.5)' },
    { value: 20, color: 'rgba(139, 92, 246, 0.3)' },
    { value: 20, color: 'rgba(139, 92, 246, 0.15)' },
  ];

  const total = segments.reduce((a, s) => a + s.value, 0);
  let current = 0;

  return (
    <div className="w-[100px] h-[100px] relative">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        {segments.map((seg, i) => {
          const start = (current / total) * 360;
          current += seg.value;
          const end = (current / total) * 360;
          const r = 40;
          const cx = 50;
          const cy = 50;
          const startAngle = (start - 90) * (Math.PI / 180);
          const endAngle = (end - 90) * (Math.PI / 180);
          const x1 = cx + r * Math.cos(startAngle);
          const y1 = cy + r * Math.sin(startAngle);
          const x2 = cx + r * Math.cos(endAngle);
          const y2 = cy + r * Math.sin(endAngle);
          const largeArc = end - start > 180 ? 1 : 0;

          return (
            <path
              key={i}
              d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`}
              fill={seg.color}
            />
          );
        })}
      </svg>
    </div>
  );
}

export function DataTable() {
  const rows = [
    { customer: 'Raj Textiles', amount: '45,000', status: 'Paid', date: '12 Jan 2024' },
    { customer: 'Kumar Sarees', amount: '28,500', status: 'Pending', date: '10 Jan 2024' },
    { customer: 'Sharma Fabrics', amount: '67,200', status: 'Paid', date: '08 Jan 2024' },
    { customer: 'Patel Weaves', amount: '15,800', status: 'Overdue', date: '05 Jan 2024' },
    { customer: 'Agarwal Mills', amount: '92,100', status: 'Paid', date: '02 Jan 2024' },
  ];

  return (
    <div className="w-full overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2 border-b border-[rgba(255,255,255,0.06)]">
        <span className="text-[10px] font-mono uppercase text-[#64748B] flex-1">Customer</span>
        <span className="text-[10px] font-mono uppercase text-[#64748B] w-20 text-right">Amount</span>
        <span className="text-[10px] font-mono uppercase text-[#64748B] w-16 text-center">Status</span>
      </div>
      {rows.map((row, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="flex items-center gap-2 px-4 py-2.5 border-b border-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.02)] transition-colors"
        >
          <span className="text-xs text-[#ccc] flex-1 font-medium">{row.customer}</span>
          <span className="text-xs text-[#8B5CF6] w-20 text-right font-mono">{row.amount}</span>
          <span className={`text-[10px] w-16 text-center rounded px-2 py-0.5 font-mono ${
            row.status === 'Paid' ? 'bg-[rgba(0,229,255,0.15)] text-[#8B5CF6]' :
            row.status === 'Pending' ? 'bg-[rgba(255,255,255,0.05)] text-[#94A3B8]' :
            'bg-[rgba(255,80,80,0.1)] text-[#ff6666]'
          }`}>{row.status}</span>
        </motion.div>
      ))}
    </div>
  );
}

export function MetricCard({ icon: Icon, label, value, change, delay }: {
  icon: typeof TrendingUp;
  label: string;
  value: string;
  change: string;
  delay: number;
}) {
  const isPositive = change.startsWith('+');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-[#151515] rounded-xl p-4 border border-[rgba(255,255,255,0.04)]"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="w-8 h-8 rounded-lg bg-[rgba(0,229,255,0.1)] flex items-center justify-center">
          <Icon size={14} className="text-[#8B5CF6]" />
        </div>
        <span className={`text-xs font-mono flex items-center gap-1 ${isPositive ? 'text-[#8B5CF6]' : 'text-[#ff6666]'}`}>
          {isPositive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
          {change}
        </span>
      </div>
      <div className="text-xl font-bold font-['Space_Grotesk'] text-white mb-1">{value}</div>
      <div className="text-[10px] text-[#64748B] font-mono uppercase tracking-wider">{label}</div>
    </motion.div>
  );
}

export function DashboardMockup() {
  const [animatedValues, setAnimatedValues] = useState({ revenue: 0, orders: 0, customers: 0, products: 0 });

  useEffect(() => {
    const targets = { revenue: 2847500, orders: 1847, customers: 342, products: 1280 };
    const start = performance.now();
    const duration = 2000;

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setAnimatedValues({
        revenue: Math.floor(targets.revenue * ease),
        orders: Math.floor(targets.orders * ease),
        customers: Math.floor(targets.customers * ease),
        products: Math.floor(targets.products * ease),
      });
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, []);

  return (
    <div className="w-full max-w-[900px] mx-auto glass-card p-4 md:p-6 border border-[rgba(0,229,255,0.1)]">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[rgba(255,255,255,0.06)]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[rgba(0,229,255,0.15)] flex items-center justify-center">
            <BarChart3 size={16} className="text-[#8B5CF6]" />
          </div>
          <div>
            <div className="text-sm font-semibold text-white font-['Space_Grotesk']">NexusIQ Dashboard</div>
            <div className="text-[10px] text-[#64748B] font-mono">Real-time Business Intelligence</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse" />
          <span className="text-[10px] text-[#8B5CF6] font-mono uppercase">Live</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <MetricCard icon={DollarSign} label="Total Revenue" value={`${animatedValues.revenue.toLocaleString()}`} change="+24.5%" delay={0} />
        <MetricCard icon={Package} label="Total Orders" value={`${animatedValues.orders.toLocaleString()}`} change="+18.2%" delay={0.1} />
        <MetricCard icon={Users} label="Customers" value={`${animatedValues.customers}`} change="+12.7%" delay={0.2} />
        <MetricCard icon={Activity} label="Products" value={`${animatedValues.products}`} change="+8.4%" delay={0.3} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <div className="md:col-span-2 bg-[#151515] rounded-xl p-4 border border-[rgba(255,255,255,0.04)]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#ccc] font-['Space_Grotesk']">Revenue Trend</span>
            <span className="text-[10px] text-[#64748B] font-mono">Last 30 Days</span>
          </div>
          <MiniChart height={100} />
        </div>
        <div className="bg-[#151515] rounded-xl p-4 border border-[rgba(255,255,255,0.04)] flex flex-col items-center justify-center">
          <div className="flex items-center justify-between w-full mb-3">
            <span className="text-xs font-semibold text-[#ccc] font-['Space_Grotesk']">Sales Split</span>
          </div>
          <PieChartMini />
          <div className="mt-3 space-y-1 w-full">
            {['Wholesale', 'Retail', 'Online', 'Export'].map((label, i) => (
              <div key={label} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: `rgba(139, 92, 246, ${0.8 - i * 0.2})` }} />
                <span className="text-[10px] text-[#94A3B8] font-mono">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#151515] rounded-xl p-4 border border-[rgba(255,255,255,0.04)]">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-[#ccc] font-['Space_Grotesk']">Recent Transactions</span>
          <span className="text-[10px] text-[#8B5CF6] font-mono cursor-pointer">View All</span>
        </div>
        <DataTable />
      </div>
    </div>
  );
}
