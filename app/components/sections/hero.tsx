import gsap from "gsap";
import SplitText from "gsap/SplitText";
import { useEffect, useRef } from "react";
import { Icons } from "../ui/icons";

export function HeroSection() {
  const headlineSwitchRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<any>(null);

  const switchHeadlineDesktop = () => {
    if (!headlineSwitchRef.current) return;

    const headlines =
      headlineSwitchRef.current.querySelectorAll("[data-headline]");

    // Create SplitText instances for each headline
    const splitTexts = Array.from(headlines).map(
      (headline) => new SplitText(headline, { type: "chars" })
    );

    // Set initial states for all headlines except the first
    splitTexts.forEach((splitText, index) => {
      if (index > 0) {
        gsap.set(splitText.chars, {
          y: 20,
          autoAlpha: 0,
        });
        gsap.set(headlines[index], {
          autoAlpha: 1,
        });
      }
    });

    // Create timeline
    const timeline = gsap.timeline({
      repeat: -1,
      repeatDelay: 1.75,
    });

    // Animate through each headline
    splitTexts.forEach((splitText, index) => {
      const nextIndex = (index + 1) % splitTexts.length;
      const nextSplitText = splitTexts[nextIndex];

      // Fade out current headline
      timeline.to(
        splitText.chars,
        {
          y: -20,
          autoAlpha: 0,
          duration: 0.75,
          stagger: -0.02,
          ease: "power3.in",
        },
        index === 0 ? "+=2" : "+=2"
      );

      // Fade in next headline
      timeline.to(
        nextSplitText.chars,
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          stagger: -0.02,
          ease: "power3.out",
        },
        "-=0.25"
      );
    });

    // Reset first headline for loop
    timeline.set(
      splitTexts[0].chars,
      {
        y: 20,
        autoAlpha: 0,
      },
      "<"
    );

    timeline.to(
      splitTexts[0].chars,
      {
        y: 0,
        autoAlpha: 1,
        duration: 1,
        stagger: -0.02,
        ease: "power3.out",
      },
      "-=0.25"
    );

    return timeline;
  };

  const switchHeadlineMobile = () => {
    if (!headlineSwitchRef.current) return;

    const headlines =
      headlineSwitchRef.current.querySelectorAll("[data-headline]");

    // Create SplitText instances for first 5 headlines (mobile version)
    const splitTexts = Array.from(headlines)
      .slice(0, 5)
      .map((headline) => new SplitText(headline, { type: "chars" }));

    // Set initial states for all headlines except the first
    splitTexts.forEach((splitText, index) => {
      if (index > 0) {
        gsap.set(splitText.chars, {
          y: 20,
          autoAlpha: 0,
        });
        gsap.set(headlines[index], {
          autoAlpha: 1,
        });
      }
    });

    // Create timeline
    const timeline = gsap.timeline({
      repeat: -1,
      repeatDelay: 1.75,
    });

    // Animate through each headline (mobile version uses fewer headlines)
    splitTexts.forEach((splitText, index) => {
      const nextIndex = (index + 1) % splitTexts.length;
      const nextSplitText = splitTexts[nextIndex];

      // Fade out current headline
      timeline.to(
        splitText.chars,
        {
          y: -20,
          autoAlpha: 0,
          duration: 0.75,
          stagger: -0.02,
          ease: "power3.in",
        },
        index === 0 ? "+=2" : "+=2"
      );

      // Fade in next headline
      timeline.to(
        nextSplitText.chars,
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          stagger: -0.02,
          ease: "power3.out",
        },
        "-=0.25"
      );
    });

    // Reset first headline for loop
    timeline.set(
      splitTexts[0].chars,
      {
        y: 20,
        autoAlpha: 0,
      },
      "<"
    );

    timeline.to(
      splitTexts[0].chars,
      {
        y: 0,
        autoAlpha: 1,
        duration: 1,
        stagger: -0.02,
        ease: "power3.out",
      },
      "-=0.25"
    );

    return timeline;
  };

  useEffect(() => {
    // Clean up previous timeline
    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    // Initialize animation based on screen size
    const initAnimation = () => {
      timelineRef.current =
        window.innerWidth > 768
          ? switchHeadlineDesktop()
          : switchHeadlineMobile();
    };

    // Wait for GSAP to load
    initAnimation();

    // Handle resize
    const handleResize = () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
      // Debounce resize
      setTimeout(initAnimation, 100);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, []);

  return (
    <section className="w-full flex items-center justify-center flex-col px-24 relative bg-background overflow-hidden">
      <div className="w-full max-w-1040 relative pt-96 sm:pt-128 md:pt-160 pb-48">
        <div className="relative flex flex-col items-start mb-48">
          <h1
            className="relative text-36/100 sm:text-64/100 md:text-88/100 w-full flex flex-col tracking-[-0.04em] pb-16 sm:pb-24 md:pb-0"
            id="expand-approvals-with-lower-losses-with-score-thin-files-with-catch-fraud-with-estimate-income-with-measure-ability-to-pay-with-see-the-whole-picture-with-cash-flow-underwriting-cash-flow-underwriting"
          >
            <div className="relative text-detail/70 flex gap-16">
              <div
                ref={headlineSwitchRef}
                data-headline-switch
                className="relative pb-8 w-full"
              >
                <div data-headline="1" className="relative whitespace-nowrap">
                  Expand approvals with
                </div>
                <div
                  data-headline="2"
                  className="absolute top-0 left-0 whitespace-nowrap opacity-0"
                >
                  Lower losses with
                </div>
                <div
                  data-headline="3"
                  className="absolute top-0 left-0 whitespace-nowrap opacity-0"
                >
                  Score thin-files with
                </div>
                <div
                  data-headline="4"
                  className="absolute top-0 left-0 whitespace-nowrap opacity-0 tracking-[-0.02em]"
                >
                  Catch fraud with
                </div>
                <div
                  data-headline="5"
                  className="absolute top-0 left-0 whitespace-nowrap opacity-0"
                >
                  Estimate income with
                </div>
                <div
                  data-headline="6"
                  className="absolute top-0 left-0 whitespace-nowrap opacity-0 tracking-[-0.02em]"
                >
                  Measure ability-to-pay with
                </div>
                <div
                  data-headline="7"
                  className="absolute top-0 left-0 whitespace-nowrap opacity-0"
                >
                  See the whole picture with
                </div>
              </div>
            </div>
            <span className="relative pb-16">
              <span className="absolute hidden top-0 left-0 text-detail gradient-text bg-linear-to-r/increasing from-prismstart to-prismend blur-2xl">
                cash flow underwriting
              </span>
              <span className="relative">cash flow underwriting</span>
            </span>
          </h1>

          {/* animated rotations */}
          <div className="relative md:absolute md:right-56 md:bottom-30 flex items-center justify-center">
            <div className="absolute w-full h-full flex items-center justify-center rounded-full overflow-hidden pointer-events-none blur-lg">
              <div className="absolute w-full aspect-square flex items-center justify-center bg-conic/increasing from-prismstart to-prismend animate-spin-10"></div>
            </div>
            <div className="absolute w-full h-full flex items-center justify-center rounded-full overflow-hidden pointer-events-none blur-2xl">
              <div className="absolute w-full aspect-square flex items-center justify-center bg-conic/increasing from-prismstart to-prismend animate-spin-10"></div>
            </div>
            <div className="relative rounded-full shadow-md">
              <a
                data-link=""
                data-btn=""
                href="/contact-sales/"
                className="h-button-h-md px-button-p-md text-button-md rounded-button-md gap-button-gap-md text-button-text-theme bg-button-bg-theme border-button-border-theme shadow-button-theme backdrop-blur-button-theme cursor-button-theme hover:text-button-text-hover-theme hover:bg-button-bg-hover-theme hover:border-button-border-hover-theme hover:shadow-button-hover-theme border leading-100 flex items-center justify-center py-0 font-medium outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white transition duration-300 ease-out group plausible-event-name=Click+hero+contact"
              >
                <span className="pb-button-offset-md relative flex items-center justify-center whitespace-nowrap shrink-0">
                  Get in touch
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
            </div>
          </div>
        </div>

        {/* image */}
        <div aria-hidden="true" className="relative z-10 pt-48 sm:pt-0">
          <div className="relative bg-background rounded-16">
            <div className="relative flex w-full aspect-1/1 sm:aspect-16/9 rounded-16 bg-headline/10 p-1">
              <img src="/img/hero.png" alt="Hero Image" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
