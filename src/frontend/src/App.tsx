import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitConsultation, useSubmitContact } from "@/hooks/useQueries";
import {
  BadgeCheck,
  BarChart3,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Facebook,
  FileText,
  Headphones,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Star,
  TrendingUp,
  Twitter,
  Users,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

/* ─── Fade-up animation wrapper ──────────────────────────── */
function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Nav links data ─────────────────────────────────────── */
const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#why-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

/* ─── Services data ──────────────────────────────────────── */
const services = [
  {
    icon: FileText,
    title: "Income Tax Filing",
    description:
      "Accurate and timely ITR filing for individuals, salaried employees, freelancers, and businesses. Maximize deductions and stay compliant.",
  },
  {
    icon: ShieldCheck,
    title: "GST Registration & Filing",
    description:
      "End-to-end GST compliance — registration, monthly/quarterly returns, reconciliation, and advisory to keep your business GST-ready.",
  },
  {
    icon: BarChart3,
    title: "Business Accounting",
    description:
      "Professional bookkeeping, ledger management, financial statements, and MIS reporting to give you a clear picture of your finances.",
  },
  {
    icon: Building2,
    title: "Company Registration",
    description:
      "Hassle-free incorporation of Private Limited, LLP, OPC, and Partnership firms. We handle all legal formalities and documentation.",
  },
  {
    icon: TrendingUp,
    title: "Tax Planning & Advisory",
    description:
      "Strategic tax planning to legally minimize your tax liability. Structured guidance on investments, deductions, and long-term tax efficiency.",
  },
  {
    icon: Users,
    title: "Financial Consulting",
    description:
      "Expert financial guidance for startups and businesses — cash flow management, profitability analysis, and growth-oriented strategies.",
  },
];

/* ─── Why Choose Us data ─────────────────────────────────── */
const whyUs = [
  {
    icon: BadgeCheck,
    title: "Accurate & Compliant Solutions",
    desc: "Every filing and account is handled with precision, ensuring full regulatory compliance and zero penalties.",
  },
  {
    icon: Users,
    title: "Professional & Experienced Team",
    desc: "Our qualified CAs and accountants bring years of experience serving businesses and individuals across Bengaluru.",
  },
  {
    icon: ShieldCheck,
    title: "Affordable & Transparent Pricing",
    desc: "No hidden charges. Clear, upfront pricing tailored to your needs — quality service that fits your budget.",
  },
  {
    icon: Headphones,
    title: "Personalized Client Support",
    desc: "Dedicated attention to each client. We understand your unique financial situation and provide tailored advice.",
  },
  {
    icon: Zap,
    title: "Fast Response & Assistance",
    desc: "Quick turnaround times and prompt responses. We're available daily until 8 PM to assist you whenever you need.",
  },
];

/* ─── Testimonials data ──────────────────────────────────── */
const testimonials = [
  {
    name: "Rajesh Nair",
    role: "Small Business Owner, Electronic City",
    stars: 5,
    text: "Sanju Accounting transformed how I manage my business finances. Their GST filing service is prompt and error-free. I've saved thousands in penalties since I switched to them.",
  },
  {
    name: "Priya Venkatesh",
    role: "Freelance Designer, Bengaluru",
    stars: 5,
    text: "As a freelancer, tax season was always stressful. Sanju's team made my income tax filing smooth and helped me discover deductions I didn't know about. Highly recommend!",
  },
  {
    name: "Arun Kumar",
    role: "Software Engineer, HSR Layout",
    stars: 5,
    text: "Professional and reliable. They handled my ITR filing with complete accuracy and gave me solid advice on tax-saving investments. Very affordable for the quality they deliver.",
  },
  {
    name: "Meera Sharma",
    role: "Startup Founder, Koramangala",
    stars: 5,
    text: "We used Sanju Accounting for company registration and ongoing accounting. Their team is knowledgeable, responsive, and made the entire process effortless. Our go-to accounting firm.",
  },
  {
    name: "Suresh Raman",
    role: "Retail Shop Owner, Veer Sandra",
    stars: 5,
    text: "Been with Sanju Accounting for 3 years now. They handle all my GST, bookkeeping, and tax planning. Very transparent with pricing and always available when I have questions.",
  },
];

/* ─── FAQ data ───────────────────────────────────────────── */
const faqs = [
  {
    question: "How do I file income tax?",
    answer:
      "Filing your income tax return is straightforward with our help. We collect your Form 16, investment proofs, and bank statements, prepare your ITR accurately, and submit it online. For salaried individuals, the process is typically completed within 1–2 business days. We ensure maximum legitimate deductions to minimize your tax outgo.",
  },
  {
    question: "What documents are needed for GST registration?",
    answer:
      "For GST registration, you typically need: PAN card of the business/owner, Aadhaar card, proof of business registration, address proof of business premises, bank account details, and a digital photograph. The process takes 3–7 working days after submission of complete documents. We guide you through every step.",
  },
  {
    question: "Do you help with business accounting?",
    answer:
      "Absolutely! We offer comprehensive business accounting services including bookkeeping, accounts payable/receivable management, bank reconciliation, financial statement preparation (P&L, Balance Sheet, Cash Flow), and monthly MIS reports. We serve businesses of all sizes from startups to established companies.",
  },
  {
    question: "Can I consult you before starting a business?",
    answer:
      "Yes, we strongly encourage pre-business consultations. We help you choose the right business structure (Proprietorship, LLP, Pvt Ltd), understand tax implications, plan your accounting systems from day one, and ensure all registrations are in place. Book a free initial consultation to get started.",
  },
];

/* ─── Sticky Nav ─────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "nav-blur bg-[oklch(0.18_0.07_258/0.92)] shadow-navy border-b border-[oklch(0.30_0.06_258)]"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavClick("#home")}
          className="flex flex-col leading-tight group text-left"
        >
          <span className="font-display text-xl font-bold text-white tracking-tight group-hover:text-gold transition-colors">
            Sanju Accounting
          </span>
          <span className="font-body text-[10px] text-[oklch(0.78_0.17_72/0.8)] uppercase tracking-[0.15em] font-medium">
            & Taxation Services
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              data-ocid="nav.link"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="px-3 py-2 text-sm font-medium text-[oklch(0.88_0.01_240)] hover:text-gold transition-colors rounded-md hover:bg-[oklch(0.28_0.06_258/0.5)]"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="tel:+916366627714">
            <Button
              data-ocid="nav.primary_button"
              className="bg-gold-shimmer bg-[oklch(0.78_0.17_72)] text-[oklch(0.15_0.04_258)] font-semibold hover:bg-[oklch(0.85_0.19_78)] shadow-gold transition-all duration-200 gap-2 text-sm"
              size="sm"
            >
              <Phone className="h-3.5 w-3.5" />
              Call Now
            </Button>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="md:hidden text-white p-2 rounded-md hover:bg-[oklch(0.28_0.06_258/0.5)] transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden nav-blur bg-[oklch(0.18_0.07_258/0.97)] border-t border-[oklch(0.30_0.06_258)] overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid="nav.link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="px-4 py-3 text-sm font-medium text-[oklch(0.88_0.01_240)] hover:text-gold hover:bg-[oklch(0.28_0.06_258/0.5)] rounded-md transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a href="tel:+916366627714" className="mt-2">
                <Button
                  data-ocid="nav.primary_button"
                  className="w-full bg-[oklch(0.78_0.17_72)] text-[oklch(0.15_0.04_258)] font-semibold hover:bg-[oklch(0.85_0.19_78)] gap-2"
                >
                  <Phone className="h-4 w-4" />
                  Call Now: +91 63666 27714
                </Button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ─── Hero Section ───────────────────────────────────────── */
function HeroSection() {
  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image with navy overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/assets/generated/hero-accounting.dim_1400x700.jpg')`,
        }}
      />
      {/* Deep navy overlay with subtle gradient */}
      <div className="absolute inset-0 bg-[oklch(0.15_0.07_262/0.82)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.12_0.06_260/0.5)] via-transparent to-[oklch(0.15_0.07_262/0.7)]" />

      {/* Decorative gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gold-shimmer bg-[oklch(0.78_0.17_72)]" />

      {/* Subtle geometric pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            oklch(0.78 0.17 72) 0px,
            oklch(0.78 0.17 72) 1px,
            transparent 1px,
            transparent 60px
          )`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-[oklch(0.78_0.17_72/0.4)] bg-[oklch(0.78_0.17_72/0.12)] text-[oklch(0.88_0.15_76)] text-sm font-medium font-body"
        >
          <span className="w-2 h-2 rounded-full bg-[oklch(0.78_0.17_72)] animate-pulse" />
          Trusted Accounting & Tax Experts in Bengaluru
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.08] mb-6 max-w-4xl mx-auto"
        >
          Smart Accounting.{" "}
          <span className="text-gradient-gold">Reliable Tax Solutions.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="font-body text-lg sm:text-xl text-[oklch(0.82_0.01_240)] max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Helping individuals and businesses manage taxes and finances with
          confidence. Professional, accurate, and always on time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a href="tel:+916366627714">
            <Button
              data-ocid="hero.primary_button"
              size="lg"
              className="bg-[oklch(0.78_0.17_72)] text-[oklch(0.15_0.04_258)] font-bold hover:bg-[oklch(0.85_0.19_78)] shadow-gold transition-all duration-200 gap-2 text-base px-8 h-[52px] rounded-full"
            >
              <Phone className="h-5 w-5" />
              Call Now: +91 63666 27714
            </Button>
          </a>
          <Button
            data-ocid="hero.secondary_button"
            size="lg"
            variant="outline"
            onClick={() => handleScrollTo("#contact")}
            className="border-2 border-white/70 text-white bg-white/10 hover:bg-white/20 hover:border-white font-semibold transition-all duration-200 gap-2 text-base px-8 h-[52px] rounded-full backdrop-blur-sm"
          >
            Book Consultation
            <ChevronDown className="h-4 w-4" />
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto"
        >
          {[
            { value: "500+", label: "Clients Served" },
            { value: "8+ Yrs", label: "Experience" },
            { value: "100%", label: "Compliance Rate" },
            { value: "Open Daily", label: "Until 8 PM" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-2xl sm:text-3xl font-bold text-[oklch(0.88_0.17_78)]">
                {stat.value}
              </div>
              <div className="font-body text-xs text-[oklch(0.72_0.01_240)] mt-1 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center pt-2"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ─── Services Section ───────────────────────────────────── */
function ServicesSection() {
  const ocids = [
    "services.item.1",
    "services.item.2",
    "services.item.3",
    "services.item.4",
    "services.item.5",
    "services.item.6",
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeUp className="text-center mb-16">
          <span className="inline-block font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4 px-4 py-1.5 rounded-full bg-[oklch(0.78_0.17_72/0.1)] border border-[oklch(0.78_0.17_72/0.25)]">
            What We Offer
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-mid mb-5">
            Comprehensive Financial Services
          </h2>
          <p className="font-body text-[oklch(0.45_0.03_250)] max-w-xl mx-auto text-lg leading-relaxed">
            From tax filing to business registration — we provide end-to-end
            accounting and financial solutions for Bengaluru businesses.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <FadeUp key={service.title} delay={i * 0.08}>
              <div
                data-ocid={ocids[i]}
                className="group p-8 rounded-xl border border-[oklch(0.90_0.01_250)] bg-white card-hover cursor-default shadow-card"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-[oklch(0.22_0.065_258/0.08)] flex items-center justify-center mb-6 group-hover:bg-[oklch(0.78_0.17_72/0.12)] transition-colors">
                  <service.icon className="h-7 w-7 text-navy-mid group-hover:text-gold transition-colors" />
                </div>
                {/* Content */}
                <h3 className="font-display text-xl font-bold text-navy-mid mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-sm text-[oklch(0.45_0.03_250)] leading-relaxed">
                  {service.description}
                </p>
                {/* Gold accent line */}
                <div className="mt-6 h-0.5 w-8 bg-gold rounded-full group-hover:w-16 transition-all duration-300" />
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── About Section ──────────────────────────────────────── */
function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[oklch(0.97_0.005_240)]">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div>
            <FadeUp>
              <span className="inline-block font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4 px-4 py-1.5 rounded-full bg-[oklch(0.78_0.17_72/0.1)] border border-[oklch(0.78_0.17_72/0.25)]">
                About Us
              </span>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-mid mb-6">
                Your Trusted Financial Partner in Bengaluru
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="font-body text-[oklch(0.42_0.03_250)] text-base leading-relaxed mb-5">
                Sanju Accounting and Taxation Services is a premier accounting
                firm based in Electronic City, Bengaluru. We specialize in
                providing comprehensive tax, accounting, and financial advisory
                services to individuals, freelancers, startups, and established
                businesses.
              </p>
              <p className="font-body text-[oklch(0.42_0.03_250)] text-base leading-relaxed mb-8">
                Founded with the mission to make financial management accessible
                and stress-free, we combine deep expertise with a personalized
                approach — ensuring every client receives the attention and
                accuracy they deserve.
              </p>
            </FadeUp>

            {/* Mission pillars */}
            <FadeUp delay={0.3}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { icon: "🎯", label: "Accuracy", desc: "Zero-error filings" },
                  {
                    icon: "🔎",
                    label: "Transparency",
                    desc: "No hidden costs",
                  },
                  {
                    icon: "🤝",
                    label: "Client Success",
                    desc: "Your goals, our mission",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-4 rounded-xl bg-white border border-[oklch(0.90_0.01_250)] shadow-xs text-center"
                  >
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <div className="font-display font-bold text-navy-mid text-sm">
                      {item.label}
                    </div>
                    <div className="font-body text-xs text-[oklch(0.52_0.03_250)] mt-1">
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Visual panel */}
          <FadeUp delay={0.15} className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-[0_32px_80px_-16px_oklch(0.18_0.07_258/0.3)]">
              <img
                src="/assets/generated/hero-accounting.dim_1400x700.jpg"
                alt="Sanju Accounting office"
                className="w-full h-80 lg:h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.18_0.07_258/0.6)] via-transparent to-transparent" />

              {/* Floating card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-5 shadow-navy">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[oklch(0.22_0.065_258)] flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-navy-mid text-sm">
                      Electronic City, Bengaluru
                    </div>
                    <div className="font-body text-xs text-[oklch(0.52_0.03_250)] mt-0.5">
                      Gopalan Gardenia, near Akshaya School
                    </div>
                    <div className="font-body text-xs text-gold mt-0.5 font-medium">
                      Open Daily · Closes at 8 PM
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Gold accent decoration */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-[oklch(0.78_0.17_72/0.15)] blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-[oklch(0.22_0.065_258/0.1)] blur-3xl" />
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* ─── Why Choose Us Section ──────────────────────────────── */
function WhyUsSection() {
  const ocids = [
    "why_us.item.1",
    "why_us.item.2",
    "why_us.item.3",
    "why_us.item.4",
    "why_us.item.5",
  ];

  return (
    <section
      id="why-us"
      className="py-24 bg-navy-gradient relative overflow-hidden"
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 50%, oklch(0.78 0.17 72) 0px, transparent 50%), radial-gradient(circle at 75% 50%, oklch(0.45 0.09 265) 0px, transparent 50%)",
        }}
      />

      <div className="relative container mx-auto px-4 lg:px-8">
        <FadeUp className="text-center mb-16">
          <span className="inline-block font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4 px-4 py-1.5 rounded-full bg-[oklch(0.78_0.17_72/0.15)] border border-[oklch(0.78_0.17_72/0.3)]">
            Why Choose Us
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
            The Sanju Accounting Advantage
          </h2>
          <p className="font-body text-[oklch(0.78_0.015_240)] max-w-xl mx-auto text-lg leading-relaxed">
            We go beyond number-crunching. Our commitment is to your financial
            well-being and peace of mind.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyUs.map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.09}>
              <div
                data-ocid={ocids[i]}
                className={`group p-8 rounded-xl border border-[oklch(0.32_0.06_258)] bg-[oklch(0.24_0.06_258/0.7)] hover:bg-[oklch(0.26_0.065_258/0.9)] hover:border-[oklch(0.78_0.17_72/0.4)] transition-all duration-300 cursor-default backdrop-blur-sm ${
                  i === 4 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="w-14 h-14 rounded-xl bg-[oklch(0.78_0.17_72/0.15)] flex items-center justify-center mb-6 group-hover:bg-[oklch(0.78_0.17_72/0.25)] transition-colors">
                  <item.icon className="h-7 w-7 text-gold" />
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-[oklch(0.72_0.015_240)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials Section ───────────────────────────────── */
function TestimonialsSection() {
  const ocids = [
    "testimonials.item.1",
    "testimonials.item.2",
    "testimonials.item.3",
    "testimonials.item.4",
    "testimonials.item.5",
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeUp className="text-center mb-16">
          <span className="inline-block font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4 px-4 py-1.5 rounded-full bg-[oklch(0.78_0.17_72/0.1)] border border-[oklch(0.78_0.17_72/0.25)]">
            Client Stories
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-mid mb-5">
            What Our Clients Say
          </h2>
          <p className="font-body text-[oklch(0.45_0.03_250)] max-w-xl mx-auto text-lg leading-relaxed">
            Trusted by hundreds of businesses and individuals across Bengaluru
            for accurate, reliable, and affordable financial services.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <FadeUp key={t.name} delay={i * 0.08}>
              <div
                data-ocid={ocids[i]}
                className={`group p-8 rounded-xl border border-[oklch(0.90_0.01_250)] bg-white card-hover shadow-card h-full flex flex-col ${
                  i === 0
                    ? "lg:col-span-1 border-[oklch(0.78_0.17_72/0.3)] bg-[oklch(0.98_0.008_75)]"
                    : ""
                }`}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.stars }, (_, si) => (
                    <Star
                      key={`star-${t.name}-${si}`}
                      className="h-4 w-4 fill-[oklch(0.78_0.17_72)] text-[oklch(0.78_0.17_72)]"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="font-body text-[oklch(0.38_0.03_252)] text-sm leading-relaxed flex-grow italic">
                  "{t.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 mt-6 pt-5 border-t border-[oklch(0.93_0.01_250)]">
                  <div className="w-10 h-10 rounded-full bg-[oklch(0.22_0.065_258)] flex items-center justify-center text-white font-display font-bold text-sm flex-shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-display font-bold text-navy-mid text-sm">
                      {t.name}
                    </div>
                    <div className="font-body text-xs text-[oklch(0.52_0.03_250)] mt-0.5">
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ Section ────────────────────────────────────────── */
function FAQSection() {
  return (
    <section id="faq" className="py-24 bg-[oklch(0.97_0.005_240)]">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
        <FadeUp className="text-center mb-16">
          <span className="inline-block font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4 px-4 py-1.5 rounded-full bg-[oklch(0.78_0.17_72/0.1)] border border-[oklch(0.78_0.17_72/0.25)]">
            FAQ
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-mid mb-5">
            Common Questions
          </h2>
          <p className="font-body text-[oklch(0.45_0.03_250)] max-w-xl mx-auto text-lg leading-relaxed">
            Everything you need to know about our services. Can't find your
            answer?{" "}
            <a
              href="tel:+916366627714"
              className="text-gold hover:underline font-semibold"
            >
              Call us
            </a>
            .
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.question}
                value={`item-${i + 1}`}
                data-ocid={`faq.item.${i + 1}`}
                className="border border-[oklch(0.88_0.015_250)] rounded-xl overflow-hidden bg-white shadow-xs px-0"
              >
                <AccordionTrigger className="px-6 py-5 font-display font-semibold text-navy-mid hover:text-gold hover:no-underline text-left text-base group">
                  <span className="pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent
                  data-ocid={`faq.panel.${i + 1}`}
                  className="px-6 pb-5 font-body text-[oklch(0.42_0.03_250)] text-sm leading-relaxed"
                >
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeUp>
      </div>
    </section>
  );
}

/* ─── Contact Section ────────────────────────────────────── */
function ContactSection() {
  const submitContact = useSubmitContact();
  const submitConsultation = useSubmitConsultation();

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [contactStatus, setContactStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  // Consultation form state
  const [consultForm, setConsultForm] = useState({
    name: "",
    phone: "",
    preferredDateTime: "",
    serviceType: "",
  });
  const [consultStatus, setConsultStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactStatus("idle");
    try {
      await submitContact.mutateAsync(contactForm);
      setContactStatus("success");
      setContactForm({ name: "", email: "", phone: "", message: "" });
      toast.success("Message sent! We'll get back to you shortly.");
    } catch {
      setContactStatus("error");
      toast.error(
        "Failed to send message. Please try again or call us directly.",
      );
    }
  };

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setConsultStatus("idle");
    try {
      await submitConsultation.mutateAsync(consultForm);
      setConsultStatus("success");
      setConsultForm({
        name: "",
        phone: "",
        preferredDateTime: "",
        serviceType: "",
      });
      toast.success("Consultation booked! We'll confirm shortly.");
    } catch {
      setConsultStatus("error");
      toast.error("Booking failed. Please try again or call us directly.");
    }
  };

  const inputClass =
    "border-[oklch(0.87_0.02_250)] focus:border-[oklch(0.78_0.17_72)] focus:ring-[oklch(0.78_0.17_72/0.2)] bg-white font-body text-navy-mid placeholder:text-[oklch(0.62_0.02_250)] h-11";

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeUp className="text-center mb-16">
          <span className="inline-block font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4 px-4 py-1.5 rounded-full bg-[oklch(0.78_0.17_72/0.1)] border border-[oklch(0.78_0.17_72/0.25)]">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-mid mb-5">
            Let's Work Together
          </h2>
          <p className="font-body text-[oklch(0.45_0.03_250)] max-w-xl mx-auto text-lg leading-relaxed">
            Ready to simplify your finances? Reach out today and let our experts
            take care of the rest.
          </p>
        </FadeUp>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Left: Business Info + Map */}
          <div className="lg:col-span-2 space-y-6">
            <FadeUp>
              <div className="p-7 rounded-xl bg-navy-gradient text-white shadow-navy">
                <h3 className="font-display text-xl font-bold mb-6 text-gold">
                  Contact Information
                </h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-lg bg-[oklch(0.78_0.17_72/0.2)] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <MapPin className="h-4 w-4 text-gold" />
                    </div>
                    <div>
                      <div className="font-body font-semibold text-sm mb-0.5">
                        Address
                      </div>
                      <div className="font-body text-sm text-[oklch(0.78_0.015_240)] leading-relaxed">
                        Gopalan Gardenia, near Akshaya School,
                        <br />
                        Veer Sandra, Electronic City,
                        <br />
                        Bengaluru, Karnataka 560100
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-9 h-9 rounded-lg bg-[oklch(0.78_0.17_72/0.2)] flex items-center justify-center flex-shrink-0">
                      <Phone className="h-4 w-4 text-gold" />
                    </div>
                    <div>
                      <div className="font-body font-semibold text-sm mb-0.5">
                        Phone
                      </div>
                      <a
                        href="tel:+916366627714"
                        className="font-body text-sm text-[oklch(0.78_0.015_240)] hover:text-gold transition-colors"
                      >
                        +91 63666 27714
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-9 h-9 rounded-lg bg-[oklch(0.78_0.17_72/0.2)] flex items-center justify-center flex-shrink-0">
                      <Clock className="h-4 w-4 text-gold" />
                    </div>
                    <div>
                      <div className="font-body font-semibold text-sm mb-0.5">
                        Business Hours
                      </div>
                      <div className="font-body text-sm text-[oklch(0.78_0.015_240)]">
                        Open Daily — Closes at 8:00 PM
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-9 h-9 rounded-lg bg-[oklch(0.78_0.17_72/0.2)] flex items-center justify-center flex-shrink-0">
                      <Mail className="h-4 w-4 text-gold" />
                    </div>
                    <div>
                      <div className="font-body font-semibold text-sm mb-0.5">
                        Areas Served
                      </div>
                      <div className="font-body text-sm text-[oklch(0.78_0.015_240)]">
                        Bengaluru and nearby areas
                      </div>
                    </div>
                  </div>
                </div>
                <a href="tel:+916366627714" className="block mt-6">
                  <Button className="w-full bg-[oklch(0.78_0.17_72)] text-[oklch(0.15_0.04_258)] font-semibold hover:bg-[oklch(0.85_0.19_78)] gap-2 transition-all">
                    <Phone className="h-4 w-4" />
                    Call Us Now
                  </Button>
                </a>
              </div>
            </FadeUp>

            {/* Google Maps */}
            <FadeUp delay={0.1}>
              <div className="rounded-xl overflow-hidden shadow-card border border-[oklch(0.90_0.01_250)] h-56">
                <iframe
                  title="Sanju Accounting Location"
                  data-ocid="contact.map_marker"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.5!2d77.6741!3d12.8451!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae6b51f2d07b77%3A0x0!2sGopalan%20Gardenia%2C%20Veer%20Sandra%2C%20Electronic%20City%2C%20Bengaluru!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </FadeUp>
          </div>

          {/* Right: Contact Form Tabs */}
          <FadeUp delay={0.15} className="lg:col-span-3">
            <div className="bg-[oklch(0.97_0.005_240)] rounded-2xl p-8 border border-[oklch(0.90_0.01_250)] shadow-card">
              <Tabs defaultValue="message" className="w-full">
                <TabsList className="grid grid-cols-2 mb-8 bg-[oklch(0.92_0.01_250)] h-11 p-1 rounded-xl">
                  <TabsTrigger
                    value="message"
                    data-ocid="contact.tab.1"
                    className="rounded-lg font-body font-semibold text-sm data-[state=active]:bg-white data-[state=active]:text-navy-mid data-[state=active]:shadow-xs transition-all"
                  >
                    Send Message
                  </TabsTrigger>
                  <TabsTrigger
                    value="consultation"
                    data-ocid="contact.tab.2"
                    className="rounded-lg font-body font-semibold text-sm data-[state=active]:bg-white data-[state=active]:text-navy-mid data-[state=active]:shadow-xs transition-all"
                  >
                    Book Consultation
                  </TabsTrigger>
                </TabsList>

                {/* Send Message Tab */}
                <TabsContent value="message">
                  <form onSubmit={handleContactSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label className="font-body text-sm font-medium text-navy-mid">
                          Full Name *
                        </Label>
                        <Input
                          data-ocid="contact.input"
                          required
                          placeholder="Your name"
                          value={contactForm.name}
                          onChange={(e) =>
                            setContactForm((p) => ({
                              ...p,
                              name: e.target.value,
                            }))
                          }
                          className={inputClass}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="font-body text-sm font-medium text-navy-mid">
                          Email Address *
                        </Label>
                        <Input
                          data-ocid="contact.input"
                          type="email"
                          required
                          placeholder="your@email.com"
                          value={contactForm.email}
                          onChange={(e) =>
                            setContactForm((p) => ({
                              ...p,
                              email: e.target.value,
                            }))
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="font-body text-sm font-medium text-navy-mid">
                        Phone Number *
                      </Label>
                      <Input
                        data-ocid="contact.input"
                        type="tel"
                        required
                        placeholder="+91 XXXXX XXXXX"
                        value={contactForm.phone}
                        onChange={(e) =>
                          setContactForm((p) => ({
                            ...p,
                            phone: e.target.value,
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="font-body text-sm font-medium text-navy-mid">
                        Message *
                      </Label>
                      <Textarea
                        data-ocid="contact.input"
                        required
                        placeholder="Tell us how we can help you..."
                        value={contactForm.message}
                        onChange={(e) =>
                          setContactForm((p) => ({
                            ...p,
                            message: e.target.value,
                          }))
                        }
                        className={`${inputClass} h-auto min-h-[120px] resize-none`}
                        rows={5}
                      />
                    </div>

                    {/* Status feedback */}
                    <AnimatePresence mode="wait">
                      {contactStatus === "success" && (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          data-ocid="contact.success_state"
                          className="flex items-center gap-3 p-4 rounded-lg bg-[oklch(0.92_0.08_155/0.15)] border border-[oklch(0.65_0.12_155/0.4)] text-[oklch(0.35_0.1_155)]"
                        >
                          <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                          <span className="font-body text-sm font-medium">
                            Message sent successfully! We'll contact you within
                            24 hours.
                          </span>
                        </motion.div>
                      )}
                      {contactStatus === "error" && (
                        <motion.div
                          key="error"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          data-ocid="contact.error_state"
                          className="flex items-center gap-3 p-4 rounded-lg bg-[oklch(0.95_0.06_27/0.15)] border border-[oklch(0.65_0.12_27/0.4)] text-[oklch(0.45_0.12_27)]"
                        >
                          <X className="h-5 w-5 flex-shrink-0" />
                          <span className="font-body text-sm font-medium">
                            Something went wrong. Please call us at +91 63666
                            27714.
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <Button
                      type="submit"
                      data-ocid="contact.submit_button"
                      disabled={submitContact.isPending}
                      className="w-full bg-[oklch(0.22_0.065_258)] text-white hover:bg-[oklch(0.18_0.07_258)] font-semibold h-12 text-base transition-all gap-2"
                    >
                      {submitContact.isPending ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Mail className="h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </TabsContent>

                {/* Book Consultation Tab */}
                <TabsContent value="consultation">
                  <form onSubmit={handleConsultSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label className="font-body text-sm font-medium text-navy-mid">
                          Full Name *
                        </Label>
                        <Input
                          data-ocid="contact.input"
                          required
                          placeholder="Your name"
                          value={consultForm.name}
                          onChange={(e) =>
                            setConsultForm((p) => ({
                              ...p,
                              name: e.target.value,
                            }))
                          }
                          className={inputClass}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="font-body text-sm font-medium text-navy-mid">
                          Phone Number *
                        </Label>
                        <Input
                          data-ocid="contact.input"
                          type="tel"
                          required
                          placeholder="+91 XXXXX XXXXX"
                          value={consultForm.phone}
                          onChange={(e) =>
                            setConsultForm((p) => ({
                              ...p,
                              phone: e.target.value,
                            }))
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="font-body text-sm font-medium text-navy-mid">
                        Preferred Date & Time *
                      </Label>
                      <Input
                        data-ocid="contact.input"
                        type="datetime-local"
                        required
                        value={consultForm.preferredDateTime}
                        onChange={(e) =>
                          setConsultForm((p) => ({
                            ...p,
                            preferredDateTime: e.target.value,
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="font-body text-sm font-medium text-navy-mid">
                        Service Type *
                      </Label>
                      <Select
                        required
                        value={consultForm.serviceType}
                        onValueChange={(v) =>
                          setConsultForm((p) => ({ ...p, serviceType: v }))
                        }
                      >
                        <SelectTrigger
                          data-ocid="contact.input"
                          className={`${inputClass} w-full`}
                        >
                          <SelectValue placeholder="Select a service..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="income-tax-filing">
                            Income Tax Filing
                          </SelectItem>
                          <SelectItem value="gst-registration-filing">
                            GST Registration & Filing
                          </SelectItem>
                          <SelectItem value="business-accounting">
                            Business Accounting
                          </SelectItem>
                          <SelectItem value="company-registration">
                            Company Registration
                          </SelectItem>
                          <SelectItem value="tax-planning-advisory">
                            Tax Planning & Advisory
                          </SelectItem>
                          <SelectItem value="financial-consulting">
                            Financial Consulting
                          </SelectItem>
                          <SelectItem value="other">
                            Other / General Query
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Status feedback */}
                    <AnimatePresence mode="wait">
                      {consultStatus === "success" && (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          data-ocid="contact.success_state"
                          className="flex items-center gap-3 p-4 rounded-lg bg-[oklch(0.92_0.08_155/0.15)] border border-[oklch(0.65_0.12_155/0.4)] text-[oklch(0.35_0.1_155)]"
                        >
                          <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                          <span className="font-body text-sm font-medium">
                            Consultation booked! We'll confirm your appointment
                            shortly.
                          </span>
                        </motion.div>
                      )}
                      {consultStatus === "error" && (
                        <motion.div
                          key="error"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          data-ocid="contact.error_state"
                          className="flex items-center gap-3 p-4 rounded-lg bg-[oklch(0.95_0.06_27/0.15)] border border-[oklch(0.65_0.12_27/0.4)] text-[oklch(0.45_0.12_27)]"
                        >
                          <X className="h-5 w-5 flex-shrink-0" />
                          <span className="font-body text-sm font-medium">
                            Booking failed. Please call us at +91 63666 27714.
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <Button
                      type="submit"
                      data-ocid="contact.submit_button"
                      disabled={submitConsultation.isPending}
                      className="w-full bg-[oklch(0.78_0.17_72)] text-[oklch(0.15_0.04_258)] font-semibold hover:bg-[oklch(0.85_0.19_78)] h-12 text-base transition-all gap-2 shadow-gold"
                    >
                      {submitConsultation.isPending ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Booking...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          Book Consultation
                        </>
                      )}
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────── */
function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const year = new Date().getFullYear();

  return (
    <footer className="bg-[oklch(0.15_0.07_262)] text-white">
      {/* CTA Banner */}
      <div className="bg-[oklch(0.78_0.17_72)] py-12">
        <div className="container mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-[oklch(0.15_0.04_258)] mb-1">
              Ready to Simplify Your Finances?
            </h3>
            <p className="font-body text-sm text-[oklch(0.22_0.05_258)] opacity-90">
              Call us today or book a free consultation. We're open daily until
              8 PM.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <a href="tel:+916366627714">
              <Button className="bg-[oklch(0.15_0.07_262)] text-white hover:bg-[oklch(0.22_0.065_258)] gap-2 font-semibold">
                <Phone className="h-4 w-4" />
                Call Now
              </Button>
            </a>
            <Button
              variant="outline"
              onClick={() => handleNavClick("#contact")}
              className="border-[oklch(0.15_0.07_262)] text-[oklch(0.15_0.04_258)] hover:bg-[oklch(0.15_0.07_262/0.15)] gap-2 font-semibold"
            >
              Book Consultation
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="font-display text-2xl font-bold text-white mb-1">
              Sanju Accounting
            </div>
            <div className="font-body text-xs text-gold uppercase tracking-[0.15em] font-medium mb-4">
              & Taxation Services
            </div>
            <p className="font-body text-sm text-[oklch(0.65_0.015_240)] leading-relaxed max-w-xs mb-6">
              Your trusted financial partner in Electronic City, Bengaluru.
              Expert accounting, tax filing, and GST services for businesses and
              individuals.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Twitter, label: "Twitter" },
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Instagram, label: "Instagram" },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-[oklch(0.24_0.06_258)] hover:bg-[oklch(0.78_0.17_72/0.2)] hover:text-gold text-[oklch(0.65_0.015_240)] flex items-center justify-center transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white text-sm mb-5 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-ocid="footer.link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="font-body text-sm text-[oklch(0.65_0.015_240)] hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-bold text-white text-sm mb-5 uppercase tracking-wider">
              Contact
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-gold mt-0.5 flex-shrink-0" />
                <span className="font-body text-sm text-[oklch(0.65_0.015_240)] leading-relaxed">
                  Gopalan Gardenia, near Akshaya School, Veer Sandra, Electronic
                  City, Bengaluru 560100
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gold flex-shrink-0" />
                <a
                  href="tel:+916366627714"
                  className="font-body text-sm text-[oklch(0.65_0.015_240)] hover:text-gold transition-colors"
                >
                  +91 63666 27714
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-gold flex-shrink-0" />
                <span className="font-body text-sm text-[oklch(0.65_0.015_240)]">
                  Open Daily · Until 8:00 PM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[oklch(0.25_0.055_258)] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-[oklch(0.52_0.02_250)] text-center sm:text-left">
            © {year} Sanju Accounting and Taxation Services. All rights
            reserved.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              data-ocid="footer.link"
              className="font-body text-xs text-[oklch(0.52_0.02_250)] hover:text-gold transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              data-ocid="footer.link"
              className="font-body text-xs text-[oklch(0.52_0.02_250)] hover:text-gold transition-colors"
            >
              Terms of Service
            </button>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-xs text-[oklch(0.52_0.02_250)] hover:text-gold transition-colors"
            >
              Built with caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Main App ───────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <Toaster position="top-right" richColors />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <WhyUsSection />
        <TestimonialsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
