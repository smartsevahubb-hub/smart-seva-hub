import React, { useState, useEffect, useMemo } from 'react';
import {
  Menu, X, Search, Moon, Sun, ChevronRight, ChevronDown, FileText,
  Landmark, ShieldCheck, Car, Building, GraduationCap,
  Briefcase, Zap, Home, Laptop, ArrowRight, MessageCircle,
  Phone, Mail, MapPin, Send, CheckCircle2, Clock,
  Activity, Star, BadgeCheck, User
} from 'lucide-react';

// --- DATA ---
const SERVICES_DATA = [
  {
    category: 'Personal Documents',
    icon: <FileText className="w-6 h-6" />,
    items: ['Aadhaar Download', 'PAN Card Services', 'Voter ID Services', 'Passport Related Services', 'Birth Certificate', 'Death Certificate', 'Marriage Certificate']
  },
  {
    category: 'Revenue & Certificates',
    icon: <Landmark className="w-6 h-6" />,
    items: ['Income Certificate', 'Nativity Certificate', 'Caste Certificate', 'Non-Creamy Layer Certificate', 'Residence Certificate', 'Possession Certificate']
  },
  {
    category: 'Civil Supplies & Welfare',
    icon: <ShieldCheck className="w-6 h-6" />,
    items: ['Ration Card Services', 'Pension Related Services', 'Welfare Scheme Applications', 'Scholarship Assistance']
  },
  {
    category: 'Vehicle & Transport',
    icon: <Car className="w-6 h-6" />,
    items: ['Driving Licence Services', 'RC Services', 'Vehicle Registration Services', 'MVD Services', 'Traffic Fine Assistance']
  },
  {
    category: 'Local Self Government',
    icon: <Building className="w-6 h-6" />,
    items: ['Panchayat Services', 'Municipality Services', 'Building Tax Services', 'Property Tax Services', 'Trade Licence Services']
  },
  {
    category: 'Education Services',
    icon: <GraduationCap className="w-6 h-6" />,
    items: ['University Services', 'Scholarship Applications']
  },
  {
    category: 'Employment & Labour',
    icon: <Briefcase className="w-6 h-6" />,
    items: ['Employment Registration', 'Labour Card Services', 'Skill Development Applications', 'Job Registration Assistance']
  },
  {
    category: 'Utility Services',
    icon: <Zap className="w-6 h-6" />,
    items: ['Electricity Applications', 'Water Authority Services', 'Gas Connection Assistance', 'Broadband Applications']
  },
  {
    category: 'Business Services',
    icon: <Home className="w-6 h-6" />,
    items: ['Udyam Registration', 'GST Related Assistance', 'Trade Licence Support', 'Business Registration Services']
  },
  {
    category: 'Digital Services',
    icon: <Laptop className="w-6 h-6" />,
    items: ['Online Form Filling', 'Document Conversion', 'DigiLocker Assistance', 'Government Portal Services']
  }
];

const REVIEWS = [
  { name: "Rahul M.", text: "Extremely fast service! I applied for my Income Certificate and got it on WhatsApp without leaving my home.", rating: 5 },
  { name: "Priya S.", text: "Very professional. The team guided me through the PAN card application perfectly.", rating: 5 },
  { name: "Mohammed K.", text: "Saved me a trip to the Panchayat office. Highly recommend Smart Seva Hub for any digital service.", rating: 4 },
];

const FAQS = [
  { q: "How do I apply for a service?", a: "Simply click 'Apply Now' or reach out to us on WhatsApp. Tell us which service you need, and our agent will guide you." },
  { q: "How do I send my documents?", a: "You can securely send photos or PDFs of your documents directly through our WhatsApp chat." },
  { q: "How long does processing take?", a: "Processing times vary by service. Many certificates are processed within 24-48 hours. We'll give you an exact timeline when you apply." },
  { q: "How will I receive my certificate?", a: "Once approved by the respective department, we will send the official digital copy directly to your WhatsApp and Email." },
  { q: "Is my data secure?", a: "Yes. We maintain strict privacy policies. Your documents are only used for the application process and are securely handled." }
];

