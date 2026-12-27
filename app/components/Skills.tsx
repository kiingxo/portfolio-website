'use client'

import { motion } from 'framer-motion'
import { Code, Brain, Server, Smartphone, Cloud } from 'lucide-react'

export default function Skills() {
  // Mirrors Technical Skills from Israel_Soyombo_CV.html exactly (no extras).
  const skillCategories = [
    {
      title: 'Languages',
      icon: Code,
      color: 'text-blue-400',
      items: ['Go', 'Java', 'Python', 'TypeScript', 'JavaScript', 'Dart', 'SQL'],
    },
    {
      title: 'Backend & systems',
      icon: Server,
      color: 'text-green-400',
      items: [
        'Java/Spring Boot',
        'Microservices',
        'Concurrent and event-driven services',
        'Multi-tenant architecture',
        'REST',
        'WebSockets',
        'NestJS',
        'Payment integration',
        'API contract design',
        'Schedulers',
        'PostgreSQL',
        'SQLite',
      ],
    },
    {
      title: 'AI & ML',
      icon: Brain,
      color: 'text-violet-400',
      items: [
        'Machine Learning',
        'Computer Vision',
        'Image Detection',
        'Data Visualization',
        'Medical Imaging (tumor detection, X-ray, CT, MRI)',
        'NLP',
        'LoRA/QLoRA fine-tuning',
        'Reinforcement Learning',
        'Multi-Agent Orchestration',
        'RAG',
        'LLM Evaluation',
        'Hugging Face',
        'OpenAI APIs',
        'LangChain',
      ],
    },
    {
      title: 'Web & Mobile Applications',
      icon: Smartphone,
      color: 'text-cyan-400',
      items: [
        'React',
        'Next.js',
        'Angular',
        'TypeScript',
        'HTML5/CSS3',
        'Tailwind CSS',
        'Flutter (mobile and web)',
        'Chrome extensions',
        'Real-time live views',
        'Voice/video call integration',
      ],
    },
    {
      title: 'Cloud & DevOps',
      icon: Cloud,
      color: 'text-amber-400',
      items: [
        'Docker',
        'CI/CD',
        'GitLab CI',
        'Git',
        'Linux',
        'Azure',
        'Monitoring',
        'Step-level logging and tracing',
        'On-call incident response',
      ],
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto px-4 sm:px-6"
    >
      <div className="terminal-window">
        <div className="terminal-header">
          <div className="terminal-dot bg-terminal-error"></div>
          <div className="terminal-dot bg-terminal-warning"></div>
          <div className="terminal-dot bg-terminal-accent"></div>
          <span className="text-terminal-text text-xs sm:text-sm ml-2">
            soyombo@portfolio:~$ cat skills.txt
          </span>
        </div>

        <div className="terminal-content p-4 sm:p-6">
          <div className="command-line mb-4 sm:mb-6">
            <span className="text-terminal-accent">$</span> ./skills_analyzer.sh
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {skillCategories.map((category, index) => {
              const Icon = category.icon
              return (
                <motion.div
                  key={category.title}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.08 }}
                  className="surface-panel p-4 sm:p-5"
                >
                  <div className="flex items-center space-x-2 sm:space-x-3 mb-3 sm:mb-4">
                    <Icon className={`${category.color} w-5 h-5`} />
                    <h2 className="text-lg sm:text-xl font-semibold text-terminal-accent">
                      {category.title}
                    </h2>
                  </div>
                  <div className="flex flex-wrap">
                    {category.items.map((skill) => (
                      <span key={skill} className="skill-tag text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 sm:mt-8 surface-panel p-4 sm:p-6"
          >
            <div className="command-line mb-3 sm:mb-4">
              <span className="text-terminal-accent">$</span> ./skills_summary.sh
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-terminal-accent mb-1 sm:mb-2">
                  5
                </div>
                <div className="text-terminal-secondary text-xs sm:text-sm">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-terminal-accent mb-1 sm:mb-2">
                  7
                </div>
                <div className="text-terminal-secondary text-xs sm:text-sm">Core Languages</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-terminal-accent mb-1 sm:mb-2">
                  2
                </div>
                <div className="text-terminal-secondary text-xs sm:text-sm">Degrees</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-terminal-accent mb-1 sm:mb-2">
                  4
                </div>
                <div className="text-terminal-secondary text-xs sm:text-sm">
                  Domains (Backend · Web · Mobile · AI)
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
