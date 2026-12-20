import { Link } from 'react-router-dom';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SynthMark } from '@/components/ui/SynthMark';
import { ArtDrawing } from '@/components/art';
import { ContactSection } from '@/sections/home/ContactSection';
import { useAsyncData } from '@/hooks/useAsyncData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { getSiteContent } from '@/services/contentService';
import '@/pages/SubBrandPage/SubBrandPage.css';
import './BuildPage.css';

const MIN_COLUMNS = 0; // set to 4 to bring back the "In the studio" slots until there are this many projects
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
    <div className="sub-brand-page sub-brand-page--build build-index" style={{ '--accent': sub.accent }}>
      <SiteHeader logo={content.brand.logo} tags={content.headerTags} variant="page" />

      <main id="main" className="sub-brand-page__main">
        {/* same header as synth.formed and synth.objects */}
        <div className="container sub-brand-page__intro">
          <nav className="sub-brand-page__breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li aria-current="page">{sub.name}</li>
            </ol>
          </nav>
          <section className="sub-brand-page__hero" aria-label={sub.name}>
            <div className="sub-brand-page__copy">
              <h1 className="sub-brand-page__title">
                <SynthMark name="build" className="sub-brand-page__logo" />
              </h1>
              <p className="sub-brand-page__description">{sub.description}</p>
              {content.highlights?.build && (
                <ul className="sub-brand-page__disciplines" aria-label="Disciplines">
                  {content.highlights.build.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              )}
              <p className="sub-brand-page__meta">
                ({pad(projects.length)}) Project{projects.length === 1 ? '' : 's'}
              </p>
            </div>
            <div className="sub-brand-page__art">
              <ArtDrawing name="build" label="synth.build illustration" className="sub-brand-page__art-img" />
            </div>
          </section>
        </div>

        <section className="build-cols" aria-label="synth.build projects" style={{ '--cols': columns }}>

          <ol className="build-cols__list">
            {projects.map((project, i) => (
              <li key={project.slug} className="build-col build-col--project">
                <Link className="build-col__link" to={`/build/${project.slug}`}>
                  <img className="build-col__img" src={cover(project)} alt="" />
                  <span className="build-col__top">{(project.facts ?? []).slice(0, 2).map((f) => f.value).join(' · ')}</span>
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
