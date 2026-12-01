import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Maximize2 } from "lucide-react";
import CircularCarousel from "./CircularCarousel";
import { projectGalleryImages } from "../constants";

const ProjectGallery = () => {
  const carouselWrapRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomState, setZoomState] = useState(null);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("dark")
      : true
  );

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setIsDark(root.classList.contains("dark"));
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const openZoom = useCallback((index) => {
    const rect = carouselWrapRef.current?.getBoundingClientRect();
    let origin = { x: 0, y: 0, scale: 0.3 };

    if (rect && typeof window !== "undefined") {
      const zoomedWidth = Math.min(window.innerWidth * 0.84, 1040);
      const scale = Math.min(0.55, Math.max(0.22, 300 / zoomedWidth));
      origin = {
        x: rect.left + rect.width / 2 - window.innerWidth / 2,
        y: rect.top + rect.height / 2 - window.innerHeight / 2,
        scale,
      };
    }

    setZoomState({ index, origin });
  }, []);

  const closeZoom = useCallback(() => {
    setZoomState(null);
  }, []);

  useEffect(() => {
    if (zoomState === null) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeZoom();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [zoomState, closeZoom]);

  const handleCardClick = (_item, index) => {
    // First click brings a side card into focus; clicking the already-focused card opens zoom view
    if (index === activeIndex) {
      openZoom(index);
    }
  };

  const currentItem =
    projectGalleryImages[activeIndex] || projectGalleryImages[0];
  const zoomedItem =
    zoomState !== null ? projectGalleryImages[zoomState.index] : null;

  return (
    <div className="mt-12">
      {/* Section Header */}
      <motion.div
        className="text-center mb-2"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <span className="inline-block bg-brand/10 text-brand-dark dark:text-brand-light border border-brand/25 rounded-full px-4 py-1 text-xs font-medium uppercase tracking-widest mb-3">
          Project Showcase
        </span>
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
          Site{" "}
          <span className="bg-gradient-to-r from-brand-dark to-brand dark:from-brand-glow dark:to-brand text-transparent bg-clip-text">
            Previews
          </span>
        </h3>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
          Click a card to focus, then click again to zoom in.
        </p>
      </motion.div>

      {/* 3D Circular Carousel Screen */}
      <div
        ref={carouselWrapRef}
        className="relative w-full h-[230px] sm:h-[260px] lg:h-[290px]"
      >
        <CircularCarousel
          items={projectGalleryImages}
          preset="cylinder"
          intro="sweep"
          cardWidth={300}
          aspectRatio={1917 / 906}
          speed={14}
          captions={false}
          gap={25}
          tilt={-5}
          curve={1}
          perspective={2500}
          autoplay={zoomState !== null ? "off" : "drift"}
          interval={3}
          direction="left"
          momentum={0.6}
          snap
          pauseOnHover
          focusOnClick
          draggable
          parallax={0.3}
          stretch={0.5}
          fadeColor={isDark ? "#0a0a0a" : "#fafaf9"}
          depthFade={0.55}
          innerShade={0.6}
          cornerRadius={12}
          onChange={setActiveIndex}
          onItemClick={handleCardClick}
        />
      </div>

      {/* Active project info strip */}
      {currentItem && (
        <div className="mt-1 flex flex-wrap items-center justify-center gap-3 text-center">
          <span className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
            {currentItem.title}
          </span>
          {currentItem.subtitle && (
            <span className="text-xs px-3 py-1 rounded-full border border-brand/25 bg-brand/10 text-brand-dark dark:text-brand-light">
              {currentItem.subtitle}
            </span>
          )}
          {currentItem.liveUrl && currentItem.liveUrl !== "#" && (
            <a
              href={currentItem.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-dark hover:text-brand dark:text-brand-light dark:hover:text-brand-glow transition-colors"
            >
              Visit <ExternalLink size={14} />
            </a>
          )}
        </div>
      )}

      {/* Direct Zoomed Image on Subtle Transparent White Blur Background */}
      <AnimatePresence>
        {zoomedItem && zoomState && (
          <motion.div
            key="project-zoom-overlay"
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-white/10 backdrop-blur-[6px] cursor-zoom-out"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={closeZoom}
            role="dialog"
            aria-modal="true"
            aria-label={zoomedItem.alt}
          >
            <motion.img
              src={zoomedItem.src}
              alt={zoomedItem.alt}
              initial={{
                opacity: 0.45,
                x: zoomState.origin.x,
                y: zoomState.origin.y,
                scale: zoomState.origin.scale,
              }}
              animate={{
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                x: zoomState.origin.x,
                y: zoomState.origin.y,
                scale: zoomState.origin.scale,
                transition: { duration: 0.28, ease: [0.4, 0, 0.2, 1] },
              }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[84vw] lg:max-w-[1040px] max-h-[78vh] w-auto h-auto rounded-2xl object-contain shadow-2xl select-none"
              draggable={false}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectGallery;
