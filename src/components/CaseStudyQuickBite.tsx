import { ExternalLink, Users, Target, Lightbulb, Layers, TestTube } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { IPhoneFrame } from './IPhoneFrame';

interface CaseStudyQuickBiteProps {
  onNavigateBack?: () => void;
}

export function CaseStudyQuickBite({ onNavigateBack }: CaseStudyDodotsProject = {}) {
  const designThinkingStages = [
    {
      icon: Users,
      title: 'Empathize',
      description: 'Conducted user research for both audiences. Created user personas for Corporate Decision-Maker and Aspiring Trainee. Competitive analysis: security companies & training academies.',
      color: '#2B59C3',
    },
    {
      icon: Target,
      title: 'Define',
      description: 'Users cannot quickly identify the correct service category. Corporate clients need fast information and trust signals. Trainees need course clarity and easy application steps.',
      color: '#FFC857',
    },
    {
      icon: Lightbulb,
      title: 'Ideate',
      description: 'Dual navigation systems.Simplified form submissions.Clear service cards.Interactive course catalogue.Trust-building design components.Generated multiple wireframe concepts for homepage, corporate services, and training academy structures.',
      color: '#2B59C3',
    },
    {
      icon: Layers,
      title: 'Prototype',
      description: 'Low-fidelity sketches.Mid-fidelity grayscale wireframes.A complete high-fidelity design system.Built a fully interactive Figma prototype covering:Homepage.Corporate services flow.Training course flow.Application and inquiry forms.Mobile and desktop experiences',
      color: '#FFC857',
    },
    {
      icon: TestTube,
      title: 'Test',
      description: 'Conducted usability testing with 6 users (3 corporate audience, 3 trainee audience)..',
      color: '#2B59C3',
    },
  ];

  const projectScreens = [
    {
      title: 'Home Page',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/DO%20DOT%20HOME.PNG?updatedAt=1763974850785',
      isDesktop: true,
    },
    {
      title: 'Login Page',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/LOG%20IN.PNG?updatedAt=1763974849467',
      isDesktop: true,
    },
    {
      title: 'Student Platform',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/STUDENT%20PLATFORM.PNG?updatedAt=1763974849771',
      isDesktop: true,
    },
    {
      title: 'Company Platform',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/PRODUCTS%20DO%20DOT.PNG?updatedAt=1763974849926',
      isDesktop: true,
    },
    {
      title: 'Testimonials',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/DO%20DOT%20TESTIMONIALS.PNG?updatedAt=1763974848123',
      isDesktop: true,
    },
    {
      title: 'Student Profile',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/STUDENT%20PROFILE%20DO%20DOT.PNG?updatedAt=1763974847314',
      isDesktop: true,
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <div className="mb-8">
              <a href="#" className="opacity-70 hover:opacity-100 transition-opacity" onClick={onNavigateBack}>
                ← Back to Projects
              </a>
            </div>

            <h1 className="mb-6">Do dots</h1>
            <p className="mb-8 opacity-70">
              A streamlined corporate security and training services website designed to enhance user trust,
              simplify navigation, and clearly communicate service offerings. This project focuses on improving
              clarity, credibility, and user flow through refined UX structure, clean UI design, and optimized
              content presentation
            </p>

            {/* Project Meta */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 rounded-xl" style={{ backgroundColor: 'var(--portfolio-muted)' }}>
              <div>
                <h4 className="mb-2">Role</h4>
                <p className="opacity-70">Ui Ux Design</p>
              </div>
              <div>
                <h4 className="mb-2">Timeline</h4>
                <p className="opacity-70">4 weeks (June - July 2025)</p>
              </div>
              <div>
                <h4 className="mb-2">Tools</h4>
                <p className="opacity-70">Figma, Photoshop, Google Analytics</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Brief */}
      <section className="py-16" style={{ backgroundColor: 'var(--portfolio-muted)' }}>
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-6">Project Brief</h2>
            <p className="opacity-70">
              Do Dot Projects is a dual-service security brand offering corporate security solutions (B2B) and individual security officer training (B2C). 
              The company aims to strengthen its online presence with a modern, trustworthy website that clearly separates its two service branches while 
              generating leads for both sides of the business.This 4-week design project focuses on understanding two unique audiences—corporate decision-makers
              and aspiring security officers—and crafting a digital experience that supports both. The final result will be a high-fidelity, user-tested Figma 
              prototype that communicates professionalism, authority, and credibility, while making it easy for users to inquire or apply for services.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16">
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-6">Problem Statement</h2>
            <div className="p-8 rounded-xl border-l-4" style={{ 
              backgroundColor: 'var(--portfolio-muted)',
              borderColor: 'var(--portfolio-primary)'
            }}>
              <p className="opacity-90">
                "Do Dot Projects currently lacks a clear, efficient, and user-friendly digital platform to 
                support its dual customer base. Corporate clients struggle to quickly understand available 
                services and request quotations, while potential trainees find it difficult to navigate 
                training offerings or apply for programs."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Possible Solution */}
      <section className="py-16" style={{ backgroundColor: 'var(--portfolio-muted)' }}>
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-6">Possible Solution</h2>
            <p className="mb-6 opacity-70">
              Do dots addresses these challenges through:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Split-Audience Landing Path',
                  description: 'Create a landing page with a clear split between:Corporate Security Services (B2B).Security Officer Training Academy (B2C)',
                },
                {
                  title: 'Transparent Information Architecture',
                  description: 'Corporate: Services, packages, experience, compliance, inquiry forms.Training: Courses, requirements, schedule, application forms',
                },
                {
                  title: 'Conversion-Optimized Lead Generation',
                  description: 'Quick Quote Request forms.“Apply Now” buttons.Integrated FAQs.Downloadable brochures.These remove friction and increase conversions.',
                },
                {
                  title: 'Professional Visual Identity & Trust Elements',
                  description: 'Use design elements that reinforce credibility:High-contrast visuals.Professional photography.Stamp-like badges for certification.Testimonials.WCAG-compliant accessibility',
                },
              ].map((solution) => (
                <div key={solution.title} className="p-6 rounded-lg bg-white">
                  <h4 className="mb-2" style={{ color: 'var(--portfolio-primary)' }}>
                    {solution.title}
                  </h4>
                  <p className="opacity-70">{solution.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Design Thinking Process */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="mb-4">Design Thinking Process</h2>
              <p className="opacity-70">
                Following the 5 stages of design thinking to create a user-centered solution
              </p>
            </div>

            <div className="space-y-8">
              {designThinkingStages.map((stage, index) => (
                <div
                  key={stage.title}
                  className="p-8 rounded-xl transition-all hover:shadow-lg"
                  style={{ backgroundColor: 'var(--portfolio-muted)' }}
                >
                  <div className="flex items-start gap-6">
                    {/* Icon */}
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: stage.color }}
                    >
                      <stage.icon size={28} color="white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className="w-8 h-8 rounded-full flex items-center justify-center"
                          style={{
                            backgroundColor: stage.color,
                            color: 'white',
                            fontSize: 'var(--text-caption)',
                          }}
                        >
                          {index + 1}
                        </span>
                        <h3>{stage.title}</h3>
                      </div>
                      <p className="opacity-70">{stage.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Screens */}
      <section className="py-24" style={{ backgroundColor: 'var(--portfolio-muted)' }}>
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="mb-4">Project Screens</h2>
              <p className="opacity-70">
                High-fidelity mockups showcasing key features and user flows
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
              {projectScreens.map((screen) => (
                <div
                  key={screen.title}
                  className="flex flex-col items-center"
                >
                  {screen.isDesktop ? (
                    <div className="w-full rounded-xl overflow-hidden shadow-2xl border-4 border-gray-200">
                      <ImageWithFallback 
                        src={screen.imageUrl} 
                        alt={screen.title}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  ) : (
                    <IPhoneFrame imageUrl={screen.imageUrl} alt={screen.title} />
                  )}
                  <div className="mt-6 text-center">
                    <h4 style={{ color: 'var(--portfolio-primary)' }}>{screen.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-12 text-center">Deliverables</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Figma Prototype */}
              <a
                href="https://www.figma.com/design/Z0qQglKBiC48cvgC2e2Q10/DO-DOTS-PROJECT?node-id=76-68&t=948nyHXoH88KwJ6y-1"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-8 rounded-xl transition-all hover:shadow-lg flex flex-col items-center text-center"
                style={{ backgroundColor: 'var(--portfolio-muted)' }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all group-hover:scale-110"
                  style={{ backgroundColor: 'var(--portfolio-primary)' }}
                >
                  <Layers size={28} color="white" />
                </div>
                <h4 className="mb-2">Figma Prototype</h4>
                <p className="opacity-70 mb-4">Interactive prototype with full user flows</p>
                <div className="flex items-center gap-2" style={{ color: 'var(--portfolio-primary)' }}>
                  <span>View Prototype</span>
                  <ExternalLink size={16} />
                </div>
              </a>

              {/* Live Site */}
              <a
                href="https://dodots-demo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-8 rounded-xl transition-all hover:shadow-lg flex flex-col items-center text-center"
                style={{ backgroundColor: 'var(--portfolio-muted)' }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all group-hover:scale-110"
                  style={{ backgroundColor: 'var(--portfolio-accent)' }}
                >
                  <ExternalLink size={28} color="white" />
                </div>
                <h4 className="mb-2">Live Demo</h4>
                <p className="opacity-70 mb-4">Experience the working application</p>
                <div className="flex items-center gap-2" style={{ color: 'var(--portfolio-primary)' }}>
                  <span>Visit Site</span>
                  <ExternalLink size={16} />
                </div>
              </a>
            </div>

            {/* Key Results */}
            <div className="mt-16 p-8 rounded-xl" style={{ backgroundColor: 'var(--portfolio-primary)' }}>
              <h3 className="mb-8 text-center text-white">Key Results</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { metric: '60%', label: 'Decrease in support messages after streamlined UI and help guides.' },
                  { metric: '4.8/5', label: 'App  Rating' },
                  { metric: '55%', label: 'improvement in data scan speed using categorized filters.' },
                  { metric: '88%', label: 'Success rate among security personnel.' },
                ].map((result) => (
                  <div key={result.label} className="text-center">
                    <h2 className="text-white mb-2">{result.metric}</h2>
                    <p className="text-white/80">{result.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}