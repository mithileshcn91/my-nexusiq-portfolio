import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../hooks';
import { Mail, Github, Linkedin, Phone, Send, ArrowRight } from 'lucide-react';

const contacts = [
  { icon: Mail, label: 'Email', value: 'mithileshsingh@example.com', href: 'mailto:mithileshsingh@example.com' },
  { icon: Github, label: 'GitHub', value: 'github.com/mithileshsingh', href: 'https://github.com/mithileshsingh' },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/mithileshsingh', href: 'https://linkedin.com/in/mithileshsingh' },
  { icon: Phone, label: 'WhatsApp', value: '+91 98765 43210', href: 'https://wa.me/919876543210' },
];

export default function Contact() {
  const { ref, visible } = useIntersectionObserver(0.15);

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.015) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_80%,rgba(139,92,246,0.06),transparent_70%)]" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div ref={ref} className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="section-subtitle">Hire Me</p>
            <h2 className="text-5xl md:text-7xl font-black font-['Space_Grotesk'] tracking-tighter leading-none mb-8">
              <span className="text-white">Let's Build</span>
              <br />
              <span className="text-gradient-primary">Something Powerful</span>
            </h2>
            <p className="text-lg text-[#94A3B8] leading-relaxed mb-12">
              Whether you need an ERP system, a KPI dashboard, business automation, or an AI-powered workflow — I engineer systems that transform operations. Let's talk.
            </p>
          </motion.div>

          <motion.a
            href="mailto:mithileshsingh@example.com"
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-3 group mb-16"
          >
            <span className="btn-primary inline-flex items-center gap-3 text-base px-8 py-4">
              <Send size={18} />
              Start a Conversation
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-card p-6 md:p-8 border border-[rgba(139,92,246,0.1)]"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {contacts.map((contact, i) => (
                <motion.a
                  key={contact.label}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                  className="flex flex-col items-center gap-3 group"
                >
                  <div className="social-link">
                    <contact.icon size={20} />
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-semibold text-white group-hover:text-[#8B5CF6] transition-colors">{contact.label}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-20 pt-10 border-t border-[rgba(255,255,255,0.06)]"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-xl font-bold text-white font-['Space_Grotesk']">
                MS<span className="text-[#8B5CF6]">.</span>
              </p>
              <p className="text-sm text-[#64748B] mt-1">Business Automation Developer · ERP Builder · AI Systems Creator</p>
            </div>
            <p className="text-sm text-[#64748B]">
              &copy; {new Date().getFullYear()} Mithilesh Singh. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              {contacts.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#64748B] hover:text-[#8B5CF6] transition-colors"
                  aria-label={c.label}
                >
                  <c.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
