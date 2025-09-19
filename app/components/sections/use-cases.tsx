import gsap from "gsap";
import { useLayoutEffect, useRef } from "react";
import { Icons } from "../ui/icons";

interface CarouselTimeline extends gsap.core.Timeline {
  next: (options?: any) => void;
  previous: (options?: any) => void;
  current: () => number;
  toIndex: (index: number, options?: any) => gsap.core.Tween;
  updateIndex: () => number;
  times: number[];
}

function useCarousel() {
  const carouselRef = useRef<HTMLUListElement>(null);
  const timelineRef = useRef<CarouselTimeline | null>(null);

  useLayoutEffect(() => {
    if (!carouselRef.current) return;

    const carouselItems = gsap.utils.toArray(
      "[data-carousel-item]"
    ) as HTMLElement[];

    if (carouselItems.length === 0) return;

    const createTimeline = (
      elements: HTMLElement[],
      options: any = {}
    ): CarouselTimeline => {
      const items = elements;
      options = options || {};

      let startX: number,
        endX: number,
        totalWidth: number,
        currentIndex: number,
        itemsLength: number,
        dragProxy: HTMLElement;

      const timeline = gsap.timeline({
        repeat: options.repeat,
        paused: options.paused,
        defaults: { ease: "none" },
        onReverseComplete: () => {
          timeline.totalTime(timeline.rawTime() + 100 * timeline.duration());
        },
      }) as CarouselTimeline;

      itemsLength = items.length;
      const firstItemLeft = items[0]?.offsetLeft || 0;
      const times: number[] = [];
      const widths: number[] = [];
      const xPercents: number[] = [];
      currentIndex = 0;
      const speed = 100 * (options.speed || 1);
      const snap =
        options.snap === false
          ? (val: number) => val
          : gsap.utils.snap(options.snap || 1);

      const refreshValues = () => {
        items.forEach((item: HTMLElement, i: number) => {
          widths[i] = parseFloat(
            gsap.getProperty(item, "width", "px") as string
          );
          xPercents[i] = snap(
            (parseFloat(gsap.getProperty(item, "x", "px") as string) /
              widths[i]) *
              100 +
              (gsap.getProperty(item, "xPercent") as number)
          );
        });
      };

      const getTotalWidth = () => {
        const lastItem = items[itemsLength - 1];
        if (!lastItem) return 0;
        return (
          lastItem.offsetLeft +
          (xPercents[itemsLength - 1] / 100) * widths[itemsLength - 1] -
          firstItemLeft +
          lastItem.offsetWidth *
            (gsap.getProperty(lastItem, "scaleX") as number) +
          (parseFloat(options.paddingRight as string) || 0)
        );
      };

      refreshValues();
      gsap.set(items, { xPercent: (i: number) => xPercents[i] });
      gsap.set(items, { x: 0 });
      totalWidth = getTotalWidth();

      for (let i = 0; i < itemsLength; i++) {
        const item = items[i];
        const curX = (xPercents[i] / 100) * widths[i];
        const distanceToStart = item.offsetLeft + curX - firstItemLeft;
        const distanceToLoop =
          distanceToStart +
          widths[i] * (gsap.getProperty(item, "scaleX") as number);

        timeline
          .to(
            item,
            {
              xPercent: snap(((curX - distanceToLoop) / widths[i]) * 100),
              duration: distanceToLoop / speed,
            },
            0
          )
          .fromTo(
            item,
            {
              xPercent: snap(
                ((curX - distanceToLoop + totalWidth) / widths[i]) * 100
              ),
            },
            {
              xPercent: xPercents[i],
              duration: (curX - distanceToLoop + totalWidth - curX) / speed,
              immediateRender: false,
            },
            distanceToLoop / speed
          )
          .add("label" + i, distanceToStart / speed);

        times[i] = distanceToStart / speed;
      }

      const toIndex = (index: number, options: any = {}) => {
        options = options || {};
        if (Math.abs(index - currentIndex) > itemsLength / 2) {
          index += index > currentIndex ? -itemsLength : itemsLength;
        }

        const newIndex = gsap.utils.wrap(0, itemsLength, index);
        let time = times[newIndex];

        if (time > timeline.time() !== index > currentIndex) {
          options.modifiers = { time: gsap.utils.wrap(0, timeline.duration()) };
          time += timeline.duration() * (index > currentIndex ? 1 : -1);
        }

        currentIndex = newIndex;
        options.overwrite = true;
        return timeline.tweenTo(time, options);
      };

      timeline.next = (options: any) => toIndex(currentIndex + 1, options);
      timeline.previous = (options: any) => toIndex(currentIndex - 1, options);
      timeline.current = () => currentIndex;
      timeline.toIndex = toIndex;
      timeline.updateIndex = () => {
        currentIndex = Math.round(timeline.progress() * items.length);
        return currentIndex;
      };
      timeline.times = times;

      timeline.progress(1, true).progress(0, true);

      if (options.reversed) {
        if (timeline.vars.onReverseComplete) {
          timeline.vars.onReverseComplete();
        }
        timeline.reverse();
      }

      // Add draggable functionality
      if (options.draggable && typeof Draggable !== "undefined") {
        let progress: number,
          snapValue: number,
          totalProgress: number,
          draggable: any;
        const proxy = document.createElement("div");
        const wrap = gsap.utils.wrap(0, 1);

        const updateProgress = () => {
          timeline.progress(
            wrap(progress + (draggable.startX - draggable.x) * snapValue)
          );
        };

        const updateIndex = () => {
          timeline.updateIndex();
        };

        if (typeof InertiaPlugin === "undefined") {
          console.warn(
            "InertiaPlugin required for momentum-based scrolling and snapping. https://greensock.com/club"
          );
        }

        const firstItem = items[0];
        const triggerElement = firstItem?.parentNode as HTMLElement;

        draggable = Draggable.create(proxy, {
          trigger: triggerElement,
          type: "x",
          onPress() {
            progress = timeline.progress();
            timeline.progress(0);
            refreshValues();
            totalWidth = getTotalWidth();
            snapValue = 1 / totalWidth;
            timeline.progress(progress);
          },
          onDrag: updateProgress,
          onThrowUpdate: updateProgress,
          inertia: true,
          snap: {
            x: (value: number) => {
              const itemWidth = totalWidth / items.length;
              const snappedValue = Math.round(value / itemWidth) * itemWidth;
              return snappedValue;
            },
          },
          onRelease: updateIndex,
          onThrowComplete: () => {
            gsap.set(proxy, { x: 0 });
            updateIndex();
          },
        })[0];

        timeline.draggable = draggable;
      }

      return timeline;
    };

    // Initialize the carousel
    const timeline = createTimeline(carouselItems, {
      paused: true,
      draggable: true,
    });

    timelineRef.current = timeline;

    // Add click handlers for carousel items
    carouselItems.forEach((item, index) => {
      const handleItemClick = () => {
        timeline.toIndex(index, {
          duration: 0.8,
          ease: "power1.inOut",
        });
      };
      item.addEventListener("click", handleItemClick);
    });

    // Add navigation button handlers
    const nextButton = document.querySelector(
      "[data-carousel-next]"
    ) as HTMLButtonElement;
    const prevButton = document.querySelector(
      "[data-carousel-prev]"
    ) as HTMLButtonElement;

    const handleNext = () => {
      timeline.next({
        duration: 0.4,
        ease: "power1.inOut",
      });
    };

    const handlePrev = () => {
      timeline.previous({
        duration: 0.4,
        ease: "power1.inOut",
      });
    };

    if (nextButton) nextButton.addEventListener("click", handleNext);
    if (prevButton) prevButton.addEventListener("click", handlePrev);

    // Cleanup function
    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
        if (timelineRef.current.draggable) {
          timelineRef.current.draggable.kill();
        }
      }

      if (nextButton) nextButton.removeEventListener("click", handleNext);
      if (prevButton) prevButton.removeEventListener("click", handlePrev);
    };
  }, []);

  return { carouselRef, timeline: timelineRef.current };
}

