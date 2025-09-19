import { useEffect, useRef } from "react";
import { Icons } from "../ui/icons";

// Custom hook for CashScore animation
function useCashScoreAnimation() {
  const scoreRef = useRef<HTMLDivElement>(null);
  const balancesRef = useRef<HTMLDivElement[]>([]);
  const incomeRef = useRef<HTMLDivElement[]>([]);
  const paymentsRef = useRef<HTMLDivElement[]>([]);
  const borrowingRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // Check if gsap is available
    if (typeof window === "undefined" || !(window as any).gsap) {
      console.warn("GSAP not available");
      return;
    }

    const gsap = (window as any).gsap;
    const scoreElement = scoreRef.current;
    const balancesElements = balancesRef.current.filter(Boolean);
    const incomeElements = incomeRef.current.filter(Boolean);
    const paymentsElements = paymentsRef.current.filter(Boolean);
    const borrowingElements = borrowingRef.current.filter(Boolean);

    if (!scoreElement) return;

    // Score number animation timeline
    const scoreTimeline = gsap.timeline({
      repeatDelay: 2,
      repeat: -1,
    });

    // Progress bars animation timeline
    const barsTimeline = gsap.timeline({
      repeatDelay: 2,
      repeat: -1,
    });

    // Animate score number
    scoreTimeline
      .to(scoreElement, {
        textContent: 720,
        duration: 3,
        ease: "power3.inOut",
        snap: {
          textContent: 1,
        },
      })
      .to(scoreElement, {
        textContent: 580,
        duration: 3,
        ease: "power3.inOut",
        snap: {
          textContent: 1,
        },
      });

    // Animate progress bars
    barsTimeline
      .to([...balancesElements, ...paymentsElements], {
        x: "90%",
        duration: 3,
        ease: "power3.inOut",
      })
      .to(
        incomeElements,
        {
          x: "65%",
          duration: 3,
          ease: "power3.inOut",
        },
        "<"
      )
      .to(
        borrowingElements,
        {
          x: "10%",
          duration: 3,
          ease: "power3.inOut",
        },
        "<"
      )
      .to([...balancesElements, ...paymentsElements], {
        x: "60%",
        duration: 3,
        ease: "power3.inOut",
      })
      .to(
        incomeElements,
        {
          x: "28%",
          duration: 3,
          ease: "power3.inOut",
        },
        "<"
      )
      .to(
        borrowingElements,
        {
          x: "30%",
          duration: 3,
          ease: "power3.inOut",
        },
        "<"
      );

    // Cleanup function
    return () => {
      scoreTimeline.kill();
      barsTimeline.kill();
    };
  }, []);

  return {
    scoreRef,
    balancesRef,
    incomeRef,
    paymentsRef,
    borrowingRef,
  };
}

