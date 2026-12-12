import { Link } from 'react-router-dom';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SynthMark } from '@/components/ui/SynthMark';
import { ContactSection } from '@/sections/home/ContactSection';
import { useAsyncData } from '@/hooks/useAsyncData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { getSiteContent } from '@/services/contentService';
import '@/pages/SubBrandPage/SubBrandPage.css';
import './BuildPage.css';

const MIN_COLUMNS = 4; // empty slots read "In the studio" until there are this many projects
const pad = (n) => String(n).padStart(2, '0');
const cover = (p) => p.cover ?? p.views?.find((v) => /close-up-1/.test(v.image))?.image ?? p.views?.[0]?.image ?? p.poster;

/**
 * synth.build, start: one tall column per project, split by thin lines.
 * Hovering a column opens it across the whole row and folds the others away;
 * clicking opens the project. On phones the projects stack.
 */
export function BuildIndexPage() {
  const { data: content, status } = useAsyncData(getSiteContent);
  useDocumentTitle('synth.build');
  if (status !== 'success') return null;

  const sub = content.subBrands.build;
  const projects = sub.projects ?? [];
  const empty = Math.max(0, MIN_COLUMNS - projects.length);
  const columns = projects.length + empty;

  return (
    <div className="build-index" style={{ '--accent': sub.accent }}>
      <SiteHeader logo={content.brand.logo} />

      <main id="main">
        <section className="build-cols" aria-label="synth.build projects" style={{ '--cols': columns }}>
          <div className="build-cols__band">
            <div className="build-cols__intro">
              <SynthMark name="build" className="build-cols__mark" />
              <p className="build-cols__text">{sub.description}</p>
            </div>
            <div className="build-cols__head">
              <h1 className="build-cols__title">
                Spaces built
                <br />
                from research
              </h1>
              {projects[0] && (
                <Link className="build-cols__pill" to={`/build/${projects[0].slug}`}>
                  Explore project
                </Link>
              )}
            </div>
          </div>

          <ol className="build-cols__list">
            {projects.map((project, i) => (
              <li key={project.slug} className="build-col build-col--project">
                <Link className="build-col__link" to={`/build/${project.slug}`}>
                  <img className="build-col__img" src={cover(project)} alt="" />
                  <span className="build-col__top">{(project.facts ?? []).map((f) => f.value).join(' · ')}</span>
                  <span className="build-col__body">
                    <span className="build-col__num">{pad(i + 1)}</span>
                    <span className="build-col__label">{project.name}</span>
                  </span>
                  {project.description && <span className="build-col__more">{project.description}</span>}
                  <span className="build-col__go" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}

            {Array.from({ length: empty }, (_, k) => (
              <li key={`empty-${k}`} className="build-col build-col--empty" tabIndex={0} aria-label="Next project, in the studio">
                <span className="build-col__body">
                  <span className="build-col__num">{pad(projects.length + k + 1)}</span>
                  <span className="build-col__label">
                    In the
                    <br />
                    studio
                  </span>
                </span>
                <span className="build-col__more">Next project in progress. More soon.</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="sub-brand-page__footer">
          <div className="container">
            <ContactSection morseCode={content.morseCode} tone="light" {...content.contact} />
          </div>
        </div>
      </main>
    </div>
  );
}
