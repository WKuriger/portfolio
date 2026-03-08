import { FadeIn } from './FadeIn';
import { portfolio } from '../../portfolio.config';

export function Accomplishments() {
  const { accomplishments } = portfolio;

  return (
    <section id="accomplishments" className="bg-zinc-50 dark:bg-zinc-900/50">
      <div className="section">
        <FadeIn className="text-center mb-14">
          <p className="section-label">Milestones</p>
          <h2 className="section-heading">
            Accomplishments &amp; <span className="gradient-text">Highlights</span>
          </h2>
          <p className="section-sub mx-auto">
            Key moments, launches, and recognitions from my journey so far.
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {accomplishments.map((item, i) => (
            <FadeIn key={i} delay={Math.min(i * 80, 480)}>
              <article className="card h-full flex flex-col gap-4 group">
                {/* Icon */}
                <div className="text-3xl leading-none">{item.icon}</div>

                {/* Date badge */}
                <span className="self-start text-xs font-semibold tracking-wide uppercase
                                  text-indigo-600 dark:text-indigo-400
                                  bg-indigo-50 dark:bg-indigo-950/50
                                  border border-indigo-200 dark:border-indigo-800
                                  px-2.5 py-1 rounded-full">
                  {item.date}
                </span>

                {/* Title */}
                <h3 className="font-bold text-zinc-900 dark:text-white text-lg leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed flex-1">
                  {item.description}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
