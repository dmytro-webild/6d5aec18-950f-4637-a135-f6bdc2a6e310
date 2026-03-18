"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardCarousel from "@/components/sections/hero/HeroBillboardCarousel";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import FeatureCardEight from "@/components/sections/feature/FeatureCardEight";
import MetricCardTwo from "@/components/sections/metrics/MetricCardTwo";
import TestimonialCardThirteen from "@/components/sections/testimonial/TestimonialCardThirteen";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { Award, CheckCircle, Heart, Sparkles, TrendingUp, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="compact"
      sizing="largeSmall"
      background="none"
      cardStyle="gradient-mesh"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="layered"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Resolute MSO"
          navItems={[
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Why Us", id: "why-us" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Get Free Consultation",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="AI-Driven Revenue Cycle Management for U.S. Healthcare Providers"
          description="Maximize reimbursements, reduce denials, and streamline your billing operations with intelligent, technology-powered RCM solutions from Resolute MSO LLC."
          tag="Healthcare RCM Innovation"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[
            { text: "Get Free Consultation", href: "#contact" },
            { text: "Schedule a Call", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "radial-gradient" }}
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/a-modern-ai-powered-healthcare-revenue-c-1773877339713-ad2fbe59.png",              imageAlt: "AI-powered healthcare revenue cycle management dashboard"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/a-sleek-medical-billing-interface-showca-1773877339562-84b7e9b9.png",              imageAlt: "Modern medical billing interface with analytics"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/an-abstract-visualization-of-financial-g-1773877339088-1647c63e.png",              imageAlt: "Financial growth and optimization for healthcare providers"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/advanced-healthcare-rcm-automation-syste-1773877339536-12c71372.png",              imageAlt: "Automated RCM workflow system"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/a-professional-representation-of-hipaa-c-1773877339931-34dd7140.png",              imageAlt: "HIPAA compliant secure healthcare data system"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/abstract-ai-and-technology-network-visua-1773877337674-0a86fa7b.png",              imageAlt: "AI network technology visualization"
            }
          ]}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Healthcare Leaders Across the U.S."
          description="Resolute MSO partners with leading healthcare providers to optimize revenue cycles and improve financial performance."
          names={[
            "Mayo Clinic",            "Cleveland Clinic",            "Johns Hopkins",            "Stanford Health",            "Kaiser Permanente",            "Cedars-Sinai",            "NYU Health"
          ]}
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-healthcare-organization-log-1773877339051-c995d752.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-healthcare-organization-log-1773877338626-e7b4d89b.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-healthcare-organization-log-1773877337636-1bab9bf1.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-healthcare-organization-log-1773877338137-eae4d8c2.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-healthcare-organization-log-1773877338060-88818374.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-healthcare-organization-log-1773877339290-0dc316ac.png",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-healthcare-organization-log-1773877338546-fdb210ee.png"
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="About Resolute MSO LLC"
          description={[
            "Resolute MSO LLC is an AI-driven Revenue Cycle Management (RCM) and Medical Billing company dedicated to supporting U.S. healthcare providers. We combine advanced automation, analytics, and industry expertise to optimize revenue cycles and improve financial performance.",            "Our approach focuses on accuracy, compliance, and efficiency, enabling providers to reduce administrative burden and focus on patient care. With a deep understanding of healthcare billing complexities and a commitment to innovation, we deliver solutions that drive measurable results."
          ]}
          buttons={[
            { text: "Learn Our Story", href: "#services" }
          ]}
          useInvertedBackground={true}
          showBorder={false}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardEight
          title="Our RCM Services"
          description="Comprehensive revenue cycle management solutions tailored to healthcare provider needs."
          tag="Healthcare Excellence"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              id: 1,
              title: "Medical Billing & Coding",              description: "Clean claim submission with coding accuracy and faster reimbursements. Our expert team ensures optimal claim quality for maximum revenue capture.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/modern-illustration-of-medical-billing-a-1773877339028-8d70b114.png",              imageAlt: "Medical billing and coding service"
            },
            {
              id: 2,
              title: "Accounts Receivable Management",              description: "Aggressive AR follow-ups and proactive aging management. We minimize cash flow delays and maximize collection rates.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-illustration-of-accounts-re-1773877339514-b764c1f7.png",              imageAlt: "Accounts receivable management service"
            },
            {
              id: 3,
              title: "Denial Management",              description: "Root cause identification and strategic recovery of lost revenue. Our systematic approach turns denials into opportunities.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/modern-illustration-of-denial-management-1773877340119-ac704410.png",              imageAlt: "Denial management service"
            },
            {
              id: 4,
              title: "Eligibility & Benefits Verification",              description: "Accurate real-time patient insurance validation. Prevent claim rejections before submission with comprehensive verification.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-illustration-of-eligibility-1773877339652-90ad7954.png",              imageAlt: "Eligibility and benefits verification service"
            },
            {
              id: 5,
              title: "Payment Posting",              description: "Transparent and accurate financial tracking with automated reconciliation. Maintain clear records of all payments and adjustments.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/modern-illustration-of-payment-posting-a-1773877339311-022688df.png",              imageAlt: "Payment posting service"
            },
            {
              id: 6,
              title: "RCM Analytics & Reporting",              description: "AI-powered insights for strategic decisions. Real-time dashboards reveal performance metrics and optimization opportunities.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/sophisticated-illustration-of-rcm-analyt-1773877339612-57e74bc2.png",              imageAlt: "RCM analytics and reporting service"
            }
          ]}
        />
      </div>

      <div id="why-us" data-section="why-us">
        <FeatureCardEight
          title="Why Choose Resolute MSO?"
          description="We deliver healthcare RCM solutions that drive measurable results and sustainable growth."
          tag="Competitive Advantage"
          tagIcon={Award}
          tagAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={true}
          features={[
            {
              id: 1,
              title: "AI-Driven Workflows",              description: "Intelligent automation reduces manual work and errors while accelerating processing times for better efficiency.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/modern-illustration-of-ai-driven-workflo-1773877339008-4afdc36f.png",              imageAlt: "AI-driven workflows feature"
            },
            {
              id: 2,
              title: "U.S. Healthcare Expertise",              description: "Deep industry knowledge combined with regulatory compliance ensures optimal results for your organization.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-illustration-of-u-s-healthc-1773877339163-e7c7c9c2.png",              imageAlt: "U.S. healthcare expertise feature"
            },
            {
              id: 3,
              title: "Reduced Denial Rates",              description: "Proactive claim management and optimization techniques significantly decrease claim denials and improve acceptance rates.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/modern-illustration-of-reduced-denial-ra-1773877339483-7d0dba48.png",              imageAlt: "Reduced denial rates feature"
            },
            {
              id: 4,
              title: "Faster Reimbursements",              description: "Streamlined processes and real-time tracking accelerate payment cycles and improve cash flow.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-illustration-of-faster-heal-1773877339669-656f0102.png",              imageAlt: "Faster reimbursements feature"
            },
            {
              id: 5,
              title: "HIPAA Compliance",              description: "Enterprise-grade security and regulatory adherence protect sensitive patient data and maintain trust.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-illustration-of-hipaa-compl-1773877339550-9b727c0c.png",              imageAlt: "HIPAA compliance feature"
            },
            {
              id: 6,
              title: "Dedicated Support Team",              description: "Expert support available when you need it. Our team partners with you for long-term success.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-illustration-of-dedicated-h-1773877338975-b6a48e9a.png",              imageAlt: "Dedicated support team feature"
            }
          ]}
        />
      </div>

      <div id="process" data-section="process">
        <FeatureCardEight
          title="Our RCM Process"
          description="A systematic approach to revenue cycle optimization designed for healthcare provider success."
          tag="Strategic Process"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              id: 1,
              title: "Onboarding & Setup",              description: "Seamless integration with your existing systems. We establish workflows and protocols tailored to your organization.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/modern-illustration-of-healthcare-provid-1773877339354-63b396c0.png",              imageAlt: "Onboarding and setup process"
            },
            {
              id: 2,
              title: "Claims Submission",              description: "Optimized claim generation with accuracy checks ensures first-pass acceptance and faster reimbursement.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-illustration-of-optimized-c-1773877339335-bab32e80.png",              imageAlt: "Claims submission process"
            },
            {
              id: 3,
              title: "AR & Denial Management",              description: "Proactive follow-up and strategic denial recovery maximize revenue capture and minimize aging accounts.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/modern-illustration-of-accounts-receivab-1773877339772-1e80cf6a.png",              imageAlt: "AR and denial management process"
            },
            {
              id: 4,
              title: "Reporting & Optimization",              description: "Continuous analysis and strategic recommendations drive ongoing improvement in financial performance.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-illustration-of-healthcare--1773877339109-6a2b2a74.png",              imageAlt: "Reporting and optimization process"
            },
            {
              id: 5,
              title: "Compliance & Auditing",              description: "Regular compliance reviews ensure adherence to healthcare regulations and maintain data security standards.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-illustration-of-healthcare--1773877339834-196db659.png",              imageAlt: "Compliance and auditing process"
            },
            {
              id: 6,
              title: "Ongoing Support",              description: "Dedicated team support ensures continuous optimization and rapid resolution of any concerns.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-illustration-of-ongoing-hea-1773877340905-feb35247.png",              imageAlt: "Ongoing support process"
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          title="Resolute MSO Impact"
          description="Real results delivered to healthcare providers across the nation."
          tag="Proven Performance"
          tagIcon={TrendingUp}
          tagAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={true}
          gridVariant="uniform-all-items-equal"
          animationType="depth-3d"
          metrics={[
            { id: "1", value: "98%+", description: "Claims Acceptance Rate" },
            { id: "2", value: "45%", description: "Denial Reduction" },
            { id: "3", value: "35 Days", description: "Average Reimbursement Time" },
            { id: "4", value: "500+", description: "Healthcare Providers Served" }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          title="What Healthcare Providers Say"
          description="Real feedback from providers who have transformed their revenue cycle with Resolute MSO."
          tag="Success Stories"
          tagIcon={Heart}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          showRating={true}
          animationType="blur-reveal"
          testimonials={[
            {
              id: "1",              name: "Dr. Michael Harrison",              handle: "Cardiology Practice Director",              testimonial: "Resolute MSO reduced our claim denials by 40% and cut our AR time in half. The level of expertise and dedicated support is exceptional.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-portrait-of-a-healthcare-pr-1773877338410-578b75c4.png",              imageAlt: "Dr. Michael Harrison"
            },
            {
              id: "2",              name: "Sarah Mitchell",              handle: "Healthcare Administrator",              testimonial: "The AI-powered analytics provided insights we never had before. Our revenue cycle is now optimized for maximum efficiency.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-portrait-of-a-healthcare-ad-1773877338530-b30528cb.png",              imageAlt: "Sarah Mitchell"
            },
            {
              id: "3",              name: "Dr. James Rodriguez",              handle: "Multi-Specialty Clinic Owner",              testimonial: "Partnering with Resolute MSO was one of the best decisions we made. Our cash flow improved dramatically within the first quarter.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-portrait-of-a-multi-special-1773877338846-48f5b491.png",              imageAlt: "Dr. James Rodriguez"
            },
            {
              id: "4",              name: "Emily Chen",              handle: "Practice Manager",              testimonial: "The onboarding process was seamless, and the ongoing support is outstanding. Resolute MSO truly understands healthcare provider challenges.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-portrait-of-a-healthcare-pr-1773877338735-6e2369a2.png",              imageAlt: "Emily Chen"
            },
            {
              id: "5",              name: "Dr. David Thompson",              handle: "Family Medicine Clinic",              testimonial: "Outstanding results. Our reimbursement timeline is faster, denials are down, and the team at Resolute MSO is incredibly responsive.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-portrait-of-a-family-medici-1773877338455-b34786a1.png",              imageAlt: "Dr. David Thompson"
            },
            {
              id: "6",              name: "Lisa Patterson",              handle: "Hospital Finance Director",              testimonial: "The transparency and detailed reporting from Resolute MSO give us complete visibility into our revenue cycle performance.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B8hRGeDCbBCzCHmMb4RbWORQ6z/professional-portrait-of-a-hospital-fina-1773877338189-5d27c1c6.png",              imageAlt: "Lisa Patterson"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to Transform Your Revenue Cycle? Partner with Resolute MSO and experience smarter, faster, and more reliable billing solutions designed for U.S. healthcare providers."
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={true}
          animationType="entrance-slide"
          buttons={[
            { text: "Book a Free Consultation", href: "mailto:career@resolutemso.com" },
            { text: "Contact Us", href: "mailto:career@resolutemso.com" }
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Resolute MSO"
          columns={[
            {
              items: [
                { label: "Services", href: "#services" },
                { label: "About Us", href: "#about" },
                { label: "Why Choose Us", href: "#why-us" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              items: [
                { label: "Medical Billing", href: "#services" },
                { label: "Denial Management", href: "#services" },
                { label: "RCM Analytics", href: "#services" },
                { label: "Compliance", href: "#services" }
              ]
            },
            {
              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "HIPAA Compliance", href: "#" },
                { label: "Security", href: "#" }
              ]
            },
            {
              items: [
                { label: "Email: career@resolutemso.com", href: "mailto:career@resolutemso.com" },
                { label: "Location: Faisalabad, Pakistan (Serving U.S.)", href: "#" },
                { label: "LinkedIn", href: "#" },
                { label: "Twitter", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}