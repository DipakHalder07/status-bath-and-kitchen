"use client";

import React from "react";
import { usePathname } from "next/navigation";

interface TransitionBoundaryProps {
  routePath: string;
  children: React.ReactNode;
}

interface TransitionBoundaryState {
  activePath: string;
  seq: number;
  outgoingSeq: number | null;
}

interface FrozenRouteView {
  nodes: Node[];
  scrollY: number;
}

const TRANSITION_FALLBACK_MS = 920;

/**
 * Captures the rendered DOM tree of the outgoing route at its live scroll offset
 * before React swaps in the next route, pausing any media in the frozen copy.
 */
function freezeRouteView(host: HTMLElement): FrozenRouteView {
  const scrollY = typeof window !== "undefined" ? window.scrollY : 0;
  const fragmentHost = host.cloneNode(true) as HTMLElement;

  const liveInputs = host.querySelectorAll("input, textarea, select");
  const clonedInputs = fragmentHost.querySelectorAll("input, textarea, select");
  liveInputs.forEach((source, index) => {
    const target = clonedInputs[index];
    if (!target) return;
    if (source instanceof HTMLInputElement && target instanceof HTMLInputElement) {
      target.value = source.value;
      target.checked = source.checked;
    } else if (source instanceof HTMLTextAreaElement && target instanceof HTMLTextAreaElement) {
      target.value = source.value;
    } else if (source instanceof HTMLSelectElement && target instanceof HTMLSelectElement) {
      target.selectedIndex = source.selectedIndex;
    }
  });

  host.querySelectorAll("canvas").forEach((sourceCanvas, index) => {
    const targetCanvas = fragmentHost.querySelectorAll("canvas")[index];
    if (!targetCanvas || sourceCanvas.width === 0 || sourceCanvas.height === 0) return;
    const ctx = targetCanvas.getContext("2d");
    if (ctx) ctx.drawImage(sourceCanvas, 0, 0);
  });

  fragmentHost.querySelectorAll("video").forEach((videoEl) => {
    videoEl.pause();
    videoEl.removeAttribute("autoplay");
    videoEl.muted = true;
  });

  fragmentHost.removeAttribute("id");
  fragmentHost.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));

  return {
    nodes: Array.from(fragmentHost.childNodes),
    scrollY,
  };
}

class RouteTransitionController extends React.Component<
  TransitionBoundaryProps,
  TransitionBoundaryState
> {
  private readonly activeRouteRef = React.createRef<HTMLDivElement>();
  private readonly frozenRouteRef = React.createRef<HTMLDivElement>();
  private settleTimer: number | null = null;

  constructor(props: TransitionBoundaryProps) {
    super(props);
    this.state = {
      activePath: props.routePath,
      seq: 0,
      outgoingSeq: null,
    };
  }

  static getDerivedStateFromProps(
    nextProps: TransitionBoundaryProps,
    prevState: TransitionBoundaryState
  ): Partial<TransitionBoundaryState> | null {
    if (nextProps.routePath === prevState.activePath) {
      return null;
    }
    const nextSeq = prevState.seq + 1;
    return {
      activePath: nextProps.routePath,
      seq: nextSeq,
      outgoingSeq: nextSeq,
    };
  }

  getSnapshotBeforeUpdate(
    _prevProps: TransitionBoundaryProps,
    prevState: TransitionBoundaryState
  ): FrozenRouteView | null {
    if (prevState.seq === this.state.seq || !this.activeRouteRef.current) {
      return null;
    }
    return freezeRouteView(this.activeRouteRef.current);
  }

  componentDidUpdate(
    _prevProps: TransitionBoundaryProps,
    prevState: TransitionBoundaryState,
    frozen: FrozenRouteView | null
  ): void {
    if (prevState.seq === this.state.seq) {
      return;
    }

    if (typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      this.endTransition();
      return;
    }

    if (frozen && this.frozenRouteRef.current) {
      this.frozenRouteRef.current.replaceChildren(...frozen.nodes);
      this.frozenRouteRef.current.scrollTop = frozen.scrollY;
    }

    this.clearSettleTimer();
    this.settleTimer = window.setTimeout(this.endTransition, TRANSITION_FALLBACK_MS);
  }

  componentWillUnmount(): void {
    this.clearSettleTimer();
  }

  private clearSettleTimer = (): void => {
    if (this.settleTimer !== null) {
      window.clearTimeout(this.settleTimer);
      this.settleTimer = null;
    }
  };

  private endTransition = (): void => {
    this.clearSettleTimer();
    if (this.state.outgoingSeq !== null) {
      this.setState({ outgoingSeq: null });
    }
  };

  private onIncomingSettled = (event: React.AnimationEvent<HTMLDivElement>): void => {
    if (event.target === event.currentTarget && event.animationName === "sbkRouteSheetIn") {
      this.endTransition();
    }
  };

  render(): React.ReactNode {
    const { seq, outgoingSeq } = this.state;
    const isSwitching = outgoingSeq !== null;

    return (
      <div className="sbk-route-stage flex-1 flex flex-col w-full">
        {isSwitching && (
          <>
            <div className="sbk-route-backdrop" aria-hidden="true" />
            <div
              key={`sbk-route-out-${outgoingSeq}`}
              className="sbk-route-exit"
              aria-hidden="true"
              inert={true}
            >
              <div className="sbk-route-dim" />
              <div ref={this.frozenRouteRef} className="sbk-route-frozen-scroll" />
            </div>
          </>
        )}

        <div
          key={`sbk-route-in-${seq}`}
          ref={this.activeRouteRef}
          onAnimationEnd={this.onIncomingSettled}
          className={`sbk-route-sheet flex-1 flex flex-col w-full ${
            isSwitching ? "sbk-route-sheet--entering" : ""
          }`}
        >
          {isSwitching && <span className="sbk-route-accent" aria-hidden="true" />}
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
  return <RouteTransitionController routePath={pathname}>{children}</RouteTransitionController>;
}
