import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { lazy, Suspense, useState } from 'react';
import {
  FiArrowRight,
  FiDownload,
  FiExternalLink,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiMenu,
  FiPhone,
  FiSend,
  FiX
} from 'react-icons/fi';
import { portfolioData } from './data/portfolioData';

const HeroCanvas = lazy(() => import('./components/HeroCanvas'));

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'Unexpected rendering error.'
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-ink px-6 text-white">
          <div className="max-w-2xl rounded-[2rem] border border-rose-400/20 bg-rose-500/10 p-8 shadow-glow">
            <p className="text-xs uppercase tracking-[0.3em] text-rose-200/80">Frontend Error</p>
            <h1 className="mt-4 font-display text-3xl font-bold">The portfolio UI hit a runtime error.</h1>
            <p className="mt-4 text-sm leading-7 text-slate-200">
              This fallback is here so the app never fails silently. Error: {this.state.message}
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

function SectionTitle({ eyebrow, title, description }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <p className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.35em] text-cyan-200/80">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-bold text-white md:text-5xl">{title}</h2>
      <p className="mt-4 text-sm leading-7 text-slate-300 md:text-base">{description}</p>
    </motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-slate-950/60 px-5 py-3 shadow-glow backdrop-blur-xl">
        <a href="#home" className="font-display text-sm font-semibold uppercase tracking-[0.4em] text-white">
          MT
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {portfolioData.nav.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm text-slate-300 transition hover:text-white"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-200 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="mx-auto mt-3 flex max-w-7xl flex-col gap-3 rounded-3xl border border-white/10 bg-slate-950/85 p-4 shadow-glow backdrop-blur-xl md:hidden"
          >
            {portfolioData.nav.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm text-slate-200 transition hover:bg-white/5"
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-4 pb-24 pt-32 md:px-8 md:pb-28 md:pt-36">
      <div className="absolute inset-0 bg-hero-grid bg-[size:42px_42px] opacity-20" />
      <div className="absolute left-[8%] top-28 h-56 w-56 rounded-full bg-fuchsia-500/20 blur-3xl" />
      <div className="absolute right-[10%] top-16 h-64 w-64 animate-pulseSlow rounded-full bg-cyan-400/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="max-w-[34rem]"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs uppercase tracking-[0.32em] text-cyan-100">
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.8)]" />
            Available for opportunities
          </div>

          <h1 className="max-w-[7ch] font-display text-[3.3rem] font-bold leading-[0.9] tracking-[-0.055em] text-white md:text-[5rem] xl:text-[5.7rem]">
            <span className="block">{portfolioData.name}</span>
          </h1>

          <div className="mt-7 max-w-xl rounded-[1.6rem] border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl">
            <p className="text-[11px] uppercase tracking-[0.3em] text-cyan-100/65">Positioning</p>
            <p className="mt-2 font-display text-2xl font-semibold leading-tight text-white md:text-[2rem]">
              <span className="bg-gradient-to-r from-fuchsia-400 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
                Quality-Driven
              </span>{' '}
              <span className="text-white/92">Full Stack Engineer</span>
            </p>
          </div>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
            {portfolioData.tagline}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 md:text-base">
            {portfolioData.heroBlurb}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#projects"
              className="group inline-flex min-w-[210px] items-center justify-between gap-4 rounded-[1.1rem] border border-white/10 bg-white px-5 py-4 text-left text-sm font-semibold text-slate-950 shadow-[0_18px_40px_rgba(255,255,255,0.1)] transition duration-300 hover:translate-y-[-2px] hover:shadow-[0_24px_50px_rgba(255,255,255,0.16)]"
            >
              <span>
                <span className="block text-[10px] uppercase tracking-[0.24em] text-slate-500">Explore</span>
                <span className="mt-1 block text-[1rem]">View Projects</span>
              </span>
              <span className="rounded-full bg-slate-950 p-2 text-white transition group-hover:translate-x-1">
                <FiArrowRight />
              </span>
            </a>
            <a
              href={portfolioData.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-w-[210px] items-center justify-between gap-4 rounded-[1.1rem] border border-cyan-300/15 bg-gradient-to-br from-white/8 to-cyan-300/5 px-5 py-4 text-left text-sm font-semibold text-white shadow-[0_18px_40px_rgba(34,211,238,0.08)] backdrop-blur-xl transition duration-300 hover:translate-y-[-2px] hover:border-cyan-300/30 hover:from-white/10 hover:to-cyan-300/10"
            >
              <span>
                <span className="block text-[10px] uppercase tracking-[0.24em] text-cyan-100/60">Resume</span>
                <span className="mt-1 block text-[1rem]">Open Tester CV</span>
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 p-2 text-cyan-100 transition group-hover:translate-y-[1px]">
                <FiDownload />
              </span>
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-300">
            <a className="inline-flex items-center gap-2 hover:text-white" href={portfolioData.github} target="_blank" rel="noreferrer">
              <FiGithub />
              GitHub
            </a>
            <a className="inline-flex items-center gap-2 hover:text-white" href={portfolioData.linkedin} target="_blank" rel="noreferrer">
              <FiLinkedin />
              LinkedIn
            </a>
            <span className="inline-flex items-center gap-2">
              <FiMapPin />
              {portfolioData.location}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative mx-auto flex w-full max-w-xl items-center justify-center"
        >
          <div className="absolute inset-[-10%] rounded-[2.5rem] bg-gradient-to-r from-fuchsia-500/30 via-violet-500/20 to-cyan-400/25 blur-3xl" />
          <div className="relative grid w-full gap-5 rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-neon backdrop-blur-2xl">
            <div className="relative h-[360px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#050816]">
              <Suspense
                fallback={
                  <div className="relative h-full overflow-hidden bg-[linear-gradient(180deg,_rgba(6,10,28,0.96),_rgba(5,8,22,1))]">
                    <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:36px_36px]" />
                    <div className="absolute -left-10 top-10 h-56 w-56 rounded-full bg-fuchsia-500/20 blur-3xl" />
                    <div className="absolute -right-8 bottom-8 h-56 w-56 rounded-full bg-cyan-400/15 blur-3xl" />
                    <div className="absolute left-1/2 top-[46%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 animate-pulseSlow rounded-full bg-gradient-to-br from-fuchsia-400/35 via-violet-500/20 to-cyan-300/35 blur-xl" />
                    <div className="absolute left-1/2 top-[46%] h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-white/5 backdrop-blur-md" />
                    <div className="absolute left-8 top-8 rounded-full border border-white/10 bg-slate-950/70 px-4 py-2 text-[10px] uppercase tracking-[0.32em] text-cyan-100/70 backdrop-blur-xl">
                      Quality Signal Map
                    </div>
                    <div className="absolute left-10 top-24 h-20 w-28 rounded-[1.2rem] border border-white/10 bg-slate-950/55 backdrop-blur-xl" />
                    <div className="absolute right-10 top-24 h-24 w-32 rounded-[1.2rem] border border-white/10 bg-slate-950/50 backdrop-blur-xl" />
                    <div className="absolute bottom-12 left-12 h-16 w-36 rounded-[1.2rem] border border-white/10 bg-slate-950/45 backdrop-blur-xl" />
                    <div className="absolute bottom-12 right-12 h-20 w-28 rounded-[1.2rem] border border-white/10 bg-slate-950/45 backdrop-blur-xl" />
                    <div className="absolute left-[26%] top-[38%] h-px w-24 bg-gradient-to-r from-cyan-300/0 via-cyan-300/60 to-cyan-300/0" />
                    <div className="absolute right-[25%] top-[38%] h-px w-24 bg-gradient-to-r from-fuchsia-300/0 via-fuchsia-300/60 to-fuchsia-300/0" />
                    <div className="absolute bottom-[28%] left-[31%] h-px w-20 rotate-[32deg] bg-gradient-to-r from-cyan-300/0 via-cyan-300/50 to-cyan-300/0" />
                    <div className="absolute bottom-[28%] right-[31%] h-px w-20 rotate-[-32deg] bg-gradient-to-r from-fuchsia-300/0 via-fuchsia-300/50 to-fuchsia-300/0" />
                  </div>
                }
              >
                <HeroCanvasFallback>
                  <HeroCanvas />
                </HeroCanvasFallback>
              </Suspense>
              <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-slate-950/70 px-3 py-2 text-[10px] uppercase tracking-[0.3em] text-cyan-100">
                AI systems visual
              </div>
              <div className="absolute bottom-4 left-4 right-4 grid gap-3 sm:grid-cols-3">
                {['Quality-first delivery', 'Developer mindset', 'Testing intelligence'].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3 text-center text-[10px] uppercase tracking-[0.24em] text-cyan-100/70 backdrop-blur-xl">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {portfolioData.stats.map((item) => (
                <div key={item.label} className="rounded-[1.35rem] border border-white/10 bg-white/5 p-4">
                  <p className="font-display text-2xl font-bold text-white">{item.value}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.22em] text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

