"use client";

import React from "react";
import { usePathname } from "next/navigation";

interface SbkTransitionProps {
  pathname: string;
  children: React.ReactNode;
}

interface SbkTransitionState {
  currentPath: string;
  enterId: number;
  leaveId: number | null;
}

interface SbkDomSnapshot {
  clonedNodes: Node[];
  scrollY: number;
}

/**
 * Clones the outgoing page DOM right before React commits the incoming route so
 * the receding 3D card keeps displaying the outgoing route at its exact scroll offset.
 */
function captureSbkPageSnapshot(activeEl: HTMLElement): SbkDomSnapshot {
  const scrollY = typeof window !== "undefined" ? window.scrollY : 0;
  const clone = activeEl.cloneNode(true) as HTMLElement;

  const srcFields = activeEl.querySelectorAll("input, textarea, select");
  const dstFields = clone.querySelectorAll("input, textarea, select");
  for (let i = 0; i < srcFields.length && i < dstFields.length; i++) {
    const src = srcFields[i];
    const dst = dstFields[i];
    if (src instanceof HTMLInputElement && dst instanceof HTMLInputElement) {
      dst.checked = src.checked;
      dst.value = src.value;
    } else if (src instanceof HTMLTextAreaElement && dst instanceof HTMLTextAreaElement) {
      dst.value = src.value;
    } else if (src instanceof HTMLSelectElement && dst instanceof HTMLSelectElement) {
      dst.selectedIndex = src.selectedIndex;
    }
  }

  const srcCanvases = activeEl.querySelectorAll("canvas");
  const dstCanvases = clone.querySelectorAll("canvas");
  for (let i = 0; i < srcCanvases.length && i < dstCanvases.length; i++) {
    const dstCtx = dstCanvases[i].getContext("2d");
    if (dstCtx && srcCanvases[i].width > 0 && srcCanvases[i].height > 0) {
      dstCtx.drawImage(srcCanvases[i], 0, 0);
    }
  }

  // Silence any playing videos inside the outgoing snapshot so audio never overlaps
  clone.querySelectorAll("video").forEach((vid) => {
    vid.pause();
    vid.removeAttribute("autoplay");
    vid.muted = true;
  });

  if (clone.hasAttribute("id")) clone.removeAttribute("id");
  clone.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));

  return {
    clonedNodes: Array.from(clone.childNodes),
    scrollY,
  };
}

class SbkPageTransitionBoundary extends React.Component<SbkTransitionProps, SbkTransitionState> {
  private activePageRef = React.createRef<HTMLDivElement>();
  private leavingScrollRef = React.createRef<HTMLDivElement>();
  private cleanupTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(props: SbkTransitionProps) {
    super(props);
    this.state = {
      currentPath: props.pathname,
      enterId: 0,
      leaveId: null,
    };
  }

  static getDerivedStateFromProps(
    nextProps: SbkTransitionProps,
    prevState: SbkTransitionState
  ): Partial<SbkTransitionState> | null {
    if (nextProps.pathname !== prevState.currentPath) {
      const nextId = prevState.enterId + 1;
      return {
        currentPath: nextProps.pathname,
        enterId: nextId,
        leaveId: nextId,
      };
    }
    return null;
  }

  getSnapshotBeforeUpdate(
    _prevProps: SbkTransitionProps,
    prevState: SbkTransitionState
  ): SbkDomSnapshot | null {
    if (prevState.enterId === this.state.enterId) {
      return null;
    }
    const activeEl = this.activePageRef.current;
    return activeEl ? captureSbkPageSnapshot(activeEl) : null;
  }

  componentDidUpdate(
    _prevProps: SbkTransitionProps,
    prevState: SbkTransitionState,
    snapshot: SbkDomSnapshot | null
  ): void {
    if (prevState.enterId === this.state.enterId) {
      return;
    }

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }

    if (reduceMotion) {
      this.finishTransition();
      return;
    }

    if (snapshot && this.leavingScrollRef.current) {
      this.leavingScrollRef.current.replaceChildren(...snapshot.clonedNodes);
      this.leavingScrollRef.current.scrollTop = snapshot.scrollY;
    }

    this.clearCleanupTimer();
    this.cleanupTimer = setTimeout(this.finishTransition, 1100);
  }

  componentWillUnmount(): void {
    this.clearCleanupTimer();
  }

  private clearCleanupTimer = (): void => {
    if (this.cleanupTimer !== null) {
      clearTimeout(this.cleanupTimer);
      this.cleanupTimer = null;
    }
  };

  private finishTransition = (): void => {
    this.clearCleanupTimer();
    if (this.state.leaveId !== null) {
      this.setState({ leaveId: null });
    }
  };

  private handleEnterAnimationEnd = (e: React.AnimationEvent<HTMLDivElement>): void => {
    if (e.target === e.currentTarget && e.animationName === "sbkPageEnter") {
      this.finishTransition();
    }
  };

  render(): React.ReactNode {
    const { enterId, leaveId } = this.state;
    const isTransitioning = leaveId !== null;

    return (
      <div className="sbk-page-stage flex-1 flex flex-col w-full">
        {isTransitioning && (
          <>
            {/* Dark architectural studio backing behind the receding & entering page cards */}
            <div className="sbk-page-backdrop" aria-hidden="true" />

            {/* 1. Receding Outgoing Page Card */}
            <div
              key={`sbk-leave-${leaveId}`}
              className="sbk-page-leave"
              aria-hidden="true"
              inert={true}
            >
              <div className="sbk-page-leave-shadow" />
              <div ref={this.leavingScrollRef} className="sbk-page-leave-scroll" />
            </div>
          </>
        )}

        {/* 2. Elevating Incoming Page Card (returns to static document flow once settled) */}
        <div
          key={`sbk-enter-${enterId}`}
          ref={this.activePageRef}
          onAnimationEnd={this.handleEnterAnimationEnd}
          className={`sbk-page-enter-card flex-1 flex flex-col w-full ${
            isTransitioning ? "sbk-page-enter-card--active" : ""
          }`}
        >
          {this.props.children}
        </div>
      </div>
    );
  }
}

export default function SbkPageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() ?? "";
  return <SbkPageTransitionBoundary pathname={pathname}>{children}</SbkPageTransitionBoundary>;
}

