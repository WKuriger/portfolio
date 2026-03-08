import { FadeIn } from './FadeIn';
import { portfolio } from '../../portfolio.config';

const statusColors: Record<string, string> = {
  'In Progress': 'bg-green-100  text-green-700  border-green-200  dark:bg-green-950/50  dark:text-green-400  dark:border-green-800',
  'Early Stage': 'bg-amber-100  text-amber-700  border-amber-200  dark:bg-amber-950/50  dark:text-amber-400  dark:border-amber-800',
  'Beta':        'bg-blue-100   text-blue-700   border-blue-200   dark:bg-blue-950/50   dark:text-blue-400   dark:border-blue-800',
  'Launched':    'bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-400 dark:border-indigo-800',
  'Paused':      'bg-zinc-100   text-zinc-600   border-zinc-200   dark:bg-zinc-800/50   dark:text-zinc-400   dark:border-zinc-700',
};

const defaultStatus =
  'bg-zinc-100 text-zinc-600 border-zinc-200 dark:bg-zinc-800/50 dark:text-zinc-400 dark:border-zinc-700';

export function WorkingOn() {
  const { currentProjects } = portfolio;

  return (
    <section id="projects">
      <div className="section">
        <FadeIn className="text-center mb-14">
          <p className="section-label">What&apos;s next</p>
          <h2 className="section-heading">
            Currently <span className="gradient-text">Working On</span>
          </h2>
          <p className="section-sub mx-auto">
            Active projects I&apos;m building right now — some public, some still cooking.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentProjects.map((project, i) => (
            <FadeIn key={i} delay={i * 100}>
              <article className="card h-full flex flex-col gap-5 group">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  {/* Animated indicator */}
                  <div className="mt-1 flex-shrink-0 w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
                  <span className={`text-xs font-semibold tracking-wide uppercase border px-2.5 py-1 rounded-full ${statusColors[project.status] ?? defaultStatus}`}>
                    {project.status}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-bold text-zinc-900 dark:text-white text-xl leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Link */}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start inline-flex items-center gap-1.5 text-sm font-semibold
                               text-indigo-600 dark:text-indigo-400
                               hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                  >
                    View project
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                      <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
                    </svg>
                  </a>
                )}
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