const HOW_IT_WORKS = [
  { step: "01", title: "Contact Us", desc: "Message us on WhatsApp and tell us which service you need — or pick it from the list below.", icon: <MessageCircle className="w-6 h-6" /> },
  { step: "02", title: "Share Documents", desc: "Send clear photos or PDFs of your required documents securely through the chat.", icon: <Send className="w-6 h-6" /> },
  { step: "03", title: "We Process It", desc: "Our experts file your application with the respective department and keep you updated.", icon: <Activity className="w-6 h-6" /> },
  { step: "04", title: "Receive Certificate", desc: "Get your approved document delivered straight to your WhatsApp and Email.", icon: <BadgeCheck className="w-6 h-6" /> }
];

const CARD_ACCENTS = [
  'bg-blue-500', 'bg-emerald-500', 'bg-indigo-500', 'bg-rose-500', 'bg-amber-500',
  'bg-cyan-500', 'bg-violet-500', 'bg-orange-500', 'bg-teal-500', 'bg-fuchsia-500'
];

type TrackerResult = {
  id: string;
  status: string;
  date: string;
  stage: number;
  message: string;
} | null;

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [trackerId, setTrackerId] = useState('');
  const [trackerStatus, setTrackerStatus] = useState<TrackerResult>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showChat, setShowChat] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', service: '', message: '' });

  // Toggle body class for dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const WHATSAPP_NUMBER = "919778490587"; // Formatted for API link

  const handleWhatsAppRedirect = (serviceName = "") => {
    const message = serviceName
      ? `Hello Smart Seva Hub, I would like to inquire about ${serviceName}.`
      : `Hello Smart Seva Hub, I need some assistance with a digital service.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const checkStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackerId.trim()) return;

    // Deterministic mock status derived from the tracking ID
    const stages = [
      { status: 'Submitted', message: 'Your application has been received and is awaiting verification.' },
      { status: 'Under Verification', message: 'Our team is verifying your documents before department submission.' },
      { status: 'Processing', message: 'Your application is currently being verified by the department.' },
      { status: 'Completed', message: 'Your certificate is ready! It has been sent to your WhatsApp and Email.' }
    ];
    let hash = 0;
    for (const ch of trackerId.toUpperCase()) hash = (hash * 31 + ch.charCodeAt(0)) % 9973;
    const stage = 1 + (hash % 3);

    setTrackerStatus({
      id: trackerId,
      stage,
      status: stages[stage].status,
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      message: stages[stage].message
    });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello Smart Seva Hub, my name is ${contactForm.name || '—'}. ` +
      `I need help with: ${contactForm.service || 'General inquiry'}. ` +
      (contactForm.message ? `Details: ${contactForm.message}` : '');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  // Filter services
  const filteredServices = useMemo(() => {
    return SERVICES_DATA.map(cat => ({
      ...cat,
      items: cat.items.filter(item =>
        item.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })).filter(cat =>
      (activeCategory === 'All' || cat.category === activeCategory) &&
      (cat.items.length > 0)
    );
  }, [searchQuery, activeCategory]);

  const allCategories = useMemo(() => ['All', ...SERVICES_DATA.map(c => c.category)], []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">

      {/* --- NAVIGATION --- */}
      <nav className="fixed w-full z-50 top-0 transition-all duration-300 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">

            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
              <div className="bg-white rounded-lg p-1 shadow-sm">
                <img
                  src="https://i.postimg.cc/nVsmhxGZ/logo.jpg"
                  alt="Smart Seva Hub Logo"
                  className="h-12 sm:h-14 w-auto object-contain"
                />
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Home</a>
              <a href="#services" className="hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Services</a>
              <a href="#track" className="hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Track Status</a>
              <a href="#contact" className="hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Contact</a>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle Dark Mode"
              >
                {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
              </button>

              <button
                onClick={() => handleWhatsAppRedirect()}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg shadow-green-600/30"
              >
                Apply Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-4">
              <button onClick={() => setDarkMode(!darkMode)} className="p-2">
                {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600 dark:text-slate-300">
                {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xl">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#home" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium hover:bg-slate-100 dark:hover:bg-slate-800">Home</a>
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium hover:bg-slate-100 dark:hover:bg-slate-800">Services</a>
              <a href="#track" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium hover:bg-slate-100 dark:hover:bg-slate-800">Track Status</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium hover:bg-slate-100 dark:hover:bg-slate-800">Contact</a>
              <button
                onClick={() => { handleWhatsAppRedirect(); setIsMenuOpen(false); }}
                className="w-full mt-4 bg-green-600 text-white px-3 py-3 rounded-md font-semibold"
              >
                Apply Now via WhatsApp
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full overflow-hidden -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/20 dark:bg-blue-600/20 blur-[100px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-green-400/20 dark:bg-green-600/20 blur-[100px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Hero Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-medium text-sm border border-blue-200 dark:border-blue-800">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                </span>
                Kerala's Premier Digital Seva Partner
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                Government Services <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-500">
                  At Your Fingertips
                </span>
              </h1>

              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                Apply for certificates, registrations, and digital services completely online through WhatsApp. No office visits. No long queues. Simple, secure, and convenient.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => handleWhatsAppRedirect()}
                  className="flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-blue-600/30 hover:-translate-y-1"
                >
                  Apply Now <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleWhatsAppRedirect()}
                  className="flex justify-center items-center gap-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white px-8 py-4 rounded-xl font-bold text-lg transition-all border border-slate-200 dark:border-slate-700 shadow-sm hover:-translate-y-1"
                >
                  <MessageCircle className="w-5 h-5 text-green-500" /> WhatsApp Support
                </button>
              </div>

              {/* Trust Features */}
              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" /> 100% Online Process
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" /> Fast Processing
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" /> Secure Documents
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" /> WhatsApp Updates
                </div>
              </div>
            </div>

            {/* Hero Visuals */}
            <div className="relative hidden lg:block">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                {/* Decorative Elements */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-green-50 dark:from-blue-900/20 dark:to-green-900/20 rounded-[2.5rem] transform rotate-6 border border-white/50 dark:border-slate-700/50 backdrop-blur-3xl shadow-2xl"></div>

                {/* Mockup Container */}
                <div className="absolute inset-0 bg-white dark:bg-slate-900 rounded-[2.5rem] transform -rotate-3 border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden flex flex-col">

                  {/* Mockup Header */}
                  <div className="bg-slate-50 dark:bg-slate-800 p-4 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm p-1">
                        <img src="https://i.postimg.cc/nVsmhxGZ/logo.jpg" alt="Logo" className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <div className="font-bold text-sm">Smart Seva Hub</div>
                        <div className="text-xs text-green-500 flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-green-500"></span> Online
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mockup Chat Body */}
                  <div className="flex-1 p-6 space-y-4 bg-[#E5DDD5] dark:bg-slate-950/50 relative">
                    <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[80%] text-sm">
                      Hello! Welcome to Smart Seva Hub. Which service do you need today?
                    </div>
                    <div className="bg-[#dcf8c6] dark:bg-green-900/40 p-3 rounded-2xl rounded-tr-none shadow-sm max-w-[80%] ml-auto text-sm text-slate-800 dark:text-slate-100">
                      I need an Income Certificate urgently.
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[80%] text-sm">
                      Sure! Please send clear photos of your Ration Card and Aadhaar Card here.
                    </div>

                    {/* Floating Action Card */}
                    <div className="absolute -right-12 top-1/2 transform -translate-y-1/2 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-2xl border border-slate-100 dark:border-slate-700 flex items-center gap-4 w-64 animate-bounce hover:animate-none">
                      <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-lg">
                        <FileText className="text-blue-600 dark:text-blue-400 w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-bold text-sm">Certificate Ready</div>
                        <div className="text-xs text-slate-500">PDF Document • 2MB</div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- STATISTICS/TRUST SECTION --- */}
      <section className="py-10 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x md:divide-slate-100 dark:md:divide-slate-800 text-center">
            <div className="p-4">
              <div className="text-3xl md:text-4xl font-extrabold text-blue-600 dark:text-blue-400 mb-2">500+</div>
              <div className="text-sm md:text-base font-medium text-slate-600 dark:text-slate-400">Services Available</div>
            </div>
            <div className="p-4">
              <div className="text-3xl md:text-4xl font-extrabold text-blue-600 dark:text-blue-400 mb-2">100%</div>
              <div className="text-sm md:text-base font-medium text-slate-600 dark:text-slate-400">Online Process</div>
            </div>
            <div className="p-4">
              <div className="text-3xl md:text-4xl font-extrabold text-blue-600 dark:text-blue-400 mb-2">24/7</div>
              <div className="text-sm md:text-base font-medium text-slate-600 dark:text-slate-400">WhatsApp Support</div>
            </div>
            <div className="p-4">
              <div className="text-3xl md:text-4xl font-extrabold text-blue-600 dark:text-blue-400 mb-2">10k+</div>
              <div className="text-sm md:text-base font-medium text-slate-600 dark:text-slate-400">Happy Clients</div>
            </div>
          </div>
        </div>
      </section>

      {/* --- HOW IT WORKS SECTION --- */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple 4-Step Process</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">Get your certificates and digital services processed without stepping out of your home.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 gap-y-14 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-0.5 bg-blue-100 dark:bg-blue-900/50 z-0"></div>

            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="relative text-center group z-10">
                <div className="w-24 h-24 mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-slate-200/60 dark:shadow-none border border-slate-100 dark:border-slate-800 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 group-hover:-translate-y-2 group-hover:rotate-3">
                  {item.icon}
                </div>
                <div className="mt-6">
                  <div className="inline-block px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold tracking-wider mb-3">STEP {item.step}</div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section id="services" className="py-20 bg-white dark:bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore All Services</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">Search from 40+ popular digital services. Tap any service to apply instantly via WhatsApp.</p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative group">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services — e.g. PAN card, income certificate, driving licence..."
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl pl-14 pr-5 py-4 text-base focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 shadow-sm transition-all"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                  activeCategory === cat
                    ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/25'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          {filteredServices.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
              {filteredServices.map((cat) => {
                const accent = CARD_ACCENTS[SERVICES_DATA.findIndex(c => c.category === cat.category) % CARD_ACCENTS.length];
                return (
                  <div
                    key={cat.category}
                    className="group bg-slate-50 dark:bg-slate-950/60 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-xl hover:shadow-blue-600/5 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`${accent} text-white p-3 rounded-xl shadow-lg`}>
                        {cat.icon}
                      </div>
                      <h3 className="font-bold text-lg leading-snug">{cat.category}</h3>
                    </div>
                    <ul className="space-y-1 flex-1">
                      {cat.items.map((item) => (
                        <li key={item}>
                          <button
                            onClick={() => handleWhatsAppRedirect(item)}
                            className="w-full flex items-center justify-between gap-2 text-left px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group/item"
                          >
                            <span className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600 group-hover/item:bg-blue-500 transition-colors"></span>
                              {item}
                            </span>
                            <ChevronRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 mx-auto bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">No services found</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-6">Couldn't find "{searchQuery}" — but we probably still offer it. Ask us directly!</p>
              <button
                onClick={() => handleWhatsAppRedirect(searchQuery ? `a service: ${searchQuery}` : '')}
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-green-600/25"
              >
                <MessageCircle className="w-5 h-5" /> Ask on WhatsApp
              </button>
            </div>
          )}
        </div>
      </section>

      {/* --- TRACK STATUS SECTION --- */}
      <section id="track" className="py-20 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] rounded-full bg-blue-400/10 dark:bg-blue-600/10 blur-[120px] -z-0"></div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Track Application Status</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">Enter the tracking ID you received on WhatsApp to check your application progress.</p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl shadow-slate-200/60 dark:shadow-none border border-slate-200 dark:border-slate-800 p-6 md:p-10">
            <form onSubmit={checkStatus} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Activity className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={trackerId}
                  onChange={(e) => setTrackerId(e.target.value)}
                  placeholder="Enter Tracking ID (e.g. SSH-2024-ABC123)"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all font-medium"
                />
              </div>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-blue-600/25 hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                Track <Search className="w-4 h-4" />
              </button>
            </form>

            {/* Result */}
            {trackerStatus && (
              <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">Tracking ID</div>
                    <div className="font-bold text-lg">{trackerStatus.id.toUpperCase()}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-slate-500 dark:text-slate-400">Last Updated</div>
                    <div className="font-bold text-lg">{trackerStatus.date}</div>
                  </div>
                </div>

                {/* Progress timeline */}
                <div className="flex items-center mb-8">
                  {['Submitted', 'Verified', 'Processing', 'Completed'].map((label, idx) => {
                    const active = idx <= trackerStatus.stage;
                    const current = idx === trackerStatus.stage;
                    return (
                      <React.Fragment key={label}>
                        <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all ${
                            active
                              ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/30'
                              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'
                          } ${current ? 'ring-4 ring-blue-500/20' : ''}`}>
                            {idx < trackerStatus.stage ? <CheckCircle2 className="w-4 h-4" /> : current && trackerStatus.stage === 3 ? <BadgeCheck className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                          </div>
                          <span className={`text-[10px] sm:text-xs font-semibold ${active ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`}>{label}</span>
                        </div>
                        {idx < 3 && (
                          <div className={`flex-1 h-0.5 mx-1 sm:mx-2 mb-5 rounded-full transition-all ${idx < trackerStatus.stage ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'}`}></div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>

                <div className="flex items-start gap-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/40 rounded-xl p-4">
                  <div className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-lg mt-0.5">
                    <Activity className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <div className="font-bold text-blue-900 dark:text-blue-100">Status: {trackerStatus.status}</div>
                    <p className="text-sm text-blue-800/80 dark:text-blue-200/80 mt-1">{trackerStatus.message}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* --- REVIEWS SECTION --- */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by Thousands</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">Real experiences from people who got their work done without leaving home.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((review) => (
              <div key={review.name} className="bg-slate-50 dark:bg-slate-950/60 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300 dark:text-slate-700'}`} />
                  ))}
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed flex-1">"{review.text}"</p>
                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-600 to-green-500 text-white flex items-center justify-center font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold">{review.name}</div>
                    <div className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                      <BadgeCheck className="w-3 h-3" /> Verified Customer
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">Everything you need to know about our online service process.</p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all duration-300 overflow-hidden ${
                  openFaq === idx ? 'border-blue-300 dark:border-blue-700 shadow-xl shadow-blue-600/5' : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 font-bold hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {faq.q}
                  <ChevronDown className={`w-5 h-5 flex-shrink-0 text-slate-400 transition-transform duration-300 ${openFaq === idx ? 'rotate-180 text-blue-500' : ''}`} />
                </button>
                <div
                  className="grid transition-all duration-300 ease-in-out"
                  style={{ gridTemplateRows: openFaq === idx ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-slate-600 dark:text-slate-400 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* Contact Info */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg mb-10 max-w-md">
                Have a question or need a service that isn't listed? Reach out — our team replies within minutes on WhatsApp.
              </p>

              <div className="space-y-5">
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                  <div className="bg-green-100 dark:bg-green-900/40 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">WhatsApp (Fastest)</div>
                    <div className="font-bold text-lg">+91 97784 90587</div>
                  </div>
                </a>
                <a href="tel:+919778490587" className="flex items-center gap-4 group">
                  <div className="bg-blue-100 dark:bg-blue-900/40 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Phone</div>
                    <div className="font-bold text-lg">+91 97784 90587</div>
                  </div>
                </a>
                <a href="mailto:smartsevahubb@gmail.com" className="flex items-center gap-4 group">
                  <div className="bg-violet-100 dark:bg-violet-900/40 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-violet-600 dark:text-violet-400" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Email</div>
                    <div className="font-bold text-lg">smartsevahubb@gmail.com</div>
                  </div>
                </a>
                <div className="flex items-center gap-4 group">
                  <div className="bg-rose-100 dark:bg-rose-900/40 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                    <MapPin className="w-6 h-6 text-rose-600 dark:text-rose-400" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Location</div>
                    <div className="font-bold text-lg">Kerala, India — 100% Online Service</div>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex items-center gap-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/40 rounded-2xl p-5">
                <Clock className="w-6 h-6 text-amber-500 flex-shrink-0" />
                <p className="text-sm text-amber-800 dark:text-amber-200 font-medium">
                  Support hours: 9:00 AM – 9:00 PM, Monday to Saturday. WhatsApp messages are answered 24/7.
                </p>
              </div>
            </div>

            {/* Contact Form → WhatsApp */}
            <div className="bg-slate-50 dark:bg-slate-950/60 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 md:p-10 shadow-xl shadow-slate-200/50 dark:shadow-none">
              <h3 className="text-2xl font-bold mb-2">Quick Inquiry</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-8">Fill this in and we'll continue the conversation on WhatsApp.</p>

              <form onSubmit={handleContactSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold mb-2">Your Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Enter your full name"
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl pl-11 pr-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Service Needed</label>
                  <div className="relative">
                    <Laptop className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <select
                      value={contactForm.service}
                      onChange={(e) => setContactForm({ ...contactForm, service: e.target.value })}
                      className="w-full appearance-none bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl pl-11 pr-10 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-slate-900 dark:text-slate-100"
                    >
                      <option value="">Select a service...</option>
                      {SERVICES_DATA.map(cat => (
                        <optgroup key={cat.category} label={cat.category}>
                          {cat.items.map(item => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </optgroup>
                      ))}
                      <option value="Other">Other / Not Listed</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Message (Optional)</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-4 w-4 h-4 text-slate-400" />
                    <textarea
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Any details we should know..."
                      rows={4}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl pl-11 pr-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all resize-none"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-green-600/25 hover:-translate-y-0.5"
                >
                  <Send className="w-5 h-5" /> Send via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid md:grid-cols-4 gap-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-white rounded-lg p-1.5">
                  <img src="https://i.postimg.cc/nVsmhxGZ/logo.jpg" alt="Smart Seva Hub" className="h-10 w-auto object-contain" />
                </div>
                <span className="text-white font-extrabold text-xl">Smart Seva Hub</span>
              </div>
              <p className="leading-relaxed max-w-sm mb-6">
                Kerala's premier digital seva partner. We bring government certificates, registrations, and online services to your fingertips — no queues, no office visits.
              </p>
              <button
                onClick={() => handleWhatsAppRedirect()}
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition-all"
              >
                <MessageCircle className="w-5 h-5" /> Chat With Us
              </button>
            </div>

            <div>
              <h4 className="text-white font-bold mb-5">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">All Services</a></li>
                <li><a href="#track" className="hover:text-white transition-colors">Track Status</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-5">Popular Services</h4>
              <ul className="space-y-3">
                {['Income Certificate', 'PAN Card Services', 'Driving Licence Services', 'University Services'].map(item => (
                  <li key={item}>
                    <button onClick={() => handleWhatsAppRedirect(item)} className="hover:text-white transition-colors text-left">{item}</button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
            <div>© {new Date().getFullYear()} Smart Seva Hub. All rights reserved.</div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-green-500" /> Secure & Confidential Document Handling
            </div>
          </div>
        </div>
      </footer>

      {/* --- FLOATING WHATSAPP BUTTON & CHAT WIDGET --- */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
        {/* Chat Panel */}
        {showChat && (
          <div className="w-[calc(100vw-3rem)] max-w-sm bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
            {/* Header */}
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow p-1">
                  <img src="https://i.postimg.cc/nVsmhxGZ/logo.jpg" alt="Logo" className="w-full h-full object-contain" />
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Smart Seva Hub</div>
                  <div className="text-xs text-green-100 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span> Typically replies in minutes
                  </div>
                </div>
              </div>
              <button onClick={() => setShowChat(false)} className="text-white/80 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 bg-[#E5DDD5] dark:bg-slate-950/60 space-y-3 min-h-[180px] max-h-[280px] overflow-y-auto">
              <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none shadow-sm text-sm max-w-[85%]">
                Namaste! Welcome to Smart Seva Hub. Which service do you need help with today?
              </div>
              <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none shadow-sm text-sm max-w-[85%]">
                Tap a quick option below, or start a chat — we'll take it from there.
              </div>
            </div>

            {/* Quick Replies */}
            <div className="p-4 space-y-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex flex-wrap gap-2">
                {['Income Certificate', 'PAN Card', 'Driving Licence'].map(s => (
                  <button
                    key={s}
                    onClick={() => handleWhatsAppRedirect(s)}
                    className="text-xs font-semibold px-3 py-2 rounded-full border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                onClick={() => handleWhatsAppRedirect()}
                className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-green-600/25"
              >
                <MessageCircle className="w-5 h-5" /> Start WhatsApp Chat
              </button>
            </div>
          </div>
        )}

        {/* FAB */}
        <button
          onClick={() => setShowChat(!showChat)}
          className="w-16 h-16 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl shadow-green-600/40 flex items-center justify-center transition-all hover:scale-110 active:scale-95 relative"
          aria-label="Open WhatsApp chat"
        >
          {!showChat && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white dark:border-slate-950"></span>
            </span>
          )}
          {showChat ? <X className="w-7 h-7" /> : <MessageCircle className="w-8 h-8" />}
        </button>
      </div>
    </div>
  );
}
