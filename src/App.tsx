import { motion } from 'framer-motion'
import {
  Database,
  Cloud,
  Terminal,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Award,
  Users,
  GraduationCap,
  Code2,
  Layers,
  Workflow,
  ChevronDown,
  Sparkles
} from 'lucide-react'

// LinkedIn SVG component (lucide-react uses different naming)
const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

// Data
const skills = {
  languages: ['Python', 'PySpark', 'Java', 'SQL', 'Shell Scripting'],
  cloud: ['AWS', 'Google Cloud Platform', 'Terraform', 'CI/CD'],
  dataEngineering: ['IICS/IDMC', 'Informatica PowerCenter', 'Data Warehousing', 'Data Lakes'],
  databases: ['MySQL', 'PostgreSQL', 'Amazon S3', 'AutoSys'],
  genai: ['Claude (LLM)', 'Code Optimization', 'Delivery Acceleration'],
  methodologies: ['Agile/Scrum', 'Root Cause Analysis', 'Team Leadership', 'Project Management']
}

const experience = [
  {
    title: 'Senior Data Engineer',
    company: 'Multiplier AI',
    client: 'ZeroToOne AI',
    period: 'Aug 2024 - Present',
    highlights: [
      'Designed and deployed end-to-end data engineering pipelines on AWS handling multi-million record datasets daily',
      'Audited and refactored legacy data workflows, improving query efficiency and reducing infrastructure costs',
      'Integrated Claude (Anthropic LLM) into development lifecycle to optimize code and accelerate sprint delivery',
      'Leveraged Terraform for Infrastructure as Code (IaC) across environments'
    ]
  },
  {
    title: 'Associate Analyst Development',
    company: 'Sun Life Global Solutions',
    period: 'July 2022 - August 2024',
    projects: [
      {
        name: 'Trillium Replacement - Data and Analytics',
        description: 'Migrated legacy Trillium systems to IICS and PySpark for compliance modules. Designed data quality solutions for fraud detection and deduplication algorithms.'
      },
      {
        name: 'XML QC Submission',
        description: 'Led team of 2 to build global remittance data pipeline, transitioning CSV to automated XML streams using PySpark with REST/SOAP APIs.'
      },
      {
        name: 'Data Mart',
        description: 'Developed centralized data repository consolidating HR, Finance, and Business Admin metrics, reducing manual efforts by 70%.'
      },
      {
        name: 'FX Rates Replacement',
        description: 'Architected ETL pipelines for financial conversion rates from SAP to SQL servers with SharePoint API integrations.'
      }
    ],
    highlights: [
      'Productionized 20+ automated taskflows using AutoSys and Bitbucket CI/CD',
      'Mentored 4 junior engineers to deliver 35+ high-performing data taskflows'
    ]
  }
]

