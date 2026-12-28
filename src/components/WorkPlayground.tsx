/* =========================================================================
   Featured work playground.
   A faithful port of the work section from joshbutchersites.com: the same
   markup, the same drag / throw physics, the same look-inside modal — with
   Neymar Jr's real projects as the cards. Styles live in ../jwork.css,
   scoped under .jwork.
   ========================================================================= */
import { memo, useLayoutEffect, useRef } from "react";
import { copy, projects } from "../data";
import "../jwork.css";


type CardState = { x: number; y: number; vx: number; vy: number; rot: number; dragging: boolean };

function WorkPlayground({ onModalChange }: { onModalChange: (open: boolean) => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const playgroundRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const visitRef = useRef<HTMLAnchorElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const modalCb = useRef(onModalChange);
  modalCb.current = onModalChange;

  useLayoutEffect(() => {
    const root = rootRef.current;
    const playground = playgroundRef.current;
    const modal = modalRef.current;
    if (!root || !playground || !modal) return;

    const cards = Array.from(root.querySelectorAll<HTMLDivElement>(".work-card"));
    const cleanups: Array<() => void> = [];
    let alive = true;
    let rafId = 0;
    let closeTimer = 0;

    /* ─────────── MODAL ─────────── */
    let lastFocused: Element | null = null;

    const openModal = (key: string) => {
      const p = projects[Number(key)];
      if (!p) return;
      window.clearTimeout(closeTimer);
      lastFocused = document.activeElement;
      if (titleRef.current) titleRef.current.textContent = p.title;
      if (descRef.current) descRef.current.textContent = p.description;
      if (visitRef.current) visitRef.current.href = p.live || p.repo;
      if (imgRef.current) {
        imgRef.current.src = p.image ?? "";
        imgRef.current.alt = `${p.title} preview`;
      }
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
      modal.hidden = false;
      requestAnimationFrame(() => modal.classList.add("is-open"));
      modalCb.current(true);
      closeRef.current?.focus();
    };

    const closeModal = () => {
      modal.classList.remove("is-open");
      closeTimer = window.setTimeout(() => {
        modal.hidden = true;
      }, 380);
      modalCb.current(false);
      if (lastFocused instanceof HTMLElement) lastFocused.focus();
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    };
    const onTrap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const focusables = modal.querySelectorAll<HTMLElement>("button, a[href]");
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    const closeBtn = closeRef.current;
    const backdrop = backdropRef.current;
    closeBtn?.addEventListener("click", closeModal);
    backdrop?.addEventListener("click", closeModal);
    window.addEventListener("keydown", onKey);
    modal.addEventListener("keydown", onTrap);
    cleanups.push(() => {
      closeBtn?.removeEventListener("click", closeModal);
      backdrop?.removeEventListener("click", closeModal);
      window.removeEventListener("keydown", onKey);
      modal.removeEventListener("keydown", onTrap);
    });

    /* ─────────── WORK PLAYGROUND (drag physics) ─────────── */
    const state = new Map<HTMLDivElement, CardState>();
    let physicsRunning = false;

    const render = (card: HTMLDivElement, s: CardState) => {
      card.style.transform = `translate(${s.x}px, ${s.y}px) rotate(${s.rot}deg)`;
    };

    let interacted = false; // once a card is grabbed, a late image load must not re-lay the cards out
    const layoutCards = () => {
      const pw = playground.clientWidth;
      const ph = playground.clientHeight;
      const positions = [
        [0.07, 0.12],
        [0.38, 0.05],
        [0.66, 0.16],
        [0.18, 0.52],
        [0.52, 0.48],
      ];
      const narrow = pw <= 520; // phones: same scatters, kept inside the little browser window
      cards.forEach((card, i) => {
        const [fx, fy] = positions[i % positions.length];
        const cw = card.offsetWidth;
        const ch = card.offsetHeight || cw * 0.625;
        const s: CardState = {
          x: narrow ? fx * Math.max(0, pw - cw) : fx * pw,
          y: narrow ? fy * Math.max(0, ph - ch) : fy * ph,
          vx: 0,
          vy: 0,
          rot: Math.sin(i * 3.7) * 6,
          dragging: false,
        };
        state.set(card, s);
        render(card, s);
      });
    };

    const physicsTick = () => {
      if (!alive) return;
      let anyMoving = false;
      const pw = playground.clientWidth;
      const ph = playground.clientHeight;

      cards.forEach((card) => {
        const s = state.get(card);
        if (!s || s.dragging) return;
        const cw = card.offsetWidth;
        const ch = card.offsetHeight;

        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;

        if (s.x < 0) {
          s.x = 0;
          s.vx = Math.abs(s.vx) * 0.6;
        }
        if (s.y < 0) {
          s.y = 0;
          s.vy = Math.abs(s.vy) * 0.6;
        }
        if (s.x + cw > pw) {
          s.x = pw - cw;
          s.vx = -Math.abs(s.vx) * 0.6;
        }
        if (s.y + ch > ph) {
          s.y = ph - ch;
          s.vy = -Math.abs(s.vy) * 0.6;
        }

        s.rot += s.vx * 0.08;
        s.rot *= 0.985;

        if (Math.abs(s.vx) > 0.05 || Math.abs(s.vy) > 0.05) anyMoving = true;
        render(card, s);
      });

      if (anyMoving) rafId = requestAnimationFrame(physicsTick);
      else physicsRunning = false;
    };

    const wakePhysics = () => {
      if (!physicsRunning) {
        physicsRunning = true;
        rafId = requestAnimationFrame(physicsTick);
      }
    };

    layoutCards();

    // a lazy image that arrives after mount changes the card height: re-lay out once
    cards.forEach((card) => {
      const img = card.querySelector("img");
      const onLoad = () => {
        if (!interacted) layoutCards();
      };
      if (img && !img.complete) img.addEventListener("load", onLoad);
      cleanups.push(() => img?.removeEventListener("load", onLoad));
    });

    {
      cards.forEach((card) => {
        const key = card.dataset.project ?? "0";
        let startX = 0;
        let startY = 0;
        let lastX = 0;
        let lastY = 0;
        let lastT = 0;
        let moved = 0;
        let downT = 0;

        const onDown = (e: PointerEvent) => {
          const s = state.get(card);
          if (!s) return;
          interacted = true;
          e.preventDefault();
          try {
            card.setPointerCapture(e.pointerId);
          } catch {
            /* pointer already gone */
          }
          s.dragging = true;
          s.vx = 0;
          s.vy = 0;
          startX = e.clientX - s.x;
          startY = e.clientY - s.y;
          lastX = e.clientX;
          lastY = e.clientY;
          lastT = performance.now();
          moved = 0;
          downT = lastT;
          card.classList.add("is-dragging");
          card.style.zIndex = String(Date.now() % 100000);
        };

        const onMove = (e: PointerEvent) => {
          const s = state.get(card);
          if (!s || !s.dragging) return;
          const now = performance.now();
          const dt = Math.max(now - lastT, 1);
          s.vx = ((e.clientX - lastX) / dt) * 16;
          s.vy = ((e.clientY - lastY) / dt) * 16;
          moved += Math.abs(e.clientX - lastX) + Math.abs(e.clientY - lastY);
          lastX = e.clientX;
          lastY = e.clientY;
          lastT = now;
          s.x = e.clientX - startX;
          s.y = e.clientY - startY;
          s.rot += s.vx * 0.05;
          s.rot = Math.max(-14, Math.min(14, s.rot));
          render(card, s);
        };

        const release = () => {
          const s = state.get(card);
          if (!s || !s.dragging) return;
          s.dragging = false;
          card.classList.remove("is-dragging");
          const wasClick = moved < 6 && performance.now() - downT < 300;
          if (wasClick) openModal(key);
          else wakePhysics();
        };

        const onKeyDown = (e: KeyboardEvent) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openModal(key);
          }
        };

        card.addEventListener("pointerdown", onDown);
        card.addEventListener("pointermove", onMove);
        card.addEventListener("pointerup", release);
        card.addEventListener("pointercancel", release);
        card.addEventListener("keydown", onKeyDown);
        cleanups.push(() => {
          card.removeEventListener("pointerdown", onDown);
          card.removeEventListener("pointermove", onMove);
          card.removeEventListener("pointerup", release);
          card.removeEventListener("pointercancel", release);
          card.removeEventListener("keydown", onKeyDown);
        });
      });

      const onResize = () => {
        interacted = false;
        layoutCards();
      };
      window.addEventListener("resize", onResize);
      cleanups.push(() => window.removeEventListener("resize", onResize));
    }

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      window.clearTimeout(closeTimer);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="jwork" ref={rootRef}>
      <section className="work" id="projects" aria-label="Featured work">
        <p className="eyebrow fade-up">
          <span className="eyebrow__dot" />
          {copy.work.eyebrow}
        </p>
        <h2 className="section-title split" aria-label={`${copy.work.title} ${copy.work.titleAccent}`}>
          {copy.work.title.split(" ").map((word, i) => (
            <span className="split__w" aria-hidden="true" key={`title-${i}`}>{word}&nbsp;</span>
          ))}
          <br />
          {copy.work.titleAccent.split(" ").map((word, i) => (
            <span className="split__w" aria-hidden="true" key={`accent-${i}`}><em className="grad">{word}&nbsp;</em></span>
          ))}
        </h2>
        <p className="work__hint fade-up">{copy.work.hint}</p>

        <div className="browser fade-up">
          <div className="browser__chrome">
            <div className="browser__dots">
              <span />
              <span />
              <span />
            </div>
            <div className="browser__url mono">{copy.work.url}</div>
            <div className="browser__spacer" />
          </div>
          <div className="browser__viewport" ref={playgroundRef}>
            {projects.map((p, i) => (
              <div
                className="work-card"
                data-project={String(i)}
                key={p.title}
                tabIndex={0}
                role="button"
                aria-label={`Open ${p.title} preview`}
              >
                <img src={p.image} alt={`${p.title} screenshot`} draggable={false} loading="lazy" />
                <span className="work-card__chip mono">{p.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="modal" ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="workModalTitle" hidden>
        <div className="modal__backdrop" ref={backdropRef} />
        <div className="modal__card card">
          <button className="modal__close" ref={closeRef} aria-label="Close preview">
            ✕
          </button>
          <div className="modal__head">
            <div>
              <h3 id="workModalTitle" ref={titleRef}>
                Project
              </h3>
              <p className="modal__desc" ref={descRef} />
            </div>
            <a className="btn btn--primary btn--sm" ref={visitRef} href="#" target="_blank" rel="noopener">
              {copy.work.openLabel}
            </a>
          </div>
          <div className="modal__frame">
            <div className="modal__scroll" ref={scrollRef} data-lenis-prevent>
              <img ref={imgRef} alt="Project preview" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(WorkPlayground);
