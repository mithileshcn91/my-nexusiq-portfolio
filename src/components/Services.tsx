import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../hooks';
import { LayoutDashboard, Database, Zap, Globe, BarChart3, Brain, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: LayoutDashboard,
    title: 'Business Dashboards',
    description: 'Custom real-time analytics dashboards that transform raw data into actionable business intelligence.',
    color: '#8B5CF6',
  },
  {
    icon: Database,
    title: 'ERP Development',
    description: 'End-to-end enterprise resource planning systems built for your specific business workflow.',
    color: '#8B5CF6',
  },
  {
    icon: Zap,
    title: 'Automation Systems',
    description: 'Streamline operations with intelligent automation that reduces manual work by 80%.',
    color: '#8B5CF6',
  },
  {
    icon: Globe,
    title: 'Portfolio Websites',
    description: 'Premium web experiences that position your brand at the forefront of your industry.',
    color: '#6366F1',
  },
  {
    icon: BarChart3,
    title: 'Business Reporting',
    description: 'Automated report generation systems that deliver insights on schedule, every time.',
    color: '#3B82F6',
  },
  {
    icon: Brain,
    title: 'AI Integration',
    description: 'Integrate AI-powered capabilities into your business processes for intelligent automation.',
    color: '#8B5CF6',
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, visible } = useIntersectionObserver(0.15);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="service-card group relative overflow-hidden"
      style={{ transform: 'perspective(600px) rotateX(0deg)', transformStyle: 'preserve-3d' }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${service.color}08, transparent 70%)`,
        }}
      />
      <div className="relative z-10">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all group-hover:scale-110"
          style={{
            backgroundColor: `${service.color}08`,
            border: `1px solid ${service.color}30`,
          }}
        >
          <service.icon size={22} style={{ color: service.color }} />
        </div>
        <h3 className="text-lg font-bold text-white font-['Space_Grotesk'] mb-2 group-hover:text-[#8B5CF6] transition-colors">
          {service.title}
        </h3>
        <p className="text-[#94A3B8] text-sm leading-relaxed mb-4">{service.description}</p>
        <div className="flex items-center gap-2 text-[#8B5CF6] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-8px] group-hover:translate-x-0">
          <span className="text-xs font-mono">ENGAGE</span>
          <ArrowRight size={14} />
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const { ref: titleRef, visible: titleVisible } = useIntersectionObserver(0.2);

  return (
    <section id="services" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(0,229,255,0.01) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.01) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(0,229,255,0.03),transparent_70%)]" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div ref={titleRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="section-subtitle">What I Build</p>
            <h2 className="section-title text-white mb-6">
              Services & <span className="text-gradient-primary">Solutions</span>
            </h2>
            <p className="section-description mx-auto">
              From concept to deployment, I deliver software systems that transform how businesses operate. Every solution is crafted with precision and purpose.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={titleVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="glass-card max-w-2xl mx-auto p-8 border border-[rgba(0,229,255,0.1)]">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-left">
                <h3 className="text-lg font-bold text-white font-['Space_Grotesk'] mb-1">Have a custom project?</h3>
                <p className="text-[#94A3B8] text-sm">I build custom solutions for unique business challenges.</p>
              </div>
              <a href="#contact" className="btn-primary shrink-0 inline-flex items-center gap-2">
                <span>Discuss Your Project</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
