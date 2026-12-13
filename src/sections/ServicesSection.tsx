import React from 'react';
import { FadeIn } from '../components/FadeIn';

const SERVICES = [
  {
    number: '01',
    name: 'Backend & Microservices',
    description:
      'Java, Python, RESTful APIs, FastAPI, Microservices, Agile, Code Review, Debugging, Data Structures & Algorithms, Object-Oriented Programming, and Computer Networks.',
  },
  {
    number: '02',
    name: 'Web, Cloud & DevOps',
    description:
      'HTML5, CSS3, Responsive UI Development, React, React Native, MongoDB, Docker, Git, GitHub, Linux, and Deployment Fundamentals.',
  },
  {
    number: '03',
    name: 'AI & Security',
    description:
      'Prompt Engineering, Generative AI Fundamentals, LLMs, RAG, Secure Coding, and Cybersecurity Fundamentals.',
  },
  {
    number: '04',
    name: 'Education & Training',
    description:
      'B.Tech in CSE – Data Science at C.V. Raman Global University, Bhubaneswar (2023–2027), PwC Launchpad CDTR Program (Jan–Jun 2026), Smart Interviews DSA Training (Mar–Apr 2026), and AWS Educate.',
  },
  {
    number: '05',
    name: 'Achievements & Leadership',
    description:
      'Solved 300+ problems across LeetCode, CodeChef & HackerRank; shortlisted across national-level coding competitions & hackathons (final rounds out of 500+ teams); Teamwork, Leadership, Public Speaking & Time Management across cultural club, sports, and national-level recognition.',
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="bg-[#FFFFFF] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-32 md:pb-44"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Skills
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <div
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12"
              style={{
                borderTop: '1px solid rgba(12, 12, 12, 0.15)',
                borderBottom:
                  i === SERVICES.length - 1 ? '1px solid rgba(12, 12, 12, 0.15)' : undefined,
              }}
            >
              <span
                className="font-black text-[#0C0C0C] leading-none shrink-0"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.number}
              </span>

              <div className="flex flex-col gap-2 sm:gap-3">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] leading-tight"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="font-light text-[#0C0C0C] leading-relaxed max-w-2xl"
                  style={{
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                    opacity: 0.6,
                  }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};
