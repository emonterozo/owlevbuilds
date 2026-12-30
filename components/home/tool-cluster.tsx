'use client';

import { useEffect, useRef, useState } from 'react';

import { areaIcons, LogoIcon } from '@/components/ui/icons';
import { dendrites, toolLinks, tools } from '@/content/tools';

const SIZE = 620;
const HALF = SIZE / 2;
/** How far a circle drifts from its place, on the 620 grid. */
const DRIFT = 7;

type Point = { x: number; y: number };

const index = new Map(tools.map((tool, i) => [tool.name, i]));

const indexOf = (name: string): number => {
  const i = index.get(name);
  if (i === undefined) {
    throw new Error(`Unknown tool: ${name}`);
  }
  return i;
};

/** Keeps names near the edge inside a phone screen. */
const labelAlign = (x: number): string => {
  if (x > 180) {
    return 'right-0 xl:right-auto xl:left-1/2 xl:-translate-x-1/2';
  }
  if (x < -180) {
    return 'left-0 xl:left-1/2 xl:-translate-x-1/2';
  }
  return 'left-1/2 -translate-x-1/2';
};

const linkPath = (a: Point, b: Point, bendX: number, bendY: number) => {
  const x = (a.x + b.x) / 2;
  const y = (a.y + b.y) / 2;
  return {
    d: `M${a.x} ${a.y}Q${x + bendX} ${y + bendY} ${b.x} ${b.y}`,
    dot: { x: x + bendX / 2, y: y + bendY / 2 },
  };
};

/**
 * Tool logos linked like brain cells. The circles drift slowly, and one shows
 * its name on hover, tap or keyboard focus. The one being pointed at holds
 * still, and nothing moves for visitors who turn animations off.
 */
export function ToolCluster({ className = '' }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);
  const activeRef = useRef<string | null>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  // Close the name after a tap elsewhere, or with Escape.
  useEffect(() => {
    if (!active) {
      return;
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target as Element).closest('[data-tool]')) {
        setActive(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActive(null);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [active]);

  useEffect(() => {
    const element = root.current;
    if (!element) {
      return;
    }

    const nodes = [...element.querySelectorAll<HTMLElement>('[data-tool]')];
    const links = [...element.querySelectorAll<SVGGElement>('[data-link]')];
    const tips = [...element.querySelectorAll<SVGGElement>('[data-tip]')];
    const clocks = tools.map((_, i) => i * 1.7);
    const positions: Point[] = tools.map(({ x, y }) => ({ x, y }));
    let frame = 0;
    let previous = 0;
    let scale = element.clientWidth / SIZE;

    const tick = (now: number) => {
      const elapsed = Math.min((now - previous) / 1000, 0.05);
      previous = now;

      tools.forEach((tool, i) => {
        if (tool.name !== activeRef.current) {
          clocks[i] += elapsed;
        }
        const dx = Math.sin(clocks[i] * 0.55) * DRIFT;
        const dy = Math.cos(clocks[i] * 0.42 + i) * DRIFT;
        positions[i] = { x: tool.x + dx, y: tool.y + dy };
        nodes[i].style.translate = `${dx * scale}px ${dy * scale}px`;
      });

      toolLinks.forEach(([from, to, bendX, bendY], i) => {
        const { d, dot } = linkPath(positions[indexOf(from)], positions[indexOf(to)], bendX, bendY);
        const [path, circle] = links[i].children;
        path.setAttribute('d', d);
        circle.setAttribute('cx', String(dot.x));
        circle.setAttribute('cy', String(dot.y));
      });

      dendrites.forEach(([tool], i) => {
        const { x, y } = positions[indexOf(tool)];
        tips[i].setAttribute('transform', `translate(${x} ${y})`);
      });

      frame = requestAnimationFrame(tick);
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const update = () => {
      cancelAnimationFrame(frame);
      if (!visible || reducedMotion.matches) {
        return;
      }
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    };

    // Only animate while the cluster is on screen.
    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const resize = new ResizeObserver(() => {
      scale = element.clientWidth / SIZE;
    });
    onScreen.observe(element);
    resize.observe(element);
    reducedMotion.addEventListener('change', update);

    return () => {
      cancelAnimationFrame(frame);
      onScreen.disconnect();
      resize.disconnect();
      reducedMotion.removeEventListener('change', update);
    };
  }, []);

  return (
    <div ref={root} className={`aspect-square ${className}`}>
      <svg
        viewBox={`${-HALF} ${-HALF} ${SIZE} ${SIZE}`}
        fill="none"
        className="absolute inset-0 size-full overflow-visible"
        aria-hidden="true"
      >
        {dendrites.map(([tool, x1, y1, bendX, bendY, x2, y2, radius], i) => {
          const { x, y } = tools[indexOf(tool)];
          return (
            <g
              key={i}
              data-tip
              transform={`translate(${x} ${y})`}
              className="fill-primary-200 stroke-primary-200"
            >
              <path
                d={`M${x1} ${y1}Q${bendX} ${bendY} ${x2} ${y2}`}
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx={x2} cy={y2} r={radius} stroke="none" />
            </g>
          );
        })}
        {toolLinks.map(([from, to, bendX, bendY]) => {
          const { d, dot } = linkPath(tools[indexOf(from)], tools[indexOf(to)], bendX, bendY);
          const highlighted = active === from || active === to;
          return (
            <g
              key={`${from}-${to}`}
              data-link
              className={`transition-colors ${highlighted ? 'text-primary-500' : 'text-primary-200'}`}
            >
              <path d={d} stroke="currentColor" strokeWidth="2" />
              <circle cx={dot.x} cy={dot.y} r="4" fill="currentColor" />
            </g>
          );
        })}
      </svg>

      <ul aria-label="Tools and languages">
        {tools.map(({ name, x, y, icon }) => {
          const isActive = active === name;
          return (
            <li
              key={name}
              data-tool
              className={`absolute size-[13.55%] ${isActive ? 'z-10' : ''}`}
              style={{
                left: `${((x + HALF) / SIZE) * 100}%`,
                top: `${((y + HALF) / SIZE) * 100}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <button
                type="button"
                aria-label={name}
                onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(name)}
                onPointerLeave={(event) => event.pointerType === 'mouse' && setActive(null)}
                onFocus={() => setActive(name)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(name)}
                className={`relative flex size-full cursor-pointer items-center justify-center rounded-full border-[1.5px] transition-[background-color,border-color,color,scale] duration-200 ${
                  isActive
                    ? 'scale-110 border-primary-500 bg-primary-500 text-white'
                    : 'border-primary-200 bg-white text-primary-500'
                }`}
              >
                <LogoIcon path={icon} className="size-[43%]" />
                {/* Same logo as React, so a phone badge tells them apart. */}
                {name === 'React Native' && (
                  <span
                    className={`absolute top-[-3%] right-[-3%] flex size-[34%] items-center justify-center rounded-full border-2 ${
                      isActive
                        ? 'border-primary-500 bg-white text-primary-500'
                        : 'border-grey-50 bg-primary-500 text-white'
                    }`}
                  >
                    <areaIcons.mobile className="size-[70%]" />
                  </span>
                )}
              </button>
              {isActive && (
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-[88%] rounded-lg border-[1.5px] border-primary-500 bg-white px-2.5 py-0.5 text-sm font-semibold whitespace-nowrap text-primary-500 ${labelAlign(x)}`}
                >
                  {name}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
