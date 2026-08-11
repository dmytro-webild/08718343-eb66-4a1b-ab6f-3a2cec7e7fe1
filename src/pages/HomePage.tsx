// AUTO-GENERATED shell by per-section-migrate.
// Section bodies live in the sibling sections/ folder (one file per section).
// Edit those section files directly. Non-block content (wrappers,
// non-inlinable sections) is preserved inline; extracted section blocks
// become component refs.

import React from 'react';
import HeroSection from './HomePage/sections/Hero';
import AboutSection from './HomePage/sections/About';
import ServicesSection from './HomePage/sections/Services';
import MetricsSection from './HomePage/sections/Metrics';
import TestimonialsSection from './HomePage/sections/Testimonials';
import FaqSection from './HomePage/sections/Faq';
import ContactSection from './HomePage/sections/Contact';
import { motion } from 'framer-motion';
import { LineChart, Workflow, BarChart3, ArrowRight, Sparkles } from 'lucide-react';

export default function HomePage(): React.JSX.Element {
  return (
<>
  <section className="relative py-20 lg:py-28 overflow-hidden bg-background">
    <div className="w-content-width mx-auto px-4 sm:px-6">
      <div className="text-center max-w-4xl mx-auto mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full card text-accent text-sm font-medium mb-6 border border-accent/20"
        >
          <Sparkles className="w-4 h-4 text-accent" />
          <span>Cash Forecasting • Process Improvement • Data Storytelling & Data Translation into Strategy</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight mb-6"
        >
          Translating Complex Financial Data into <span className="text-accent">Executable Strategy</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg sm:text-xl text-foreground/80 leading-relaxed mb-8 max-w-3xl mx-auto"
        >
          We empower scaling companies with rolling 13-week cash forecasting, streamlined financial process improvement, and clear data storytelling that translates complex accounting metrics into actionable growth strategies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <a href="#contact" className="primary-button inline-flex items-center gap-2 px-6 py-3.5 text-base font-semibold rounded-lg shadow-lg">
            Schedule Strategy Consultation
            <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#services" className="secondary-button inline-flex items-center gap-2 px-6 py-3.5 text-base font-semibold rounded-lg">
            Explore Core Services
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8"
      >
        <div className="card p-6 rounded-xl border border-foreground/10 hover:border-accent/40 transition-all shadow-sm">
          <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center text-accent mb-4">
            <LineChart className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">13-Week Cash Forecasting</h3>
          <p className="text-foreground/70 text-sm leading-relaxed mb-4">
            Predictive cash flow modeling and runway visibility to protect liquidity, optimize working capital, and plan expansion safely.
          </p>
          <div className="flex flex-wrap gap-2 pt-2 border-t border-foreground/5">
            <span className="text-xs px-2.5 py-1 rounded-md bg-accent/5 text-accent font-medium">Liquidity Modeling</span>
            <span className="text-xs px-2.5 py-1 rounded-md bg-accent/5 text-accent font-medium">Runway Analysis</span>
          </div>
        </div>

        <div className="card p-6 rounded-xl border border-foreground/10 hover:border-accent/40 transition-all shadow-sm">
          <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center text-accent mb-4">
            <Workflow className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">Process Improvement</h3>
          <p className="text-foreground/70 text-sm leading-relaxed mb-4">
            Streamlining financial operations, automating month-end close workflows, and modernizing reporting stacks to eliminate operational friction.
          </p>
          <div className="flex flex-wrap gap-2 pt-2 border-t border-foreground/5">
            <span className="text-xs px-2.5 py-1 rounded-md bg-accent/5 text-accent font-medium">Workflow Automation</span>
            <span className="text-xs px-2.5 py-1 rounded-md bg-accent/5 text-accent font-medium">Close Acceleration</span>
          </div>
        </div>

        <div className="card p-6 rounded-xl border border-foreground/10 hover:border-accent/40 transition-all shadow-sm">
          <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center text-accent mb-4">
            <BarChart3 className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">Data Storytelling → Strategy</h3>
          <p className="text-foreground/70 text-sm leading-relaxed mb-4">
            Translating dense financial data into executive-ready narratives and clear strategic roadmaps that drive confident decision-making.
          </p>
          <div className="flex flex-wrap gap-2 pt-2 border-t border-foreground/5">
            <span className="text-xs px-2.5 py-1 rounded-md bg-accent/5 text-accent font-medium">Data Translation</span>
            <span className="text-xs px-2.5 py-1 rounded-md bg-accent/5 text-accent font-medium">Board Strategy</span>
          </div>
        </div>
      </motion.div>
    </div>
  </section>

  <AboutSection />

  <ServicesSection />

  <MetricsSection />

  <TestimonialsSection />

  <FaqSection />

  <ContactSection />
    </>
  );
}
