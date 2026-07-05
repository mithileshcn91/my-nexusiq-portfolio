import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../hooks';
import { Mail, Github, Linkedin, Phone, Send, ArrowRight } from 'lucide-react';

const contacts = [
  { icon: Mail, label: 'Email', value: 'mithilesh@example.com', href: 'mailto:mithilesh@example.com' },
  { icon: Github, label: 'GitHub', value: 'github.com/mithileshsingh', href: 'https://github.com/mithileshsingh' },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/mithileshsingh', href: 'https://linkedin.com/in/mithileshsingh' },
  { icon: Phone, label: 'WhatsApp', value: '+91 98765 43210', href: 'https://wa.me/919876543210' },
];

export default function Contact() {
  const { ref, visible } = useIntersectionObserver(0.15);

  return (
    <section id="contact" className="relative py-32 md:py-40">
      <div className="relative max-w-7xl mx-auto px-6">
        <div ref={ref} className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label mb-6 flex items-center justify-center"
          >
            <span className="text-[#A1A1AA]">07</span>
            <span className="mx-2 text-[#D4D4D8]">/</span>
            <span>Contact</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="font-display text-5xl md:text-7xl font-semibold tracking-tighter leading-[0.9] mb-8"
          >
            <span className="text-[#A1A1AA]">Let's build</span>
            <br />
            <span className="text-gradient">something powerful.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-lg text-[#3F3F46] leading-relaxed mb-12 max-w-xl mx-auto"
          >
            Whether you need an ERP system, a KPI dashboard, business automation, or an AI-powered workflow — I engineer systems that transform operations. Let's talk.
          </motion.p>

          <motion.a
            href="mailto:mithilesh@example.com"
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="inline-flex items-center gap-3 group mb-16 cursor-link"
          >
            <span className="btn btn-primary">
              <Send size={16} />
              Start a Conversation
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="card p-6 md:p-8"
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
                  transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}
                  className="flex flex-col items-center gap-3 group cursor-link"
                >
                  <div className="w-12 h-12 rounded-xl border border-black/10 bg-[#F4F4F5] flex items-center justify-center transition-all group-hover:border-[#4F46E5]/20 group-hover:bg-[#4F46E5]/8">
                    <contact.icon size={18} className="text-[#71717A] group-hover:text-[#4F46E5] transition-colors" />
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-medium text-[#3F3F46] group-hover:text-[#0A0A0A] transition-colors">{contact.label}</div>
                    <div className="font-mono text-[10px] text-[#71717A] mt-0.5">{contact.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 pt-10 border-t border-black/5"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="font-display text-lg font-semibold text-[#0A0A0A]">
                MS<span className="text-[#4F46E5]">.</span>
              </p>
              <p className="font-mono text-[10px] text-[#71717A] mt-1 uppercase tracking-widest">
                Frontend Engineer · ERP Builder · AI Systems Creator
              </p>
            </div>
            <p className="font-mono text-[10px] text-[#71717A]">
              &copy; {new Date().getFullYear()} Mithilesh Singh. All rights reserved.
            </p>
            <div className="flex items-center gap-3">
              {contacts.map(c => (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#71717A] hover:text-[#4F46E5] transition-colors cursor-link"
                  aria-label={c.label}
                >
                  <c.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
