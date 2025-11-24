import { ExternalLink, Users, Target, Lightbulb, Layers, TestTube } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { IPhoneFrame } from './IPhoneFrame';

interface CaseStudyWanderlustProps {
  onNavigateBack?: () => void;
}

export function CaseStudyWanderlust({ onNavigateBack }: CaseStudyWanderlustProps = {}) {
  const designThinkingStages = [
    {
      icon: Users,
      title: 'Empathize',
      description: 'Gather insights from academic advisors to understand challenges, workload, and pain points.',
      color: '#2B59C3',
    },
    {
      icon: Target,
      title: 'Define',
      description: 'Identify core problems: fragmented data, slow triage, and limited visibility into student progress',
      color: '#FFC857',
    },
    {
      icon: Lightbulb,
      title: 'Ideate',
      description: 'Brainstorm interface structures, dashboard layouts, and efficient workflows that reduce advisor effort.',
      color: '#2B59C3',
    },
    {
      icon: Layers,
      title: 'Prototype',
      description: 'Build low-, mid-, and high-fidelity screens to test navigation, interactions, and data clarity.',
      color: '#FFC857',
    },
    {
      icon: TestTube,
      title: 'Test',
      description: 'Validate with advisors through usability feedback, refining UI elements and risk visualization designs.',
      color: '#2B59C3',
    },
  ];

  const projectScreens = [
    {
      title: 'Homepage ',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/DASH%20BOARD%20ACADEMIA.PNG?updatedAt=1763974848274',
      isDesktop: true,
    },
    {
      title: 'Dashboard',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/DASH%20BOARD%20ACADEMIA.PNG?updatedAt=1763974848274',
      isDesktop: true,
    },
    {
      title: 'Student Profile',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/STUDENT%20PROFILE.PNG?updatedAt=1763974846846',
      isDesktop: true,
    },
    {
      title: 'Analytics',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/ANALYTICS.PNG?updatedAt=1763974849175',
      isDesktop: true,
    },
    {
      title: 'Calenda and notes',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/ADVICE%20CALENDA.PNG?updatedAt=1763974848047',
      isDesktop: true,
    },
    {
      title: 'Campaign Page',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/CAMPAIGN%202.PNG?updatedAt=1763974847600',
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

            <h1 className="mb-6">Student Success Platform (SSP) – Academica Analytics</h1>
            <p className="mb-8 opacity-70">
              The Academica Student Risk & Intervention Console is a desktop platform designed for university advisors to identify
              at-risk students, manage interventions, and track academic progress. This UX/UI project focuses on creating a clear, 
              data-driven interface that supports advisors in preventing student dropout through timely, informed decision-making.
            </p>

            {/* Project Meta */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 rounded-xl" style={{ backgroundColor: 'var(--portfolio-muted)' }}>
              <div>
                <h4 className="mb-2">Role</h4>
                <p className="opacity-70">Lead Product Designer</p>
              </div>
              <div>
                <h4 className="mb-2">Timeline</h4>
                <p className="opacity-70">12 weeks (Jul - Sep 2023)</p>
              </div>
              <div>
                <h4 className="mb-2">Tools</h4>
                <p className="opacity-70">Figma, Optimal Workshop, Hotjar</p>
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
              This project involved designing a desktop administrative console for academic advisors 
              to monitor student risk scores, launch intervention campaigns, and manage their advising 
              workflows. The goal was to improve clarity, efficiency, and actionable insights through 
              intuitive UI, structured information architecture, and data-friendly visual design.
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
                "Academic advisors often struggle to identify at-risk students early due to scattered data across 
                multiple systems. This leads to delayed interventions, overlooked warning signs, and ineffective support 
                strategies. Advisors need a centralized, easy-to-use tool that consolidates student data, highlights risk
                levels, and streamlines the intervention process"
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
              Student Success Platform (SSP) – Academica Analytics addresses these challenges through:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Centralized At-Risk Dashboard',
                  description: 'A filterable, data-driven view showing each student’s risk score and key alerts.',
                },
                {
                  title: 'Student 360 Profile',
                  description: 'A comprehensive page combining academic, financial, and engagement data into a single view',
                },
                {
                  title: 'Automated Intervention Campaigns',
                  description: 'Email sequences and meeting requests triggered by risk indicators.',
                },
                {
                  title: 'Risk Score Visual Analytics',
                  description: 'Graphs showing score trends to measure intervention effectiveness over time.',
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
                href="https://www.figma.com/design/S0TQ3O95v9C7y5GZkQVsha/Untitled?node-id=0-1&t=OE2ZSI4gdSjvUSw9-1"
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
                href="https://academica-demo.com"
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
                  { metric: '50%', label: 'Higher Conversion' },
                  { metric: '4.6/5', label: 'User Rating' },
      
                  { metric: '93%', label: 'User Satisfaction' },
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