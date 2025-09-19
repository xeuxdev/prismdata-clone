import React from "react";
import { Icons } from "../ui/icons";

export function Spotlight() {
  return (
    <section className="w-full flex items-center justify-center flex-col px-24 relative pt-96 sm:pt-128 pb-0 sm:pb-32">
      <div className="w-full max-w-1040 relative grid sm:grid-cols-3 gap-16">
        <div className="relative flex flex-col items-start sm:col-span-3 md:col-span-2">
          <Icons.quote className="h-auto absolute w-24 top-48 -left-26 text-headline/40" />
          <h2
            className="relative text-18/150 font-medium text-detail pb-16"
            id="customer-spotlight"
          >
            Customer spotlight
          </h2>
          <div className="relative w-full mb-20">
            <p className="text-36/130 tracking-tight text-pretty inline">
              Prism reliably delivers high-quality predictive insights from cash
              flow data, allowing us to approve significantly more good
              borrowers without taking on additional risk.
            </p>
            <Icons.quote className="h-auto inline w-24 -translate-y-16 text-headline/40" />
          </div>
          <div className="relative flex items-center gap-16">
            <div className="relative w-56 h-56 flex items-center justify-center rounded-16 overflow-hidden bg-foreground">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/img/z7Hh1eUcV8-256.webp 256w"
                />
                <img
                  src="/img/z7Hh1eUcV8-256.jpeg"
                  width="256"
                  alt=""
                  className="absolut w-full h-full"
                  height="256"
                />
              </picture>
            </div>
            <div className="relative">
              <p className="text-18/120 font-medium">Max Axler</p>
              <p className="text-detail">Chief Credit Officer, Synchrony</p>
            </div>
          </div>
        </div>
        <div className="relative block sm:hidden md:block translate-y-8 pt-32 sm:pt-0 px-48">
          <div className="relative w-full h-auto grid grid-cols-2 grid-rows-2">
            <div></div>
            <div className="relative z-10 w-full aspect-square flex items-center justify-center bg-white border border-edge/6 shadow-xl rounded-t-16 rounded-br-16 shrink-0">
              <svg
                width="64"
                height="64"
                viewBox="0 0 64 64"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                className="w-112 h-auto text-[#fbc600]"
              >
                <title>Synchrony logo</title>
                <path d="M23.9326 32.5H16V53h7.9326V32.5ZM35.6057 12v41h-7.9326V12h7.9326Zm11.6086 0v20.5h-7.868V12h7.868Z"></path>
              </svg>
            </div>
            <div className="relative z-10 w-full aspect-square flex items-center justify-center bg-frame border border-edge/6 shadow-xl rounded-b-16 rounded-tl-16 overflow-hidden shrink-0">
              <div className="absolute w-full h-full bg-conic-[at_100%_0%] from-[#EFA2C4]/10 from-50% to-100% to-[#EFA2C4]/0 mask-radial-tr"></div>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                className="h-auto relative w-64"
              >
                <title>Prism logo</title>
                <path d="M0.426188 8.19876H7.81475V15.5756C7.81475 15.9536 8.27427 16.1423 8.54181 15.8741L15.8756 8.52335C16.1421 8.25612 15.9521 7.80124 15.5738 7.80124H8.18523L8.18524 0.424424C8.18524 0.0463975 7.72572 -0.142285 7.45817 0.125883L0.124458 7.47665C-0.142152 7.74388 0.0479174 8.19876 0.426188 8.19876Z"></path>
                <path d="M11.0055 3.15917C10.8655 3.18243 10.8655 3.38301 11.0055 3.40626C11.8007 3.53824 12.4238 4.15876 12.5563 4.9506C12.5796 5.09016 12.7811 5.09016 12.8044 4.9506C12.937 4.15876 13.5601 3.53825 14.3552 3.40626C14.4953 3.383 14.4953 3.18243 14.3552 3.15917C13.5601 3.0272 12.937 2.40668 12.8044 1.61483C12.7811 1.47529 12.5796 1.47528 12.5563 1.61483C12.4238 2.40668 11.8007 3.0272 11.0055 3.15917Z"></path>
              </svg>
            </div>
            <div></div>
            <div className="absolute w-full h-full flex items-center justify-center">
              <div className="absolute w-3/6 flex aspect-square border border-headline/20 border-dashed rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
