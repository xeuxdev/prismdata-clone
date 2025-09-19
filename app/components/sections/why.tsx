import React from "react";
import { Icons } from "../ui/icons";

export function WhySection() {
  return (
    <section className="relative w-full flex items-center justify-center flex-col px-24">
      <div className="w-full max-w-1040 relative pt-48 sm:pt-80 mb-48">
        <div className="relative flex flex-col items-start gap-18 mb-10 text-18/150 font-medium text-headline">
          <div className="relative flex items-center justify-center w-16 h-16">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 16 16"
              width="16"
              height="16"
              className="h-auto absolute w-22"
            >
              <title>Star icon</title>
              <path d="M.47 7.41c-.63.1-.63 1 0 1.11a8.46 8.46 0 0 1 6.97 6.94c.1.63 1.01.63 1.12 0a8.46 8.46 0 0 1 6.97-6.94c.63-.1.63-1 0-1.1A8.46 8.46 0 0 1 8.56.46c-.1-.63-1.01-.63-1.12 0A8.46 8.46 0 0 1 .47 7.41Z"></path>
            </svg>
          </div>
          <p>Why Prism?</p>
        </div>
        <h2
          className="relative text-32/120 sm:text-56/120 tracking-tight"
          id="bank-grade-security-seamless-integration-and-enterprise-scale-reliability."
        >
          <span className="gradient-text bg-detail/70">Bank-grade </span>
          security,{" "}
          <span className="gradient-text bg-detail/70">seamless </span>
          integration,{" "}
          <span className="tracking-[-0.015em]">
            <span className="gradient-text bg-detail/70">
              and enterprise-scale{" "}
            </span>
            reliability.
          </span>
        </h2>
      </div>
      <div className="relative w-full sm:max-w-1040 grid grid-cols-1 sm:grid-cols-2 gap-16 sm:mb-48">
        <div className="relative flex w-full h-auto sm:h-576 bg-headline/10 rounded-16 p-1">
          <div className="relative w-full h-full flex flex-col-reverse sm:flex-col bg-frame rounded-15">
            <div
              aria-hidden="true"
              className="relative flex flex-col gap-16 w-full h-full p-24 sm:p-32"
            >
              <div className="relative flex items-start w-full h-128 sm:flex-1 p-16 border border-headline/6 border-dashed rounded-12 shadow-lg overflow-hidden">
                <div className="absolute top-8 left-8 flex items-center text-14/100 font-medium h-24 px-6 rounded-4 border border-headline/10 bg-foreground shadow-md">
                  API
                </div>
                <div className="absolute -top-6 left-96 w-full h-400 ">
                  <div className="relative w-full h-full overflow-hidden">
                    <div className="relative w-full h-full bg-linear-to-t from-stacklight/50 to-stacklight/0 shadow-md rounded-tl-8 text-white overflow-hidden">
                      <div className="relative flex flex-col w-full font-mono text-12/100 pl-10 pt-12">
                        <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                          <div className="gradient-text bg-white/30">01</div>
                          <div>
                            cashscore = requests.post
                            <span style={{ color: "#f8d940" }}>(</span>
                          </div>
                        </div>
                        <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                          <div className="gradient-text bg-white/30">02</div>
                          <div className="pl-20">PRISM_URL,</div>
                        </div>
                        <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                          <div className="gradient-text bg-white/30">03</div>
                          <div className="pl-20 whitespace-nowrap">
                            headers=
                            <span style={{ color: "#da6fd6" }}>"{"{"}"</span>
                            <span style={{ color: "#c3937c" }}>
                              "Authorization"
                            </span>
                            :
                            <span style={{ color: "#c3937c" }}>
                              "Bearer YOUR_API_KEY"
                            </span>
                          </div>
                        </div>
                        <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                          <div className="gradient-text bg-white/30">04</div>
                          <div className="pl-20">
                            params=
                            <span style={{ color: "#da6fd6" }}>{"{"}</span>
                            <span style={{ color: "#c3937c" }}>
                              "cashscore"
                            </span>
                            : <span style={{ color: "#b5cea8" }}>4</span>
                            <span style={{ color: "#da6fd6" }}>{"}"}</span>
                          </div>
                        </div>
                        <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                          <div className="gradient-text bg-white/30">05</div>
                          <div className="pl-20">
                            json=<span style={{ color: "#da6fd6" }}>{"{"}</span>
                            CASH_FLOW_DATA
                            <span style={{ color: "#da6fd6" }}>{"}"}</span>
                          </div>
                        </div>
                        <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                          <div className="gradient-text bg-white/30">06</div>
                          <div style={{ color: "#f8d940" }}>)</div>
                        </div>
                        <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                          <div className="gradient-text bg-white/30">07</div>
                        </div>
                        <div className="relative w-full overflow-hidden flex items-start justify-start gap-14 py-4">
                          <div className="gradient-text bg-white/30">08</div>
                          <div>
                            <span style={{ color: "#4c86b7" }}>if </span>
                            cashscore &gt;
                            <span style={{ color: "#b5cea8" }}>250</span>:
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-end w-full p-16 border border-headline/6 border-dashed rounded-12 shadow-lg overflow-hidden">
                <div className="relative sm:absolute sm:top-8 sm:left-8 flex items-center text-14/100 font-medium h-24 px-6 rounded-4 border border-headline/10 bg-foreground shadow-md">
                  CRAs
                </div>
                <div className="grid grid-cols-2 gap-16 pt-12 sm:pt-0">
                  <div className="relative flex items-center justify-center bg-background text-headline h-64 rounded-8 px-24">
                    <Icons.plaidLogo className="h-auto w-112" />
                  </div>
                  <div className="relative flex items-center justify-center bg-background text-headline h-64 rounded-8 px-24">
                    <Icons.equifaxLogo className="h-auto w-112" />
                  </div>
                </div>
              </div>
              <div className="relative flex sm:items-center w-full p-16 border border-headline/6 border-dashed rounded-12 shadow-lg overflow-hidden">
                <div className="absolute top-8 left-8 flex items-center text-14/100 font-medium h-24 px-6 rounded-4 border border-headline/10 bg-foreground shadow-md">
                  DEs
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-32">
                  <div className="relative flex items-center justify-center bg-background text-headline rounded-8 h-32 px-12">
                    <Icons.alloyLogo className="h-auto w-56" />
                  </div>
                  <div className="relative flex items-center justify-center bg-background text-headline rounded-8 h-32 px-12">
                    <Icons.gdsLogo className="h-auto w-56" />
                  </div>
                  <div className="relative flex items-center justify-center bg-background text-headline rounded-8 h-32 px-12">
                    <Icons.neofinLogo className="h-auto w-56" />
                  </div>
                  <div className="relative flex items-center justify-center bg-background text-headline rounded-8 h-32 px-12">
                    <Icons.provenirLogo className="h-auto w-96" />
                  </div>
                  <div className="relative flex items-center justify-center bg-background text-headline rounded-8 h-32 px-12">
                    <Icons.takLogo className="h-auto w-56" />
                  </div>
                  <div className="relative flex items-center justify-center bg-background text-headline rounded-8 h-32 px-12">
                    <Icons.dmsLogo className="h-auto w-36" />
                  </div>
                  <div className="relative flex items-center justify-center bg-background text-headline rounded-8 h-32 px-12">
                    <Icons.oscilarLogo className="h-auto w-64" />
                  </div>
                  <div className="relative flex items-center justify-center bg-background text-headline rounded-8 h-32 px-12">
                    <Icons.zootLogo className="h-auto w-56" />
                  </div>
                </div>
              </div>
            </div>
            <div className="relative w-full shrink-0 px-24 sm:px-32 pt-24 sm:pt-0 pb-8 sm:pb-32">
              <div className="relative flex mb-8 items-center justify-between gap-12">
                <h3
                  className="text-20/110 sm:text-22/110 font-medium text-balance"
                  id="easy-integration"
                >
                  Easy Integration
                </h3>
              </div>
              <p className="text-detail">
                Available via secure API and through leading aggregators, CRAs,
                and decision engines.
              </p>
            </div>
          </div>
        </div>
        <div className="relative grid grid-rows-2 gap-16">
          <div className="relative flex min-h-256 sm:min-h-none bg-headline/10 rounded-16 p-1">
            <div className="relative w-full h-full flex flex-col justify-end bg-frame rounded-15 overflow-hidden">
              <div className="absolute w-full h-full">
                <div className="relative w-full h-full">
                  <div className="absolute w-full h-full mask-linear-l">
                    <div className="relative flex flex-col items-center justify-center gap-1 w-full h-full">
                      <div className="absolute w-full h-full top-0 left-0 bg-linear-to-br/decreasing from-error to-success"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                    </div>
                  </div>
                  <div className="z-10 absolute flex items-center justify-center top-16 sm:top-32 right-16 sm:right-32 w-64 h-64 bg-middleground overflow-hidden rounded-full border border-headline/4 shadow-xl">
                    <div className="relative flex items-center justify-center w-full h-full">
                      <div className="absolute w-32 h-30 bg-linear-to-b/increasing from-success to-error"></div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        width="24"
                        height="24"
                        className="h-auto absolute w-32 text-middleground"
                      >
                        <title>Lock icon</title>
                        <path d="M5.69 11.69a1.5 1.5 0 0 1 1.06-.44h10.5a1.5 1.5 0 0 1 1.5 1.5v6.75a1.5 1.5 0 0 1-1.5 1.5H6.75a1.5 1.5 0 0 1-1.5-1.5v-6.75c0-.4.16-.78.44-1.06Zm2.56-4.94v3h7.5v-3a3.75 3.75 0 0 0-7.5 0Z"></path>
                        <path
                          fill-rule="evenodd"
                          d="M24 0H0v24h24V0ZM12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3A5.25 5.25 0 0 0 12 1.5Z"
                          clip-rule="evenodd"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <div className="absolute w-full h-full top-0 left-0 bg-gradient-to-t from-frame to-frame/40"></div>
                  <div className="absolute w-full h-3/4 bottom-0 left-0 bg-gradient-to-t from-frame to-frame/40"></div>
                </div>
              </div>
              <div className="relative w-full shrink-0 px-24 sm:px-32 pb-24 sm:pb-32">
                <h3
                  className="text-20/110 sm:text-22/110 font-medium mb-10 text-balance"
                  id="safe-and-secure"
                >
                  Safe and Secure
                </h3>
                <p className="text-detail">
                  Our solutions are purpose built for bank-grade regulatory
                  compliance and data security standards.
                </p>
              </div>
            </div>
          </div>
          <div className="relative flex min-h-256 sm:min-h-none bg-headline/10 rounded-16 p-1">
            <div className="relative w-full h-full flex flex-col justify-end bg-frame rounded-15 overflow-hidden">
              <div className="absolute w-full h-full">
                <div className="relative w-full h-full">
                  <div className="absolute w-full h-full mask-linear-l">
                    <div className="relative flex flex-col items-center justify-center gap-1 w-full h-full">
                      <div className="absolute w-full h-full top-0 left-0 bg-linear-to-b/decreasing from-success to-error"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                      <div className="z-10 flex w-full h-full bg-frame"></div>
                    </div>
                  </div>
                  <div className="z-10 absolute flex items-center justify-center top-16 sm:top-32 right-16 sm:right-32 w-64 h-64 bg-middleground overflow-hidden rounded-full border border-headline/4 shadow-xl">
                    <div className="relative flex items-center justify-center w-full h-full text-middleground">
                      <div className="absolute w-32 h-30 bg-linear-to-b/decreasing from-success to-tertiary"></div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        width="24"
                        height="24"
                        className="h-auto absolute w-32"
                      >
                        <title>Bank icon</title>
                        <path d="M24 24H0V0h24v24ZM12 2c-.2326 0-.4605.065-.6582.1875L2.59375 7.60352c-.26262.162-.45599.41583-.54297.71191a1.25065 1.25065 0 0 0 .07227.89258 1.2496 1.2496 0 0 0 1.54492.63769V19.5h-.41602c-.33145 0-.64942.1318-.88379.3662a1.25032 1.25032 0 0 0-.36621.8838c0 .3315.13188.6494.36621.8838.23437.2344.55234.3662.88379.3662H20.748c.3315 0 .6495-.1318.8838-.3662.2344-.2344.3662-.5523.3662-.8838s-.1318-.6494-.3662-.8838a1.2498 1.2498 0 0 0-.8838-.3662h-.416V9.8457c.2907.10325.6094.09513.8946-.02246.2853-.11766.5169-.33689.6504-.61523a1.25085 1.25085 0 0 0 .0722-.89258c-.087-.29609-.2803-.54991-.543-.71191l-8.748-5.41602A1.24962 1.24962 0 0 0 12 2ZM7.41797 12c.33133.0001.64949.1319.88379.3662.23424.2343.36515.5524.36523.8838v5c0 .3314-.13105.6494-.36523.8838a1.25091 1.25091 0 0 1-.88379.3662 1.24998 1.24998 0 0 1-.88379-.3662 1.2501 1.2501 0 0 1-.36621-.8838v-5a1.25078 1.25078 0 0 1 .36621-.8838c.23435-.2342.55245-.3662.88379-.3662ZM12 12c.3314 0 .6494.1319.8838.3662.2343.2343.3661.5524.3662.8838v5c0 .3314-.1319.6494-.3662.8838A1.25015 1.25015 0 0 1 12 19.5c-.3314 0-.6494-.1318-.8838-.3662-.2343-.2344-.3662-.5524-.3662-.8838v-5c.0001-.3314.1319-.6495.3662-.8838.2344-.2343.5524-.3662.8838-.3662Zm4.582 0c.3314 0 .6495.132.8838.3662.2343.2343.3661.5524.3662.8838v5c0 .3315-.1318.6494-.3662.8838a1.2498 1.2498 0 0 1-.8838.3662 1.25099 1.25099 0 0 1-.8838-.3662c-.2341-.2344-.3652-.5524-.3652-.8838v-5c.0001-.3314.131-.6495.3652-.8838.2343-.2343.5525-.3661.8838-.3662ZM12 5.33398c.4419 0 .8662.17574 1.1787.48829.3123.31251.4873.73684.4873 1.17871-.0001.44168-.1751.86532-.4873 1.17773A1.66739 1.66739 0 0 1 12 8.66699c-.4419 0-.8662-.17573-1.1787-.48828-.3122-.31241-.4872-.73605-.4873-1.17773 0-.44187.175-.8662.4873-1.17871A1.6674 1.6674 0 0 1 12 5.33398Z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="absolute w-full h-full top-0 left-0 bg-gradient-to-t from-frame to-frame/40"></div>
                  <div className="absolute w-full h-3/4 bottom-0 left-0 bg-gradient-to-t from-frame to-frame/40"></div>
                </div>
              </div>
              <div className="relative w-full shrink-0 px-24 sm:px-32 pb-24 sm:pb-32">
                <h3
                  className="text-20/110 sm:text-22/110 font-medium mb-10 text-balance"
                  id="experience-you-can-bank-on"
                >
                  Experience You Can Bank On
                </h3>
                <p className="text-detail">
                  Prism pioneered cash flow underwriting and delivers
                  reliability top institutions count on.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
