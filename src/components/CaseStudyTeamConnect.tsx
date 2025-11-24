import { ExternalLink, Users, Target, Lightbulb, Layers, TestTube } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { IPhoneFrame } from './IPhoneFrame';
import networkingImage from 'figma:asset/f50b25f183b2862b884a157aaff488a29342cbf4.png';
import venueMapImage from 'figma:asset/8362f4eb893d93e8a808e9cff1333e6f646bf99f.png';

interface CaseStudyTeamConnectProps {
  onNavigateBack?: () => void;
}

export function CaseStudyTeamConnect({ onNavigateBack }: CaseStudyTeamConnectProps = {}) {
  const designThinkingStages = [
    {
      icon: Users,
      title: 'Empathize',
      description: 'Conducted interviews with employees who attended previous corporate events to understand their pain points. Observed frustrations with paper schedules, difficulty navigating venues, and lack of engagement during sessions.',
      color: '#2B59C3',
    },
    {
      icon: Target,
      title: 'Define',
      description: 'Identified core problems: employees struggle to manage their schedule across multi-day events, have difficulty finding session locations, and lack a centralized way to engage with speakers and network with colleagues.',
      color: '#FFC857',
    },
    {
      icon: Lightbulb,
      title: 'Ideate',
      description: 'Brainstormed features including personalized schedule builder, interactive venue maps with turn-by-turn directions, live Q&A functionality, and networking tools. Explored card-based UI patterns for easy scanning.',
      color: '#2B59C3',
    },
    {
      icon: Layers,
      title: 'Prototype',
      description: 'Created high-fidelity Figma prototypes showcasing onboarding, schedule management, venue navigation, and live engagement features. Designed for iOS and Android with native platform patterns.',
      color: '#FFC857',
    },
    {
      icon: TestTube,
      title: 'Test',
      description: 'Conducted usability testing with 15 employees, gathering feedback on navigation clarity, schedule customization, and map usability. Iterated based on insights to improve information hierarchy and interaction patterns.',
      color: '#2B59C3',
    },
  ];

  const projectScreens = [
    {
      title: 'Login & Onboarding',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/MYDAY.PNG',
    },
    {
      title: 'Venue Maps',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/NETWORKING.PNG',
    },
    {
      title: 'Live Q&A',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/REQUEST%20PAGE.PNG?updatedAt=1763974847639',
    },
    {
      title: 'Networking Hub',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/NETWORKING.PNG',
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

            <h1 className="mb-6">Team Connect Pro</h1>
            <p className="mb-8 opacity-70">
              A mobile app designed for Enterprise Connect Group to simplify internal conferences and training events. 
              It provides employees with a personalized schedule, interactive venue maps, and live engagement tools like 
              Q&A and networking.
            </p>

            {/* Project Meta */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 rounded-xl" style={{ backgroundColor: 'var(--portfolio-muted)' }}>
              <div>
                <h4 className="mb-2">Role</h4>
                <p className="opacity-70">UI/UX Designer</p>
              </div>
              <div>
                <h4 className="mb-2">Timeline</h4>
                <p className="opacity-70">6 weeks (Jan - Feb 2024)</p>
              </div>
              <div>
                <h4 className="mb-2">Tools</h4>
                <p className="opacity-70">Figma, Miro, UserTesting</p>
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
              Enterprise Connect Group hosts multiple internal conferences and training events annually, attracting hundreds 
              of employees. The goal was to create a mobile-first solution that centralizes event information, simplifies 
              schedule management, improves venue navigation, and increases attendee engagement through interactive features.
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
                "Corporate event attendees struggle with fragmented information sources, difficulty managing multi-day 
                schedules, navigating unfamiliar venues, and limited opportunities for real-time engagement and networking. 
                This results in decreased event satisfaction, missed sessions, and reduced ROI on corporate training investments."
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
              Team Connect Pro addresses these challenges through:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Personalized Schedule Management',
                  description: 'Allow users to build custom schedules, receive notifications before sessions, and sync with calendar apps.',
                },
                {
                  title: 'Interactive Venue Maps',
                  description: 'Provide turn-by-turn navigation, room finder, and real-time updates on room changes or cancellations.',
                },
                {
                  title: 'Live Engagement Tools',
                  description: 'Enable Q&A during sessions, polls, feedback collection, and session ratings to increase participation.',
                },
                {
                  title: 'Networking Features',
                  description: 'Facilitate connections through attendee profiles, messaging, and AI-powered networking recommendations.',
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
                  <IPhoneFrame imageUrl={screen.imageUrl} alt={screen.title} />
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
                href="https://www.figma.com/design/e0SsJNmNzE9YMm6qII4xnb/Untitled?node-id=31-161&t=REvAGfdsEjYWiteP-1"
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
                href="https://team-connect-demo.com"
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
                  { metric: '85%', label: 'App Adoption Rate' },
                  { metric: '4.7/5', label: 'User Satisfaction' },
                  { metric: '60%', label: 'More Engagement' },
                  { metric: '92%', label: 'Would Use Again' },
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