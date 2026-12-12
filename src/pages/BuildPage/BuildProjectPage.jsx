import { Link, useParams } from 'react-router-dom';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ContactSection } from '@/sections/home/ContactSection';
import { BuildTransform } from '@/sections/build/BuildTransform';
import { ArchWorks } from '@/sections/architecture/ArchWorks';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { useAsyncData } from '@/hooks/useAsyncData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { getSiteContent } from '@/services/contentService';
import '@/pages/SubBrandPage/SubBrandPage.css';
import './BuildPage.css';

/**
 * One synth.build project: opens on the project film, then the section
 * drawing slides over it and turns into the render as you scroll through
 * the four principles, and ends
 * on all of the project's images.
 */
export function BuildProjectPage() {
  const { slug } = useParams();
  const { data: content, status } = useAsyncData(getSiteContent);
  const sub = content?.subBrands?.build;
  const projects = sub?.projects ?? [];
  const project = projects.find((p) => p.slug === slug);
  useDocumentTitle(project ? `${project.name} — synth.build` : null);

  if (status !== 'success') return null;
  if (!project) return <NotFoundPage />;

  const gallery = (project.views ?? []).map((v) => ({ title: `${project.name} — ${v.label}`, image: v.image }));

  return (
    <div className="build-project-page" style={{ '--accent': sub.accent }}>
      <SiteHeader logo={content.brand.logo} />

      <main id="main">
        {/* opens on the project film; the drawing slides up over it */}
        <section className="build-hero" aria-label={project.name}>
          <div className="build-hero__copy">
            <Link className="build-hero__back" to="/build">
              ← synth.build
            </Link>
            <h1 className="build-hero__title">{project.name}</h1>
            {project.description && <p className="build-hero__text">{project.description}</p>}
            <dl className="build-hero__facts">
              {(project.facts ?? []).map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {project.video && (
            <video className="build-hero__video" src={project.video} poster={project.poster} autoPlay muted loop playsInline aria-hidden="true" />
          )}
        </section>

        <div className="build-arch">
          {project.section && project.principles?.length > 0 && (
            <BuildTransform
              items={project.principles}
              {...project.section}
              title={`${project.name} — ${project.section.title}`}
              meta={(project.facts ?? []).map((f) => f.value).join(' · ')}
            />
          )}
          {gallery.length > 0 && <ArchWorks label="Project Views" items={gallery} initial={gallery.length} />}
        </div>

        <div className="sub-brand-page__footer">
          <div className="container">
            <ContactSection morseCode={content.morseCode} tone="light" {...content.contact} />
          </div>
        </div>
      </main>
    </div>
  );
}
