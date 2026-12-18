import { Link, useParams } from 'react-router-dom';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ContactSection } from '@/sections/home/ContactSection';
import { BuildTransform } from '@/sections/build/BuildTransform';
import { BuildGallery } from '@/sections/build/BuildGallery';
import { SynthMark } from '@/components/ui/SynthMark';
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

  return (
    <div className={`build-project-page build-project-page--${project.tone ?? 'dark'}`} style={{ '--accent': sub.accent }}>
      {/* the glass pill floats over the full-screen opening panel */}
      <SiteHeader logo={content.brand.logo} variant="overlay" />

      <main id="main">
        {/* opens on the project film; the drawing slides up over it */}
        <section className={`build-hero ${project.tone === 'light' ? 'build-hero--light' : ''}`.trim()} aria-label={project.name}>
          <div className="build-hero__copy">
            <Link className="build-hero__back" to="/build" aria-label="synth.build: all projects">
              <SynthMark name="build" className="build-hero__mark" />
            </Link>
            <h1 className="build-hero__title">{project.name}</h1>
            <dl className="build-hero__facts">
              {(project.facts ?? []).map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            {project.description && (
              <p className="build-hero__text">
                <span className="build-hero__text-label">Concept</span>
                {project.description}
              </p>
            )}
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
              meta={(project.facts ?? []).slice(0, 3).map((f) => f.value).join(' · ')}
            />
          )}
          {project.views?.length > 0 && <BuildGallery label="Project views" items={project.views} tone={project.tone} />}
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
