'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Calculator, FileText, PieChart, ShieldCheck, 
  ArrowRight, CheckCircle2, Phone, Mail, MapPin, 
  ChevronRight, ChevronLeft, Building2, Briefcase,
  TrendingUp, Clock, Lock
} from 'lucide-react';
import dynamic from 'next/dynamic';

const Player = dynamic(() => import('@remotion/player').then(m => m.Player), { ssr: false });
import { GradientBackground } from './remotion/GradientBackground';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      quote: "Excel saved us from a massive SARS penalty and streamlined our entire payroll. Their proactive approach is unlike any accountant we've had before.",
      author: "Sarah T.",
      role: "Retail Owner, Umhlanga"
    },
    {
      quote: "The clarity they brought to our finances allowed us to secure funding for our second location. They don't just crunch numbers; they advise on growth.",
      author: "Sipho M.",
      role: "Tech Startup Founder, Durban Central"
    },
    {
      quote: "Switching to their cloud-based system was seamless. I now have real-time access to my cash flow, and tax season is completely stress-free.",
      author: "Johan V.",
      role: "Manufacturing Director, Pinetown"
    }
  ];

  useGSAP(() => {
    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // 1. Hero Entrance Timeline
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero-title', { opacity: 0, y: 60, duration: 1, stagger: 0.2 })
      .from('.hero-sub', { opacity: 0, y: 40, duration: 0.8 }, '-=0.6')
      .from('.hero-cta', { opacity: 0, scale: 0.9, duration: 0.6, stagger: 0.1 }, '-=0.4')
      .from('.hero-nav', { opacity: 0, y: -20, duration: 0.6 }, '-=1');

    // 2. Parallax on Hero Background
    gsap.to('.hero-bg', { 
      yPercent: 20, 
      ease: 'none', 
      scrollTrigger: { 
        trigger: '.hero-section', 
        start: 'top top', 
        end: 'bottom top', 
        scrub: true 
      } 
    });

    // 3. Fade-in on scroll for headings
    const headings = gsap.utils.toArray<HTMLElement>('.section-heading');
    headings.forEach((heading) => {
      gsap.from(heading, {
        opacity: 0, 
        y: 50, 
        duration: 1, 
        ease: 'power3.out',
        scrollTrigger: { 
          trigger: heading, 
          start: 'top 85%', 
          toggleActions: 'play none none reverse' 
        },
      });
    });

    // 4. Slide-in from sides (Problem/Solution)
    gsap.from('.about-left', { 
      opacity: 0, 
      x: -80, 
      duration: 1, 
      ease: 'power3.out', 
      scrollTrigger: { trigger: '.about-section', start: 'top 70%' } 
    });
    gsap.from('.about-right', { 
      opacity: 0, 
      x: 80, 
      duration: 1, 
      ease: 'power3.out', 
      scrollTrigger: { trigger: '.about-section', start: 'top 70%' } 
    });

    // 5. Staggered Cards (Services)
    ScrollTrigger.batch('.service-card', {
      onEnter: (elements) => gsap.from(elements, { 
        opacity: 0, 
        y: 50, 
        stagger: 0.15, 
        duration: 0.8, 
        ease: 'power2.out', 
        overwrite: true 
      }),
      start: 'top 85%',
    });

    // 6. Counter Animations (Stats in Bento Grid)
    const counters = gsap.utils.toArray<HTMLElement>('.stat-number');
    counters.forEach((el) => {
      const target = Number(el.dataset.target);
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target, 
        duration: 2.5, 
        ease: 'power2.out',
        onUpdate: () => { 
          el.textContent = Math.round(obj.val).toLocaleString() + (el.dataset.suffix || ''); 
        },
        scrollTrigger: { trigger: el, start: 'top 80%' },
      });
    });

    // 7. Scale-up CTA
    gsap.from('.cta-block', { 
      opacity: 0, 
      scale: 0.88, 
      duration: 1.2, 
      ease: 'back.out(1.4)', 
      scrollTrigger: { trigger: '.cta-block', start: 'top 80%' } 
    });

    // 8. Timeline Draw Line
    gsap.fromTo('.timeline-line', 
      { scaleY: 0 },
      { 
        scaleY: 1, 
        transformOrigin: "top center", 
        ease: "none",
        scrollTrigger: {
          trigger: ".timeline-container",
          start: "top 60%",
          end: "bottom 80%",
          scrub: 1
        }
      }
    );

    // Timeline Steps Fade In
    gsap.utils.toArray<HTMLElement>('.timeline-step').forEach((step, i) => {
      gsap.from(step, {
        opacity: 0,
        x: i % 2 === 0 ? -50 : 50,
        duration: 0.8,
        scrollTrigger: {
          trigger: step,
          start: "top 80%",
        }
      });
    });

    // Accreditations Fade
    gsap.from('.trust-logo', {
      opacity: 0,
      y: 20,
      stagger: 0.1,
      duration: 0.8,
      scrollTrigger: { trigger: '.trust-section', start: 'top 90%' }
    });

  }, { scope: containerRef });

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div ref={containerRef} className="relative bg-white text-oxford overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="hero-section relative h-screen min-h-[800px] flex flex-col md:flex-row w-full bg-oxford">
        {/* Navigation overlaid on Hero */}
        <nav className="hero-nav absolute top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center text-white">
          <div className="font-heading font-bold text-2xl tracking-tight flex items-center gap-2">
            <div className="w-8 h-8 bg-champagne rounded-sm flex items-center justify-center text-oxford">E</div>
            EXCEL<span className="text-champagne font-light">TAX</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
            <a href="#services" className="hover:text-champagne transition-colors">Services</a>
            <a href="#advantage" className="hover:text-champagne transition-colors">Why Us</a>
            <a href="#process" className="hover:text-champagne transition-colors">Process</a>
          </div>
          <a href="#contact" className="text-sm font-semibold border border-white/30 px-5 py-2.5 rounded hover:bg-white hover:text-oxford transition-all">
            Client Portal
          </a>
        </nav>

        {/* Left Content */}
        <div className="w-full md:w-1/2 h-full flex flex-col justify-center px-8 md:px-16 lg:px-24 z-10 bg-oxford text-white pt-20 md:pt-0">
          <div className="max-w-xl">
            <div className="hero-title inline-block border border-champagne/30 text-champagne px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-8">
              Durban's Premier Accounting Firm
            </div>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
              <span className="hero-title block">Precision</span>
              <span className="hero-title block text-gray-400">Accounting for</span>
              <span className="hero-title block text-champagne">Durban Businesses.</span>
            </h1>
            <p className="hero-sub text-gray-300 text-lg md:text-xl font-body font-light mb-10 max-w-md leading-relaxed">
              Expert tax strategy, flawless bookkeeping, and SARS compliance so you can focus on growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="hero-cta bg-champagne text-oxford font-semibold px-8 py-4 rounded hover:bg-champagne-light transition-all flex items-center justify-center gap-2 group">
                Get a Free Assessment
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#services" className="hero-cta border border-white/20 text-white font-semibold px-8 py-4 rounded hover:bg-white/5 transition-all flex items-center justify-center">
                Our Services
              </a>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-full relative overflow-hidden">
          <div className="absolute inset-0 bg-oxford/40 z-10 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-oxford to-transparent z-10 w-1/4"></div>
          <img 
            src="https://images.unsplash.com/photo-1696761354493-b54ae0e49c76?w=1200&auto=format&fit=crop&q=80" 
            alt="Professional accounting consultation" 
            className="hero-bg w-full h-[120%] object-cover object-center absolute top-[-10%]"
          />
        </div>
      </section>

      {/* 2. ACCREDITATIONS & TRUST */}
      <section className="trust-section bg-offwhite divider-y py-8 px-8 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest text-center md:text-left whitespace-nowrap">
            Registered & Compliant With
          </p>
          <div className="flex flex-wrap justify-center md:justify-end items-center gap-8 md:gap-16 w-full">
            {/* Simulated Logos - Text based for reliability, styled to look like logos */}
            <div className="trust-logo text-xl font-heading font-black text-gray-400 hover:text-oxford transition-colors duration-300 cursor-default">SARS</div>
            <div className="trust-logo text-xl font-heading font-black text-gray-400 hover:text-oxford transition-colors duration-300 cursor-default tracking-tighter">SAICA</div>
            <div className="trust-logo text-xl font-heading font-bold text-gray-400 hover:text-oxford transition-colors duration-300 cursor-default">CIPC</div>
            <div className="trust-logo flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-champagne transition-colors duration-300 border border-gray-300 px-3 py-1 rounded-full cursor-default">
              <ShieldCheck className="w-4 h-4" /> Top Rated Durban
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE PROBLEM & SOLUTION */}
      <section className="about-section py-24 md:py-32 px-8 md:px-16 max-w-7xl mx-auto relative">
        <div className="absolute top-0 right-0 text-[15rem] font-heading font-black text-stroke opacity-20 pointer-events-none -z-10 leading-none">
          CLARITY
        </div>
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          <div className="about-left w-full lg:w-5/12">
            <div className="w-16 h-1 bg-champagne mb-8"></div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-oxford leading-tight mb-6">
              Managing your company's finances shouldn't feel like a guessing game.
            </h2>
            <p className="text-gray-500 font-body leading-relaxed">
              Many business owners in South Africa lose sleep over SARS deadlines, hidden tax liabilities, and messy bookkeeping. The cost of getting it wrong isn't just financial—it's the stress that takes you away from running your business.
            </p>
          </div>
          
          <div className="about-right w-full lg:w-7/12">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-oxford leading-[1.1]">
              We bring precision to your numbers, ensuring <span className="text-champagne italic">every cent</span> is tracked and every tax advantage is utilized.
            </h2>
          </div>
        </div>
      </section>

      {/* 4. CORE EXPERTISE (Sticky Scroll) */}
      <section id="services" className="bg-oxford text-white relative">
        <div className="max-w-7xl mx-auto px-8 md:px-16 flex flex-col lg:flex-row">
          
          {/* Left Sticky Column */}
          <div className="w-full lg:w-1/3 py-24 lg:py-32 lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-white/10 pr-0 lg:pr-16 z-10 bg-oxford">
            <div className="section-heading">
              <span className="text-champagne font-bold tracking-widest uppercase text-sm mb-4 block">Our Expertise</span>
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Comprehensive Financial Services.</h2>
              <p className="text-gray-400 font-light mb-8">
                Tailored solutions for Durban's dynamic business environment. We handle the complexity so you don't have to.
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 text-champagne hover:text-white transition-colors font-semibold pb-1 border-b border-champagne hover:border-white">
                Discuss Your Needs <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Scrolling Column */}
          <div className="w-full lg:w-2/3 py-24 lg:py-32 pl-0 lg:pl-16 flex flex-col gap-8">
            
            {/* Card 1 */}
            <div className="service-card bg-oxford-light border border-white/5 p-8 md:p-12 rounded-xl group hover:border-champagne/50 transition-colors duration-500">
              <div className="w-14 h-14 bg-oxford-lighter rounded-lg flex items-center justify-center mb-8 text-champagne group-hover:scale-110 transition-transform duration-500">
                <Building2 className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4">Corporate Tax & VAT</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Complete SARS compliance, strategic tax planning, and dispute resolution. We ensure you pay exactly what you owe and legally minimize your liability.
              </p>
              <ul className="space-y-3">
                {['Annual Tax Returns (ITR14)', 'VAT201 Calculations & Submissions', 'Provisional Tax Planning', 'SARS Audit Assistance'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-champagne" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 2 */}
            <div className="service-card bg-oxford-light border border-white/5 p-8 md:p-12 rounded-xl group hover:border-champagne/50 transition-colors duration-500">
              <div className="w-14 h-14 bg-oxford-lighter rounded-lg flex items-center justify-center mb-8 text-champagne group-hover:scale-110 transition-transform duration-500">
                <FileText className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4">Comprehensive Bookkeeping</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Meticulous tracking of your daily financials. Get accurate monthly management accounts to make informed business decisions.
              </p>
              <ul className="space-y-3">
                {['Cloud Accounting Setup (Xero/Sage)', 'Bank Reconciliations', 'Accounts Payable & Receivable', 'Monthly Management Reports'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-champagne" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 3 */}
            <div className="service-card bg-oxford-light border border-white/5 p-8 md:p-12 rounded-xl group hover:border-champagne/50 transition-colors duration-500">
              <div className="w-14 h-14 bg-oxford-lighter rounded-lg flex items-center justify-center mb-8 text-champagne group-hover:scale-110 transition-transform duration-500">
                <Briefcase className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4">Payroll Administration</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Flawless payroll processing ensuring your team is paid on time while remaining fully compliant with South African labor laws.
              </p>
              <ul className="space-y-3">
                {['Monthly Payslip Generation', 'PAYE, UIF & SDL Submissions (EMP201)', 'Bi-Annual Reconciliations (EMP501)', 'Leave Management'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-champagne" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 4 */}
            <div className="service-card bg-oxford-light border border-white/5 p-8 md:p-12 rounded-xl group hover:border-champagne/50 transition-colors duration-500">
              <div className="w-14 h-14 bg-oxford-lighter rounded-lg flex items-center justify-center mb-8 text-champagne group-hover:scale-110 transition-transform duration-500">
                <TrendingUp className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4">Business Advisory</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Beyond historical reporting. We look forward, providing strategic advice on cash flow, structuring, and growth planning.
              </p>
              <ul className="space-y-3">
                {['CIPC Company Registrations & Changes', 'Cash Flow Forecasting', 'Financial Health Audits', 'Business Valuation Assistance'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-champagne" /> {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 5. THE EXCEL ADVANTAGE (Bento Grid) */}
      <section id="advantage" className="py-24 md:py-32 px-8 md:px-16 bg-offwhite">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 section-heading">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-oxford mb-6">Not Your Average Accountants.</h2>
            <p className="text-gray-600 font-body">We blend traditional financial rigor with modern technology to provide an unmatched service experience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            
            {/* Large Bento Item */}
            <div className="section-heading md:col-span-2 bg-oxford rounded-2xl p-10 relative overflow-hidden group flex flex-col justify-end">
              <div className="absolute inset-0 bg-mesh-pattern opacity-30 group-hover:opacity-50 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-champagne/20 rounded-full flex items-center justify-center mb-6 text-champagne">
                  <PieChart className="w-6 h-6" />
                </div>
                <h3 className="text-3xl font-heading font-bold text-white mb-3">Proactive, Not Reactive</h3>
                <p className="text-gray-300 max-w-md">We don't just report history at year-end. We plan your future, identifying tax-saving opportunities before deadlines hit.</p>
              </div>
            </div>

            {/* Stat Item */}
            <div className="section-heading bg-champagne rounded-2xl p-10 flex flex-col items-center justify-center text-center text-oxford">
              <div className="text-5xl lg:text-6xl font-heading font-black mb-2 stat-number" data-target="15" data-suffix="+">0</div>
              <div className="font-bold tracking-wider uppercase text-sm opacity-80">Years Experience</div>
            </div>

            {/* Square Item 1 */}
            <div className="section-heading bg-white border border-gray-200 rounded-2xl p-8 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-oxford">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-oxford mb-2">100% Digital & Secure</h3>
                <p className="text-gray-500 text-sm">Cloud-based accounting means your data is secure, backed up, and accessible to you 24/7.</p>
              </div>
            </div>

            {/* Square Item 2 */}
            <div className="section-heading bg-white border border-gray-200 rounded-2xl p-8 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-oxford">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-oxford mb-2">Local Durban Expertise</h3>
                <p className="text-gray-500 text-sm">Deep understanding of the local business landscape, municipal regulations, and regional economic factors.</p>
              </div>
            </div>

            {/* Stat Item 2 */}
            <div className="section-heading bg-oxford-light text-white rounded-2xl p-10 flex flex-col items-center justify-center text-center">
              <div className="text-5xl lg:text-6xl font-heading font-black mb-2 text-champagne stat-number" data-target="250" data-suffix="+">0</div>
              <div className="font-bold tracking-wider uppercase text-sm text-gray-400">Durban Businesses Served</div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. ONBOARDING PROCESS */}
      <section id="process" className="py-24 md:py-32 px-8 md:px-16 bg-white overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20 section-heading">
            <span className="text-[#8A6D1C] font-bold tracking-widest uppercase text-sm mb-4 block">Simple Transition</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-oxford">Seamless Onboarding.</h2>
          </div>

          <div className="relative timeline-container pl-4 md:pl-0">
            {/* Center Line (Desktop) / Left Line (Mobile) */}
            <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gray-100 -translate-x-1/2"></div>
            {/* Animated Line */}
            <div className="timeline-line absolute left-[15px] md:left-1/2 top-0 bottom-0 w-[2px] bg-champagne -translate-x-1/2 origin-top"></div>

            {/* Step 1 */}
            <div className="timeline-step relative flex flex-col md:flex-row items-center justify-between w-full mb-16 md:mb-24">
              <div className="w-full md:w-5/12 text-left md:text-right pr-8 md:pr-12 pl-12 md:pl-0 mb-4 md:mb-0">
                <h3 className="text-2xl font-heading font-bold text-oxford mb-2">Discovery Call</h3>
                <p className="text-gray-500">A free 30-minute consultation to understand your business model, current pain points, and goals.</p>
              </div>
              <div className="absolute left-[15px] md:left-1/2 w-8 h-8 rounded-full bg-white border-4 border-champagne -translate-x-1/2 flex items-center justify-center z-10">
                <div className="w-2 h-2 bg-oxford rounded-full"></div>
              </div>
              <div className="w-full md:w-5/12 pl-12 md:pl-12 hidden md:block text-gray-300 font-heading font-black text-6xl">01</div>
            </div>

            {/* Step 2 */}
            <div className="timeline-step relative flex flex-col md:flex-row-reverse items-center justify-between w-full mb-16 md:mb-24">
              <div className="w-full md:w-5/12 text-left pl-12 md:pl-12 mb-4 md:mb-0">
                <h3 className="text-2xl font-heading font-bold text-oxford mb-2">Financial Audit</h3>
                <p className="text-gray-500">We securely review your current accounting software and SARS eFiling status to identify risks and opportunities.</p>
              </div>
              <div className="absolute left-[15px] md:left-1/2 w-8 h-8 rounded-full bg-white border-4 border-champagne -translate-x-1/2 flex items-center justify-center z-10">
                <div className="w-2 h-2 bg-oxford rounded-full"></div>
              </div>
              <div className="w-full md:w-5/12 pr-12 text-left md:text-right hidden md:block text-gray-300 font-heading font-black text-6xl">02</div>
            </div>

            {/* Step 3 */}
            <div className="timeline-step relative flex flex-col md:flex-row items-center justify-between w-full">
              <div className="w-full md:w-5/12 text-left md:text-right pr-8 md:pr-12 pl-12 md:pl-0 mb-4 md:mb-0">
                <h3 className="text-2xl font-heading font-bold text-oxford mb-2">Strategy & Execution</h3>
                <p className="text-gray-500">We migrate you to our systems (if needed) and take over the monthly compliance, leaving you free to run your business.</p>
              </div>
              <div className="absolute left-[15px] md:left-1/2 w-8 h-8 rounded-full bg-champagne border-4 border-white shadow-[0_0_0_2px_#D4AF37] -translate-x-1/2 flex items-center justify-center z-10">
                <CheckCircle2 className="w-4 h-4 text-white" />
              </div>
              <div className="w-full md:w-5/12 pl-12 md:pl-12 hidden md:block text-gray-300 font-heading font-black text-6xl">03</div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. CLIENT SUCCESS (Testimonials) */}
      <section className="py-24 md:py-32 bg-oxford text-white relative overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] text-[20rem] font-serif text-white/5 leading-none select-none">"</div>
        <div className="max-w-5xl mx-auto px-8 md:px-16 relative z-10">
          
          <div className="mb-16 flex items-center gap-4 section-heading">
            <div className="w-12 h-[1px] bg-champagne"></div>
            <span className="text-champagne font-bold tracking-widest uppercase text-sm">Client Success</span>
          </div>

          <div className="min-h-[250px] relative">
            {testimonials.map((test, index) => (
              <div 
                key={index}
                className={`absolute top-0 left-0 w-full transition-all duration-700 ease-in-out ${index === activeTestimonial ? 'opacity-100 translate-y-0 relative z-10' : 'opacity-0 translate-y-8 pointer-events-none'}`}
              >
                <p className="text-2xl md:text-4xl font-heading font-light leading-relaxed mb-10 text-gray-200">
                  "{test.quote}"
                </p>
                <div>
                  <div className="font-bold text-lg text-white">{test.author}</div>
                  <div className="text-champagne text-sm">{test.role}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4 mt-12 section-heading">
            <button 
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-oxford transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-oxford transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </section>

      {/* 8. CONSULTATION BOOKING (Contact) */}
      <section id="contact" className="py-24 md:py-32 px-8 md:px-16 bg-offwhite relative">
        <div className="max-w-7xl mx-auto">
          <div className="bg-oxford rounded-3xl overflow-hidden flex flex-col lg:flex-row shadow-2xl cta-block">
            
            {/* Left Info */}
            <div className="w-full lg:w-5/12 p-12 md:p-16 bg-oxford text-white flex flex-col justify-between relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none">
                <Player 
                  component={GradientBackground} 
                  durationInFrames={300} 
                  compositionWidth={800} 
                  compositionHeight={800}
                  fps={30} 
                  autoPlay 
                  loop 
                  controls={false} 
                  initiallyMuted
                  style={{ width: '100%', height: '100%' }} 
                />
              </div>
              
              <div className="relative z-10 mb-12">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Ready for clarity?</h2>
                <p className="text-gray-400">Book a free 30-minute assessment to discuss your accounting needs.</p>
              </div>

              <div className="relative z-10 space-y-8">
                <a href="tel:+27842056000" className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-champagne group-hover:text-oxford transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Call Us</div>
                    <div className="text-xl font-semibold">+27 84 205 6000</div>
                  </div>
                </a>
                
                <a href="mailto:info@exceltax.co.za" className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-champagne group-hover:text-oxford transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Email Us</div>
                    <div className="text-lg font-semibold">info@exceltax.co.za</div>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Office</div>
                    <div className="text-lg font-semibold">Umhlanga Ridge,<br/>Durban, 4319</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="w-full lg:w-7/12 bg-white p-12 md:p-16">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-oxford">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-champagne focus:ring-1 focus:ring-champagne transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-oxford">Email Address</label>
                    <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-champagne focus:ring-1 focus:ring-champagne transition-colors" placeholder="john@company.co.za" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-oxford">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-champagne focus:ring-1 focus:ring-champagne transition-colors" placeholder="082 123 4567" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-oxford">Company Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-champagne focus:ring-1 focus:ring-champagne transition-colors" placeholder="Your Business Pty Ltd" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-oxford">What do you need help with?</label>
                  <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-champagne focus:ring-1 focus:ring-champagne transition-colors text-gray-700">
                    <option value="">Select a service...</option>
                    <option value="tax">Corporate Tax & SARS Compliance</option>
                    <option value="bookkeeping">Monthly Bookkeeping</option>
                    <option value="payroll">Payroll Administration</option>
                    <option value="advisory">Business Advisory / CIPC</option>
                    <option value="other">Other / Not Sure</option>
                  </select>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <button type="submit" className="flex-1 bg-oxford text-white font-semibold py-4 rounded hover:bg-oxford-lighter transition-colors">
                    Request Assessment
                  </button>
                  <a href="https://wa.me/27842056000" target="_blank" rel="noopener noreferrer" className="flex-1 border border-gray-200 text-oxford font-semibold py-4 rounded hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                    Chat on WhatsApp
                  </a>
                </div>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* 9. GLOBAL FOOTER */}
      <footer className="bg-white pt-20 pb-10 px-8 md:px-16 border-t border-gray-100 section-heading">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="font-heading font-bold text-xl tracking-tight flex items-center gap-2 mb-6">
                <div className="w-6 h-6 bg-champagne rounded-sm flex items-center justify-center text-oxford text-sm">E</div>
                EXCEL<span className="text-champagne font-light">TAX</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Precision accounting and tax strategies for forward-thinking businesses in Durban and across South Africa.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-champagne hover:text-white transition-colors">In</a>
                <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-champagne hover:text-white transition-colors">Fb</a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading font-bold text-oxford mb-6 uppercase text-sm tracking-wider">Services</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-500 hover:text-champagne text-sm transition-colors">Corporate Tax & VAT</a></li>
                <li><a href="#" className="text-gray-500 hover:text-champagne text-sm transition-colors">Monthly Bookkeeping</a></li>
                <li><a href="#" className="text-gray-500 hover:text-champagne text-sm transition-colors">Payroll Administration</a></li>
                <li><a href="#" className="text-gray-500 hover:text-champagne text-sm transition-colors">CIPC Registrations</a></li>
                <li><a href="#" className="text-gray-500 hover:text-champagne text-sm transition-colors">Business Advisory</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-heading font-bold text-oxford mb-6 uppercase text-sm tracking-wider">Company</h4>
              <ul className="space-y-3">
                <li><a href="#advantage" className="text-gray-500 hover:text-champagne text-sm transition-colors">Why Excel</a></li>
                <li><a href="#process" className="text-gray-500 hover:text-champagne text-sm transition-colors">Our Process</a></li>
                <li><a href="#contact" className="text-gray-500 hover:text-champagne text-sm transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-gray-500 hover:text-champagne text-sm transition-colors">Client Portal Login</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-heading font-bold text-oxford mb-6 uppercase text-sm tracking-wider">Legal & Compliance</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-500 hover:text-champagne text-sm transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-500 hover:text-champagne text-sm transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-gray-500 hover:text-champagne text-sm transition-colors">POPIA Statement</a></li>
                <li><a href="#" className="text-gray-500 hover:text-champagne text-sm transition-colors">PAIA Manual</a></li>
              </ul>
            </div>

          </div>

          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; 2026 Excel Tax & Accounting (Pty) Ltd. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center gap-1">
              Registered Tax Practitioner (PR-1234567)
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
