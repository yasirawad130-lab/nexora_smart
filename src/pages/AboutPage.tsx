import { motion } from 'motion/react';
import { Cpu, Terminal, Users, Award, ShieldCheck } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <h4 className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-4">Engineering Excellence</h4>
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-8 tracking-tight">Where Computer Science <br/> Meets Electronics.</h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Nexora Smart wasn't born in a marketing office. It was built in the lab, driven by a passion for circuit design, embedded systems, and robust cloud architectures.
          </p>
        </motion.div>

        {/* Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 p-3 glass bg-white/5 rounded-2xl">
              <Terminal className="text-blue-500" />
              <span className="font-display font-medium">Core Expertise</span>
            </div>
            <h2 className="font-display text-4xl font-bold leading-tight">Our Technical Foundation</h2>
            <p className="text-slate-400 leading-relaxed">
              Our team consists of specialists with backgrounds in **Computer Science and Electronic Engineering**. This dual expertise allows us to not just install ready-made gadgets, but to engineer custom IoT solutions from the ground up.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Hardware Engineering", desc: "Custom PCB design, microcontroller programming (ESP32, STM32)." },
                { title: "Software Architecture", desc: "Scalable cloud infrastructures and responsive real-time applications." },
                { title: "Network Security", desc: "Ensuring your smart home remains private with local-first protocols." },
                { title: "IoT Innovation", desc: "Integrating Matter, Zigbee, and customized mesh networking." }
              ].map((skill, index) => (
                <div key={index} className="glass p-6 rounded-xl">
                  <h4 className="font-display font-bold text-blue-400 mb-2">{skill.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{skill.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200" 
              alt="Engineering Team"
              className="rounded-3xl shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full"></div>
          </motion.div>
        </div>

        {/* Vision Section */}
        <section className="glass bg-white/5 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="font-display text-4xl font-bold mb-8">Our Vision</h2>
            <p className="text-slate-300 text-lg md:text-xl italic leading-relaxed mb-12">
              "To empower every home and business with intelligent systems that are reliable, secure, and intuitive. We believe technology should serve people, not the other way around. By combining hardware precision with software intelligence, we are building the future of Sudan's digital infrastructure."
            </p>
            <div className="flex flex-wrap justify-center gap-12 mt-12 border-t border-white/5 pt-12">
              {[
                { label: "Founded", value: "2022" },
                { label: "Systems Deployed", value: "500+" },
                { label: "Client Satisfaction", value: "99%" },
                { label: "Support Availabilty", value: "24/7" }
              ].map((stat, i) => (
                <div key={i}>
                  <p className="text-3xl font-display font-bold text-blue-500 mb-1">{stat.value}</p>
                  <p className="text-slate-500 text-sm uppercase tracking-widest font-bold">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
