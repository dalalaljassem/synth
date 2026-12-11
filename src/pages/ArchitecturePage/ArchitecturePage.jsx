import { useEffect } from 'react';
import { ARCH } from '@/data/architecture';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import {
  ArchLoader, ArchNav, ArchWord, ArchHero, ArchPerception, ArchTunnel, ArchPhilosophy,
  ArchApproach, ArchPrinciples, ArchWorks, ArchServices, ArchProcess, ArchCompany,
  ArchContact, ArchLines, ArchInvert,
} from '@/sections/architecture';
import './ArchitecturePage.css';

/**
 * /architecture (test): a long, scroll-driven page for the architecture side
 * of synth.build. It ends on an exact copy of the first screen; reaching it
 * jumps back to the top without a visible cut, so the page loops.
 */
export function ArchitecturePage() {
  useDocumentTitle('Architecture');

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('arch-mode');
    let frame = 0;
    const check = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY >= max - 1) window.scrollTo({ top: 0, behavior: 'instant' });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      root.classList.remove('arch-mode');
    };
  }, []);

  return (
    <div className="arch">
      <ArchLoader {...ARCH.loader} />
      <ArchLines />

      <div className="arch__flow">
        <ArchWord word={ARCH.word} />
        <ArchNav items={ARCH.nav} />

        <main id="main">
          <ArchHero tagline={ARCH.tagline} statement={ARCH.statement} labels={ARCH.heroLabels} />

          <div id="philosophy">
            <ArchPerception words={ARCH.perception} cubeWords={ARCH.cubeWords} />
            <ArchTunnel />
            <ArchPhilosophy items={ARCH.philosophy} />
            <ArchApproach {...ARCH.approach} />
            <ArchPrinciples items={ARCH.principles} video={ARCH.principlesVideo} poster={ARCH.principlesPoster} />
          </div>

          <ArchWorks {...ARCH.works} />
          <ArchServices items={ARCH.services} />
          <ArchProcess {...ARCH.process} />
          <ArchCompany {...ARCH.company} />
          <ArchContact {...ARCH.contact} />
        </main>
      </div>

      {/* identical to the first screen: the loop lands here, then jumps to the top */}
      <div className="arch__loop" aria-hidden="true" inert="">
        <ArchWord word={ARCH.word} />
        <ArchNav items={ARCH.nav} live={false} />
        <ArchHero tagline={ARCH.tagline} statement={ARCH.statement} labels={ARCH.heroLabels} as="div" />
      </div>

      <ArchInvert />
    </div>
  );
}
