import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import { Icons } from "../ui/icons";

export function LogoSection() {
  const logosRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const swapLogos = () => {
      if (!logosRef.current) return;

      const logoCells = logosRef.current.querySelectorAll("[data-logo-cell]");

      logoCells.forEach((cell) => {
        const logos = cell.querySelectorAll("[data-logo]");
        const [firstLogo, secondLogo, thirdLogo] = logos;

        if (!firstLogo || !secondLogo || !thirdLogo) return;

        gsap
          .timeline({
            repeat: -1,
          })
          .to(
            firstLogo,
            {
              x: "-100%",
              autoAlpha: 0,
              duration: 2,
              ease: "power3.inOut",
            },
            4
          )
          .to(
            secondLogo,
            {
              x: 0,
              autoAlpha: 1,
              duration: 2,
              ease: "power3.inOut",
            },
            4
          )
          .set(firstLogo, {
            x: "100%",
            autoAlpha: 0,
            duration: 0,
            ease: "none",
          })
          .to(
            secondLogo,
            {
              x: "-100%",
              autoAlpha: 0,
              duration: 2,
              ease: "power3.inOut",
            },
            "+=2"
          )
          .to(
            thirdLogo,
            {
              x: 0,
              autoAlpha: 1,
              duration: 2,
              ease: "power3.inOut",
            },
            "<"
          )
          .set(secondLogo, {
            x: "100%",
            autoAlpha: 0,
            duration: 0,
            ease: "none",
          })
          .to(
            thirdLogo,
            {
              x: "-100%",
              autoAlpha: 0,
              duration: 2,
              ease: "power3.inOut",
            },
            "+=2"
          )
          .to(
            firstLogo,
            {
              x: 0,
              autoAlpha: 1,
              duration: 2,
              ease: "power3.inOut",
            },
            "<"
          )
          .set(thirdLogo, {
            x: "100%",
            autoAlpha: 0,
            duration: 0,
            ease: "none",
          });
      });
    };

    // Initialize the animation
    swapLogos();

    // Cleanup function to kill GSAP timelines on unmount
    return () => {
      gsap.killTweensOf("[data-logo]");
    };
  }, []);

  return (
    <section className="relative w-full flex flex-col items-center justify-center -mt-16 sm:pb-48 px-24">
      <div className="relative w-full sm:max-w-1040 flex items-center justify-between pt-32 pb-16 text-14/100">
        <p className="relative text-detail">Trusted by industry leaders</p>
        <a
          href="/"
          className="hidden relative sm:flex items-center gap-2 font-medium h-28 px-8 -mr-10 rounded-full outline-none hover:text-linkhover focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white transition duration-300 ease-out group plausible-event-name=Click+social+case-studies"
        >
          <div className="pb-1">View case studies</div>
          <Icons.chevronRight className="h-auto hover-left w-14 group-hover:translate-x-2 transition duration-300 ease-out" />
        </a>
      </div>
      <div
        ref={logosRef}
        data-logos-swap
        className="relative grid grid-cols-2 sm:grid-cols-4 w-full max-w-1040 gap-8 sm:gap-16 text-detail pb-12 sm:pb-0"
      >
        <div
          data-logo-cell
          className="relative flex items-center justify-center h-64 sm:h-80 overflow-hidden bg-headline/6 p-1 rounded-12 sm:rounded-16"
        >
          <div className="relative w-full h-full rounded-11 sm:rounded-15 bg-highlight/10"></div>
          <div
            data-logo="1"
            className="absolute top-0 left-0 flex items-center justify-center w-full h-full"
          >
            <Icons.citiLogo className="h-20 sm:h-24 w-auto" />
          </div>
          <div
            data-logo="2"
            style={{
              visibility: "hidden",
              opacity: 0,
              transform: "translateX(100%)",
            }}
            className="absolute top-0 left-0 flex items-center justify-center w-full h-full"
          >
            <Icons.lexisLogo className="h-auto w-96 sm:w-128" />
          </div>
          <div
            data-logo="3"
            style={{
              visibility: "hidden",
              opacity: 0,
              transform: "translateX(100%)",
            }}
            className="absolute top-0 left-0 flex items-center justify-center w-full h-full"
          >
            <Icons.stepLogo className="h-auto w-40 sm:w-56 mb-2" />
          </div>
        </div>
        <div
          data-logo-cell
          className="relative flex items-center justify-center h-64 sm:h-80 overflow-hidden bg-headline/6 p-1 rounded-12 sm:rounded-16"
        >
          <div className="relative w-full h-full rounded-11 sm:rounded-15 bg-highlight/10"></div>
          <div
            data-logo="1"
            className="absolute top-0 left-0 flex items-center justify-center w-full h-full"
          >
            <Icons.synchronyLogo className="h-auto w-84 sm:w-112" />
          </div>
          <div
            data-logo="2"
            style={{
              visibility: "hidden",
              opacity: 0,
              transform: "translateX(100%)",
            }}
            className="absolute top-0 left-0 flex items-center justify-center w-full h-full"
          >
            <Icons.adfLogo className="h-18 sm:h-24 w-auto" />
          </div>
          <div
            data-logo="3"
            style={{
              visibility: "hidden",
              opacity: 0,
              transform: "translateX(100%)",
            }}
            className="absolute top-0 left-0 flex items-center justify-center w-full h-full"
          >
            <Icons.giggleLogo className="h-auto w-64 sm:w-96" />
          </div>
        </div>
        <div
          data-logo-cell
          className="relative flex items-center justify-center h-64 sm:h-80 overflow-hidden bg-headline/6 p-1 rounded-12 sm:rounded-16"
        >
          <div className="relative w-full h-full rounded-11 sm:rounded-15 bg-highlight/10"></div>
          <div
            data-logo="1"
            className="absolute top-0 left-0 flex items-center justify-center w-full h-full"
          >
            <Icons.plaidLogo className="h-auto w-68 sm:w-96" />
          </div>
          <div
            data-logo="2"
            style={{
              visibility: "hidden",
              opacity: 0,
              transform: "translateX(100%)",
            }}
            className="absolute top-0 left-0 flex items-center justify-center w-full h-full"
          >
            <Icons.lexisLogo className="h-auto w-80 sm:w-112" />
          </div>
          <div
            data-logo="3"
            style={{
              visibility: "hidden",
              opacity: 0,
              transform: "translateX(100%)",
            }}
            className="absolute top-0 left-0 flex items-center justify-center w-full h-full"
          >
            <Icons.rentableLogo className="h-18 sm:h-28 w-auto" />
          </div>
        </div>
        <div
          data-logo-cell
          className="relative flex items-center justify-center h-64 sm:h-80 overflow-hidden bg-headline/6 p-1 rounded-12 sm:rounded-16"
        >
          <div className="relative w-full h-full rounded-11 sm:rounded-15 bg-highlight/10"></div>
          <div
            data-logo="1"
            className="absolute top-0 left-0 flex items-center justify-center w-full h-full"
          >
            <Icons.rentableLogo className="h-22 sm:h-22 w-auto sm:mt-4" />
          </div>
          <div
            data-logo="2"
            style={{
              visibility: "hidden",
              opacity: 0,
              transform: "translateX(100%)",
            }}
            className="absolute top-0 left-0 flex items-center justify-center w-full h-full"
          >
            <Icons.rentableLogo className="h-22 sm:h-22 w-auto sm:mt-4" />
          </div>
          <div
            data-logo="3"
            style={{
              visibility: "hidden",
              opacity: 0,
              transform: "translateX(100%)",
            }}
            className="absolute top-0 left-0 flex items-center justify-center w-full h-full"
          >
            <Icons.rentableLogo className="h-22 sm:h-22 w-auto sm:mt-4" />
          </div>
        </div>
      </div>
      <div className="w-full max-w-1040 relative flex items-center justify-end pt-12 pb-12 text-14/100">
        <a
          href="/case-studies/"
          className="flex sm:hidden relative items-center gap-2 font-medium h-28 px-8 -mr-10 rounded-full outline-none hover:text-linkhover focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white transition duration-300 ease-out group"
        >
          <div className="pb-1">View case studies</div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16"
            width="16"
            height="16"
            className="h-auto hover-left w-14 group-hover:translate-x-2 transition duration-300 ease-out"
          >
            <title>Chevron right icon</title>
            <path
              fill-rule="evenodd"
              d="M6.22 4.22a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 0 1-1.06-1.06L8.94 8 6.22 5.28a.75.75 0 0 1 0-1.06Z"
              clip-rule="evenodd"
            ></path>
          </svg>
        </a>
      </div>
    </section>
  );
}
