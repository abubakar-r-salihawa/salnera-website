import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Layers,
  Mail,
  Menu,
  Moon,
  Send,
  Shield,
  Sun,
  X,
} from 'lucide-react';
import {
  ARCHITECTURE_LAYERS,
  COMPANY,
  METRICS,
  PILLARS,
  PRINCIPLES,
  ProductCategory,
  PRODUCTS,
} from './data/salnera';
import { SalneraSealLockup, SalneraSealMark } from './components/SalneraSeal';
import { ReconDemo } from './components/ReconDemo';

const CATEGORIES: ProductCategory[] = [
  'All',
  'Finance & Data',
  'AI & Research',
  'Platforms',
  'IoT & Tools',
];

const NAV_ITEMS = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Products', href: '#products' },
  { label: 'Demo', href: '#demo' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'About', href: '#about' },
];

const INQUIRY_TYPES = [
  'Financial Automation',
  'Custom Software Platform',
  'Applied AI System',
  'IoT & Engineering',
  'Partnership',
];

export default function App() {
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return localStorage.getItem('salnera-site-theme') !== 'light';
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Inquiry form state
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [orgName, setOrgName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [projectBrief, setProjectBrief] = useState('');
  const [formNotice, setFormNotice] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem('salnera-site-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('salnera-site-theme', 'light');
    }
  }, [dark]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName.trim() || !contactEmail.trim() || !projectBrief.trim()) {
      setFormNotice('Please complete your name/organization, email, and project brief.');
      return;
    }
    setFormNotice('');
    const subject = encodeURIComponent(`[SALNERA] ${inquiryType} — ${orgName.trim()}`);
    const body = encodeURIComponent(
      [
        `SALNERA Project Inquiry`,
        `Engagement Type: ${inquiryType}`,
        `Organization / Name: ${orgName.trim()}`,
        `Reply Email: ${contactEmail.trim()}`,
        ``,
        `Project Brief:`,
        projectBrief.trim(),
      ].join('\n')
    );
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-[#F6F5F0] text-[#0C0F0E] dark:bg-[#0C0F0E] dark:text-[#F6F5F0] transition-colors duration-200">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#DEDCD3]/90 dark:border-[#1E2623] bg-[#F6F5F0]/90 dark:bg-[#0C0F0E]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <a href="#" aria-label="SALNERA Home" className="focus:outline-none">
            <SalneraSealLockup />
          </a>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#4A5450] dark:text-[#9CA8A3] hover:text-[#0C0F0E] dark:hover:text-[#F6F5F0] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="p-2.5 border border-[#DEDCD3] dark:border-[#242C29] text-[#0C0F0E] dark:text-[#F6F5F0] hover:border-[#C8A24A] transition-colors cursor-pointer"
            >
              {dark ? <Sun className="w-4 h-4 text-[#C8A24A]" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-semibold uppercase tracking-[0.14em] bg-[#0C0F0E] text-[#F6F5F0] dark:bg-[#10B981] dark:text-[#0C0F0E] hover:opacity-90 transition-opacity chamfer-btn"
            >
              Start a Project
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2.5 border border-[#DEDCD3] dark:border-[#242C29] cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#DEDCD3] dark:border-[#1E2623] bg-[#F6F5F0] dark:bg-[#0C0F0E] px-4 py-5 space-y-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 font-mono text-xs uppercase tracking-[0.18em] text-[#4A5450] dark:text-[#9CA8A3]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 px-4 py-2.5 mt-2 text-xs font-mono font-semibold uppercase tracking-[0.14em] bg-[#0C0F0E] text-[#F6F5F0] dark:bg-[#10B981] dark:text-[#0C0F0E] chamfer-btn"
            >
              Start a Project
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden blueprint-grid border-b border-[#DEDCD3] dark:border-[#1E2623]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="lg:col-span-8 space-y-7"
              >
                <div className="inline-flex items-center gap-2.5 px-3 py-1.5 border border-[#DEDCD3] dark:border-[#242C29] bg-white/80 dark:bg-[#121815]">
                  <span className="w-2 h-2 bg-[#10B981]" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#4A5450] dark:text-[#9CA8A3]">
                    {COMPANY.tagline}
                  </span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[66px] font-bold tracking-[-0.03em] leading-[1.03] text-[#0C0F0E] dark:text-[#F6F5F0]">
                  Practical sovereign technology for{' '}
                  <span className="text-[#059669] dark:text-[#10B981]">real-world</span> workflows.
                </h1>

                <p className="text-base sm:text-lg text-[#4A5450] dark:text-[#A3AFAA] max-w-2xl leading-relaxed">
                  {COMPANY.subheadline}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#products"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-mono font-semibold uppercase tracking-[0.16em] bg-[#0C0F0E] text-[#F6F5F0] dark:bg-[#F6F5F0] dark:text-[#0C0F0E] hover:opacity-90 transition-opacity chamfer-btn"
                  >
                    Explore Systems
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#demo"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-mono font-semibold uppercase tracking-[0.16em] border border-[#0C0F0E]/25 dark:border-[#F6F5F0]/25 hover:border-[#C8A24A] transition-colors"
                  >
                    Try Recon Sandbox
                  </a>
                </div>
              </motion.div>

              {/* Architectural Sovereign Seal Centerpiece */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="lg:col-span-4 flex justify-center lg:justify-end"
              >
                <div className="relative p-10 sm:p-12 border border-[#DEDCD3] dark:border-[#242C29] bg-white/90 dark:bg-[#111614] chamfer-card">
                  {/* Corner registration marks */}
                  <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#10B981]" />
                  <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#C8A24A]" />

                  <div className="flex flex-col items-center gap-5 text-center">
                    <SalneraSealMark className="w-32 h-32 sm:w-36 sm:h-36" />
                    <div className="space-y-1.5">
                      <div className="font-display text-2xl font-bold tracking-[0.26em]">SALNERA</div>
                      <div className="mx-auto w-10 h-[2px] bg-[#C8A24A]" />
                      <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#5A6661] dark:text-[#8C9893] pt-1">
                        Est. 2025 · Sovereign Tech
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Metrics Strip */}
            <div className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 border border-[#DEDCD3] dark:border-[#242C29] bg-white/85 dark:bg-[#111614]/90 divide-y lg:divide-y-0 lg:divide-x divide-[#DEDCD3] dark:divide-[#242C29]">
              {METRICS.map((m) => (
                <div key={m.label} className="p-6">
                  <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0C0F0E] dark:text-[#F6F5F0]">
                    {m.value}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#059669] dark:text-[#10B981] mt-1.5 font-semibold">
                    {m.label}
                  </div>
                  <div className="text-xs text-[#5A6661] dark:text-[#8C9893] mt-1">{m.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <section id="capabilities" className="py-20 sm:py-24 border-b border-[#DEDCD3] dark:border-[#1E2623]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="space-y-3">
                <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#C8A24A] font-semibold">
                  Operating Divisions
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em]">
                  Four pillars. One engineering standard.
                </h2>
              </div>
              <p className="text-sm text-[#4A5450] dark:text-[#9CA8A3] max-w-md">
                Every product shipped under SALNERA connects rigorous analytical structure with practical field reliability.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="flex flex-col justify-between p-6 border border-[#DEDCD3] dark:border-[#242C29] bg-white dark:bg-[#111614] hover:border-[#C8A24A] transition-colors chamfer-card"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-xs font-semibold text-[#C8A24A] tracking-[0.2em]">
                        {pillar.index}
                      </span>
                      <span className="w-6 h-[1.5px] bg-[#10B981]" />
                    </div>
                    <h3 className="font-display text-xl font-bold leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#059669] dark:text-[#10B981] mt-1.5">
                      {pillar.subtitle}
                    </p>
                    <p className="text-sm text-[#4A5450] dark:text-[#9CA8A3] mt-4 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="mt-6 pt-5 border-t border-[#ECEAE2] dark:border-[#1E2623] space-y-2">
                    {pillar.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-center gap-2 text-xs font-mono text-[#4A5450] dark:text-[#A3AFAA]"
                      >
                        <span className="w-1.5 h-1.5 bg-[#C8A24A] shrink-0" />
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Products & Systems Catalog */}
        <section id="products" className="py-20 sm:py-24 border-b border-[#DEDCD3] dark:border-[#1E2623] bg-white/40 dark:bg-[#090C0B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="space-y-3">
                <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#059669] dark:text-[#10B981] font-semibold">
                  Product Catalog
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em]">
                  Systems engineered under SALNERA
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-3.5 py-2 text-xs font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0C0F0E] text-[#F6F5F0] border-[#0C0F0E] dark:bg-[#10B981] dark:text-[#0C0F0E] dark:border-[#10B981] font-semibold'
                          : 'border-[#DEDCD3] dark:border-[#242C29] text-[#4A5450] dark:text-[#9CA8A3] hover:border-[#C8A24A]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="flex flex-col justify-between p-6 border border-[#DEDCD3] dark:border-[#242C29] bg-white dark:bg-[#111614] hover:border-[#10B981] transition-colors chamfer-card"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="font-mono text-[11px] tracking-[0.18em] text-[#5A6661] dark:text-[#8C9893]">
                        {product.code} · {product.category}
                      </span>
                      <span
                        className={`px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest font-semibold ${
                          product.status === 'Flagship'
                            ? 'bg-[#C8A24A]/20 text-[#967527] dark:text-[#DFBF6E]'
                            : product.status === 'Production'
                              ? 'bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]'
                              : 'bg-[#E9E7DF] dark:bg-[#1E2623] text-[#4A5450] dark:text-[#9CA8A3]'
                        }`}
                      >
                        {product.status}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold">{product.title}</h3>
                    <p className="text-sm text-[#4A5450] dark:text-[#9CA8A3] mt-3 leading-relaxed">
                      {product.summary}
                    </p>

                    <ul className="mt-5 space-y-1.5">
                      {product.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs text-[#4A5450] dark:text-[#A3AFAA]">
                          <span className="w-1.5 h-1.5 bg-[#10B981] mt-1.5 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#ECEAE2] dark:border-[#1E2623] flex flex-col gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {product.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[10px] font-mono border border-[#DEDCD3] dark:border-[#242C29] text-[#5A6661] dark:text-[#9CA8A3]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-wider font-semibold">
                      {product.liveUrl && (
                        <a
                          href={product.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#059669] dark:text-[#10B981] hover:underline"
                        >
                          Live Platform
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {product.githubUrl && (
                        <a
                          href={product.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#0C0F0E] dark:text-[#F6F5F0] hover:text-[#C8A24A] transition-colors"
                        >
                          Repository
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Flagship Demo */}
        <section id="demo" className="py-20 sm:py-24 border-b border-[#DEDCD3] dark:border-[#1E2623]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3">
                <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#C8A24A] font-semibold">
                  Interactive Sandbox · Flagship Product
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em]">
                  See SALNERA Recon in action
                </h2>
              </div>
              <p className="text-sm text-[#4A5450] dark:text-[#9CA8A3] max-w-md">
                Run a local reconciliation check on anonymized Nigerian bank and ledger entries to see instant variance detection.
              </p>
            </div>

            <ReconDemo />
          </div>
        </section>

        {/* Architecture & Principles */}
        <section id="architecture" className="py-20 sm:py-24 border-b border-[#DEDCD3] dark:border-[#1E2623] bg-white/40 dark:bg-[#090C0B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* 4-Layer Architecture */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#059669] dark:text-[#10B981] font-semibold">
                    Sovereign Stack
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em]">
                    Four layers of resilient execution
                  </h2>
                </div>

                <div className="space-y-3">
                  {ARCHITECTURE_LAYERS.map((layer) => (
                    <div
                      key={layer.tier}
                      className="p-5 border border-[#DEDCD3] dark:border-[#242C29] bg-white dark:bg-[#111614] flex items-start gap-4"
                    >
                      <div
                        className={`px-2.5 py-1 font-mono text-xs font-bold shrink-0 ${
                          layer.accent === 'gold'
                            ? 'bg-[#C8A24A] text-[#0C0F0E]'
                            : layer.accent === 'emerald'
                              ? 'bg-[#10B981] text-[#0C0F0E]'
                              : layer.accent === 'neutral'
                                ? 'bg-[#0C0F0E] text-[#F6F5F0] dark:bg-[#F6F5F0] dark:text-[#0C0F0E]'
                                : 'bg-[#E9E7DF] text-[#4A5450] dark:bg-[#1E2623] dark:text-[#9CA8A3]'
                        }`}
                      >
                        {layer.tier}
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base">{layer.name}</h3>
                        <p className="text-xs sm:text-sm text-[#4A5450] dark:text-[#9CA8A3] mt-1 leading-relaxed">
                          {layer.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering Principles */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:pt-12">
                {PRINCIPLES.map((p) => (
                  <div
                    key={p.code}
                    className="p-6 border border-[#DEDCD3] dark:border-[#242C29] bg-white dark:bg-[#111614] chamfer-card space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#C8A24A] font-semibold tracking-widest">
                        {p.code}
                      </span>
                      {p.code === 'P01' ? (
                        <Shield className="w-4 h-4 text-[#10B981]" />
                      ) : (
                        <Layers className="w-4 h-4 text-[#5A6661] dark:text-[#8C9893]" />
                      )}
                    </div>
                    <h3 className="font-display text-lg font-bold">{p.title}</h3>
                    <p className="text-sm text-[#4A5450] dark:text-[#9CA8A3] leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* About & Leadership */}
        <section id="about" className="py-20 sm:py-24 border-b border-[#DEDCD3] dark:border-[#1E2623]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#C8A24A] font-semibold">
                  About SALNERA
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em]">
                  Built from engineering discipline, not buzzwords.
                </h2>
                <p className="text-base text-[#4A5450] dark:text-[#A3AFAA] leading-relaxed">
                  SALNERA exists to close the gap between complex software capabilities and the
                  everyday operational realities of finance teams, growing businesses, and industrial
                  systems. From offline financial reconciliation to AI safety intelligence and embedded
                  hardware, every build is designed to be auditable, practical, and owned by its users.
                </p>
              </div>

              <div className="lg:col-span-5 p-7 border border-[#DEDCD3] dark:border-[#242C29] bg-white dark:bg-[#111614] chamfer-card space-y-5">
                <div className="flex items-center justify-between border-b border-[#ECEAE2] dark:border-[#1E2623] pb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#059669] dark:text-[#10B981] font-semibold">
                    Leadership
                  </span>
                  <SalneraSealMark className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold">{COMPANY.founderName}</h3>
                  <p className="font-mono text-xs text-[#C8A24A] mt-1">{COMPANY.founderRole}</p>
                  <p className="text-sm text-[#4A5450] dark:text-[#9CA8A3] mt-3 leading-relaxed">
                    First-Class Marine Engineering graduate, Data Analyst, and Python/AI systems
                    developer combining tanker engine-room reliability with enterprise data and
                    full-stack software engineering.
                  </p>
                </div>
                <a
                  href={COMPANY.founderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] font-semibold text-[#0C0F0E] dark:text-[#F6F5F0] hover:text-[#10B981] transition-colors"
                >
                  View Personal Portfolio
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact / Start a Project */}
        <section id="contact" className="py-20 sm:py-24 blueprint-grid">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#059669] dark:text-[#10B981] font-semibold">
                    Work With SALNERA
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em]">
                    Let&apos;s engineer something dependable.
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A5450] dark:text-[#A3AFAA] leading-relaxed">
                    Whether you need offline financial automation, a custom platform, applied AI
                    integration, or technical prototyping — reach out directly.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between gap-3 p-4 border border-[#DEDCD3] dark:border-[#242C29] bg-white/90 dark:bg-[#111614]">
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail className="w-4 h-4 text-[#C8A24A] shrink-0" />
                      <span className="font-mono text-xs truncate">{COMPANY.email}</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-[#059669] dark:text-[#10B981] shrink-0 cursor-pointer"
                    >
                      {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedEmail ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={COMPANY.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 text-xs font-mono uppercase tracking-wider border border-[#DEDCD3] dark:border-[#242C29] bg-white/90 dark:bg-[#111614] hover:border-[#10B981] transition-colors"
                    >
                      WhatsApp · {COMPANY.phone}
                    </a>
                    <a
                      href={COMPANY.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 text-xs font-mono uppercase tracking-wider border border-[#DEDCD3] dark:border-[#242C29] bg-white/90 dark:bg-[#111614] hover:border-[#C8A24A] transition-colors"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleSubmitInquiry}
                className="lg:col-span-7 p-6 sm:p-8 border border-[#DEDCD3] dark:border-[#242C29] bg-white dark:bg-[#111614] chamfer-card space-y-5"
              >
                <div className="space-y-2">
                  <label className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#5A6661] dark:text-[#8C9893]">
                    Engagement Area
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {INQUIRY_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setInquiryType(type)}
                        className={`px-3 py-1.5 text-xs font-mono border transition-colors cursor-pointer ${
                          inquiryType === type
                            ? 'bg-[#0C0F0E] text-[#F6F5F0] border-[#0C0F0E] dark:bg-[#C8A24A] dark:text-[#0C0F0E] dark:border-[#C8A24A] font-semibold'
                            : 'border-[#DEDCD3] dark:border-[#242C29] text-[#4A5450] dark:text-[#9CA8A3]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="orgName"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#5A6661] dark:text-[#8C9893]"
                    >
                      Name / Organization
                    </label>
                    <input
                      id="orgName"
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder="Your name or company"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DEDCD3] dark:border-[#242C29] bg-[#F6F5F0]/60 dark:bg-[#0C0F0E] focus:outline-none focus:border-[#10B981]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contactEmail"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#5A6661] dark:text-[#8C9893]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contactEmail"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DEDCD3] dark:border-[#242C29] bg-[#F6F5F0]/60 dark:bg-[#0C0F0E] focus:outline-none focus:border-[#10B981]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="projectBrief"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#5A6661] dark:text-[#8C9893]"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="projectBrief"
                    rows={4}
                    value={projectBrief}
                    onChange={(e) => setProjectBrief(e.target.value)}
                    placeholder="Briefly describe the workflow, problem, or system you want to build..."
                    className="w-full px-3.5 py-2.5 text-sm border border-[#DEDCD3] dark:border-[#242C29] bg-[#F6F5F0]/60 dark:bg-[#0C0F0E] focus:outline-none focus:border-[#10B981] resize-none"
                  />
                </div>

                {formNotice && (
                  <p className="text-xs font-mono text-[#967527] dark:text-[#DFBF6E]">{formNotice}</p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-mono font-semibold uppercase tracking-[0.16em] bg-[#0C0F0E] text-[#F6F5F0] dark:bg-[#10B981] dark:text-[#0C0F0E] hover:opacity-90 transition-opacity chamfer-btn cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Send Inquiry via Email
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Corporate Footer */}
      <footer className="border-t border-[#DEDCD3] dark:border-[#1E2623] bg-white dark:bg-[#0C0F0E] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3">
            <SalneraSealLockup />
            <p className="text-xs text-[#5A6661] dark:text-[#8C9893] max-w-sm">
              Practical sovereign technology connecting data, automation, AI, and engineering.
            </p>
            <p className="font-mono text-[11px] text-[#5A6661] dark:text-[#78847F]">
              © {new Date().getFullYear()} SALNERA. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap gap-8 text-xs font-mono uppercase tracking-[0.16em]">
            <div className="space-y-2.5">
              <div className="text-[#C8A24A] font-semibold">Company</div>
              <div className="flex flex-col gap-2 text-[#4A5450] dark:text-[#9CA8A3]">
                <a href="#capabilities" className="hover:text-[#0C0F0E] dark:hover:text-[#F6F5F0]">
                  Capabilities
                </a>
                <a href="#products" className="hover:text-[#0C0F0E] dark:hover:text-[#F6F5F0]">
                  Products
                </a>
                <a href="#architecture" className="hover:text-[#0C0F0E] dark:hover:text-[#F6F5F0]">
                  Architecture
                </a>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="text-[#C8A24A] font-semibold">Connect</div>
              <div className="flex flex-col gap-2 text-[#4A5450] dark:text-[#9CA8A3]">
                <a href={COMPANY.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#0C0F0E] dark:hover:text-[#F6F5F0]">
                  GitHub
                </a>
                <a href={COMPANY.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#0C0F0E] dark:hover:text-[#F6F5F0]">
                  LinkedIn
                </a>
                <a href={COMPANY.founderUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#0C0F0E] dark:hover:text-[#F6F5F0]">
                  Founder Portfolio
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