const awards = [
  { title: '2x Client Appreciation Awards', org: 'Sun Life Global Solutions' },
  { title: "1x Owner's Mindset Award", org: 'Sun Life Global Solutions' },
  { title: 'Certification in Python and Data Science', org: '' },
  { title: 'Certification in Linux Scripting', org: '' }
]

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4 backdrop-blur-md bg-[#0a0a0f]/80 border-b border-white/5"
      >
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <span className="font-mono text-sm text-cyan-400">&lt;GK /&gt;</span>
          <div className="flex gap-8">
            {['About', 'Skills', 'Experience', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-slate-400 hover:text-white transition-colors duration-200 uppercase tracking-wider"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center relative px-6 pt-20">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-500/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="font-mono text-cyan-400 text-sm">Hello World, I'm</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-6xl md:text-8xl font-bold mb-4"
          >
            <span className="gradient-text">Gaurav Kumar</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-3xl md:text-5xl font-semibold text-slate-300 mb-8"
          >
            Senior Data Engineer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mb-12 leading-relaxed"
          >
            Results-driven engineer with <span className="text-white font-medium">4+ years</span> of experience designing,
            optimizing, and scaling <span className="text-cyan-400">production-grade data pipelines</span>.
            Expert in cloud architectures and transforming complex data into high-performance systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-cyan-600 rounded-full font-medium text-white overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/25"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Get In Touch
              </span>
            </a>
            <a
              href="https://linkedin.com/in/gaurav-kumar"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-slate-700 rounded-full font-medium text-slate-300 hover:bg-white/5 hover:border-slate-500 transition-all duration-300 flex items-center gap-2"
            >
              <LinkedInIcon className="w-5 h-5" />
              LinkedIn
            </a>
          </motion.div>

          {/* Tech stack preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-20 flex flex-wrap gap-3"
          >
            {['AWS', 'GCP', 'PySpark', 'Python', 'Terraform', 'SQL'].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-slate-400 font-mono"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-6 h-6 text-slate-500" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-12">
              <span className="font-mono text-cyan-400">01.</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">About Me</h2>
              <div className="flex-1 h-px bg-slate-800 ml-4" />
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12">
              <motion.div variants={fadeInUp} className="space-y-6">
                <p className="text-slate-400 text-lg leading-relaxed">
                  I'm a passionate data engineer who loves turning raw data into actionable insights.
                  With expertise in <span className="text-white">cloud architectures (AWS, GCP)</span>,
                  big data processing, and cost-effective ETL/ELT solutions, I help organizations
                  unlock the true potential of their data.
                </p>
                <p className="text-slate-400 text-lg leading-relaxed">
                  Currently at <span className="text-cyan-400">Multiplier AI</span>, I'm designing
                  robust data pipelines handling millions of records daily, while integrating
                  <span className="text-indigo-400"> GenAI tools</span> to accelerate software delivery.
                </p>
                <p className="text-slate-400 text-lg leading-relaxed">
                  Beyond coding, I'm passionate about mentoring the next generation of engineers.
                  I've created comprehensive training programs and guided junior developers through
                  complex enterprise data concepts.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-4xl font-bold gradient-text mb-2">4+</div>
                    <div className="text-slate-400">Years Experience</div>
                  </div>
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-4xl font-bold gradient-text mb-2">35+</div>
                    <div className="text-slate-400">Data Taskflows</div>
                  </div>
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-4xl font-bold gradient-text mb-2">70%</div>
                    <div className="text-slate-400">Efficiency Gain</div>
                  </div>
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-4xl font-bold gradient-text mb-2">3x</div>
                    <div className="text-slate-400">Awards Won</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-16">
              <span className="font-mono text-cyan-400">02.</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Technical Skills</h2>
              <div className="flex-1 h-px bg-slate-800 ml-4" />
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <SkillCard
                icon={<Code2 className="w-6 h-6" />}
                title="Core Languages"
                skills={skills.languages}
                delay={0}
              />
              <SkillCard
                icon={<Cloud className="w-6 h-6" />}
                title="Cloud & DevOps"
                skills={skills.cloud}
                delay={0.1}
              />
              <SkillCard
                icon={<Workflow className="w-6 h-6" />}
                title="Data Engineering & ETL"
                skills={skills.dataEngineering}
                delay={0.2}
              />
              <SkillCard
                icon={<Database className="w-6 h-6" />}
                title="Databases & Schedulers"
                skills={skills.databases}
                delay={0.3}
              />
              <SkillCard
                icon={<Sparkles className="w-6 h-6" />}
                title="GenAI Integration"
                skills={skills.genai}
                delay={0.4}
              />
              <SkillCard
                icon={<Users className="w-6 h-6" />}
                title="Methodologies"
                skills={skills.methodologies}
                delay={0.5}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-16">
              <span className="font-mono text-cyan-400">03.</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Experience</h2>
              <div className="flex-1 h-px bg-slate-800 ml-4" />
            </motion.div>

            <div className="space-y-12">
              {experience.map((exp, index) => (
                <ExperienceCard key={index} {...exp} index={index} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-32 px-6 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-16">
              <span className="font-mono text-cyan-400">04.</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Awards & Certifications</h2>
              <div className="flex-1 h-px bg-slate-800 ml-4" />
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {awards.map((award, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{award.title}</h3>
                      {award.org && <p className="text-slate-400 text-sm">{award.org}</p>}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-16">
              <span className="font-mono text-cyan-400">05.</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Education</h2>
              <div className="flex-1 h-px bg-slate-800 ml-4" />
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10"
            >
              <div className="flex items-start gap-6">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 text-indigo-400">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    B.Tech in Computer Science and Engineering
                  </h3>
                  <p className="text-cyan-400 font-medium mb-1">ABES Institute Of Technology</p>
                  <p className="text-slate-400">2018 - 2022</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.span variants={fadeInUp} className="font-mono text-cyan-400 block mb-4">
              06. What's Next?
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-bold text-white mb-6">
              Get In Touch
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-slate-400 text-lg mb-12 max-w-xl mx-auto">
              I'm currently open to new opportunities. Whether you have a question or just want to say hi,
              my inbox is always open!
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-6 mb-12">
              <a
                href="mailto:dhimangaurav2050@gmail.com"
                className="flex items-center gap-3 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300"
              >
                <Mail className="w-5 h-5 text-cyan-400" />
                dhimangaurav2050@gmail.com
              </a>
              <a
                href="tel:+919013253907"
                className="flex items-center gap-3 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300"
              >
                <Phone className="w-5 h-5 text-cyan-400" />
                +91 9013253907
              </a>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex justify-center gap-3">
              <span className="flex items-center gap-2 text-slate-500">
                <MapPin className="w-4 h-4" />
                Ghaziabad, Uttar Pradesh, India
              </span>
            </motion.div>

            <motion.a
              variants={fadeInUp}
              href="https://linkedin.com/in/gaurav-kumar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 px-10 py-4 bg-gradient-to-r from-indigo-600 to-cyan-600 rounded-full font-medium text-white hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300"
            >
              <LinkedInIcon className="w-5 h-5" />
              Connect on LinkedIn
              <ExternalLink className="w-4 h-4" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            Designed & Built by Gaurav Kumar
          </p>
          <p className="text-slate-500 text-sm font-mono">
            &copy; {new Date().getFullYear()} All rights reserved
          </p>
        </div>
      </footer>
    </div>
  )
}

// Skill Card Component
function SkillCard({ icon, title, skills, delay }: { icon: React.ReactNode; title: string; skills: string[]; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-indigo-500/30 transition-all duration-300 group"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 text-cyan-400 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="font-semibold text-white">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 text-sm bg-white/5 border border-white/10 rounded-full text-slate-400 font-mono"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

// Experience Card Component
function ExperienceCard({ title, company, client, period, highlights, projects, index }: {
  title: string;
  company: string;
  client?: string;
  period: string;
  highlights?: string[];
  projects?: { name: string; description: string }[];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="relative pl-8 border-l-2 border-indigo-500/30"
    >
      <div className="absolute left-0 top-0 w-4 h-4 -translate-x-[9px] rounded-full bg-indigo-500 ring-4 ring-[#0a0a0f]" />

      <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            <p className="text-cyan-400 font-medium">
              {company}
              {client && <span className="text-slate-400"> (Client: {client})</span>}
            </p>
          </div>
          <span className="px-4 py-1 bg-indigo-500/10 border border-indigo-500/30 rounded-full text-sm text-indigo-300 font-mono">
            {period}
          </span>
        </div>

        {highlights && (
          <ul className="space-y-3 mb-4">
            {highlights.map((highlight, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-400">
                <Terminal className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        {projects && (
          <div className="space-y-4 mt-6">
            <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              Key Projects
            </h4>
            <div className="grid gap-3">
              {projects.map((project, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <h5 className="font-medium text-white mb-1">{project.name}</h5>
                  <p className="text-sm text-slate-400">{project.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default App
