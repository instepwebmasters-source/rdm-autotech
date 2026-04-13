"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { 
  HardHat, Drill, Shield, 
  FlaskConical, ArrowRight, Factory, 
  Cpu, Target, CheckCircle2,
  ChevronRight, Settings, MapPin, 
  Phone, Mail 
} from 'lucide-react';

const RDMAutotech = () => {
  const primaryOrange = "#fd7200";

  const industries = [
    {
      title: "Engine Parts",
      image: "https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&q=80",
      desc: "High precision CNC turned components for heavy engines."
    },
    {
      title: "Railways",
      image: "https://images.unsplash.com/photo-1532105956626-9569c03602f6?auto=format&fit=crop&q=80",
      desc: "Reliable machined parts for locomotives and railway infrastructure."
    },
    {
      title: "Automobiles",
      image: "/image/slider1.jpg",
      desc: "Serving leading automobile manufacturers with VMC components."
    },
    {
      title: "Oil Field Equipments",
      image: "/image/3-(1).jpg",
      desc: "Durable and precise parts for rigorous oil field operations."
    },
    {
      title: "Printing Machinery",
      image: "/image/Printing-Machinery-Parts.jpg",
      desc: "Customized gears and shafts for high-speed printing units."
    },
    {
      title: "Aerospace",
      image: "https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&q=80",
      desc: "Critical components built with aerospace-grade precision."
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-zinc-900">
      {/* 1. Top Bar */}
      <div style={{ backgroundColor: primaryOrange }} className="text-white py-2 px-6 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between text-xs font-bold tracking-widest">
          <span>PRECISION IN EVERY MEASUREMENT</span>
          <span>EMAIL: INFO@RDMAUTOTECH.COM | +91- 9873076617</span>
        </div>
      </div>

      {/* 2. Navigation */}
      <nav className="sticky top-0 w-full z-50 bg-[#1a1a1a] text-white py-4 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="text-3xl font-black tracking-tighter uppercase italic">
           <img src="/image/logo.png" alt="RDM Logo" className="h-12 w-auto" />
          </div>
          <div className="hidden md:flex space-x-8 font-bold text-[13px] uppercase tracking-wider">
            {['Home', 'Services', 'Equipment', 'Testing', 'Contact'].map((item) => (
              <a key={item} href="#" className="hover:text-orange-500 transition-colors">{item}</a>
            ))}
          </div>
          <button 
            style={{ backgroundColor: primaryOrange }}
            className="px-6 py-3 font-black text-xs uppercase tracking-widest skew-x-[-12deg] hover:bg-white hover:text-black transition-all"
          >
            <span className="inline-block skew-x-[12deg]">Request Quote</span>
          </button>
        </div>
      </nav>

      {/* 3. Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-[#0a0a0a]">
        <div className="absolute inset-0 z-0">
          <img 
            src="/image/slider.jpg" 
            className="w-full h-full object-cover opacity-40"
            alt="Industrial Background"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[2px]" style={{ backgroundColor: primaryOrange }}></div>
              <span style={{ color: primaryOrange }} className="font-black uppercase tracking-[0.3em] text-sm">Industrial Excellence</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-none mb-8 uppercase italic tracking-tighter">
              Quality <br /> <span style={{ color: primaryOrange }}>Never</span> Compromised
            </h1>
            <button style={{ backgroundColor: primaryOrange }} className="text-white px-10 py-5 font-black uppercase text-sm flex items-center group">
              Our Services <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* 4. Features Grid */}
      <section className="py-24 bg-[#f3f3f3]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-0">
          <ServiceCard icon={<Drill size={40} />} title="Mechanical Testing" desc="Advanced testing for all industrial metal components." num="01" accent={primaryOrange} />
          <ServiceCard icon={<FlaskConical size={40} />} title="Material Analysis" desc="Chemical analysis of engineering materials." num="02" accent={primaryOrange} />
          <ServiceCard icon={<Shield size={40} />} title="Quality Assurance" desc="NABL compliant certification and reporting." num="03" accent={primaryOrange} />
        </div>
      </section>

      {/* 5. About Us Section (Weldox Style) */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-32 h-32 border-l-8 border-t-8 z-0" style={{ borderColor: primaryOrange }}></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r-8 border-b-8 z-0" style={{ borderColor: primaryOrange }}></div>
            <div className="relative z-10 shadow-2xl overflow-hidden rounded-sm">
              <img src="https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80" alt="CNC" className="w-full h-[500px] object-cover" />
            </div>
            <motion.div initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} className="absolute -bottom-10 -left-6 bg-white p-5 shadow-2xl flex items-center gap-5 border-b-4 z-20 min-w-[300px]" style={{ borderBottomColor: primaryOrange }}>
              <div className="p-4 text-white" style={{ backgroundColor: primaryOrange }}><Factory size={36} /></div>
              <div>
                <p className="text-4xl font-black text-slate-900 leading-none">10+ Years</p>
                <p style={{ color: primaryOrange }} className="font-bold uppercase text-xs mt-1">Manufacturing Excellence</p>
              </div>
            </motion.div>
          </div>
          <div className="lg:pl-10">
            <h2 className="text-4xl md:text-5xl font-black text-[#1a1a3a] mb-6 uppercase italic">
              Leading Manufacturer of <br /><span style={{ color: primaryOrange }}>Precision Components</span>
            </h2>
            <p className="text-gray-600 mb-6">RDM AUTOTECH is a leading manufacturer from Faridabad, specializing in CNC & VMC components for Automobile, Aerospace, and Railway industries.</p>
            <div className="grid grid-cols-2 gap-4 mb-10">
              {["CNC & VMC Expertise", "High Precision", "Automobile & Railway", "Aerospace & Oil Field"].map((text, i) => (
                <div key={i} className="flex items-center gap-2 text-sm font-bold bg-zinc-50 p-3 border-l-4" style={{ borderLeftColor: primaryOrange }}>
                  <CheckCircle2 size={16} style={{ color: primaryOrange }} /> {text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Industries Served Grid */}
      <section className="py-24 bg-[#f9f9f9] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span style={{ color: primaryOrange }} className="font-bold uppercase tracking-[0.3em] text-sm">Industries We Serve</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#1a1a3a] mt-4 uppercase italic">Global Engineering Solutions</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((ind, i) => (
              <motion.div key={i} whileHover={{ y: -10 }} className="group relative h-[350px] overflow-hidden bg-zinc-900 shadow-xl">
                <img src={ind.image} className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" alt={ind.title} />
                <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent">
                  <div className="mb-4 w-12 h-1 group-hover:w-full transition-all duration-500" style={{ backgroundColor: primaryOrange }}></div>
                  <h3 className="text-2xl font-black text-white uppercase italic">{ind.title}</h3>
                  <p className="text-zinc-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity">{ind.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


{/* Services & Valued Customers Section */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-20">
            <span style={{ color: primaryOrange }} className="font-bold uppercase tracking-[0.3em] text-sm">What We Offer</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#1a1a3a] mt-4 mb-6 uppercase italic">
              Our Professional <span style={{ color: primaryOrange }}>Services</span>
            </h2>
            <div className="flex justify-center items-center gap-4">
              <div className="w-10 h-1 bg-zinc-200"></div>
              <div className="w-2 h-2 rotate-45 border-2" style={{ borderColor: primaryOrange }}></div>
              <div className="w-10 h-1 bg-zinc-200"></div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left: Valued Customers Card */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-zinc-50 p-10 border-t-4 shadow-xl h-fit"
              style={{ borderTopColor: primaryOrange }}
            >
              <h3 className="text-2xl font-black uppercase italic mb-8 border-b pb-4 border-zinc-200">
                Valued <span style={{ color: primaryOrange }}>Customers</span>
              </h3>
              <ul className="space-y-4">
                {[
                  "Indian Railways",
                  "Knorr Bremse India Pvt. Ltd.",
                  "Continental Engines",
                  "River Engineering",
                  "Global Autotech Ltd",
                  "Botil Oil Tools Pvt. Ltd."
                ].map((customer, i) => (
                  <li key={i} className="flex items-center gap-3 text-zinc-600 font-bold group hover:text-black transition-colors">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: primaryOrange }}></div>
                    {customer}
                  </li>
                ))}
              </ul>
              <button 
                style={{ backgroundColor: primaryOrange }}
                className="mt-10 w-full py-4 text-white font-black uppercase text-xs tracking-widest hover:bg-[#1a1a3a] transition-all flex items-center justify-center gap-2 group"
              >
                Read More <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Right: Services Grid (Spans 2 columns) */}
            <div className="lg:col-span-2 grid md:grid-cols-1 gap-6">
              {[
                {
                  title: "Oilfield Components",
                  desc: "We are qualified exporter & supplier for oilfield components. We are precision CNC turned & machine parts suppliers in India.",
                  img: "/image/1.jpg",
                  icon: <Factory size={32} />
                },
                {
                  title: "Railway Components",
                  desc: "Our Highly efficient production system enables us to serve domestic as well as global market in locomotive infrastructure.",
                  img: "/image/Rail.jpg",
                  icon: <Target size={32} />
                },
                {
                  title: "Automobile Components",
                  desc: "Our production system enables us to serve domestic as well as global market. Products applicable in major automobile giants.",
                  img: "/image/auto.jpg",
                  icon: <Cpu size={32} />
                }
              ].map((service, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group bg-white border border-zinc-100 p-6 flex flex-col md:flex-row gap-8 items-center shadow-md hover:shadow-2xl transition-all duration-500"
                >
                  <div className="relative w-full md:w-48 h-32 overflow-hidden shrink-0 bg-zinc-100 rounded-sm">
                    <img 
                      src={service.img} 
                      alt={service.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" 
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all"></div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span style={{ color: primaryOrange }}>{service.icon}</span>
                      <h4 className="text-xl font-black uppercase italic tracking-tight group-hover:text-orange-600 transition-colors">
                        {service.title}
                      </h4>
                    </div>
                    <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                      {service.desc}
                    </p>
                  </div>

                  <div className="hidden md:block">
                     <div className="w-12 h-12 flex items-center justify-center rounded-full bg-zinc-50 group-hover:bg-orange-500 group-hover:text-white transition-all text-zinc-300">
                        <ChevronRight size={24} />
                     </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* Request A Call Back Section */}
      <section className="relative py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-stretch shadow-2xl rounded-sm overflow-hidden">
            
            {/* Left Side: Image with Overlay */}
            <div className="lg:w-1/2 relative min-h-[400px]">
              <img 
                src="/image/bg.jpg" 
                className="absolute inset-0 w-full h-full object-cover"
                alt="Contact Support"
              />
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="absolute bottom-10 left-10 text-white">
                <div className="w-16 h-1 mb-4" style={{ backgroundColor: primaryOrange }}></div>
                <h3 className="text-3xl font-black uppercase italic leading-tight">
                  Need Expert <br /> Consultation?
                </h3>
              </div>
            </div>

            {/* Right Side: Form */}
            <div style={{ backgroundColor: primaryOrange }} className="lg:w-1/2 p-10 md:p-16 text-white">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl font-black uppercase italic mb-8 tracking-tighter">
                  Request A Call Back
                </h2>
                
                <form className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      className="w-full p-4 bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:bg-white focus:text-black transition-all"
                    />
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      className="w-full p-4 bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:bg-white focus:text-black transition-all"
                    />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      placeholder="Phone Number" 
                      className="w-full p-4 bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:bg-white focus:text-black transition-all"
                    />
                    <input 
                      type="text" 
                      placeholder="Subject" 
                      className="w-full p-4 bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:bg-white focus:text-black transition-all"
                    />
                  </div>

                  <textarea 
                    rows={4} 
                    placeholder="Message" 
                    className="w-full p-4 bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:bg-white focus:text-black transition-all"
                  ></textarea>

                  <button className="w-full md:w-auto px-12 py-5 bg-white text-black font-black uppercase text-sm tracking-widest hover:bg-[#1a1a1a] hover:text-white transition-all shadow-xl">
                    Submit Now
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Background Decorative Text */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[15rem] font-black text-zinc-50 select-none -z-0 whitespace-nowrap opacity-50">
          CONTACT US
        </div>
      </section>

{/* Footer Section */}
      <footer className="bg-[#151515] text-white pt-20 pb-10 px-6 border-t-4" style={{ borderTopColor: primaryOrange }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Column 1: Brand Info */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                   <Settings className="text-[#1a1a1a]" size={30} />
                <div>
                  <img src="/image/logo.png" alt="RDM Logo" className="h-15 w-auto" />
               </div>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed">
                ISO 9001:2015 certified company established since 2012. Specializing in high-precision machined components for Automotive and Industrial sectors.
              </p>
              <div className="flex gap-4">
                {/* Social Placeholder Icons */}
                <div className="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                  <span className="text-xs">FB</span>
                </div>
                <div className="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer">
                  <span className="text-xs">LN</span>
                </div>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-8 relative inline-block">
                Quick Links
                <span className="absolute -bottom-2 left-0 w-8 h-1" style={{ backgroundColor: primaryOrange }}></span>
              </h4>
              <ul className="space-y-4 text-zinc-400 text-sm">
                <li className="hover:text-white hover:translate-x-2 transition-all cursor-pointer flex items-center gap-2">
                  <ChevronRight size={14} style={{ color: primaryOrange }} /> Home
                </li>
                <li className="hover:text-white hover:translate-x-2 transition-all cursor-pointer flex items-center gap-2">
                  <ChevronRight size={14} style={{ color: primaryOrange }} /> About Us
                </li>
                <li className="hover:text-white hover:translate-x-2 transition-all cursor-pointer flex items-center gap-2">
                  <ChevronRight size={14} style={{ color: primaryOrange }} /> Products
                </li>
                <li className="hover:text-white hover:translate-x-2 transition-all cursor-pointer flex items-center gap-2">
                  <ChevronRight size={14} style={{ color: primaryOrange }} /> Industries
                </li>
              </ul>
            </div>

            {/* Column 3: Headquarters */}
            <div>
              <h4 className="text-lg font-bold mb-8 relative inline-block">
                Headquarters
                <span className="absolute -bottom-2 left-0 w-8 h-1" style={{ backgroundColor: primaryOrange }}></span>
              </h4>
              <ul className="space-y-5 text-zinc-400 text-sm">
                <li className="flex gap-4">
                  <MapPin size={20} style={{ color: primaryOrange }} className="shrink-0" />
                  <span>Plot no : 103, Bhakri Industrial Area, Pali Bhakri Road, Faridabad - 121001</span>
                </li>
                <li className="flex gap-4">
                  <Phone size={20} style={{ color: primaryOrange }} className="shrink-0" />
                  <span>+91-9873076617</span>
                </li>
                <li className="flex gap-4">
                  <Mail size={20} style={{ color: primaryOrange }} className="shrink-0" />
                  <span className="break-all">info@rdmautotech.com</span>
                </li>
              </ul>
            </div>

            {/* Column 4: Location Map */}
            <div>
              <h4 className="text-lg font-bold mb-8 relative inline-block">
                Our Location
                <span className="absolute -bottom-2 left-0 w-8 h-1" style={{ backgroundColor: primaryOrange }}></span>
              </h4>
              <div className="w-full h-40 bg-zinc-800 rounded-sm overflow-hidden border border-zinc-700 grayscale hover:grayscale-0 transition-all duration-500">
                {/* Embedded Map Simulation */}
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3510.123!2d77.276!3d28.375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDIyJzMwLjAiTiA3N8KwMTYnMzMuNiJF!5e0!3m2!1sen!2sin!4v1620000000000"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                ></iframe>
              </div>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500 font-medium">
            <p>© 2026 RDM AUTOTECH. All Rights Reserved.</p>
            <div className="flex gap-6">
              <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};

const ServiceCard = ({ icon, title, desc, num, accent }: any) => (
  <motion.div whileHover={{ backgroundColor: "#1a1a1a" }} className="group bg-white p-12 border border-zinc-200 transition-all relative overflow-hidden">
    <span className="absolute top-4 right-6 text-5xl font-black text-zinc-100 group-hover:text-white/5">{num}</span>
    <div style={{ color: accent }} className="mb-8 group-hover:scale-110 transition-transform origin-left">{icon}</div>
    <h3 className="text-xl font-black uppercase mb-4 group-hover:text-white transition-colors">{title}</h3>
    <p className="text-zinc-500 group-hover:text-zinc-400 text-sm mb-6">{desc}</p>
    <div style={{ backgroundColor: accent }} className="w-8 h-1 group-hover:w-full transition-all duration-500"></div>
  </motion.div>
);

export default RDMAutotech;