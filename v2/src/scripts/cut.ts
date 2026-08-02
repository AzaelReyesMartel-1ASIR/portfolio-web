export function initCut(): void {
  const cutElements: NodeListOf<HTMLElement> = document.querySelectorAll(".cut-section");
  if (cutElements.length === 0) return;

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("cut-in");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  cutElements.forEach((el) => observer.observe(el));
}
