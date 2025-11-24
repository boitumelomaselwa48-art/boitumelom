import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Linkedin, Mail, Dribbble, Github, ArrowDown } from "lucide-react";
import profileImage from "figma:asset/33ebd483d1fca54f69f5cd6a5345955837ae0260.png";
import forgeImage from "figma:asset/0f0d80e5644299f3eba1582385ed805463e35c2c.png";
import teamConnectImage from "figma:asset/83abb704789f342ea5e88f827f3db068a05df9ba.png";
import academiaImage from "figma:asset/630059768d63e68911572c273a33e62d5fbaf3c6.png";
import doDotsImage from "figma:asset/8ddbcf668defd2600d9c42bd1998614d952491ca.png";
import { CTAButton } from "./CTAButton";
import { ProjectCard } from "./ProjectCard";

interface HomePageProps {
  onNavigate: (section: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center pt-20" style={{ background: 'linear-gradient(135deg, rgba(233, 196, 106, 0.05) 0%, rgba(244, 162, 97, 0.05) 100%)' }}>
        <div className="max-w-[1440px] mx-auto px-20 w-full">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <div className="mb-4">
                <span
                  className="px-4 py-2 rounded-full inline-block"
                  style={{
                    backgroundColor: 'var(--portfolio-accent-1)',
                    color: 'var(--portfolio-primary)',
                  }}
                >
                  UI/UX Designer
                </span>
              </div>
              
              <h1 className="mb-6" style={{ color: 'var(--portfolio-primary)' }}>
                Hi, I'm Boitumelo Maselwa
              </h1>
              
              <p className="mb-8 opacity-70 max-w-xl">
                An aspiring UI/UX Designer with a 
                passion for creating meaningful, user centered digital experiences. 
                My work is driven by curiosity, empathy, and a desire to solve
                real-world problems through thoughtful design.
                I enjoy turning complex challenges into intuitive, visually 
                engaging solutions that not only meet user needs but also 
                align with business goals. As I continue to grow in the field,
                I'm focused on mastering the balance between creativity and 
                functionality designing interfaces that are not just beautiful, 
                but purposeful.
              </p>

              <div className="flex flex-wrap gap-4">
                <CTAButton onClick={() => onNavigate('work')}>
                  View My Work
                </CTAButton>
                <CTAButton variant="secondary" onClick={() => onNavigate('contact')}>
                  Get in Touch
                </CTAButton>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-6 mt-12">
                {[
                  { icon: Linkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/in/boitumelo-maselwa-85b45a215?utm_source=share_via&utm_content=profile&utm_medium=member_ios' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="transition-all hover:scale-110 w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'var(--portfolio-primary)', color: 'white' }}
                  >
                    <social.icon size={24} />
                  </a>
                ))}
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div
                className="absolute inset-0 rounded-full blur-3xl opacity-30"
                style={{ backgroundColor: 'var(--portfolio-secondary)' }}
              />
              <div
                className="absolute inset-0 rounded-full blur-3xl opacity-20 translate-x-12 translate-y-12"
                style={{ backgroundColor: 'var(--portfolio-accent-2)' }}
              />
              <ImageWithFallback
                src={'https://ik.imagekit.io/zexttxkbk/Facetune_09-12-2024-11-59-38.jpeg'}
                alt="Boitumelo Maselwa - UI/UX Designer"
                className="relative rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="flex justify-center mt-16 animate-bounce">
            <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--portfolio-secondary)', color: 'white' }}>
              <ArrowDown size={32} />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24" style={{ background: 'linear-gradient(135deg, rgba(38, 70, 83, 0.03) 0%, rgba(42, 157, 143, 0.03) 100%)' }}>
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="mb-6" style={{ color: 'var(--portfolio-primary)' }}>About Me</h2>
            <p className="mb-8 opacity-70">
              With over 3 years of experience shaping intuitive and engaging digital experiences,
              I bring together creativity, strategy, and empathy to design with purpose. 
              Guided by design thinking and informed by data, I craft solutions 
              that don't just look good they work beautifully.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-12">
              {[
                { number: '10+', label: 'Projects Completed', color: 'var(--portfolio-secondary)' },
                { number: '3+', label: 'Years Experience', color: 'var(--portfolio-accent-2)' },
                { number: '3+', label: 'Happy Clients', color: 'var(--portfolio-accent-3)' },
            
              ].map((stat) => (
                <div key={stat.label} className="p-6 rounded-xl" style={{ backgroundColor: 'white', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
                  <h2 style={{ color: stat.color }}>{stat.number}</h2>
                  <p className="mt-2 opacity-70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section id="work" className="py-24">
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="text-center mb-16">
            <h2 className="mb-4" style={{ color: 'var(--portfolio-primary)' }}>Featured Work</h2>
            <p className="opacity-70 max-w-2xl mx-auto">
              Explore my design journey from concept to creation 
              crafting thoughtful, user focused solutions every step of the way.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard
              title="Forge – Fashion, Work, and Travel Luggage E-commerce Website"
              description="A modern lifestyle brand for dynamic professionals, Forge combines style, durability, and functionality. This e-commerce platform delivers a seamless, intuitive shopping experience while highlighting the brand's quality, craftsmanship, and versatile product range."
              tags={['Web App', 'E-Commerce', 'Responsive Design']}
              imageUrl={'https://ik.imagekit.io/zexttxkbk/Forge%20HOMEP.PNG?updatedAt=1763974852109'}
              onClick={() => onNavigate('case-study-forge')}
              accentColor="var(--portfolio-primary)"
            />

            <ProjectCard
              title="Team Connect Pro"
              description="A mobile app designed for Enterprise Connect Group to simplify internal conferences and training events. It provides employees with a personalized schedule, interactive venue maps, and live engagement tools like Q&A and networking. The clean, card-based interface and intuitive flow ensure a seamless experience, helping attendees stay informed, connected, and organized throughout multi-day corporate events."
              tags={['Mobile App', 'Enterprise', 'Event Management']}
              imageUrl={'https://ik.imagekit.io/zexttxkbk/MYDAY.PNG?updatedAt=1763974847797'}
              onClick={() => onNavigate('case-study-team-connect')}
              accentColor="var(--portfolio-secondary)"
            />

            <ProjectCard
              title="Do dots"
              description="A streamlined corporate security and training services website designed to enhance user trust, simplify navigation, and clearly communicate service offerings. This project focuses on improving clarity, credibility, and user flow through refined UX structure, clean UI design, and optimized content presentation."
              tags={['Web App', 'Trainee platform', 'Coorporate solutions']}
              imageUrl={'https://ik.imagekit.io/zexttxkbk/DO%20DOT%20HOME.PNG?updatedAt=1763974850785'}
              onClick={() => onNavigate('case-study-quickbite')}
              accentColor="var(--portfolio-accent-1)"
            />

            <ProjectCard
              title="Academia"
              description="The Academica Student Risk & Intervention Console is a desktop platform designed for university advisors to identify at-risk students, manage interventions, and track academic progress. This UX/UI project focuses on creating a clear, data-driven interface that supports advisors in preventing student dropout through timely, informed decision-making."
              tags={['Web App', '', 'Responsive Design']}
              imageUrl={'https://ik.imagekit.io/zexttxkbk/STUDENT%20PROFILE.PNG?updatedAt=1763974846846'}
              onClick={() => onNavigate('case-study-wanderlust')}
              accentColor="var(--portfolio-accent-2)"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24" style={{ background: 'linear-gradient(135deg, rgba(42, 157, 143, 0.08) 0%, rgba(233, 196, 106, 0.08) 100%)' }}>
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="mb-6" style={{ color: 'var(--portfolio-primary)' }}>Let's Work Together</h2>
            <p className="mb-8 opacity-70">
              I'm always excited to connect! Whether you have a project in mind, a 
              collaboration opportunity, or just want to say hello, feel free to 
              reach out. I'd love to hear from you and explore how we can create 
              meaningful digital experiences together
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a
                href="mailto:maselwaboitumelo90@gmail.com"
                className="flex items-center gap-3 px-8 py-4 rounded-lg transition-all hover:scale-105 hover:shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, var(--portfolio-secondary) 0%, var(--portfolio-primary) 100%)',
                  color: 'white',
                }}
              >
                <Mail size={20} />
                <span>maselwaboitumelo90@gmail.com</span>
              </a>
            </div>

            {/* Contact Social Links */}
            <div className="flex items-center justify-center gap-8 mt-12">
              {[
                { icon: Linkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/in/boitumelo-maselwa-85b45a215?utm_source=share_via&utm_content=profile&utm_medium=member_ios', color: 'var(--portfolio-primary)' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2 transition-all hover:scale-110 hover:shadow-lg p-4 rounded-xl"
                  style={{ 
                    color: 'var(--portfolio-text)',
                    backgroundColor: 'white',
                  }}
                >
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: social.color, color: 'white' }}>
                    <social.icon size={24} />
                  </div>
                  <small>{social.label}</small>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}