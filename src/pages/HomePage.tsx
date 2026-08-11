import AboutTextSplit from '@/components/sections/about/AboutTextSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqTwoColumn from '@/components/sections/faq/FaqTwoColumn';
import FeaturesTaggedCards from '@/components/sections/features/FeaturesTaggedCards';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricsFeatureCards from '@/components/sections/metrics/MetricsFeatureCards';
import TestimonialRatingCards from '@/components/sections/testimonial/TestimonialRatingCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBillboardCarousel
      tag="Strategic Fractional CFO Services"
      title="Elevate Your Financial Performance"
      description="Navigate complex fiscal landscapes with seasoned executive guidance. We provide data-driven CFO strategies tailored to high-growth businesses and scaling enterprises."
      primaryButton={{
        text: "Schedule Consultation",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Our Services",
        href: "#services",
      }}
      items={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/wall-surface-texture_23-2148862468.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-adult-male-holding-tablet_23-2148673417.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-doing-phone-call-looking-charts_23-2148017122.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/forex-trade-graph-chart-concept_53876-125167.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-with-statistic-documents_1098-289.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/software-pc-screen-used-analyzing-cryptocurrency-investment-purchases_482257-118898.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutTextSplit
      title="Your Partner in Scalable Growth"
      descriptions={[
        "With over 15 years of executive-level financial management, we help businesses transition from chaotic growth to sustainable profitability. We serve as a strategic extension of your leadership team.",
        "Our fractional CFO services bridge the gap between financial oversight and operational strategy. We focus on clear, actionable insights that drive your business forward without the full-time overhead of a permanent CFO.",
        "We believe that financial excellence is the backbone of long-term success. Our approach is grounded in rigor, transparency, and deep industry expertise tailored to your specific market challenges.",
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <FeaturesTaggedCards
      tag="Core Expertise"
      title="Comprehensive Financial Solutions"
      description="Our suite of consultancy services ensures your financial house is in order and primed for scalability."
      items={[
        {
          tag: "Strategy",
          title: "Strategic Roadmap Planning",
          description: "Long-term fiscal planning designed for scalable revenue targets.",
          primaryButton: {
            text: "Learn More",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/empty-medical-cabinet-private-clinic-with-laptop-diagnostics_482257-122738.jpg",
        },
        {
          tag: "Compliance",
          title: "Cash Flow Management",
          description: "Optimized cash flow forecasting and liquidity management solutions.",
          primaryButton: {
            text: "Learn More",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/business-manager-thinking-ideas-increase-company-profits-while-looking-charts-screens_482257-136320.jpg",
        },
        {
          tag: "Scaling",
          title: "Capital Raising Strategy",
          description: "Preparing your business for venture capital or debt financing rounds.",
          primaryButton: {
            text: "Learn More",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-financial-consultant-writing-reports-while-having-meeting-with-clients-office_637285-898.jpg",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsFeatureCards
      tag="Proven Impact"
      title="Measurable Results"
      description="We don't just advise; we drive outcomes that matter to your bottom line."
      metrics={[
        {
          value: "$50M+",
          title: "Capital Raised",
          features: [
            "Seed to Series C guidance",
            "Investor deck preparation",
          ],
        },
        {
          value: "35%",
          title: "Avg. Growth Increase",
          features: [
            "Operational efficiency audit",
            "Expense reduction modeling",
          ],
        },
        {
          value: "100%",
          title: "Retention Rate",
          features: [
            "Long-term partnership",
            "Ongoing strategic support",
          ],
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialRatingCards
      tag="Client Success"
      title="Trusted by Growing Businesses"
      description="See why industry leaders choose us for their fractional CFO leadership."
      testimonials={[
        {
          name: "Sarah Jenkins",
          role: "CEO, TechFlow",
          quote: "Their strategic guidance helped us double our burn runway in just six months.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-gray-haired-businesswoman-standing-with-folded-hands-portrait-confident-young-pretty-female-office-employer-suit-posing-work-smiling-business-company-management-concept_74855-7763.jpg",
        },
        {
          name: "Mark Patterson",
          role: "Founder, GrowthSync",
          quote: "A true partner in our expansion. Their financial rigor is unmatched.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-blonde-superhero-woman-red-cape-wearing-glasses-with-closed-eyes-isolated-white-wall_141793-85636.jpg",
        },
        {
          name: "Elena Rodriguez",
          role: "Managing Director, AlphaLogix",
          quote: "I can't imagine our expansion plans without their fractional CFO leadership.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/inspiring-new-boss_1098-93.jpg",
        },
        {
          name: "David Thorne",
          role: "CFO, InnovateSystems",
          quote: "The clarity they brought to our financial processes was revolutionary.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/blond-man-happy-expression_1194-2873.jpg",
        },
        {
          name: "Jessica Lee",
          role: "VP Operations, ZenMarket",
          quote: "Professional, insightful, and always ahead of the curve.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-middle-aged-businesswoman_1262-21005.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqTwoColumn
      tag="Common Questions"
      title="Your CFO Questions, Answered"
      description="Clear answers to help you decide if a fractional CFO is right for your business."
      items={[
        {
          question: "What is a fractional CFO?",
          answer: "A fractional CFO provides high-level financial strategy and executive oversight for a fraction of the cost of a full-time executive.",
        },
        {
          question: "When do I need a CFO?",
          answer: "When you need to raise capital, scale revenue, improve profitability, or manage complex financial modeling.",
        },
        {
          question: "Are you involved in daily accounting?",
          answer: "We oversee high-level strategy and forecasting, while delegating day-to-day bookkeeping to your staff.",
        },
        {
          question: "What industries do you work in?",
          answer: "We have experience across SaaS, tech, logistics, and professional services.",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Take the Next Step"
      text="Ready to scale your business with professional financial leadership?"
      primaryButton={{
        text: "Get Started",
        href: "#",
      }}
      secondaryButton={{
        text: "Email Us",
        href: "mailto:hello@cfo-services.com",
      }}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
