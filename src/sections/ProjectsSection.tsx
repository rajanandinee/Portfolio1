import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { LiveProjectButton } from '../components/LiveProjectButton';

interface ShowcaseShot {
  src: string;
  alt: string;
  label: string;
  aspectClass?: string;
  objectPos?: string;
  projectName?: string;
}

interface ProjectItem {
  number: string;
  name: string;
  category: string;
  summary: string;
  href: string;
  col1Images: [string, string];
  col2Image: string;
  showcaseShots?: [ShowcaseShot, ShowcaseShot, ShowcaseShot];
}

const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'Resume Analyzer',
    category: 'Python · FastAPI · MongoDB · Docker · Streamlit',
    summary:
      'RESTful FastAPI endpoints for resume parsing, ATS scoring & role matching with MongoDB storage, real-time analytics dashboard, downloadable reports, and Docker containerization.',
    href: 'https://github.com/rajanandinee/resume-analyzer-backend',
    col1Images: [
      '/projects/resume-team.png',
      '/projects/resume-roles.jpg',
    ],
    col2Image: '/projects/resume-dashboard.jpg',
    showcaseShots: [
      {
        src: '/projects/resume-dashboard.jpg',
        alt: 'Resume Analyzer Dashboard showing match score distribution, skills and candidate rankings',
        label: 'ATS Analytics Dashboard',
        aspectClass: 'aspect-[16/9]',
        objectPos: 'object-top',
      },
      {
        src: '/projects/resume-team.png',
        alt: 'Resume parsing and analytics review across laptops',
        label: 'Resume Parsing & Reports',
        aspectClass: 'aspect-[2.15/1]',
        objectPos: 'object-center',
      },
      {
        src: '/projects/resume-roles.jpg',
        alt: 'Role matching view for Software Engineer, Frontend Developer, and Data Analyst',
        label: 'Job Role Matching',
        aspectClass: 'aspect-[2.15/1]',
        objectPos: 'object-center',
      },
    ],
  },
  {
    number: '02',
    name: 'TourSafe',
    category: 'React Native · Backend Integration · Cloud',
    summary:
      'Smart Tourist Safety System — scalable mobile safety platform with real-time alerts, monitoring, backend workflow integrations, API handling, automated notifications, and workflow optimization.',
    href: 'https://github.com/rajanandinee/toursafe',
    col1Images: [
      '/projects/toursafe-police.jpg',
      '/projects/toursafe-tourist.jpg',
    ],
    col2Image: '/projects/toursafe-hero.jpg',
    showcaseShots: [
      {
        src: '/projects/toursafe-hero.jpg',
        alt: 'TourSafe mobile trip planner and SOS safety platform illustration',
        label: 'Mobile SOS & Trip Planner',
        aspectClass: 'aspect-[16/9]',
        objectPos: 'object-center',
      },
      {
        src: '/projects/toursafe-police.jpg',
        alt: 'TourSafe Police Dashboard with nearest tourist department and live alerts',
        label: 'Police Dashboard · Live Alerts',
        aspectClass: 'aspect-[2.3/1]',
        objectPos: 'object-top',
      },
      {
        src: '/projects/toursafe-tourist.jpg',
        alt: 'TourSafe Tourist Dashboard with directory, public keys, Track and EFIR actions',
        label: 'Tourist Dashboard · EFIR & Tracking',
        aspectClass: 'aspect-[2.3/1]',
        objectPos: 'object-top',
      },
    ],
  },
  {
    number: '03',
    name: 'NeuroRoute',
    category: 'Python · LLMs · RAG · AI Orchestration',
    summary:
      'Adaptive AI inference pipeline with intelligent model routing, RAG grounding, confidence checking, and compute-budget management.',
    href: 'https://github.com/rajanandinee/NeuroRoute-SNH26-AI',
    col1Images: [
      '/projects/neuroroute-routing.jpg',
      '/projects/neuroroute-journey.jpg',
    ],
    col2Image: '/projects/neuroroute-hero.jpg',
    showcaseShots: [
      {
        src: '/projects/neuroroute-hero.jpg',
        alt: 'NeuroRoute adaptive model routing and compute budget UI',
        label: 'Crew & Budget Controls',
      },
      {
        src: '/projects/neuroroute-routing.jpg',
        alt: 'NeuroRoute Scout to Professor escalation result comparison',
        label: 'Scout → Professor Escalation',
      },
      {
        src: '/projects/neuroroute-journey.jpg',
        alt: 'NeuroRoute pipeline journey and 25% compute savings jar',
        label: 'Pipeline Journey · 25% Saved',
      },
    ],
  },
];

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onSelectShot: (shot: ShowcaseShot) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  totalCards,
  progress,
  onSelectShot,
}) => {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index * (1 / totalCards);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="h-[85vh] sticky top-24 md:top-32 flex items-start justify-center">
      <motion.article
        style={{
          scale,
          top: `${index * 28}px`,
          transformOrigin: 'top center',
        }}
        className="relative w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8"
      >
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3 sm:mb-4 md:mb-6">
          <div className="flex items-center gap-4 sm:gap-8">
            <span
              className="font-black leading-none text-[#D7E2EA]"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col gap-1 max-w-xl">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60 font-light">
                {project.category}
              </span>
              <h3
                className="font-medium uppercase text-[#D7E2EA] leading-tight tracking-tight"
                style={{ fontSize: 'clamp(1.1rem, 2.5vw, 2.25rem)' }}
              >
                {project.name}
              </h3>
              <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/75 leading-snug hidden sm:block">
                {project.summary}
              </p>
            </div>
          </div>

          <LiveProjectButton href={project.href} />
        </div>

        {/* Bottom Row */}
        {project.showcaseShots ? (
          <div className="flex flex-col md:flex-row items-stretch gap-3 sm:gap-4">
            {/* Main Interactive Browser Frame (58%) */}
            <button
              type="button"
              onClick={() =>
                onSelectShot({ ...project.showcaseShots![0], projectName: project.name })
              }
              className="group relative w-full md:w-[58%] flex flex-col rounded-[28px] sm:rounded-[34px] border border-[#D7E2EA]/25 bg-[#141418] overflow-hidden text-left hover:border-[#D7E2EA]/70 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#1A1A20]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                </div>
                <span className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/70">
                  {project.showcaseShots[0].label}
                </span>
                <Maximize2 className="w-3.5 h-3.5 text-[#D7E2EA]/60 group-hover:text-white transition-colors" />
              </div>

              <div
                className={`relative w-full overflow-hidden bg-[#FAF8F4] ${
                  project.showcaseShots[0].aspectClass ?? 'aspect-[2.3/1]'
                }`}
              >
                <img
                  src={project.showcaseShots[0].src}
                  alt={project.showcaseShots[0].alt}
                  loading="lazy"
                  className={`w-full h-full object-cover ${
                    project.showcaseShots[0].objectPos ?? 'object-center'
                  } group-hover:scale-[1.03] transition-transform duration-500`}
                />
              </div>
            </button>

            {/* Stacked Companion Shots (42%) */}
            <div className="w-full md:w-[42%] flex flex-col justify-between gap-3 sm:gap-4">
              {project.showcaseShots.slice(1).map((shot, sIdx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => onSelectShot({ ...shot, projectName: project.name })}
                  className="group relative flex-1 flex flex-col rounded-[24px] sm:rounded-[30px] border border-[#D7E2EA]/25 bg-[#141418] overflow-hidden text-left hover:border-[#D7E2EA]/70 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between px-3.5 py-1.5 border-b border-white/10 bg-[#1A1A20]">
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#D7E2EA]/75">
                      {shot.label}
                    </span>
                    <Maximize2 className="w-3 h-3 text-[#D7E2EA]/60 group-hover:text-white transition-colors" />
                  </div>
                  <div
                    className={`relative w-full overflow-hidden bg-[#FAF8F4] ${
                      shot.aspectClass ?? (sIdx === 0 ? 'aspect-[4.4/1]' : 'aspect-[2.95/1]')
                    }`}
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      className={`w-full h-full object-cover ${
                        shot.objectPos ?? 'object-center'
                      } group-hover:scale-[1.03] transition-transform duration-500`}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row items-stretch gap-3 sm:gap-4">
            {/* Left column: 40% */}
            <div className="w-full md:w-[40%] flex flex-col gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() =>
                  onSelectShot({
                    src: project.col1Images[0],
                    alt: `${project.name} preview 1`,
                    label: 'REST APIs & Parsing',
                    projectName: project.name,
                  })
                }
                className="group relative overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border border-[#D7E2EA]/20 hover:border-[#D7E2EA]/70 transition-colors cursor-pointer"
                style={{ height: 'clamp(130px, 16vw, 230px)' }}
              >
                <img
                  src={project.col1Images[0]}
                  alt={`${project.name} preview 1`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
              </button>
              <button
                type="button"
                onClick={() =>
                  onSelectShot({
                    src: project.col1Images[1],
                    alt: `${project.name} preview 2`,
                    label: 'ATS Analytics & Reports',
                    projectName: project.name,
                  })
                }
                className="group relative overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border border-[#D7E2EA]/20 hover:border-[#D7E2EA]/70 transition-colors cursor-pointer"
                style={{ height: 'clamp(160px, 22vw, 340px)' }}
              >
                <img
                  src={project.col1Images[1]}
                  alt={`${project.name} preview 2`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
              </button>
            </div>

            {/* Right column: 60% */}
            <button
              type="button"
              onClick={() =>
                onSelectShot({
                  src: project.col2Image,
                  alt: `${project.name} showcase`,
                  label: 'Docker & Modular Architecture',
                  projectName: project.name,
                })
              }
              className="group relative w-full md:w-[60%] flex overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border border-[#D7E2EA]/20 hover:border-[#D7E2EA]/70 transition-colors cursor-pointer"
            >
              <img
                src={project.col2Image}
                alt={`${project.name} showcase`}
                loading="lazy"
                className="w-full h-[220px] md:h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
              />
            </button>
          </div>
        )}
      </motion.article>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeShot, setActiveShot] = useState<ShowcaseShot | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    if (!activeShot) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveShot(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeShot]);

  return (
    <section
      id="projects"
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24 sm:pb-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      <div ref={containerRef} className="relative max-w-6xl mx-auto">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={PROJECTS.length}
            progress={scrollYProgress}
            onSelectShot={setActiveShot}
          />
        ))}
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeShot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveShot(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-3xl border border-[#D7E2EA]/35 bg-[#141418] overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
                <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]">
                  {activeShot.projectName ?? 'Project'} — {activeShot.label}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveShot(null)}
                  aria-label="Close preview"
                  className="p-1.5 rounded-full text-[#D7E2EA] hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="bg-[#FAF8F4] p-2 sm:p-4">
                <img
                  src={activeShot.src}
                  alt={activeShot.alt}
                  className="w-full h-auto max-h-[78vh] object-contain mx-auto rounded-xl"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
