import { motion } from 'motion/react';
import { ShieldCheck, Zap, Globe, Cpu, ArrowRight } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-10 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="col-span-12 lg:col-span-7 flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] uppercase font-bold tracking-widest mb-6 w-fit">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
              The Future of Living, Connected
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6 text-white tracking-tight">
              Seamless Intelligence <br/>for Modern Spaces.
            </h1>
            <p className="text-lg text-slate-400 mb-10 max-w-lg leading-relaxed">
              Nexora Smart engineers robust IoT ecosystems with no local WiFi dependency. Secure, automated, and globally controlled through advanced hardware integration.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20 glow-on-hover">
                Get Free Automation Audit
              </button>
              <button className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-white border border-slate-700 rounded-xl font-bold transition-all">
                View Demo
              </button>
            </div>
          </motion.div>

          {/* Flagship Project Card */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="col-span-12 lg:col-span-5"
          >
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 rounded-3xl p-6 relative group glow-on-hover">
              <div className="absolute top-4 right-4 text-[10px] font-mono text-blue-400 bg-blue-400/10 px-2 py-1 rounded border border-blue-500/30">LIVE_STATUS: ACTIVE</div>
              <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Flagship Integration</h3>
              
              <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-950 rounded-xl mb-6 flex items-center justify-center border border-slate-700 overflow-hidden relative">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800')] bg-cover opacity-20 transition-opacity group-hover:opacity-30"></div>
                <div className="grid grid-cols-3 gap-3 w-3/4 relative z-10">
                  <div className="h-16 bg-blue-600/20 border border-blue-500/30 rounded-lg flex flex-col items-center justify-center backdrop-blur-sm">
                    <span className="text-[10px] text-slate-400 uppercase tracking-tighter">Temp</span>
                    <span className="text-sm font-bold text-white">24.5°C</span>
                  </div>
                  <div className="h-16 bg-emerald-600/20 border border-emerald-500/30 rounded-lg flex flex-col items-center justify-center backdrop-blur-sm">
                    <span className="text-[10px] text-slate-400 uppercase tracking-tighter">Gas</span>
                    <span className="text-sm font-bold text-white underline decoration-emerald-500 underline-offset-2">Normal</span>
                  </div>
                  <div className="h-16 bg-amber-600/20 border border-amber-500/30 rounded-lg flex flex-col items-center justify-center backdrop-blur-sm">
                    <span className="text-[10px] text-slate-400 uppercase tracking-tighter">Rain</span>
                    <span className="text-sm font-bold text-white">Dry</span>
                  </div>
                </div>
              </div>

              <h4 className="text-xl font-bold text-white mb-2">Al-Nile Commercial Hub</h4>
              <p className="text-sm text-slate-400 mb-6 leading-relaxed">Real-time Firebase monitoring for security and climate optimization across industrial complexes.</p>
              
              <div className="flex items-center justify-between border-t border-slate-800 pt-5">
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Process: <span className="text-blue-400 ml-1">Design → Install</span></div>
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full border border-slate-800 bg-slate-700"></div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 border-y border-white/5 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-slate-500 text-sm font-bold uppercase tracking-[0.2em] mb-8">Supported Protocols & Integration</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {['Zigbee', 'Matter', 'Thread', 'MQTT', 'Firebase'].map((p) => (
              <span key={p} className="text-xl md:text-3xl font-display font-black tracking-tighter">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Core Ecosystem Services</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Custom-engineered solutions that bridge the gap between electronics and intelligent automation.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ShieldCheck, title: "Smart Security", desc: "Advanced surveillance with AI computer vision and encrypted local storage." },
              { icon: Zap, title: "Energy Management", desc: "Intelligent lighting and power optimization to slash utility costs by up to 40%." },
              { icon: Globe, title: "Remote Control", desc: "Zero WiFi dependency. Control your hardware via direct satellite or GSM links." },
              { icon: Cpu, title: "Custom Integration", desc: "From PCB design to Firebase cloud sync, we build the hardware others can't." }
            ].map((s, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-8 rounded-2xl hover:bg-white/5 transition-all group"
              >
                <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <s.icon size={24} />
                </div>
                <h3 className="font-display text-xl font-bold mb-4">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Highlight: Flagship Project */}
      <section className="py-24 px-6 bg-slate-950/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[150px] rounded-full"></div>
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 order-2 lg:order-1">
            <div className="relative glass p-2 rounded-3xl overflow-hidden flex items-center justify-center">
              <img 
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200" 
                alt="Environmental Monitoring System" 
                className="rounded-2xl w-full h-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 right-6 glass bg-blue-600/90 p-4 rounded-xl">
                <p className="text-xs font-bold uppercase mb-1">Firebase Sync</p>
                <p className="text-sm font-medium">Real-time Data Active</p>
              </div>
            </div>
          </div>
          <div className="flex-1 order-1 lg:order-2">
            <h4 className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-4">Flagship Innovation</h4>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Real-Time Environmental Intelligence</h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Our bespoke monitoring systems go beyond basic sensors. We integrate Temperature, Humidity, Gas (LPG/Smoke), and Rainfall sensors with Firebase Cloud Firestore for instant alerts.
            </p>
            <ul className="space-y-4 mb-8">
              {["Industrial-grade precision sensors", "Cloud-native real-time dashboards", "Battery backup with solar integration"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <div className="w-5 h-5 bg-blue-500/20 text-blue-500 rounded-full flex items-center justify-center">
                    <ShieldCheck size={12} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <button className="bg-white/5 hover:bg-white/10 px-8 py-4 rounded-xl font-bold transition-all border border-white/5">
              Case Study Details
            </button>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Our Precision Process</h2>
            <p className="text-slate-400">Transforming your vision into a connected reality, step by step.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden lg:block absolute top-12 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>
            {[
              { step: "01", title: "Consultation", desc: "Understanding your architectural challenges and lifestyle goals." },
              { step: "02", title: "Engineering", desc: "PCB design and custom firmware development for your specific use-case." },
              { step: "03", title: "Integration", desc: "Seamless installation and cloud ecosystem configuration." },
              { step: "04", title: "Support", desc: "24/7 technical monitoring and hardware life-cycle management." }
            ].map((p, i) => (
              <div key={i} className="relative text-center">
                <div className="w-16 h-16 bg-slate-950 border border-blue-500/30 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10">
                  <span className="font-display font-bold text-blue-500">{p.step}</span>
                </div>
                <h4 className="font-display font-bold mb-2 text-xl">{p.title}</h4>
                <p className="text-slate-400 text-sm px-4">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto glass bg-blue-600 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.2)_0%,transparent_100%)]"></div>
          <div className="relative z-10">
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 tracking-tight">Ready to Automate Your Future?</h2>
            <p className="text-blue-100 text-lg md:text-xl mb-12 max-w-2xl mx-auto opacity-90">
              Join 500+ homeowners and businesses who have elevated their lifestyle with Nexora Smart's intelligent ecosystems.
            </p>
            <button className="bg-white text-blue-600 hover:bg-blue-50 px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-xl hover:scale-105 active:scale-95">
              Book Your Free Consultation Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