export function UseCasesSection() {
  const { carouselRef } = useCarousel();

  return (
    <section
      id="use-cases"
      className="w-full flex items-center justify-center flex-col px-24 relative pt-96 sm:pt-112 pb-32 z-10 overflow-hidden"
    >
      <div className="w-full max-w-1040 relative flex items-end mb-20 sm:-mb-44">
        <div className="relative w-full">
          <div className="relative flex flex-col items-start gap-12 sm:gap-18 mb-4 sm:mb-10 text-14/150 sm:text-18/150 font-medium text-headline">
            <div className="relative flex items-center justify-center w-16 h-16">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 16 16"
                width="16"
                height="16"
                className="h-auto absolute w-16 sm:w-22"
              >
                <title>Star icon</title>
                <path d="M.47 7.41c-.63.1-.63 1 0 1.11a8.46 8.46 0 0 1 6.97 6.94c.1.63 1.01.63 1.12 0a8.46 8.46 0 0 1 6.97-6.94c.63-.1.63-1 0-1.1A8.46 8.46 0 0 1 8.56.46c-.1-.63-1.01-.63-1.12 0A8.46 8.46 0 0 1 .47 7.41Z"></path>
              </svg>
            </div>
            <p>
              Adoption{" "}
              <span className="hidden sm:inline">
                of cash flow underwriting{" "}
              </span>
              is happening now.
            </p>
          </div>
          <h2
            className="relative text-40/120 sm:text-56/120 tracking-tight text-detail sm:max-w-minus-96"
            id="prism-powers-a-variety-of-use-cases"
          >
            <span className="gradient-text bg-detail/80">
              Prism powers a variety{" "}
            </span>
            <span className="whitespace-nowrap">
              of <span className="text-headline">use cases</span>
            </span>
          </h2>
        </div>
      </div>
      <div className="w-full max-w-1040 relative text-14/150 sm:text-16/150">
        <div className="relative w-full">
          <div className="relative flex h-32 w-full items-center justify-start sm:justify-end gap-8 mb-32 sm:mb-48">
            <button
              data-carousel-prev
              aria-label="move carousel backward"
              className="relative w-auto h-full flex items-center justify-center aspect-square rounded-full cursor-pointer border border-headline/20 bg-headline/0 overflow-hidden group hover:bg-headline/10 transition duration-300 ease-out outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white"
            >
              <Icons.arrowLeft className="h-auto relative mr-1 w-16 group-hover:-translate-x-24 group-hover:opacity-0 transition duration-300 ease-out" />
              <Icons.arrowLeft className="h-auto absolute mr-1 w-16 translate-x-24 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition duration-300 ease-out" />
            </button>
            <button
              data-carousel-next
              aria-label="move carousel forward"
              className="relative w-auto h-full flex items-center justify-center aspect-square rounded-full cursor-pointer border border-headline/20 bg-headline/0 overflow-hidden group hover:bg-headline/10 transition duration-300 ease-out outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white"
            >
              <Icons.arrowRight className="h-auto relative mr-1 w-16 group-hover:translate-x-24 group-hover:opacity-0 transition duration-300 ease-out" />
              <Icons.arrowRight className="h-auto absolute mr-1 w-16 -translate-x-24 opacity-0 group-hover:-translate-x-0 group-hover:opacity-100 transition duration-300 ease-out" />
            </button>
          </div>
          <div className="relative w-plus-24 sm:w-full">
            <ul
              data-carousel
              ref={carouselRef}
              className="relative w-full h-464 flex items-center sm:rounded-16 overflow-hidden cursor-grabbing"
            >
              <li
                data-carousel-item
                className="relative flex h-full w-320 sm:w-352 shrink-0 items-center justify-center pr-8 sm:pr-16"
              >
                <div className="relative w-full h-full flex flex-col p-1 rounded-16 bg-headline/6 backdrop-blur-sm">
                  <div className="relative w-full h-full flex flex-col rounded-15 bg-frame">
                    <div
                      aria-hidden="true"
                      className="relative flex flex-col items-center gap-24 w-full h-full pt-24 px-24"
                    >
                      <div className="relative flex flex-col gap-8 w-full font-mono uppercase text-detail text-10/140">
                        <div className="flex w-full pb-8 border-b border-dashed border-headline/6">
                          Standard credit approval
                        </div>
                        <div className="relative w-full grid grid-cols-3 gap-6 font-mono uppercase text-detail text-10/140">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-success rounded-full shrink-0 mb-2"></div>
                            <div className="mb-4">Approved</div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-error/12 rounded-full shrink-0 mb-2"></div>
                            <div className="mb-4">Declined</div>
                          </div>
                        </div>
                      </div>
                      <div
                        style={{
                          background:
                            "conic-gradient(oklch(var(--lch-success)) 0 33%,rgba(255,12,37,.4) 33% 100%)",
                        }}
                        className="relative flex items-center justify-center w-160 h-160 rounded-full"
                      >
                        <div
                          style={{
                            background:
                              "repeating-linear-gradient(transparent,transparent 4px,oklch(var(--lch-success)/1) 4px,oklch(var(--lch-success)/1) 5px),mask-image:conic-gradient(from 119deg at 50% 50%,oklch(var(--lch-success)) 0% 11%,transparent 11% 100%),mask-composite:intersect",
                          }}
                          className="absolute top-0 left-0 w-160 h-160 rounded-full"
                        ></div>
                        <div className="absolute flex items-center justify-center w-128 h-128 bg-frame rounded-full">
                          <div className="font-mono uppercase text-detail text-10/140 text-center">
                            Approval rates
                          </div>
                        </div>
                      </div>
                      <div className="relative w-full flex gap-12 font-mono uppercase text-detail text-10/140">
                        <div className="flex items-center gap-8">
                          <div className="flex items-center justify-center w-10 h-10 border border-success rounded-full shrink-0 mb-2">
                            <div className="w-full border-t border-success"></div>
                          </div>
                          <div>Additional cash flow approvals</div>
                        </div>
                      </div>
                    </div>
                    <div className="relative w-full shrink-0 px-24 pb-24 sm:px-32 sm:pb-32">
                      <h3
                        className="text-20/110 sm:text-22/110 font-medium mb-10 text-balance"
                        id="expand-upfront-approvals"
                      >
                        Expand upfront approvals
                      </h3>
                      <p className="text-detail tracking-tight">
                        Swap-in creditworthy customers without taking on
                        additional risk.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
              <li
                data-carousel-item
                className="relative flex h-full w-320 sm:w-352 shrink-0 items-center justify-center pr-8 sm:pr-16"
              >
                <div className="relative w-full h-full flex flex-col p-1 rounded-16 bg-headline/6 backdrop-blur-sm">
                  <div className="relative w-full h-full flex flex-col rounded-15 bg-frame">
                    <div
                      aria-hidden="true"
                      className="relative flex items-center justify-center w-full h-full px-24 py-24"
                    >
                      <div className="relative flex flex-col items-center justify-center w-full aspect-square border border-headline/10 mask-radial">
                        <div
                          style={{
                            background:
                              "repeating-linear-gradient(transparent,transparent 12px,oklch(var(--lch-headline)/.11) 12px,oklch(var(--lch-headline)/.1) 13px)",
                          }}
                          className="relative w-full h-full"
                        ></div>
                        <div
                          style={{
                            background:
                              "repeating-linear-gradient(90deg,transparent,transparent 12px,oklch(var(--lch-headline)/.11) 12px,oklch(var(--lch-headline)/.1) 13px)",
                          }}
                          className="absolute top-0 left-4 flex items-center justify-center w-full h-full"
                        ></div>
                      </div>
                      <div className="absolute flex w-192 aspect-square rounded-full border border-success/60 mr-2 mt-2 shadow-lg">
                        <div className="relative w-full h-full">
                          <div className="absolute top-0 left-0 w-192 aspect-square rounded-full border border-success blur-xs"></div>
                          <div className="absolute top-0 left-0 w-192 aspect-square rounded-full border border-success blur-sm"></div>
                          <div
                            style={{
                              background:
                                "conic-gradient(from .5turn at 50% 50%,transparent 15deg,oklch(var(--lch-success)) 10deg,transparent 260deg)",
                            }}
                            className="absolute top-0 left-0 w-192 aspect-square rounded-full opacity-25"
                          ></div>
                          <div className="absolute top-48 left-48 ml-2 w-6 h-6 bg-success rounded-full blur-xs">
                            <div className="relative w-full h-full bg-success"></div>
                          </div>
                          <div className="absolute top-32 right-40 mt-2 mr-2 w-8 h-8 bg-success rounded-full blur-xs">
                            <div className="relative w-full h-full bg-success"></div>
                          </div>
                          <div className="absolute bottom-48 right-48 w-6 h-6 bg-error rounded-full mr-4">
                            <div className="relative w-full h-full bg-error blur-xs"></div>
                          </div>
                          <div className="absolute bottom-48 right-48 w-6 h-6 bg-error rounded-full blur-xs mr-4">
                            <div className="relative w-full h-full bg-error"></div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute h-8/9 border-l-2 border-success/50 mask-linear-y"></div>
                      <div className="absolute w-8/9 border-t-2 border-success/50 mask-linear-x mb-8"></div>
                    </div>
                    <div className="relative w-full shrink-0 px-24 pb-24 sm:px-32 sm:pb-32">
                      <h3
                        className="text-20/110 sm:text-22/110 font-medium mb-10 text-balance"
                        id="reduce-credit-risk"
                      >
                        Reduce credit risk
                      </h3>
                      <p className="text-detail tracking-tight">
                        Spot income volatility, irregular spending, and
                        financial distress.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
              <li
                data-carousel-item
                className="relative flex h-full w-320 sm:w-352 shrink-0 items-center justify-center pr-8 sm:pr-16"
              >
                <div className="relative w-full h-full flex flex-col p-1 rounded-16 bg-headline/6 backdrop-blur-sm">
                  <div className="relative w-full h-full flex flex-col rounded-15 bg-frame">
                    <div
                      aria-hidden="true"
                      className="flex items-start w-full h-full px-24 pt-24 mask-linear-b"
                    >
                      <div className="relative flex flex-col items-start justify-center w-full text-12/110 text-detail shadow-lg gap-8">
                        <div className="relative flex flex-col items-start justify-center w-full bg-error/4 rounded-8 p-12 text-12/110 text-detail shadow-lg gap-12">
                          <div className="flex items-center gap-4 bg-error/6 rounded-4 py-4 pl-4 pr-8 text-headline">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="currentColor"
                              viewBox="0 0 16 16"
                              width="16"
                              height="16"
                              className="h-auto w-14 text-error"
                            >
                              <title>Exclamation icon</title>
                              <path
                                fill-rule="evenodd"
                                d="M6.7 2.25c.58-1 2.02-1 2.6 0l5.2 9a1.5 1.5 0 0 1-1.3 2.25H2.8a1.5 1.5 0 0 1-1.3-2.25l5.2-9ZM8 4a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0v-3A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
                                clip-rule="evenodd"
                              ></path>
                            </svg>
                            <div className="font-medium">
                              Applicant red flags
                            </div>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="w-4 h-4 rounded-full bg-detail/80"></div>
                            <div className="text-content">
                              Balance trend:{" "}
                              <span className="text-detail">Negative</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="w-4 h-4 rounded-full bg-detail/80"></div>
                            <div className="text-content">
                              Recent paychecks:{" "}
                              <span className="text-detail">None</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="w-4 h-4 rounded-full bg-detail/80"></div>
                            <div className="text-content">
                              Loan stacking:{" "}
                              <span className="text-detail">Detected</span>
                            </div>
                          </div>
                        </div>
                        <div className="mt-16 font-mono text-content tracking-tight uppercase">
                          Loan application
                        </div>
                        <div className="flex flex-col items-start w-full p-8 gap-4 border border-headline/6 rounded-4 bg-stacklight/10 font-mono">
                          <div className="flex flex-col gap-4">
                            <div className="font-medium">Auto Loan</div>
                            <div>Lender: Landmark Credit Union</div>
                            <div>Amount: $17,590</div>
                            <div>Terms: 60 months</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="relative w-full shrink-0 px-24 pb-24 sm:px-32 sm:pb-32">
                      <h3
                        className="text-20/110 sm:text-22/110 font-medium mb-10 text-balance"
                        id="identify-first-party-fraud"
                      >
                        Identify first-party fraud
                      </h3>
                      <p className="text-detail tracking-tight">
                        Detect abuse, loan stacking, and other irregularities in
                        real-time.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
              <li
                data-carousel-item
                className="relative flex h-full w-320 sm:w-352 shrink-0 items-center justify-center pr-8 sm:pr-16"
              >
                <div className="relative w-full h-full flex flex-col p-1 rounded-16 bg-headline/6 backdrop-blur-sm">
                  <div className="relative w-full h-full flex flex-col rounded-15 bg-frame">
                    <div
                      aria-hidden="true"
                      className="relative flex flex-col items-center gap-16 w-full h-full py-24 px-24"
                    >
                      <div className="relative flex flex-col items-center justify-center w-full">
                        <div className="z-10 relative flex items-center justify-start gap-8 w-full border border-success/8 bg-stacklight/20 rounded-6 p-8 backdrop-blur-md shadow-lg">
                          <div className="flex flex-col gap-4 w-full">
                            <div className="flex items-center justify-between text-14/110 w-full text-success">
                              <div>ACH Direct Deposit</div>
                              <div>+$2,481.96</div>
                            </div>
                            <div className="flex items-center justify-between w-full text-10/100 text-detail tracking-wide font-medium">
                              <div>Apr 15 • 8:42 am</div>
                              <div>$9,280.34</div>
                            </div>
                          </div>
                        </div>
                        <div className="relative flex items-center justify-start gap-8 w-full border border-success/8 bg-stacklight/20 rounded-6 p-8 scale-90 -mt-8">
                          <div className="flex flex-col gap-4 w-full">
                            <div className="flex items-center justify-between text-14/110 w-full text-success">
                              <div>Airbnb</div>
                              <div>+$1,602.12</div>
                            </div>
                            <div className="flex items-center justify-between w-full text-10/100 text-detail tracking-wide font-medium">
                              <div>Apr 8 • 8:42 am</div>
                              <div>$6,798.38</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative flex flex-col w-full h-full mask-linear-b">
                        <div className="flex items-end justify-between gap-4 w-full h-full px-12 pt-12 rounded-t-6 bg-headline/4 shadow-lg">
                          <div className="w-full h-full bg-success/40 rounded-t-4"></div>
                          <div className="w-full h-3/4 bg-success/40 rounded-t-4"></div>
                          <div className="w-full h-3/4 bg-success/40 rounded-t-4"></div>
                          <div className="w-full h-full bg-success/6 border border-dashed border-success/30 rounded-t-4"></div>
                          <div className="w-full h-3/4 bg-success/6 border border-dashed border-success/30 rounded-t-4"></div>
                          <div className="w-full h-3/4 bg-success/6 border border-dashed border-success/30 rounded-t-4"></div>
                        </div>
                      </div>
                    </div>
                    <div className="relative w-full shrink-0 px-24 pb-24 sm:px-32 sm:pb-32">
                      <h3
                        className="text-20/110 sm:text-22/110 font-medium mb-10 text-balance tracking-tight"
                        id="estimate-income-accurately"
                      >
                        Estimate income accurately
                      </h3>
                      <p className="text-detail tracking-tight">
                        Track direct deposits, recurring transfers, and pay
                        frequencies.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
              <li
                data-carousel-item
                className="relative flex h-full w-320 sm:w-352 shrink-0 items-center justify-center pr-8 sm:pr-16"
              >
                <div className="relative w-full h-full flex flex-col p-1 rounded-16 bg-headline/6 backdrop-blur-sm">
                  <div className="relative w-full h-full flex flex-col rounded-15 bg-frame">
                    <div
                      aria-hidden="true"
                      className="relative flex flex-col items-center justify-start gap-16 w-full h-full px-24 py-24"
                    >
                      <div className="relative flex flex-col gap-6 w-full px-12 pb-12 pt-8 bg-stacklight/20 rounded-8 shadow-lg text-detail">
                        <div className="flex flex-col gap-6 w-full">
                          <div className="font-medium text-12/110 mb-6 text-content">
                            Ability to pay
                          </div>
                          <div className="flex items-center w-full h-10 bg-stacklight rounded-full border border-headline/6 shadow-md overflow-hidden">
                            <div className="absolute w-5/6 h-10 bg-linear-to-r/increasing from-error to-success rounded-full mask-linear-l"></div>
                            <div className="absolute left-6/7 w-12 h-12 bg-detail hide-light rounded-full shadow-sm"></div>
                          </div>
                          <div className="relative flex items-center justify-between w-full text-10/100 px-4 mb-4">
                            <div>Low</div>
                            <div>High</div>
                          </div>
                        </div>
                      </div>
                      <div className="relative flex flex-col items-start justify-center w-full bg-stacklight/20 rounded-8 p-12 text-12/110 text-detail shadow-lg gap-8 mask-linear-b-75">
                        <div className="font-medium text-12/110 mb-2 text-content">
                          Loan application:
                        </div>
                        <div className="flex flex-col items-start w-full p-8 gap-4 border border-headline/6 rounded-4 bg-stacklight/10">
                          <div className="flex items-center gap-6 mb-6">
                            <div className="flex items-center gap-4 bg-success/12 rounded-4 py-4 px-8 text-headline">
                              <div className="text-10/100">Pending</div>
                            </div>
                            <div className="flex items-center gap-4 bg-success/12 rounded-4 py-4 px-8 text-headline">
                              <div className="text-10/100">Low risk</div>
                            </div>
                          </div>
                          <div className="flex flex-col gap-4">
                            <div className="font-medium">Auto Loan</div>
                            <div>Lender: UC Credit Union</div>
                            <div className="text-success">Amount: $21,400</div>
                            <div>Terms: 60 months</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="relative w-full shrink-0 px-24 pb-24 sm:px-32 sm:pb-32">
                      <h3
                        className="text-20/110 sm:text-22/110 font-medium mb-10 text-balance"
                        id="improve-offers-and-pricing"
                      >
                        Improve offers and pricing
                      </h3>
                      <p className="text-detail tracking-tight">
                        Optimize loan amounts and price based on risk and
                        ability-to-pay.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
              <li
                data-carousel-item
                className="relative flex h-full w-320 sm:w-352 shrink-0 items-center justify-center pr-8 sm:pr-16"
              >
                <div className="relative w-full h-full flex flex-col p-1 rounded-16 bg-headline/6 backdrop-blur-sm">
                  <div className="relative w-full h-full flex flex-col rounded-15 bg-frame">
                    <div
                      aria-hidden="true"
                      className="relative flex items-center justify-center w-full h-full px-24 pt-32 pb-64"
                    >
                      <div className="relative flex flex-col items-center justify-center w-full h-full gap-24 mask-linear-x">
                        <div className="w-full h-1 bg-headline/12"></div>
                        <div className="w-full h-1 bg-headline/12"></div>
                        <div className="w-full h-1 bg-headline/12"></div>
                        <div className="w-full h-1 bg-headline/12"></div>
                        <div className="w-full h-1 bg-headline/12"></div>
                        <div className="w-full h-1 bg-headline/12"></div>
                        <div className="w-full h-1 bg-headline/12"></div>
                        <div className="w-full h-1 bg-headline/12"></div>
                        <div className="w-full h-1 bg-headline/12"></div>
                        <div className="w-full h-1 bg-headline/12"></div>
                        <div className="w-full h-1 bg-headline/12"></div>
                      </div>
                      <div className="absolute flex items-center justify-center w-full h-auto text-error">
                        <svg
                          width="277"
                          height="86"
                          viewBox="0 0 277 86"
                          fill="currentColor"
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-auto"
                        >
                          <title>Dotted line</title>
                          <path d="M88.377 3.37656c32.462-2.3327 63.415-3.8777 78.656-2.875 7.666.50442 17.912 3.09415 29.443 6.94628 11.54 3.85516 24.401 8.98626 37.311 14.59376 25.82 11.215 51.857 24.3467 67.95 33.0186l-.474.8798c-16.074-8.6614-42.086-21.7799-67.874-32.9814-12.895-5.6008-25.727-10.7198-37.23-14.56251-11.511-3.84572-21.658-6.40182-29.192-6.89746-15.159-.99725-46.039.54106-78.5188 2.875C55.9835 6.70652 21.9638 9.83136.55078 11.9976l-.10156-.9951C21.8696 8.83549 55.9002 5.71031 88.377 3.37656Z"></path>
                        </svg>
                      </div>
                      <div className="absolute bottom-128 flex items-center justify-center p-8 rounded-6 bg-error/10 border-t border-error/12 backdrop-blur-md text-headline gap-4">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="currentColor"
                          viewBox="0 0 16 16"
                          width="16"
                          height="16"
                          className="h-auto w-12"
                        >
                          <title>Exclamation icon</title>
                          <path
                            fill-rule="evenodd"
                            d="M6.7 2.25c.58-1 2.02-1 2.6 0l5.2 9a1.5 1.5 0 0 1-1.3 2.25H2.8a1.5 1.5 0 0 1-1.3-2.25l5.2-9ZM8 4a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0v-3A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
                            clip-rule="evenodd"
                          ></path>
                        </svg>
                        <div className="text-10/110 font-mono uppercase">
                          Cashscore decreasing
                        </div>
                      </div>
                    </div>
                    <div className="relative w-full shrink-0 px-24 pb-24 sm:px-32 sm:pb-32 tracking-tighter">
                      <h3
                        className="text-20/110 sm:text-22/110 font-medium mb-10 text-balance"
                        id="portfolio-management"
                      >
                        Portfolio management
                      </h3>
                      <p className="text-detail">
                        See trends across your customer base and take proactive
                        steps.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
              <li
                data-carousel-item
                className="relative flex h-full w-320 sm:w-352 shrink-0 items-center justify-center pr-8 sm:pr-16"
              >
                <div className="relative w-full h-full flex flex-col p-1 rounded-16 bg-headline/6 backdrop-blur-sm">
                  <div className="relative w-full h-full flex flex-col rounded-15 bg-frame">
                    <div
                      aria-hidden="true"
                      className="flex items-start w-full h-full"
                    >
                      <div className="relative flex flex-col items-center justify-center w-full">
                        <div className="relative flex flex-col w-full mask-radial">
                          <div className="relative flex flex-col w-full font-mono text-12/100 text-success">
                            <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                              <div>{"{"}</div>
                            </div>
                            <div className="relative w-full flex items-start justify-start gap-14 py-4">
                              <div className="pl-12">
                                "transaction_id": "txn_001",
                              </div>
                            </div>
                            <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                              <div className="pl-12">"date": "2025-05-01",</div>
                            </div>
                            <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                              <div className="pl-12">"amount": "-75.25",</div>
                            </div>
                            <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                              <div className="pl-12">
                                "description": "ALDI",
                              </div>
                            </div>
                            <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                              <div className="pl-12">"type": "debit",</div>
                            </div>
                            <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                              <div className="pl-12">
                                "balance_after": "1,713.42",
                              </div>
                            </div>
                            <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                              <div>{"}"},</div>
                            </div>
                          </div>
                          <div className="relative flex flex-col w-full font-mono text-12/100 pt-12 text-success">
                            <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                              <div>{"{"}</div>
                            </div>
                            <div className="relative w-full flex items-start justify-start gap-14 py-4">
                              <div className="pl-12">
                                "transaction_id": "txn_001",
                              </div>
                            </div>
                            <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                              <div className="pl-12">"date": "2025-05-05",</div>
                            </div>
                            <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                              <div className="pl-12">"amount": "-14.99",</div>
                            </div>
                            <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                              <div className="pl-12">
                                "description": "Apple",
                              </div>
                            </div>
                            <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                              <div className="pl-12">"type": "debit",</div>
                            </div>
                            <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                              <div>{"}"},</div>
                            </div>
                          </div>
                        </div>
                        <div className="z-10 absolute flex items-center justify-center w-80 h-80 rounded-full bg-gradient-to-br from-stacklight/40 to-stacklight/10 backdrop-blur-md shadow-lg border-t border-stacklight">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                            width="16"
                            height="16"
                            className="h-auto w-32 text-success"
                          >
                            <title>User icon</title>
                            <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm4.73 6c.62 0 1.1-.56.88-1.14a6 6 0 0 0-11.22 0c-.22.58.26 1.14.87 1.14h9.47Z"></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="relative w-full shrink-0 px-24 pb-24 sm:px-32 sm:pb-32">
                      <h3
                        className="text-20/110 sm:text-22/110 font-medium mb-10 text-balance tracking-tight"
                        id="boost-collections-and-recoveries"
                      >
                        Boost collections and recoveries
                      </h3>
                      <p className="text-detail tracking-tight">
                        Harness bank data for better prioritization, offers, and
                        timing.
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
            <div className="absolute hidden sm:block right-0 top-0 w-4/6 h-full bg-linear-to-r from-background/0 to-background pointer-events-none"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