class HeroCanvasFallback extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="relative flex h-full items-center justify-center overflow-hidden bg-[radial-gradient(circle,_rgba(124,58,237,0.3),_transparent_55%)] p-6 text-center">
          <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:36px_36px]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(5,8,22,0.2),_rgba(5,8,22,0.95))]" />
          <div className="absolute h-56 w-56 animate-pulseSlow rounded-full border border-cyan-300/20 bg-gradient-to-br from-fuchsia-400/30 via-violet-500/20 to-cyan-300/30 blur-md" />
          <div className="absolute top-8 left-8 rounded-full border border-white/10 bg-slate-950/65 px-4 py-2 text-[10px] uppercase tracking-[0.32em] text-cyan-100/75">
            Quality Signal Map
          </div>
          <div className="absolute left-10 top-24 h-20 w-28 rounded-[1.2rem] border border-white/10 bg-slate-950/55 backdrop-blur-xl" />
          <div className="absolute right-10 top-24 h-24 w-32 rounded-[1.2rem] border border-white/10 bg-slate-950/50 backdrop-blur-xl" />
          <div className="absolute bottom-12 left-12 h-16 w-36 rounded-[1.2rem] border border-white/10 bg-slate-950/45 backdrop-blur-xl" />
          <div className="absolute bottom-12 right-12 h-20 w-28 rounded-[1.2rem] border border-white/10 bg-slate-950/45 backdrop-blur-xl" />
        </div>
      );
    }

    return this.props.children;
  }
}

