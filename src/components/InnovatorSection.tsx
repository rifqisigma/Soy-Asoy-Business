import React from 'react';
import { siteContent } from '../content/siteContent';

export const InnovatorSection: React.FC = () => {
  return (
    <section
      id={siteContent.innovators.id}
      className="relative z-20 border-t border-ink/8 bg-[#FAF6EC] py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div data-gsap-reveal className="max-w-2xl">
          <p className="kicker-caps text-forest">
            {siteContent.innovators.kicker}
          </p>
          <h2 className="headline-tight mt-2 text-3xl text-ink sm:text-5xl">
            {siteContent.innovators.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-roasted-soy sm:text-base">
            {siteContent.innovators.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {siteContent.innovators.members.map((member) => (
            <article
              key={member.name}
              data-gsap-reveal
              className="group overflow-hidden rounded-3xl border border-ink/10 bg-soy-cream shadow-sm transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            >
              <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-soy-tan/25">
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.roleFull}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="kicker-caps absolute left-4 top-4 rounded-full bg-ink/88 px-3.5 py-1.5 text-soy-cream backdrop-blur-sm">
                  {member.role}
                </span>
              </div>

              <div className="p-6">
                <p className="text-xs font-bold tracking-wide text-leaf uppercase">
                  {member.roleFull}
                </p>
                <h3 className="font-display mt-1 text-2xl font-extrabold text-forest">
                  {member.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-roasted-soy">
                  {member.focus}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
