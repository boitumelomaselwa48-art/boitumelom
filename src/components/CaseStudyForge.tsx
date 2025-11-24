import { ExternalLink, Users, Target, Lightbulb, Layers, TestTube } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { IPhoneFrame } from './IPhoneFrame';
import forgeHeroImage from 'figma:asset/0f0d80e5644299f3eba1582385ed805463e35c2c.png';

interface CaseStudyForgeProps {
  onNavigateBack?: () => void;
}

export function CaseStudyForge({ onNavigateBack }: CaseStudyForgeProps = {}) {
  const designThinkingStages = [
    {
      icon: Users,
      title: 'Empathize',
      description: 'Conducted in-depth user research with 25+ frequent travelers and working professionals to understand their luggage shopping behaviors, pain points, and decision-making criteria. Analyzed competitor platforms to identify gaps in product presentation and user experience.',
      color: 'var(--portfolio-secondary)',
    },
    {
      icon: Target,
      title: 'Define',
      description: 'Identified key challenges: users struggled with unclear product categorization, difficulty comparing items across categories, and lack of trust in online luggage purchases without tactile experience. Defined personas representing three distinct user segments: Fashion-conscious travelers, Business professionals, and Adventure seekers.',
      color: 'var(--portfolio-accent-2)',
    },
    {
      icon: Lightbulb,
      title: 'Ideate',
      description: 'Brainstormed solutions including category-first navigation (Fashion, Work, Travel), curated product collections to simplify choice, immersive hero imagery, detailed product specifications with 360° views, and trust-building elements like customer reviews and quality guarantees.',
      color: 'var(--portfolio-accent-1)',
    },
    {
      icon: Layers,
      title: 'Prototype',
      description: 'Created high-fidelity Figma prototypes featuring the hero section "Crafted For The Journey Ahead", three main category cards, curated collections (Voyager Set, Professional Kit, Weekend Escape), and a streamlined checkout flow. Designed for desktop and mobile responsiveness.',
      color: 'var(--portfolio-accent-3)',
    },
    {
      icon: TestTube,
      title: 'Test',
      description: 'Conducted usability testing with 15 participants, focusing on category navigation, product discovery, and purchase flow. Gathered feedback on visual hierarchy, call-to-action placement, and product information clarity. Iterated designs to improve conversion potential and user confidence.',
      color: 'var(--portfolio-primary)',
    },
  ];

  const projectScreens = [
    {
      title: 'Homepage & Hero',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/Forge%20HOMEP.PNG?updatedAt=1763974852109',
      isDesktop: true,
    },
    {
      title: 'Journal',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/JOURNAL.PNG?updatedAt=1763974851593',
      isDesktop: true,
    },
    {
      title: 'Product Collections',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/latest%20collection.PNG',
      isDesktop: true,
    },
    {
      title: 'Shipping Cart Page',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/CART%20FORGE.PNG?updatedAt=1763974846848',
      isDesktop: true,
    },
    {
      title: 'Shopping Page',
      imageUrl: 'https://ik.imagekit.io/zexttxkbk/FORGE%20SHIPPING.PNG?updatedAt=1763974846735',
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

            <h1 className="mb-6" style={{ color: 'var(--portfolio-primary)' }}>Forge</h1>
            <p className="mb-8 opacity-70">
              A modern lifestyle brand for dynamic professionals, Forge combines style, durability, 
              and functionality. This e-commerce platform delivers a seamless, intuitive shopping 
              experience while highlighting the brand's quality, craftsmanship, and versatile product range.
            </p>

            {/* Project Meta */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 rounded-xl" style={{ backgroundColor: 'var(--portfolio-muted)' }}>
              <div>
                <h4 className="mb-2">Role</h4>
                <p className="opacity-70">Lead UI/UX Designer</p>
              </div>
              <div>
                <h4 className="mb-2">Timeline</h4>
                <p className="opacity-70">4 weeks (Mar - Jun 2024)</p>
              </div>
              <div>
                <h4 className="mb-2">Tools</h4>
                <p className="opacity-70">Figma, Flutterflow, Asana</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Brief */}
      <section className="py-16" style={{ backgroundColor: 'var(--portfolio-muted)' }}>
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-6" style={{ color: 'var(--portfolio-primary)' }}>Project Brief</h2>
            <p className="opacity-70">
             FORGE needed a compelling e-commerce platform that would showcase their premium luggage 
              collections while simplifying the shopping experience for diverse customer segments. The 
              challenge was to create a visually striking website that communicates quality and 
              craftsmanship while making it easy for customers to find products that match their specific 
              lifestyle needs—whether they're fashion-forward travelers, busy professionals, or adventure 
              enthusiasts. The platform needed to build trust, inspire confidence in online purchases, 
              and drive conversions through intuitive navigation and compelling product presentation.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16">
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-6" style={{ color: 'var(--portfolio-primary)' }}>Problem Statement</h2>
            <div className="p-8 rounded-xl border-l-4" style={{ 
              backgroundColor: 'var(--portfolio-muted)',
              borderColor: 'var(--portfolio-secondary)'
            }}>
              <p className="opacity-90">
                "Customers shopping for premium luggage online face several challenges: overwhelming product 
                selections without clear categorization, difficulty understanding which products suit their 
                specific travel needs, lack of confidence in quality without physical inspection, and 
                fragmented shopping experiences that don't align with their lifestyle. AFORGE needed to 
                address these pain points while establishing itself as a trusted, premium brand in a 
                competitive market."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Possible Solution */}
      <section className="py-16" style={{ backgroundColor: 'var(--portfolio-muted)' }}>
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-6" style={{ color: 'var(--portfolio-primary)' }}>Possible Solution</h2>
            <p className="mb-6 opacity-70">
              The AFORGE platform addresses these challenges through a lifestyle-first approach:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Category-First Navigation',
                  description: 'Three clear lifestyle categories (Fashion, Work, Travel) help users immediately identify products that match their needs, with descriptive taglines like "Style meets utility" and "Design for the professional".',
                },
                {
                  title: 'Curated Product Collections',
                  description: 'Pre-assembled sets like "The Voyager Set" (R479), "Professional Kit" (R435), and "Weekend Escape" (R600) simplify decision-making and showcase product value.',
                },
                {
                  title: 'Immersive Hero Experience',
                  description: 'Bold hero section with "Crafted For The Journey Ahead" messaging and high-quality 3D product imagery establishes premium brand positioning and captures attention immediately.',
                },
                {
                  title: 'Trust & Quality Signals',
                  description: 'Premium visual design, detailed product information, customer reviews, and quality guarantees build confidence in online purchases without physical product interaction.',
                },
              ].map((solution) => (
                <div key={solution.title} className="p-6 rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow">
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
                href="https://www.figma.com/design/MInq3SmIcs8xg5Tpuft1BQ/Untitled?node-id=0-1&t=hTToa8ocMYWsibBe-1"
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
                href="https://forge-demo.com"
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
            <div className="mt-16 p-8 rounded-xl" style={{ 
              background: 'linear-gradient(135deg, var(--portfolio-primary) 0%, var(--portfolio-secondary) 100%)' 
            }}>
              <h3 className="mb-8 text-center text-white">Key Results</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { metric: '85%', label: 'Category Navigation Success' },
                  { metric: '4.7/5', label: 'User Satisfaction' },
                  { metric: '60%', label: 'Faster Product Discovery' },
                  { metric: '92%', label: 'Would Purchase' },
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