function About() {
  return (
    <section id="about" className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div>
          <SectionTitle
            eyebrow="About"
            title="A hybrid profile built around quality, delivery, and system thinking."
            description={portfolioData.about}
          />
          <div className="mb-5 grid gap-4 md:grid-cols-3">
            {portfolioData.pillars.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <motion.div
                  key={pillar.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 p-5 shadow-glow"
                >
                  <div className="inline-flex rounded-2xl bg-gradient-to-br from-fuchsia-500/20 to-cyan-400/20 p-3 text-white">
                    <Icon />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{pillar.text}</p>
                </motion.div>
              );
            })}
          </div>
          <div className="grid gap-5">
            {portfolioData.highlights.map((item) => (
              <motion.div
                key={item}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 text-sm leading-7 text-slate-300 shadow-glow"
              >
                {item}
              </motion.div>
            ))}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="rounded-[1.75rem] border border-cyan-400/20 bg-cyan-400/10 p-5 text-sm leading-7 text-cyan-50"
            >
              {portfolioData.availability}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const duplicatedSkills = [...portfolioData.skills, ...portfolioData.skills];

  return (
    <section id="skills" className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Skills"
          title="Testing depth plus product engineering capability."
          description="This stack reflects both sides of how I work: validate deeply, then build with the same quality mindset."
        />

        <div className="mb-8 overflow-hidden rounded-full border border-white/10 bg-white/5 py-4">
          <div className="flex w-max gap-4 px-4 animate-marquee">
            {duplicatedSkills.map((skill, index) => (
              <div
                key={`${skill.name}-${index}`}
                className="rounded-full border border-white/10 bg-slate-950/70 px-5 py-2 text-sm text-slate-200 backdrop-blur-xl"
              >
                {skill.name}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {portfolioData.skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.04 }}
                whileHover={{ y: -6, rotateX: 4, rotateY: -4 }}
                className="rounded-[1.8rem] border border-white/10 bg-white/5 p-5 shadow-glow backdrop-blur-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-2xl bg-gradient-to-br from-fuchsia-500/20 to-cyan-400/20 p-3 text-xl text-white">
                    <Icon />
                  </div>
                  <span className="text-xs uppercase tracking-[0.28em] text-slate-400">{skill.group}</span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">{skill.name}</h3>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: 0.15 }}
                    className="h-full rounded-full bg-gradient-to-r from-fuchsia-400 via-violet-400 to-cyan-300"
                  />
                </div>
                <p className="mt-3 text-sm text-slate-300">{skill.level}% confidence</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Projects"
          title="Work across testing, automation, and full-stack delivery."
          description="The portfolio is intentionally balanced to show QA execution and development work as one unified engineering profile."
        />
        <div className="grid gap-6 xl:grid-cols-2">
          {portfolioData.projects.map((project, index) => (
            <motion.article
              key={project.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-glow"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-30 transition duration-500 group-hover:opacity-50`} />
              <div className="relative">
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/80">{project.type}</p>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-white">{project.title}</h3>
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/10 bg-white/5 p-3 text-slate-200 transition hover:bg-white/10"
                    >
                      <FiGithub />
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/10 bg-white/5 p-3 text-slate-200 transition hover:bg-white/10"
                    >
                      <FiExternalLink />
                    </a>
                  </div>
                </div>
                <p className="text-sm leading-7 text-slate-200">{project.blurb}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Experience"
          title="Experience across product quality and product delivery."
          description="This timeline brings QA execution, testing ownership, and development exposure into one narrative."
        />
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative space-y-6 before:absolute before:left-6 before:top-6 before:h-[calc(100%-3rem)] before:w-px before:bg-gradient-to-b before:from-cyan-300/60 before:to-fuchsia-400/20">
            {portfolioData.experience.map((item, index) => (
              <motion.div
                key={`${item.company}-${item.title}`}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.08 }}
                className="relative rounded-[1.8rem] border border-white/10 bg-white/5 p-6 pl-16 shadow-glow"
              >
                <span className="absolute left-[18px] top-8 h-4 w-4 rounded-full bg-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.9)]" />
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">{item.period}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-cyan-100/85">{item.company}</p>
                <p className="mt-4 text-sm leading-7 text-slate-300">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow"
          >
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/80">Education</p>
            <div className="mt-6 space-y-5">
              {portfolioData.education.map((item) => (
                <div key={item.title} className="rounded-[1.5rem] border border-white/10 bg-slate-950/55 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{item.period}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{item.institution}</p>
                  {item.score ? <p className="mt-2 text-sm text-cyan-100">{item.score}</p> : null}
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-[1.5rem] border border-fuchsia-400/20 bg-fuchsia-500/10 p-5">
              <p className="text-xs uppercase tracking-[0.28em] text-fuchsia-200/80">Certifications & Focus</p>
              <p className="mt-3 text-sm leading-7 text-slate-200">
                {portfolioData.certifications.join(' • ')}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Resume() {
  return (
    <section id="resume" className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="relative overflow-hidden rounded-[2.2rem] border border-white/10 bg-white/5 p-8 shadow-neon md:p-10"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500/20 via-transparent to-cyan-400/20" />
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/80">Resume</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-white md:text-4xl">
                Keep the portfolio unified and the resume focused.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
                This section now points only to your tester resume, while the website itself still presents your hybrid QA plus development identity.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={portfolioData.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950"
              >
                Open Resume
                <FiExternalLink />
              </a>
              <a
                href={portfolioData.resumeUrl}
                download
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white"
              >
                Download PDF
                <FiDownload />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);
  const apiBase = import.meta.env.VITE_API_URL || 'https://mohammed-tabrez-portfolio.onrender.com';

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: '', text: '' });

    try {
      const response = await fetch(`${apiBase}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || 'Unable to send message.');
      }

      setStatus({ type: 'success', text: 'Message sent successfully. I will get back to you soon.' });
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus({ type: 'error', text: error.message || 'Something went wrong.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="px-4 py-24 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/80">Contact</p>
          <h2 className="mt-4 font-display text-4xl font-bold text-white">Let&apos;s build something sharp together.</h2>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Reach out for internships, full-time roles, freelance work, or collaborations.
          </p>
          <div className="mt-8 space-y-4 text-sm text-slate-200">
            <a href={`mailto:${portfolioData.email}`} className="flex items-center gap-3 hover:text-white">
              <FiMail />
              {portfolioData.email}
            </a>
            <a href={`tel:${portfolioData.phone}`} className="flex items-center gap-3 hover:text-white">
              <FiPhone />
              {portfolioData.phone}
            </a>
            <a href={portfolioData.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white">
              <FiLinkedin />
              Connect on LinkedIn
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-neon backdrop-blur-xl"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="mb-3 block text-sm text-slate-200">Your name</span>
              <input
                type="text"
                required
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-cyan-300/60"
                placeholder="Enter your name"
              />
            </label>
            <label className="block">
              <span className="mb-3 block text-sm text-slate-200">Email address</span>
              <input
                type="email"
                required
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-cyan-300/60"
                placeholder="you@example.com"
              />
            </label>
          </div>
          <label className="mt-5 block">
            <span className="mb-3 block text-sm text-slate-200">Message</span>
            <textarea
              required
              rows="6"
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-cyan-300/60"
              placeholder="Tell me about your project, role, or idea."
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:translate-y-[-2px] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? 'Sending...' : 'Send Message'}
            <FiSend />
          </button>

          {status.text ? (
            <p
              className={`mt-4 rounded-2xl border px-4 py-3 text-sm ${
                status.type === 'success'
                  ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-100'
                  : 'border-rose-400/30 bg-rose-400/10 text-rose-100'
              }`}
            >
              {status.text}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-4 pb-10 pt-6 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/10 pt-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>Designed for a premium, futuristic portfolio presentation.</p>
        <p>Customize content later in `frontend/src/data/portfolioData.js`.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <div className="relative min-h-screen overflow-hidden bg-ink text-white">
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.18),_transparent_35%),radial-gradient(circle_at_80%_20%,_rgba(34,211,238,0.12),_transparent_30%),linear-gradient(180deg,_rgba(5,8,22,1)_0%,_rgba(3,7,18,1)_100%)]" />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Resume />
          <Contact />
        </main>
        <Footer />
      </div>
    </AppErrorBoundary>
  );
}
