/**
 * Light media protection: no right-click "Save image / video as", no dragging
 * images out to the desktop, no picture-in-picture or download button on videos.
 * (Screenshots can't be blocked; this only removes the easy ways to save.)
 */
const MEDIA = 'img, video, picture, canvas, svg image, [data-protect]';

export function protectMedia() {
  if (typeof document === 'undefined') return;

  const isMedia = (target) => target instanceof Element && target.closest(MEDIA);

  // right-click / long-press menu on any image or video
  document.addEventListener('contextmenu', (event) => {
    if (isMedia(event.target)) event.preventDefault();
  });

  // dragging an image out of the page
  document.addEventListener('dragstart', (event) => {
    if (isMedia(event.target)) event.preventDefault();
  });

  // videos: no download button, no picture-in-picture, no remote playback
  const lockVideo = (video) => {
    video.setAttribute('controlsList', 'nodownload noplaybackrate noremoteplayback');
    video.setAttribute('disablePictureInPicture', '');
    video.disablePictureInPicture = true;
  };
  document.querySelectorAll('video').forEach(lockVideo);
  new MutationObserver((records) => {
    records.forEach((record) =>
      record.addedNodes.forEach((node) => {
        if (!(node instanceof Element)) return;
        if (node.tagName === 'VIDEO') lockVideo(node);
        node.querySelectorAll?.('video').forEach(lockVideo);
      }),
    );
  }).observe(document.documentElement, { childList: true, subtree: true });
}