export function CashScore() {
  const { scoreRef, balancesRef, incomeRef, paymentsRef, borrowingRef } =
    useCashScoreAnimation();

  return (
    <section
      data-section-scores
      id="module-cashscore"
      className="w-full flex items-center justify-center flex-col px-24 relative sm:pt-80 overflow-hidden"
    >
      <div className="w-full max-w-1040 relative flex flex-col-reverse sm:grid sm:grid-cols-2">
        <div aria-hidden="true" className="relative w-full h-full">
          <div className="absolute top-0 right-0 w-full h-full">
            <div className="absolute -top-1 -right-1 w-plus-2 h-plus-2 sm:rounded-t-16 overflow-hidden flex items-center justify-center opacity-50">
              <div
                style={{
                  background:
                    "conic-gradient(in oklch increasing hue from 45deg at 50% 50%,oklch(var(--lch-prismstart)/1) 0deg,oklch(var(--lch-prismend)/1) 90deg,oklch(var(--lch-prismstart)/1) 180deg,oklch(var(--lch-prismend)/1) 270deg,oklch(var(--lch-prismstart)/1) 360deg)",
                }}
                className="absolute flex h-plus-224 w-auto max-w-none aspect-square animate-spin-10"
              ></div>
              <div
                style={{
                  background:
                    "conic-gradient(from 90deg at 50% 50%,oklch(var(--lch-background)/0) 30deg,oklch(var(--lch-background)/1) 45deg,oklch(var(--lch-background)/1) 134.99deg,oklch(var(--lch-background)/0) 135deg,oklch(var(--lch-background)/0) 224.9deg,oklch(var(--lch-background)/1) 225deg,oklch(var(--lch-background)/1) 314.9deg,oklch(var(--lch-background)/0) 345deg)",
                }}
                className="absolute flex h-plus-224 w-auto max-w-none aspect-square animate-spin-40 blur-md"
              ></div>
            </div>
          </div>
          <div className="relative w-full h-full bg-headline/6 sm:rounded-t-16 p-1">
            <div className="relative w-full aspect-square sm:aspect-auto sm:h-full flex flex-col items-center justify-center sm:rounded-t-15 bg-frame overflow-hidden">
              <div className="relative flex flex-col items-center justify-center gap-12 w-full px-24 sm:px-64 pb-12 mask-linear-t">
                <div className="hidden relative px-48 w-full">
                  <div
                    style={{
                      boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                    }}
                    className="relative flex flex-col items-start justify-center gap-12 w-full px-24 pt-20 pb-24 bg-stacklight/6 border border-headline/6 rounded-12 text-detail text-13/130"
                  >
                    <div>Responsible spending</div>
                    <div className="relative flex items-center w-full h-4 bg-headline/10 rounded-full">
                      <div className="absolute left-0 h-full w-5/6 bg-headline/50 rounded-full mask-linear-l"></div>
                      <div className="absolute left-5/6 -ml-6 w-12 h-12 bg-detail rounded-full shadow-md"></div>
                    </div>
                  </div>
                </div>
                <div className="relative px-24 w-full">
                  <div
                    style={{
                      boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                    }}
                    className="relative flex flex-col items-start justify-center gap-12 w-full px-24 pt-20 pb-24 bg-stacklight/6 border border-headline/6 rounded-12 text-detail text-13/130"
                  >
                    <div>Account balances</div>
                    <div className="relative w-full flex items-center">
                      <div className="relative flex items-center w-full h-4 bg-headline/10 rounded-full overflow-hidden">
                        <div
                          ref={(el) => {
                            if (el && !balancesRef.current.includes(el)) {
                              balancesRef.current.push(el);
                            }
                          }}
                          style={{ transform: "translateX(60%)" }}
                          className="absolute right-full w-full h-full bg-headline/50 rounded-full mask-linear-l"
                        ></div>
                      </div>
                      <div
                        ref={(el) => {
                          if (el && !balancesRef.current.includes(el)) {
                            balancesRef.current.push(el);
                          }
                        }}
                        style={{ transform: "translateX(60%)" }}
                        className="absolute right-full w-full h-full flex items-center"
                      >
                        <div className="absolute -right-6 w-12 h-12 bg-detail rounded-full shadow-md"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                  }}
                  className="relative flex flex-col items-start justify-center gap-12 w-full px-24 pt-20 pb-24 bg-stacklight/6 border border-headline/6 rounded-12 text-detail text-13/130"
                >
                  <div>Income stability</div>
                  <div className="relative w-full flex items-center">
                    <div className="relative flex items-center w-full h-4 bg-headline/10 rounded-full overflow-hidden">
                      <div
                        ref={(el) => {
                          if (el && !incomeRef.current.includes(el)) {
                            incomeRef.current.push(el);
                          }
                        }}
                        style={{ transform: "translateX(28%)" }}
                        className="absolute right-full w-full h-full bg-headline/50 rounded-full mask-linear-l"
                      ></div>
                    </div>
                    <div
                      ref={(el) => {
                        if (el && !incomeRef.current.includes(el)) {
                          incomeRef.current.push(el);
                        }
                      }}
                      style={{ transform: "translateX(28%)" }}
                      className="absolute right-full w-full h-full flex items-center"
                    >
                      <div className="absolute -right-6 w-12 h-12 bg-detail rounded-full shadow-md"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative z-10 flex flex-col items-center w-full px-16 sm:px-48">
                <div className="relative rounded-12 p-1 overflow-hidden shadow-xl">
                  <div className="absolute -top-1 -left-1 w-plus-2 h-plus-2 flex items-center justify-center overflow-hidden blur-md">
                    <div
                      style={{
                        background:
                          "conic-gradient(in oklch increasing hue from 45deg at 50% 50%,oklch(var(--lch-prismstart)/1) 0deg,oklch(var(--lch-prismend)/1) 90deg,oklch(var(--lch-prismstart)/1) 180deg,oklch(var(--lch-prismend)/1) 270deg,oklch(var(--lch-prismstart)/1) 360deg)",
                      }}
                      className="absolute flex h-plus-320 w-auto max-w-none aspect-square animate-spin-10"
                    ></div>
                    <div
                      style={{
                        background:
                          "conic-gradient(from 90deg at 50% 50%,oklch(var(--lch-frame)/0) 30deg,oklch(var(--lch-frame)/1) 45deg,oklch(var(--lch-frame)/1) 134.99deg,oklch(var(--lch-frame)/0) 135deg,oklch(var(--lch-frame)/0) 224.9deg,oklch(var(--lch-frame)/1) 225deg,oklch(var(--lch-frame)/1) 314.9deg,oklch(var(--lch-frame)/0) 345deg)",
                      }}
                      className="absolute flex h-plus-320 w-auto max-w-none aspect-square animate-spin-40 blur-md"
                    ></div>
                  </div>
                  <div className="relative grid grid-cols-2 w-full gap-24 items-center justify-center p-16 sm:p-24 bg-frame rounded-11 z-10 text-detail">
                    <div className="absolute top-0 left-0 w-full h-full rounded-11 bg-stacklight/10"></div>
                    <div className="relative flex items-center justify-center">
                      <Icons.cashScoreLogo className="h-64 md:h-96" />
                    </div>
                    <div className="relative flex flex-col items-center gap-8">
                      <div className="text-12/100 sm:text-14/100 text-center font-medium">
                        Applicant Score
                      </div>
                      <div className="relative flex items-center justify-center px-24 pt-10 pb-8 border border-headline/8 bg-stacklight/30 rounded-8 shadow-lg overflow-hidden">
                        <div
                          ref={scoreRef}
                          className="text-32/110 md:text-48/110 text-headline font-mono tracking-tighter"
                        >
                          580
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative flex flex-col items-center justify-center gap-12 pt-12 w-full px-24 sm:px-64 mask-linear-b">
                <div
                  style={{
                    boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                  }}
                  className="relative flex flex-col items-start justify-center gap-12 w-full px-24 pt-20 pb-24 bg-stacklight/6 border border-headline/6 rounded-12 text-detail text-13/130"
                >
                  <div>Bill payments</div>
                  <div className="relative w-full flex items-center">
                    <div className="relative flex items-center w-full h-4 bg-headline/10 rounded-full overflow-hidden">
                      <div
                        ref={(el) => {
                          if (el && !paymentsRef.current.includes(el)) {
                            paymentsRef.current.push(el);
                          }
                        }}
                        style={{ transform: "translateX(60%)" }}
                        className="absolute right-full w-full h-full bg-headline/50 rounded-full mask-linear-l"
                      ></div>
                    </div>
                    <div
                      ref={(el) => {
                        if (el && !paymentsRef.current.includes(el)) {
                          paymentsRef.current.push(el);
                        }
                      }}
                      style={{ transform: "translateX(60%)" }}
                      className="absolute right-full w-full h-full flex items-center"
                    >
                      <div className="absolute -right-6 w-12 h-12 bg-detail rounded-full shadow-md"></div>
                    </div>
                  </div>
                </div>
                <div className="relative px-24 w-full">
                  <div
                    style={{
                      boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                    }}
                    className="relative flex flex-col items-start justify-center gap-12 w-full px-24 pt-20 pb-24 bg-stacklight/6 border border-headline/6 rounded-12 text-detail text-13/130"
                  >
                    <div>Borrowing activity</div>
                    <div className="relative w-full flex items-center">
                      <div className="relative flex items-center w-full h-4 bg-headline/10 rounded-full overflow-hidden">
                        <div
                          ref={(el) => {
                            if (el && !borrowingRef.current.includes(el)) {
                              borrowingRef.current.push(el);
                            }
                          }}
                          style={{ transform: "translateX(30%)" }}
                          className="absolute right-full w-full h-full bg-headline/50 rounded-full mask-linear-l"
                        ></div>
                      </div>
                      <div
                        ref={(el) => {
                          if (el && !borrowingRef.current.includes(el)) {
                            borrowingRef.current.push(el);
                          }
                        }}
                        style={{ transform: "translateX(30%)" }}
                        className="absolute right-full w-full h-full flex items-center"
                      >
                        <div className="absolute -right-6 w-12 h-12 bg-detail rounded-full shadow-md"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="hidden relative px-48 w-full">
                  <div
                    style={{
                      boxShadow: "0 .25rem .5rem 0 oklch(var(--lch-black)/.04)",
                    }}
                    className="relative flex flex-col items-start justify-center gap-12 w-full px-24 pt-20 pb-24 bg-stacklight/6 border border-headline/6 rounded-12 text-detail text-13/130"
                  >
                    <div>Risky behaviors</div>
                    <div className="relative flex items-center w-full h-4 bg-headline/10 rounded-full">
                      <div className="absolute left-0 h-full w-1/6 bg-headline/50 rounded-full mask-linear-l"></div>
                      <div className="absolute left-1/6 -ml-6 w-12 h-12 bg-detail rounded-full shadow-md"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          id="insights"
          className="relative flex flex-col items-start pt-48 pb-40 sm:pt-80 sm:pb-80 sm:pl-80"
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
                  fill-opacity=".2"
                  d="m24 22 11.14-4.36 4.73 7.5L24 31v-9Z"
                ></path>
                <path
                  fill-opacity=".5"
                  d="m24 22-11.14-4.36-4.73 7.5L24 31v-9Z"
                ></path>
                <path fill-opacity=".5" d="m24 0 8.7 13.78L24 17V0Z"></path>
                <path d="m24 0-8.7 13.78L24 17V0Z"></path>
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
            <div className="relative flex items-start">
              <p className="font-medium text-detail">CashScore</p>
              <span className="text-10/100 inline-block -ml-1 translate-y-3 opacity-40">
                ®
              </span>
            </div>
          </div>
          <h2
            className="text-32/130 sm:text-40/120 tracking-tight mb-20 text-balance"
            id="advanced-cash-flow-underwriting-in-a-simple-3-digit-score"
          >
            Advanced cash flow underwriting, in a simple 3-digit score
          </h2>
          <p className="text-18/170 sm:text-20/170 text-detail mb-32">
            Predict credit risk and first-party fraud using scores built from
            millions of observations across lenders and products.
          </p>
          <div className="relative flex items-center gap-8">
            <a
              data-link
              data-btn
              href="/cashscore/"
              className="h-button-h-md px-button-p-md text-button-md rounded-button-md gap-button-gap-md text-button-text-theme bg-button-bg-theme border-button-border-theme shadow-button-theme backdrop-blur-button-theme cursor-button-theme hover:text-button-text-hover-theme hover:bg-button-bg-hover-theme hover:border-button-border-hover-theme hover:shadow-button-hover-theme border leading-100 flex items-center justify-center py-0 font-medium outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white transition duration-300 ease-out group plausible-event-name=Click+cashscore+explore"
            >
              <span className="pb-button-offset-md relative flex items-center justify-center whitespace-nowrap shrink-0">
                Explore CashScore
                <span className="text-10/100 inline-block -ml-2 -translate-y-4">
                  ®
                </span>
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
              data-link
              data-btn
              href="/contact-sales/"
              className="h-button-h-md px-button-p-md text-button-md rounded-button-md gap-button-gap-md text-button-text-outline bg-button-bg-outline border-button-border-outline shadow-button-outline backdrop-blur-button-outline cursor-button-outline hover:text-button-text-hover-outline hover:bg-button-bg-hover-outline hover:border-button-border-hover-outline hover:shadow-button-hover-outline border leading-100 flex items-center justify-center py-0 font-medium outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white transition duration-300 ease-out group plausible-event-name=Click+cashscore+contact"
            >
              <span className="pb-button-offset-md relative flex items-center justify-center whitespace-nowrap shrink-0">
                Get in touch
              </span>
            </a>
          </div>
        </div>
      </div>
      <div className="w-full max-w-1040 relative flex flex-col items-center justify-center -mt-2 bg-background -ml-2">
        <ul className="relative w-full grid sm:grid-cols-3 gap-24 md:gap-96 text-16/150 text-detail sm:border-y border-headline/10">
          <li className="relative pt-48 sm:py-40 border-l border-headline/8 border-dashed tracking-tight">
            <div className="relative flex flex-col gap-8 mb-4">
              <div className="relative flex items-start gap-12 -ml-1">
                <div className="w-2 h-18 bg-linear-to-br/decreasing from-success to-error mt-4"></div>
                <h3
                  className="text-16/140 sm:text-18/140 font-medium text-headline"
                  id="30percent-predictive-lift-over-traditional-credit-scores-alone"
                >
                  30% predictive lift over traditional credit scores alone
                </h3>
              </div>
              <p className="pl-14">
                Predicts risk accurately and independently of credit scores
              </p>
            </div>
          </li>
          <li className="relative sm:py-40 border-l border-headline/10 border-dashed tracking-tight">
            <div className="relative flex flex-col gap-8 mb-4">
              <div className="relative flex items-start gap-12 -ml-1">
                <div className="w-2 h-18 bg-linear-to-br/increasing from-success to-tertiary mt-4"></div>
                <h3
                  className="text-16/140 sm:text-18/140 font-medium text-headline"
                  id="proven-and-mature"
                >
                  Proven and mature
                </h3>
              </div>
              <p className="pl-14 max-w-256">
                Used by top banks and fintechs for billions in originations
              </p>
            </div>
          </li>
          <li className="relative sm:pb-24 sm:py-40 border-l border-headline/10 border-dashed tracking-tight">
            <div className="relative flex flex-col gap-8 mb-4">
              <div className="relative flex items-start gap-12 -ml-1">
                <div className="w-2 h-18 bg-linear-to-br/decreasing from-success to-tertiary mt-4"></div>
                <h3
                  className="text-16/140 sm:text-18/140 font-medium text-headline"
                  id="built-for-credit-decisions"
                >
                  Built for credit decisions
                </h3>
              </div>
              <p className="pl-14">
                FCRA-compliant with explainable adverse action reasons provided
              </p>
            </div>
          </li>
        </ul>
        <p className="relative text-11/100 text-detail/70 pt-24 sm:pt-16 pb-4">
          * Average lift based on Prism's analysis when CashScore is added to
          traditional credit scores across a wide range of client portfolios.
          Predictability based on KS.
        </p>
      </div>
    </section>
  );
}
