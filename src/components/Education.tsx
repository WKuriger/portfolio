import { FadeIn } from './FadeIn';
import { portfolio } from '../../portfolio.config';

function MortarboardIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
      <path d="M11.7 2.805a.75.75 0 0 1 .6 0A60.65 60.65 0 0 1 22.83 8.72a.75.75 0 0 1-.231 1.337 49.948 49.948 0 0 0-9.902 3.912l-.003.002c-.114.06-.227.119-.34.18a.75.75 0 0 1-.707 0A50.88 50.88 0 0 0 7.5 12.173v-.224c0-.131.067-.248.172-.311a54.615 54.615 0 0 1 4.653-2.52.75.75 0 0 0-.65-1.352 56.123 56.123 0 0 0-4.78 2.589 1.858 1.858 0 0 0-.859 1.228 49.803 49.803 0 0 0-4.634-1.527.75.75 0 0 1-.231-1.337A60.653 60.653 0 0 1 11.7 2.805Z" />
      <path d="M13.06 15.473a48.45 48.45 0 0 1 7.666-3.282c.134 1.414.22 2.843.255 4.284a.75.75 0 0 1-.46.71 47.87 47.87 0 0 1-8.105 2.64.75.75 0 0 1-.832-.558 47.88 47.88 0 0 1-1.24-4.5.75.75 0 0 1 .342-.83l2.374-1.394ZM4.878 14.73a47.64 47.64 0 0 0-1.26 4.5.75.75 0 0 0 .832.558 47.72 47.72 0 0 0 8.105-2.64.75.75 0 0 0 .46-.71 47.9 47.9 0 0 0-.13-2.004 48.627 48.627 0 0 1-7.648 2.443c.046-.528.1-1.054.163-1.577a.75.75 0 0 0-.522-.071Z" />
    </svg>
  );
}

function CertificateIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
      <path fillRule="evenodd" d="M4.5 3.75a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V6.75a3 3 0 0 0-3-3h-15Zm4.125 3a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Zm-3.873 8.703a4.126 4.126 0 0 1 7.746 0 .75.75 0 0 1-.351.92 7.47 7.47 0 0 1-3.522.877 7.47 7.47 0 0 1-3.522-.877.75.75 0 0 1-.351-.92ZM15 8.25a.75.75 0 0 0 0 1.5h3.75a.75.75 0 0 0 0-1.5H15ZM14.25 12a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 0 1.5H15a.75.75 0 0 1-.75-.75Zm.75 2.25a.75.75 0 0 0 0 1.5h3.75a.75.75 0 0 0 0-1.5H15Z" clipRule="evenodd" />
    </svg>
  );
}

export function Education() {
  const { education, certifications } = portfolio;

  return (
    <section id="education" className="bg-zinc-50 dark:bg-zinc-900/50">
      <div className="section">
        <FadeIn className="text-center mb-14">
          <p className="section-label">Background &amp; Credentials</p>
          <h2 className="section-heading">
            Education &amp; <span className="gradient-text">Certifications</span>
          </h2>
          <p className="section-sub mx-auto">
            The academic foundation and professional credentials behind the work.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-4xl mx-auto">

          {/* ── Education column ── */}
          <FadeIn>
            <div className="flex items-center gap-2 mb-5">
              <span className="text-indigo-500 dark:text-indigo-400">
                <MortarboardIcon />
              </span>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Education
              </h3>
            </div>

            <div className="flex flex-col gap-4">
              {education.map((edu) => (
                <div
                  key={edu.degree + edu.institution}
                  className="relative rounded-2xl border border-zinc-200 dark:border-zinc-700/60
                             bg-white dark:bg-zinc-800/50 p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-zinc-900 dark:text-zinc-100 leading-snug">
                        {edu.degree}
                      </p>
                      <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium mt-0.5">
                        {edu.field}
                      </p>
                    </div>
                    {edu.status === 'in-progress' && (
                      <span className="shrink-0 text-xs font-medium px-2.5 py-1 rounded-full
                                       bg-amber-100 text-amber-700 border border-amber-200
                                       dark:bg-amber-950/50 dark:text-amber-400 dark:border-amber-800">
                        In Progress
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                    {edu.institution}
                    {edu.year ? ` · ${edu.year}` : ''}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* ── Certifications column ── */}
          <FadeIn delay={120}>
            <div className="flex items-center gap-2 mb-5">
              <span className="text-violet-500 dark:text-violet-400">
                <CertificateIcon />
              </span>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Certifications
              </h3>
            </div>

            <div className="flex flex-col gap-4">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="relative rounded-2xl border border-zinc-200 dark:border-zinc-700/60
                             bg-white dark:bg-zinc-800/50 p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-semibold text-zinc-900 dark:text-zinc-100 leading-snug">
                      {cert.name}
                    </p>
                    {cert.status === 'in-progress' ? (
                      <span className="shrink-0 text-xs font-medium px-2.5 py-1 rounded-full
                                       bg-amber-100 text-amber-700 border border-amber-200
                                       dark:bg-amber-950/50 dark:text-amber-400 dark:border-amber-800">
                        In Progress
                      </span>
                    ) : (
                      <span className="shrink-0 text-xs font-medium px-2.5 py-1 rounded-full
                                       bg-emerald-100 text-emerald-700 border border-emerald-200
                                       dark:bg-emerald-950/50 dark:text-emerald-400 dark:border-emerald-800">
                        Completed
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                    {cert.issuer}
                    {cert.year ? ` · Target ${cert.year}` : ''}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
