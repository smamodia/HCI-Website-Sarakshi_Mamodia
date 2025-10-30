
import React, from 'react';
import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import type { ReactNode, FC } from 'react';
import type { Project, Experience, Education, Skill, Certification, Achievement, Extracurricular } from './types';
import { NAME, LOCATION, CONTACT, SOCIALS, PROFESSIONAL_SUMMARY, EXPERIENCES, EDUCATION, PROJECTS, SKILLS, CERTIFICATIONS, ACHIEVEMENTS, EXTRACURRICULARS, NAV_LINKS } from './constants';
import { BriefcaseIcon, GraduationCapIcon, CodeBracketIcon, MapPinIcon, LinkedInIcon, GitHubIcon, MailIcon, ExternalLinkIcon } from './components/Icons';


// --- Reusable Animated Section Wrapper ---
interface SectionProps {
  id: string;
  className?: string;
  children: ReactNode;
}

const Section: FC<SectionProps> = ({ id, children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`py-16 md:py-24 max-w-4xl mx-auto px-4 transition-all duration-700 ease-out ${className} ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {children}
    </section>
  );
};


// --- Header Component ---
interface HeaderProps {
    activeSection: string;
}

const Header: FC<HeaderProps> = ({ activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-slate-50/80 backdrop-blur-lg shadow-sm">
      <nav className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <a href="#home" className="text-xl font-bold text-violet-600 hover:text-violet-800 transition-colors">
            {NAME}
          </a>
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  activeSection === link.href.substring(1)
                    ? 'text-violet-600'
                    : 'text-slate-600 hover:text-violet-600'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Open navigation menu"
              className="p-2 rounded-md text-slate-600 hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-violet-500"
            >
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        {isOpen && (
          <div className="md:hidden pb-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block py-2 px-3 text-base font-medium rounded-md ${
                  activeSection === link.href.substring(1)
                    ? 'bg-violet-100 text-violet-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-violet-600'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};


// --- Section Title Component ---
const SectionTitle: FC<{ children: ReactNode }> = ({ children }) => (
  <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-12 text-center">
    {children}
  </h2>
);

// --- Card Components ---
const Card: FC<{ children: ReactNode, className?: string }> = ({ children, className }) => (
    <div className={`bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${className}`}>
        <div className="p-6 md:p-8">
            {children}
        </div>
    </div>
);

const ProjectCard: FC<{ project: Project }> = ({ project }) => (
    <Card>
      <div className="flex justify-between items-start">
        <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" aria-label={`View repository for ${project.title}`} className="text-slate-400 hover:text-violet-600 transition-colors">
            <ExternalLinkIcon className="h-5 w-5" />
        </a>
      </div>
      <p className="mt-2 text-slate-600">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="inline-block bg-violet-100 text-violet-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
            {tag}
          </span>
        ))}
      </div>
    </Card>
);

const ExperienceCard: FC<{ experience: Experience }> = ({ experience }) => (
    <div className="relative pl-8 sm:pl-12 py-4 group">
        <div className="absolute left-0 top-4 h-full w-px bg-slate-200 group-last:h-0"></div>
        <div className="absolute left-0 top-4 h-4 w-4 rounded-full bg-white border-2 border-violet-500"></div>
        <div className="mb-4">
            <p className="font-semibold text-slate-500 text-sm">{experience.period}</p>
            <h3 className="text-lg font-bold text-slate-900">{experience.role}</h3>
            <p className="text-md font-medium text-violet-600">{experience.company}</p>
        </div>
        <ul className="list-disc list-inside space-y-2 text-slate-600">
            {experience.description.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
            {experience.skills.map((skill) => (
                <span key={skill} className="inline-block bg-slate-100 text-slate-700 text-xs font-medium px-2 py-1 rounded">
                    {skill}
                </span>
            ))}
        </div>
    </div>
);

// --- Main App Component ---
const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  const handleScroll = useCallback(() => {
    const pageYOffset = window.scrollY;
    let newActiveSection = 'home';

    sectionRefs.current.forEach((ref) => {
        if (ref) {
            const sectionOffsetTop = ref.offsetTop - 100;
            const sectionHeight = ref.offsetHeight;

            if (pageYOffset >= sectionOffsetTop && pageYOffset < sectionOffsetTop + sectionHeight) {
                newActiveSection = ref.id;
            }
        }
    });

    setActiveSection(newActiveSection);
  }, []);

  useEffect(() => {
      sectionRefs.current = Array.from(document.querySelectorAll('section[id]'));
      window.addEventListener('scroll', handleScroll);

      return () => {
          window.removeEventListener('scroll', handleScroll);
      };
  }, [handleScroll]);

  return (
    <>
      <Header activeSection={activeSection} />
      <main>
        {/* --- Hero Section --- */}
        <section id="home" className="min-h-[60vh] flex items-center justify-center bg-violet-50/50">
            <div className="text-center px-4 py-24">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-slate-900">
                    {NAME}
                </h1>
                <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-slate-600">
                    Computer Science Student | AI & Machine Learning Enthusiast
                </p>
                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-2"><MapPinIcon /> {LOCATION}</span>
                    <span className="hidden sm:inline">|</span>
                    <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 hover:text-violet-600 transition-colors"><MailIcon /> {CONTACT.email}</a>
                </div>
                <div className="mt-8 flex justify-center gap-4">
                    <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-violet-600 transition-colors" aria-label="LinkedIn Profile">
                        <LinkedInIcon className="h-8 w-8" />
                    </a>
                    <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-violet-600 transition-colors" aria-label="GitHub Profile">
                        <GitHubIcon className="h-8 w-8" />
                    </a>
                </div>
            </div>
        </section>

        {/* --- About Section --- */}
        <Section id="about">
            <SectionTitle>About Me</SectionTitle>
            <p className="text-center max-w-3xl mx-auto text-lg text-slate-600 leading-relaxed">
                {PROFESSIONAL_SUMMARY}
            </p>
        </Section>
        
        {/* --- Experience Section --- */}
        <Section id="experience" className="bg-slate-100/70">
            <SectionTitle>Experience</SectionTitle>
             <div className="max-w-2xl mx-auto">
                {EXPERIENCES.map((exp, index) => <ExperienceCard key={index} experience={exp} />)}
            </div>
        </Section>

        {/* --- Projects Section --- */}
        <Section id="projects">
            <SectionTitle>Projects</SectionTitle>
            <div className="grid md:grid-cols-2 gap-8">
                {PROJECTS.map((project, index) => (
                    <ProjectCard key={index} project={project} />
                ))}
            </div>
        </Section>

        {/* --- Skills Section --- */}
        <Section id="skills" className="bg-slate-100/70">
            <SectionTitle>Technical Skills</SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                {SKILLS.map((skillGroup) => (
                    <Card key={skillGroup.category}>
                        <h3 className="text-lg font-bold mb-4">{skillGroup.category}</h3>
                        <div className="flex flex-col space-y-2">
                            {skillGroup.items.map((item) => (
                                <p key={item} className="text-slate-600">{item}</p>
                            ))}
                        </div>
                    </Card>
                ))}
            </div>
        </Section>
        
        {/* --- Combined Section for Education, Achievements etc. --- */}
        <Section id="achievements">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div>
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-3"><GraduationCapIcon className="text-violet-500"/>Education</h3>
                    <div className="space-y-6">
                        {EDUCATION.map((edu, i) => (
                           <div key={i}>
                             <h4 className="font-bold text-lg">{edu.institution}</h4>
                             <p className="text-violet-600 font-medium">{edu.degree}</p>
                             <p className="text-slate-600 mt-1">{edu.details}</p>
                           </div>
                        ))}
                    </div>
                </div>
                 <div>
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-3"><BriefcaseIcon className="text-violet-500"/>Extracurriculars</h3>
                    {EXTRACURRICULARS.map((extra, i) => (
                       <div key={i}>
                         <h4 className="font-bold text-lg">{extra.role}</h4>
                         <p className="text-violet-600 font-medium">{extra.organization}</p>
                         <ul className="list-disc list-inside space-y-1 text-slate-600 mt-2">
                           {extra.description.map((desc, j) => <li key={j}>{desc}</li>)}
                         </ul>
                       </div>
                    ))}
                </div>
                 <div className="lg:col-span-2">
                    <h3 className="text-2xl font-bold mb-6 text-center">Workshops, Certifications & Achievements</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <Card>
                           <h4 className="font-bold text-lg mb-4 text-center">Workshops & Certifications</h4>
                           <ul className="list-disc list-inside space-y-2 text-slate-600">
                                {CERTIFICATIONS.map((cert, i) => <li key={i}><strong>{cert.title}</strong> - <span className="text-sm">{cert.issuer}</span></li>)}
                           </ul>
                       </Card>
                       <Card>
                           <h4 className="font-bold text-lg mb-4 text-center">Achievements</h4>
                           <ul className="list-disc list-inside space-y-2 text-slate-600">
                                {ACHIEVEMENTS.map((ach, i) => <li key={i}>{ach.title}</li>)}
                           </ul>
                       </Card>
                    </div>
                </div>
            </div>
        </Section>
      </main>
      
      {/* --- Footer/Contact Section --- */}
      <footer id="contact" className="bg-slate-900 text-slate-300">
          <div className="max-w-4xl mx-auto py-12 px-4 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">Get In Touch</h2>
              <p className="max-w-xl mx-auto mb-8">
                  I'm always open to discussing new opportunities, creative ideas, or interesting projects. Feel free to reach out!
              </p>
              <a href={`mailto:${CONTACT.email}`} className="inline-block bg-violet-600 text-white font-medium py-3 px-6 rounded-lg hover:bg-violet-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-violet-500">
                  Say Hello
              </a>
               <div className="mt-10 flex justify-center gap-6">
                    <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-violet-400 transition-colors" aria-label="LinkedIn Profile">
                        <LinkedInIcon className="h-7 w-7" />
                    </a>
                    <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className="hover:text-violet-400 transition-colors" aria-label="GitHub Profile">
                        <GitHubIcon className="h-7 w-7" />
                    </a>
                </div>
              <p className="mt-10 text-sm text-slate-500">&copy; {new Date().getFullYear()} {NAME}. All rights reserved.</p>
          </div>
      </footer>
    </>
  );
};

export default App;
