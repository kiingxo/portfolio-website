// Mirrors Technical Skills from Israel_Soyombo_CV.html exactly (no extras).
const skillCategories = [
  {
    title: 'Languages',
    items: ['Go', 'Java', 'Python', 'TypeScript', 'JavaScript', 'Dart', 'SQL'],
  },
  {
    title: 'Backend & systems',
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
    title: 'Web & mobile applications',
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

export default function Skills() {
  return (
    <div>
      <h2 className="section-title">Skills</h2>
      <dl>
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="grid gap-x-8 gap-y-1.5 border-b border-line py-5 md:grid-cols-[170px_minmax(0,1fr)]"
          >
            <dt className="meta md:pt-0.5">{category.title}</dt>
            <dd className="text-[15px] leading-relaxed">
              <ul>
                {category.items.map((item, index) => (
                  <li key={item} className="inline">
                    {item}
                    {index < category.items.length - 1 && (
                      <span aria-hidden="true" className="text-muted/70">
                        {'\u00A0\u00A0·\u00A0 '}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
