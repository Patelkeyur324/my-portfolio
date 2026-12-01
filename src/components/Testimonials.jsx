import { useEffect, useRef, useState } from "react";
import { projects } from "../constants";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import ProjectGallery from "./ProjectGallery";

const AUTO_SPEED = 45; // px/s
const MOMENTUM = 0.6;
const DRAG_THRESHOLD = 6;
const SPRING = 34;
const DAMPING = 2 * Math.sqrt(SPRING);

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const Testimonials = ({ id }) => {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const firstCopyEndRef = useRef(null);
  const cardRefs = useRef([]);
  const [isDragging, setIsDragging] = useState(false);

  const stateRef = useRef({
    offset: 0,
    velocity: AUTO_SPEED,
    dir: 1,
    loopWidth: 0,
    target: null,
    hover: false,
    focus: false,
    drag: false,
    holdUntil: 0,
    press: null,
    suppressClick: false,
    last: 0,
  });

  const duplicatedProjects = [...projects, ...projects];

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return undefined;

    const prefersReducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const measure = () => {
      const secondStart = firstCopyEndRef.current;
      stateRef.current.loopWidth = secondStart
        ? secondStart.offsetLeft
        : track.scrollWidth / 2;
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(track);
    resizeObserver.observe(viewport);

    let rafId = 0;

    const applyTransform = () => {
      const s = stateRef.current;
      if (s.loopWidth > 0) {
        const wrapped = ((s.offset % s.loopWidth) + s.loopWidth) % s.loopWidth;
        const shift = wrapped - s.offset;
        if (shift !== 0) {
          s.offset = wrapped;
          if (s.target !== null) s.target += shift;
        }
      }
      track.style.transform = `translate3d(${-s.offset}px, 0, 0)`;
    };

    const tick = (now) => {
      const s = stateRef.current;
      const dt = s.last ? Math.min((now - s.last) / 1000, 0.05) : 0;
      s.last = now;

      if (!s.drag) {
        if (s.target !== null) {
          let remaining = dt;
          while (remaining > 0) {
            const h = Math.min(remaining, 1 / 240);
            const accel = SPRING * (s.target - s.offset) - DAMPING * s.velocity;
            s.velocity += accel * h;
            s.offset += s.velocity * h;
            remaining -= h;
          }
          if (Math.abs(s.target - s.offset) < 0.5 && Math.abs(s.velocity) < 2) {
            s.offset = s.target;
            s.velocity = 0;
            s.target = null;
          }
        } else {
          const paused =
            prefersReducedMotion || s.hover || s.focus || now < s.holdUntil;
          const cruise = paused ? 0 : AUTO_SPEED * s.dir;
          const tau = 0.18 + MOMENTUM * 1.5;
          s.velocity += (cruise - s.velocity) * (1 - Math.exp(-dt / tau));
          s.offset += s.velocity * dt;
        }
      }

      applyTransform();
      rafId = requestAnimationFrame(tick);
    };

    const onWheel = (event) => {
      const rawDelta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.shiftKey && Math.abs(event.deltaY) > 0
            ? event.deltaY
            : 0;
      if (!rawDelta) return;

      event.preventDefault();
      const s = stateRef.current;
      s.target = null;
      s.offset += rawDelta;
      s.velocity = clamp(rawDelta * 18, -2200, 2200);
      if (Math.abs(s.velocity) > 80) s.dir = Math.sign(s.velocity);
      s.holdUntil = performance.now() + 1400;
      applyTransform();
    };

    viewport.addEventListener("wheel", onWheel, { passive: false });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      viewport.removeEventListener("wheel", onWheel);
    };
  }, []);

  const handlePointerDown = (event) => {
    const s = stateRef.current;
    s.suppressClick = false;
    if (event.button !== 0) return;

    s.press = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      startOffset: s.offset,
      moved: false,
      origin: 0,
      samples: [{ time: performance.now(), offset: s.offset }],
    };
  };

  const handlePointerMove = (event) => {
    const s = stateRef.current;
    const press = s.press;
    if (!press || press.id !== event.pointerId) return;

    const delta = event.clientX - press.x;
    const cross = event.clientY - press.y;

    if (!press.moved) {
      if (Math.abs(delta) < DRAG_THRESHOLD) return;
      if (Math.abs(cross) > Math.abs(delta) * 1.2 && event.pointerType !== "mouse") {
        s.press = null;
        return;
      }
      press.moved = true;
      press.origin = delta;
      s.drag = true;
      s.target = null;
      s.velocity = 0;
      setIsDragging(true);
      try {
        viewportRef.current?.setPointerCapture(event.pointerId);
      } catch {
        // Ignore capture failure on detached elements
      }
    }

    s.offset = press.startOffset - (delta - press.origin);
    if (s.loopWidth > 0) {
      s.offset = ((s.offset % s.loopWidth) + s.loopWidth) % s.loopWidth;
    }
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${-s.offset}px, 0, 0)`;
    }

    const now = performance.now();
    press.samples.push({ time: now, offset: s.offset });
    while (press.samples.length > 2 && now - press.samples[0].time > 110) {
      press.samples.shift();
    }
  };

  const releasePointer = (event) => {
    const s = stateRef.current;
    const press = s.press;
    if (!press || press.id !== event.pointerId) return;

    s.press = null;
    if (!press.moved) return;

    s.drag = false;
    setIsDragging(false);
    s.suppressClick = true;

    const first = press.samples[0];
    const last = press.samples[press.samples.length - 1];
    const span = (last.time - first.time) / 1000;
    let deltaOffset = last.offset - first.offset;
    if (s.loopWidth > 0) {
      if (deltaOffset > s.loopWidth / 2) deltaOffset -= s.loopWidth;
      if (deltaOffset < -s.loopWidth / 2) deltaOffset += s.loopWidth;
    }

    const velocity = span > 0.008 ? clamp(deltaOffset / span, -2200, 2200) : 0;
    s.velocity = velocity;
    if (Math.abs(velocity) > 80) s.dir = Math.sign(velocity);
    s.holdUntil = performance.now() + 1200;

    if (viewportRef.current?.hasPointerCapture?.(event.pointerId)) {
      viewportRef.current.releasePointerCapture(event.pointerId);
    }
  };

  const handlePointerEnter = (event) => {
    if (event.pointerType !== "mouse") return;
    stateRef.current.hover = true;
  };

  const handlePointerLeave = (event) => {
    if (event.pointerType === "mouse") {
      stateRef.current.hover = false;
    }
  };

  const handleClickCapture = (event) => {
    if (stateRef.current.suppressClick) {
      stateRef.current.suppressClick = false;
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const focusCard = (index, event) => {
    if (event.target.closest("a")) return;
    const s = stateRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const cardEl = cardRefs.current[index];
    if (!viewport || !track || !cardEl || !s.loopWidth) return;

    const rawTarget =
      track.offsetLeft +
      cardEl.offsetLeft +
      cardEl.offsetWidth / 2 -
      viewport.clientWidth / 2;
    const wrappedTarget =
      ((rawTarget % s.loopWidth) + s.loopWidth) % s.loopWidth;
    let diff = wrappedTarget - s.offset;
    if (diff > s.loopWidth / 2) diff -= s.loopWidth;
    if (diff < -s.loopWidth / 2) diff += s.loopWidth;

    s.target = s.offset + diff;
    s.holdUntil = performance.now() + 2800;
  };

  return (
    <div id={id} className="mt-24">
      {/* Header */}
      <div className="text-center mb-12">
        <motion.span
          className="inline-block bg-brand/10 text-brand-dark dark:text-brand-light border border-brand/25 rounded-full px-4 py-1 text-sm font-medium uppercase tracking-widest mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Projects
        </motion.span>
        <div className="overflow-hidden">
          <motion.h2
            className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100"
            initial={{ x: -100 }}
            whileInView={{ x: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: false, amount: 0.5 }}
          >
            Things I've{" "}
            <span className="bg-gradient-to-r from-brand-dark to-brand dark:from-brand-glow dark:to-brand text-transparent bg-clip-text">
              built
            </span>
          </motion.h2>
        </div>
      </div>

      {/* Single-Row Auto-Sliding & Momentum-Interactive Project Cards */}
      <motion.div
        className="relative"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.15 }}
      >
        <div
          ref={viewportRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={releasePointer}
          onPointerCancel={releasePointer}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onClickCapture={handleClickCapture}
          onFocusCapture={() => {
            stateRef.current.focus = true;
          }}
          onBlurCapture={() => {
            stateRef.current.focus = false;
          }}
          style={{
            touchAction: "pan-y",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 3%, black 97%, transparent)",
            maskImage:
              "linear-gradient(to right, transparent, black 3%, black 97%, transparent)",
          }}
          className={`overflow-hidden py-4 px-2 select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          <div
            ref={trackRef}
            className="flex flex-nowrap items-stretch gap-6 w-max will-change-transform"
          >
            {duplicatedProjects.map((project, index) => (
              <div
                key={index}
                ref={(el) => {
                  cardRefs.current[index] = el;
                  if (index === projects.length) firstCopyEndRef.current = el;
                }}
                onClick={(event) => focusCard(index, event)}
                className={`group relative flex flex-col flex-shrink-0 w-[82vw] sm:w-[340px] lg:w-[360px] rounded-xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/20 ${
                  project.featured
                    ? "border-brand/40"
                    : "border-neutral-200 hover:border-brand/30 dark:border-neutral-800"
                } bg-white/80 dark:bg-neutral-900/50`}
              >
                {/* Featured badge */}
                {project.featured && (
                  <div className="absolute top-3 right-3 bg-brand/15 border border-brand/30 text-brand-dark dark:text-brand-light text-xs px-2 py-0.5 rounded-full font-medium">
                    Featured
                  </div>
                )}

                {/* Card body */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2 pr-16 dark:text-neutral-100">
                    {project.title}
                  </h3>
                  <p className="text-neutral-600 text-sm leading-relaxed flex-1 mb-5 dark:text-neutral-400">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-xs bg-neutral-100 text-neutral-600 px-2.5 py-1 rounded-md dark:bg-neutral-800 dark:text-neutral-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 mt-auto">
                    {project.livedemo && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        draggable={false}
                        className="flex items-center gap-1.5 text-sm text-brand-dark hover:text-brand dark:text-brand-light dark:hover:text-brand-glow transition-colors font-medium"
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      draggable={false}
                      className="flex items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-900 transition-colors font-medium dark:text-neutral-400 dark:hover:text-neutral-200"
                    >
                      <Github size={14} />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Project Site Previews Carousel */}
      <ProjectGallery />
    </div>
  );
};

export default Testimonials;
