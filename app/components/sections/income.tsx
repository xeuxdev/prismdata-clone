import { useEffect } from "react";
import { gsap } from "gsap";

export function Income() {
  useEffect(() => {
    function incomeScan() {
      const sectionElement = document.querySelector("[data-section-income]");
      if (!sectionElement) return;

      const scanElements = sectionElement.querySelectorAll("[data-scan]");
      const activityElement = sectionElement.querySelector(
        "[data-activity]"
      ) as HTMLElement;
      const analyzeElement = sectionElement.querySelector(
        "[data-analyze-pulse]"
      ) as HTMLElement;
      const columnElements = sectionElement.querySelectorAll("[data-column]");

      if (!activityElement || !analyzeElement) return;

      const activityHeight = activityElement.offsetHeight + 48;

      // Main timeline for scan animation
      const mainTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionElement,
          start: "bottom bottom",
        },
        repeatDelay: 2,
        repeat: -1,
      });

      // Animate each scan element
      scanElements.forEach((scanElement: Element, index: number) => {
        const startTime = index === 0 ? 0 : "-=1.5";

        // Move scan line down
        mainTimeline.to(
          scanElement,
          {
            duration: 2,
            y: activityHeight,
            ease: "power3.inOut",
          },
          startTime
        );

        // Fade in scan line
        mainTimeline.to(
          scanElement,
          {
            duration: 1,
            opacity: 0.3,
            ease: "power3.in",
          },
          "-=2"
        );

        // Fade out scan line
        mainTimeline.to(scanElement, {
          duration: 1,
          opacity: 0,
          ease: "power3.out",
        });

        // Show columns
        mainTimeline.to(columnElements, {
          duration: 0.5,
          autoAlpha: 1,
          stagger: 0.15,
          ease: "power3.in",
        });

        // Hide columns after delay
        mainTimeline.to(columnElements, {
          duration: 0.5,
          autoAlpha: 0,
          delay: 3,
          ease: "power3.out",
        });
      });

      // Pulse animation for analyze element
      gsap.to(analyzeElement, {
        opacity: 0,
        duration: 0.75,
        repeat: -1,
        yoyo: true,
        ease: "power3.inOut",
      });
    }

    // Initialize animation when component mounts
    incomeScan();

    // Cleanup function
    return () => {
      // Kill all GSAP animations related to this component
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const gsap = (window as any).gsap;
      if (gsap) {
        gsap.killTweensOf("[data-section-income] *");
      }
    };
  }, []);

  return (
    <section
      data-section-income=""
      id="module-income"
      className="w-full flex items-center justify-center flex-col px-24 relative pt-24 sm:pt-0"
    >
      <div className="w-full max-w-1040 relative flex flex-col-reverse sm:grid sm:grid-cols-2">
        <div
          aria-hidden="true"
          className="relative w-full bg-headline/6 sm:rounded-l-16 p-1"
        >
          <div
            data-activity=""
            className="relative w-full aspect-square sm:aspect-auto sm:h-full flex items-center justify-center sm:rounded-l-15 bg-frame overflow-hidden"
          >
            <div className="absolute left-16 sm:left-48 h-full border-l border-headline/10 border-dashed"></div>
            <div className="absolute right-16 sm:right-48 h-full border-r border-headline/10 border-dashed"></div>
            <div className="absolute top-32 sm:top-48 w-full border-t border-headline/10 border-dashed"></div>
            <div className="absolute bottom-16 sm:bottom-48 w-full border-t border-headline/10 border-dashed"></div>
            <div className="relative grid grid-cols-12 items-end w-full h-full gap-4 sm:gap-12 px-32 sm:px-64 pb-16 sm:pb-48 text-10/110 font-mono text-detail">
              <div className="absolute top-12 sm:top-24 pl-32 sm:px-64 flex w-full items-start sm:items-center justify-between font-mono uppercase text-12/100 text-detail">
                <div className="hidden sm:block">Annual income</div>
                <div className="relative flex items-center gap-6">
                  <div className="w-8 h-8 rounded-full bg-stacklight/20 border border-headline/6"></div>
                  <div className="mr-12">Salary</div>
                  <div className="w-8 h-8 rounded-full bg-stacklight/20 overflow-hidden">
                    <div className="w-full h-full bg-success/60"></div>
                  </div>
                  <div>Gig Income</div>
                </div>
              </div>
              <div className="hidden absolute top-48 left-0 sm:flex flex-col items-end justify-around w-48 h-minus-96 pr-8">
                <div>$4k</div>
                <div>$3k</div>
                <div>$2k</div>
                <div>$1k</div>
              </div>
              <div
                style={{
                  boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                }}
                className="relative h-5/6 bg-gradient-to-b from-stacklight/30 to-stacklight/10 border-t border-x border-headline/15 rounded-t-5"
              >
                <div className="absolute top-0 w-full h-96 bg-success/40 rounded-t-4"></div>
                <div className="hidden sm:block absolute -bottom-24 uppercase">
                  Jan
                </div>
              </div>
              <div
                style={{
                  boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                }}
                className="relative h-3/5 bg-gradient-to-b from-stacklight/30 to-stacklight/10 border-t border-x border-headline/15 rounded-t-4"
              >
                <div className="hidden sm:block absolute -bottom-24 uppercase">
                  Feb
                </div>
              </div>
              <div
                style={{
                  boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                }}
                className="relative h-3/5 bg-gradient-to-b from-stacklight/30 to-stacklight/10 border-t border-x border-headline/15 rounded-t-4"
              >
                <div className="hidden sm:block absolute -bottom-24 uppercase">
                  Mar
                </div>
              </div>
              <div
                style={{
                  boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                }}
                className="relative h-3/5 bg-gradient-to-b from-stacklight/30 to-stacklight/10 border-t border-x border-headline/15 rounded-t-4"
              >
                <div className="hidden sm:block absolute -bottom-24 uppercase">
                  Apr
                </div>
              </div>
              <div
                style={{
                  boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                }}
                className="relative h-6/7 bg-gradient-to-b from-stacklight/30 to-stacklight/10 border-t border-x border-headline/15 rounded-t-5"
              >
                <div className="absolute top-0 w-full h-120 bg-success/40 rounded-t-4"></div>
                <div className="hidden sm:block absolute -bottom-24 uppercase">
                  May
                </div>
              </div>
              <div
                style={{
                  boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                }}
                className="relative h-3/5 bg-gradient-to-b from-stacklight/30 to-stacklight/10 border-t border-x border-headline/15 rounded-t-4"
              >
                <div className="hidden sm:block absolute -bottom-24 uppercase">
                  Jun
                </div>
              </div>
              <div
                style={{
                  boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                }}
                className="relative h-3/5 bg-gradient-to-b from-stacklight/30 to-stacklight/10 border-t border-x border-headline/15 rounded-t-4"
              >
                <div className="hidden sm:block absolute -bottom-24 uppercase">
                  Jul
                </div>
              </div>
              <div
                style={{
                  boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                }}
                className="relative h-3/5 bg-gradient-to-b from-stacklight/30 to-stacklight/10 border-t border-x border-headline/15 rounded-t-4"
              >
                <div className="hidden sm:block absolute -bottom-24 uppercase">
                  Aug
                </div>
              </div>
              <div className="relative flex flex-col w-full h-full items-center justify-end">
                <div
                  data-column=""
                  style={{
                    boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                    visibility: "hidden",
                    opacity: 0,
                  }}
                  className="relative h-6/7 w-full border-t border-x border-link/30 border-dashed rounded-t-4"
                >
                  <div className="absolute top-0 w-full h-112 border-b border-link/30 border-dashed bg-link/15 rounded-t-4"></div>
                </div>
                <div className="hidden sm:block absolute -bottom-24 uppercase">
                  Sep
                </div>
              </div>
              <div className="relative flex flex-col w-full h-full items-center justify-end">
                <div
                  data-column=""
                  style={{
                    boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                    visibility: "hidden",
                    opacity: 0,
                  }}
                  className="h-3/5 w-full border-t border-x border-link/30 border-dashed rounded-t-4"
                ></div>
                <div className="hidden sm:block absolute -bottom-24 uppercase">
                  Oct
                </div>
              </div>
              <div className="relative flex flex-col w-full h-full items-center justify-end">
                <div
                  data-column=""
                  style={{
                    boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                    visibility: "hidden",
                    opacity: 0,
                  }}
                  className="relative h-3/5 w-full border-t border-x border-link/30 border-dashed rounded-t-4"
                ></div>
                <div className="hidden sm:block absolute -bottom-24 uppercase">
                  Nov
                </div>
              </div>
              <div className="relative flex flex-col w-full h-full items-center justify-end">
                <div
                  data-column=""
                  style={{
                    boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                    visibility: "hidden",
                    opacity: 0,
                  }}
                  className="h-3/5 w-full border-t border-x border-link/30 border-dashed rounded-t-4"
                ></div>
                <div className="hidden sm:block absolute -bottom-24 uppercase">
                  Dec
                </div>
              </div>
            </div>
            <div className="absolute w-[90%] sm:w-minus-96 h-full sm:h-minus-96 sm:top-48 sm:left-48 overflow-hidden">
              <div
                data-scan=""
                style={{ opacity: 0 }}
                className="absolute flex items-center -top-96 left-0 w-full h-96 mask-linear-y"
              >
                <div className="absolute w-full h-96 bg-linear-to-r/increasing from-success/50 to-error/50 blur"></div>
                <div className="w-full border-t border-success"></div>
              </div>
              <div
                data-scan=""
                style={{ opacity: 0 }}
                className="absolute flex items-center -top-96 left-0 w-full h-96 mask-linear-y"
              >
                <div className="absolute w-full h-96 bg-linear-to-r/increasing from-success/50 to-error/50 blur"></div>
                <div className="w-full border-t border-success"></div>
              </div>
              <div
                data-scan=""
                style={{ opacity: 0 }}
                className="absolute flex items-center -top-96 left-0 w-full h-96 mask-linear-y"
              >
                <div className="absolute w-full h-96 bg-linear-to-r/increasing from-success/50 to-error/50 blur"></div>
                <div className="w-full border-t border-success"></div>
              </div>
            </div>
            <div className="absolute flex flex-col items-center justify-center pb-18 pt-16 px-24 bg-frame/80 border border-headline/6 rounded-8 text-13/130 backdrop-blur-md shadow-lg">
              <div
                data-analyze-pulse=""
                className="flex items-center justify-center gap-6 opacity-100 will-change-[opacity]"
              >
                <div className="w-8 h-8 bg-link rounded-full"></div>
                <div className="text-14/110 text-detail">
                  Projecting future income...
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          id="income"
          className="relative flex flex-col items-start pt-48 pb-40 sm:py-80 sm:pl-80"
        >
          <div className="flex items-center gap-8 mb-20">
            <div className="relative flex items-center justify-center w-32 h-32 bg-stacklight/40 rounded-6 shadow-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 48 48"
                className="w-20 h-auto mb-1"
              >
                <path
                  fill-opacity=".2"
                  d="m24 36 18.23-7.13L48 38 24 48V36Z"
                ></path>
                <path
                  fill-opacity=".5"
                  d="M24 36 5.77 28.87 0 38l24 10V36Z"
                ></path>
                <path
                  fill-opacity=".5"
                  d="m24 22 11.14-4.36 4.73 7.5L24 31v-9Z"
                ></path>
                <path d="m24 22-11.14-4.36-4.73 7.5L24 31v-9Z"></path>
                <path fill-opacity=".2" d="m24 0 8.7 13.78L24 17V0Z"></path>
                <path fill-opacity=".5" d="m24 0-8.7 13.78L24 17V0Z"></path>
                <path
                  fill-opacity=".1"
                  d="M11.82 26.5 24 31l12.18-4.5 6.05 2.37L24 36 5.77 28.87l6.05-2.37Z"
                ></path>
                <path
                  fill-opacity=".1"
                  d="M19.11 15.2 24 17l4.89-1.8 6.25 2.44L24 22l-11.14-4.36 6.25-2.45Z"
                ></path>
              </svg>
            </div>
            <p className="font-medium text-detail">Income</p>
          </div>
          <h2
            className="text-32/130 sm:text-40/120 tracking-tight mb-20 text-balance"
            id="real-time-income-assessment"
          >
            Real-time income assessment
          </h2>
          <p className="text-18/170 sm:text-20/170 text-detail text-pretty mb-32">
            Measure gross and net pay, income stability, employment, and
            multiple income sources beyond just the paycheck.
          </p>
          <div className="relative flex items-center gap-8">
            <a
              data-link=""
              data-btn=""
              href="/income/"
              className="h-button-h-md px-button-p-md text-button-md rounded-button-md gap-button-gap-md text-button-text-theme bg-button-bg-theme border-button-border-theme shadow-button-theme backdrop-blur-button-theme cursor-button-theme hover:text-button-text-hover-theme hover:bg-button-bg-hover-theme hover:border-button-border-hover-theme hover:shadow-button-hover-theme border leading-100 flex items-center justify-center py-0 font-medium outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white transition duration-300 ease-out group plausible-event-name=Click+income+explore"
            >
              <span className="pb-button-offset-md relative flex items-center justify-center whitespace-nowrap shrink-0">
                Prism Income
              </span>
              <div className="w-button-text-md h-button-text-md -mr-button-gap-md relative flex items-center justify-center shrink-0 *:w-full *:h-full">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                  width="16"
                  height="16"
                  className="h-auto hover-left group-hover:translate-x-4 transition duration-300 ease-out"
                >
                  <title>Chevron right icon</title>
                  <path
                    fill-rule="evenodd"
                    d="M6.22 4.22a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 0 1-1.06-1.06L8.94 8 6.22 5.28a.75.75 0 0 1 0-1.06Z"
                    clip-rule="evenodd"
                  ></path>
                </svg>
              </div>
            </a>
            <a
              data-link=""
              data-btn=""
              href="/contact-sales/"
              className="h-button-h-md px-button-p-md text-button-md rounded-button-md gap-button-gap-md text-button-text-outline bg-button-bg-outline border-button-border-outline shadow-button-outline backdrop-blur-button-outline cursor-button-outline hover:text-button-text-hover-outline hover:bg-button-bg-hover-outline hover:border-button-border-hover-outline hover:shadow-button-hover-outline border leading-100 flex items-center justify-center py-0 font-medium outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white transition duration-300 ease-out group plausible-event-name=Click+income+contact"
            >
              <span className="pb-button-offset-md relative flex items-center justify-center whitespace-nowrap shrink-0">
                Get in touch
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
