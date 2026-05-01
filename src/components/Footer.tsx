import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-slate-950/80 border-t border-slate-800/50 px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Protocols Support</span>
        <div className="flex gap-8 opacity-40">
          <span className="text-xs font-mono font-bold tracking-tighter">zigbee</span>
          <span className="text-xs font-mono font-bold uppercase tracking-tighter">Matter</span>
          <span className="text-xs font-mono font-bold italic underline decoration-blue-500">THREAD</span>
          <span className="text-xs font-mono font-bold tracking-tighter">MQTT</span>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="text-center md:text-right">
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Headquarters</p>
          <p className="text-sm text-white">Khartoum, Sudan</p>
        </div>
        <div className="hidden md:block h-8 w-[1px] bg-slate-800"></div>
        <p className="text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Nexora Smart. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
