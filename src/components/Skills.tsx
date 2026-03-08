import { FadeIn } from './FadeIn';
import { portfolio } from '../../portfolio.config';

// Color map: category → badge colors (light / dark)
const categoryColors: Record<string, string> = {
  // Finance / business categories
  finance:    'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  accounting: 'bg-teal-100   text-teal-700   border-teal-200   dark:bg-teal-950/60   dark:text-teal-300   dark:border-teal-800',
  management: 'bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
  realestate: 'bg-amber-100  text-amber-700  border-amber-200  dark:bg-amber-950/60  dark:text-amber-300  dark:border-amber-800',
  ops:        'bg-blue-100   text-blue-700   border-blue-200   dark:bg-blue-950/60   dark:text-blue-300   dark:border-blue-800',
  tech:       'bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800',
  tools:      'bg-zinc-100   text-zinc-700   border-zinc-200   dark:bg-zinc-800/60   dark:text-zinc-300   dark:border-zinc-700',
  // Legacy / tech categories kept for flexibility
  language:  'bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800',
  frontend:  'bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
  backend:   'bg-blue-100   text-blue-700   border-blue-200   dark:bg-blue-950/60   dark:text-blue-300   dark:border-blue-800',
  database:  'bg-cyan-100   text-cyan-700   border-cyan-200   dark:bg-cyan-950/60   dark:text-cyan-300   dark:border-cyan-800',
  cloud:     'bg-sky-100    text-sky-700    border-sky-200    dark:bg-sky-950/60    dark:text-sky-300    dark:border-sky-800',
  devops:    'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800',
  design:    'bg-pink-100   text-pink-700   border-pink-200   dark:bg-pink-950/60   dark:text-pink-300   dark:border-pink-800',
};

const defaultColor =
  'bg-zinc-100 text-zinc-700 border-zinc-200 dark:bg-zinc-800/60 dark:text-zinc-300 dark:border-zinc-700';

export function Skills() {
  const { skills } = portfolio;

  return (
    <section id="skills">
      <div className="section">
        <FadeIn className="text-center mb-14">
          <p className="section-label">What I bring to the table</p>
          <h2 className="section-heading">
            Skills &amp; <span className="gradient-text">Expertise</span>
          </h2>
          <p className="section-sub mx-auto">
            A snapshot of the competencies I draw on to drive results across finance, operations, and business management.
          </p>
        </FadeIn>

        <div className="flex flex-wrap justify-center gap-3">
          {skills.map((skill, i) => {
            const colorClass = categoryColors[skill.category] ?? defaultColor;
            return (
              <FadeIn key={skill.name} delay={Math.min(i * 60, 500)}>
                <span
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium
                               border transition-all duration-200 hover:scale-105 hover:shadow-sm cursor-default
                               ${colorClass}`}
                >
                  {skill.name}
                </span>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
