export function Improvements() {
  return (
    <section className="w-full flex items-center justify-center flex-col px-24 relative pt-16 pb-24 sm:pb-48 overflow-hidden">
      <div className="w-full max-w-1040 relative flex flex-col items-center justify-center pt-64 sm:pt-96 mb-32 sm:mb-48">
        <div className="hidden sm:block absolute h-plus-16 border-l border-dashed border-edge/20 top-144 mask-linear-t-75"></div>
        <h2
          className="relative w-full flex items-center justify-center sm:justify-between text-40/120 md:text-56/100 tracking-tighter"
          id="approve-more-and-reduce-losses-and-reduce-losses"
        >
          <div className="shrink-0 whitespace-nowrap md:w-320 text-center sm:text-left">
            Approve more <span className="inline-block sm:hidden">and</span>
            <span className="block sm:hidden">reduce losses</span>
          </div>
          <div className="hidden sm:block w-full border-t border-dashed border-edge/20 mask-linear-l"></div>
          <div className="hidden shrink-0 z-10 sm:flex items-center justify-center text-16/100 uppercase tracking-widest font-medium pt-1 h-36 pl-16 pr-14 bg-middleground text-detail border border-edge/10 rounded-full shadow-xl">
            and
          </div>
          <div className="hidden sm:block w-full border-t border-dashed border-edge/20 mask-linear-r"></div>
          <div className="hidden sm:block shrink-0 whitespace-nowrap md:w-320 text-right">
            Reduce losses
          </div>
        </h2>
      </div>
      <div className="w-full max-w-1040 relative grid sm:grid-cols-3 gap-16 mb-16">
        <div className="relative bg-headline/6 p-1 text-center rounded-16 backdrop-blur-sm">
          <div className="relative w-full h-full flex flex-col items-center justify-center px-24 pt-24 sm:pt-32 pb-28 sm:pb-36 gap-6 sm:gap-4 bg-frame rounded-15">
            <p className="relative text-40/100 tracking-tighter">5-30%</p>
            <p className="relative text-10/120 uppercase tracking-widest font-medium">
              More approved customers
            </p>
          </div>
        </div>
        <div className="relative bg-headline/6 p-1 text-center rounded-16 backdrop-blur-sm">
          <div className="relative w-full h-full flex flex-col items-center justify-center px-24 pt-24 sm:pt-32 pb-28 sm:pb-36 gap-6 sm:gap-4 bg-frame rounded-15">
            <p className="relative text-40/100 tracking-tighter">4-25%</p>
            <p className="relative text-10/120 uppercase tracking-widest font-medium">
              Reduction in loss
            </p>
          </div>
        </div>
        <div className="relative bg-headline/6 p-1 text-center rounded-16 backdrop-blur-sm">
          <div className="relative w-full h-full flex flex-col items-center justify-center px-24 pt-24 sm:pt-32 pb-28 sm:pb-36 gap-6 sm:gap-4 bg-frame rounded-15">
            <p className="relative text-40/100 tracking-tighter">5x faster</p>
            <p className="relative text-10/120 uppercase tracking-widest font-medium">
              Speed to market
            </p>
          </div>
        </div>
      </div>
      <div className="w-full max-w-1040 relative flex flex-col items-center justify-center">
        <div
          aria-hidden="true"
          className="relative flex flex-col w-full h-448 sm:h-576 rounded-16 bg-headline/6 p-1 overflow-hidden items-center justify-center"
        >
          <div className="relative flex w-full h-full">
            <div className="relative w-24 h-full">
              <div className="absolute flex items-end justify-center text-12/100 text-detail top-0 left-0 w-full h-plus-24 border-r border-edge/6 whitespace-nowrap">
                <div className="-rotate-90 -translate-y-68 flex items-center gap-8">
                  <div>Default rate</div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                    width="16"
                    height="16"
                    className="h-auto w-12"
                  >
                    <title>Arrow right icon</title>
                    <path
                      fill-rule="evenodd"
                      d="M2 8a.75.75 0 0 1 .75-.75h8.69L8.22 4.03a.75.75 0 0 1 1.06-1.06l4.5 4.5a.75.75 0 0 1 0 1.06l-4.5 4.5a.75.75 0 0 1-1.06-1.06l3.22-3.22H2.75A.75.75 0 0 1 2 8Z"
                      clip-rule="evenodd"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>
            <div className="relative flex flex-col w-full h-full bg-frame">
              <div className="relative w-full flex flex-col sm:flex-row items-center justify-between pt-24 pb-24 pl-16 pr-16 md:pr-48 gap-12 sm:gap-0">
                <h2
                  className="text-18/100 sm:text-24/100 font-medium tracking-tight"
                  id="prism-cashscore-rating"
                >
                  Prism CashScore rating
                </h2>
                <ul className="flex items-center justify-center gap-6 sm:gap-18 text-12/100 md:text-14/100 text-detail">
                  <li className="flex items-center gap-3 sm:gap-6">
                    <div className="w-6 h-6 sm:w-10 sm:h-10 bg-[#9F53FB] rounded-full mb-2"></div>
                    <div className="pb-1">Very low</div>
                  </li>
                  <li className="flex items-center gap-3 sm:gap-6">
                    <div className="w-6 h-6 sm:w-10 sm:h-10 bg-accent rounded-full mb-2"></div>
                    <div className="pb-1">Low</div>
                  </li>
                  <li className="flex items-center gap-3 sm:gap-6">
                    <div className="w-6 h-6 sm:w-10 sm:h-10 bg-[#00AAD9] rounded-full mb-2"></div>
                    <div className="pb-1">Medium</div>
                  </li>
                  <li className="flex items-center gap-3 sm:gap-6">
                    <div className="w-6 h-6 sm:w-10 sm:h-10 bg-[#50B68D] rounded-full mb-2"></div>
                    <div className="pb-1">High</div>
                  </li>
                  <li className="flex items-center gap-3 sm:gap-6">
                    <div className="w-6 h-6 sm:w-10 sm:h-10 bg-primary rounded-full mb-2"></div>
                    <div className="pb-1">Very high</div>
                  </li>
                </ul>
              </div>
              <div className="relative grid grid-cols-3 sm:grid-cols-5 w-full h-full pl-12 sm:pl-72 md:pr-24 pt-16">
                <div className="absolute w-full h-full pl-4 sm:pl-16 flex flex-col justify-between pt-4 pb-40">
                  <div className="flex items-center gap-12 text-detail">
                    <div className="text-8/100 sm:text-12/100 pt-1">30%</div>
                    <div className="w-full border-t border-edge/10 border-dashed"></div>
                  </div>
                  <div className="flex items-center gap-12 text-detail">
                    <div className="text-8/100 sm:text-12/100 pt-1">20%</div>
                    <div className="w-full border-t border-edge/10 border-dashed"></div>
                  </div>
                  <div className="flex items-center gap-12 text-detail">
                    <div className="text-8/100 sm:text-12/100 pt-1">10%</div>
                    <div className="w-full border-t border-edge/10 border-dashed"></div>
                  </div>
                  <div className="flex items-center gap-12 text-detail">
                    <div className="text-8/100 sm:text-12/100 pt-1">0%</div>
                    <div className="w-full md:border-t border-edge/10"></div>
                  </div>
                </div>
                <div className="hidden relative sm:flex flex-col items-center justify-end group">
                  <div className="relative grid grid-cols-5 gap-12 items-end w-full h-full px-16">
                    <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                      <div className="relative w-full rounded-t-4 h-full px-1 pt-1 bg-linear-to-b from-[#9F53FB] to-[#9F53FB]/40 z-10"></div>
                    </div>
                    <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                      <div
                        style={{ height: "50%" }}
                        className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-accent to-accent/50 z-10"
                      ></div>
                    </div>
                    <div className="relative grid grid-cols-3 col-span-3 gap-12 items-end w-full h-full">
                      <div
                        style={{ height: "calc(25% + .5rem)" }}
                        className="absolute bottom-0 -left-8 w-plus-16 flex items-center justify-center border-t border-x border-dashed border-edge/50 bg-linear-to-b from-stacklight/50 to-stacklight/0 rounded-t-8"
                      >
                        <div className="absolute hidden sm:block top-0 left-0 w-full h-full bg-success/15 rounded-t-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"></div>
                        <div className="absolute -top-28 text-center text-10/100">
                          Missed
                          <br />
                          opportunity
                        </div>
                        <div className="absolute -top-72 hidden sm:flex flex-col items-center justify-center gap-4 text-success/80 text-center text-10/110 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
                          63.4% of
                          <br />
                          segment
                          <div className="h-12 border-l border-success/40 border-dashed"></div>
                        </div>
                      </div>
                      <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                        <div
                          style={{ height: "25%" }}
                          className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-[#00AAD9] to-[#00AAD9]/60 z-10"
                        ></div>
                      </div>
                      <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                        <div
                          style={{ height: "12%" }}
                          className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-[#50B68D] to-[#50B68D]/70 z-10"
                        ></div>
                      </div>
                      <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                        <div
                          style={{ height: "3%" }}
                          className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-primary to-primary/80 z-10"
                        ></div>
                      </div>
                    </div>
                  </div>
                  <p className="relative w-full mt-1 px-32 py-16 text-11/100 md:text-14/100 text-center text-detail tracking-tight">
                    No score
                  </p>
                </div>
                <div className="relative flex flex-col items-center justify-end group">
                  <div className="relative grid grid-cols-5 gap-6 sm:gap-12 items-end w-full h-full px-16">
                    <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                      <div
                        style={{ height: "92%" }}
                        className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-[#9F53FB] to-[#9F53FB]/40 z-10"
                      ></div>
                    </div>
                    <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                      <div
                        style={{ height: "48%" }}
                        className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-accent to-accent/50 z-10"
                      ></div>
                    </div>
                    <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                      <div
                        style={{ height: "42%" }}
                        className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-[#00AAD9] to-[#00AAD9]/60 z-10"
                      ></div>
                    </div>
                    <div className="relative grid grid-cols-2 col-span-2 gap-6 sm:gap-12 items-end w-full h-full">
                      <div
                        style={{ height: "calc(18% + .5rem)" }}
                        className="absolute bottom-0 -left-4 sm:-left-8 w-plus-8 sm:w-plus-16 flex items-center justify-center border-t border-x border-dashed border-success/40 sm:border-edge/50 bg-linear-to-b from-stacklight/50 to-stacklight/0 rounded-t-8"
                      >
                        <div className="absolute hidden sm:block top-0 left-0 w-full h-full bg-success/15 rounded-t-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"></div>
                        <div className="block absolute -top-96 sm:-top-28 text-center text-10/100">
                          Missed
                          <br />
                          opportunity
                        </div>
                        <div className="absolute -top-72 hidden sm:flex flex-col items-center justify-center gap-4 text-success/80 text-center text-10/110 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
                          17.9% of
                          <br />
                          segment
                          <div className="h-12 border-l border-success/40 border-dashed"></div>
                        </div>
                        <div className="block sm:hidden absolute -top-80 w-1 h-80 border-l border-dashed border-success/40 mask-linear-t-75"></div>
                      </div>
                      <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                        <div
                          style={{ height: "18%" }}
                          className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-[#50B68D] to-[#50B68D]/70 z-10"
                        ></div>
                      </div>
                      <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                        <div
                          style={{ height: "8%" }}
                          className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-primary to-primary/80 z-10"
                        ></div>
                      </div>
                    </div>
                  </div>
                  <p className="relative w-full mt-1 px-32 py-8 sm:py-16 text-11/100 md:text-14/100 text-center text-detail tracking-tight">
                    Subprime
                  </p>
                </div>
                <div className="relative flex flex-col items-center justify-end group">
                  <div className="relative grid grid-cols-5 gap-6 sm:gap-12 items-end w-full h-full px-16">
                    <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                      <div
                        style={{ height: "80%" }}
                        className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-[#9F53FB] to-[#9F53FB]/40 z-10"
                      ></div>
                    </div>
                    <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                      <div
                        style={{ height: "57%" }}
                        className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-accent to-accent/50 z-10"
                      ></div>
                    </div>
                    <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                      <div
                        style={{ height: "38%" }}
                        className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-[#00AAD9] to-[#00AAD9]/60 z-10"
                      ></div>
                    </div>
                    <div className="relative grid grid-cols-2 col-span-2 gap-6 sm:gap-12 items-end w-full h-full">
                      <div
                        style={{ height: "calc(23% + .5rem)" }}
                        className="absolute bottom-0 -left-4 sm:-left-8 w-plus-8 sm:w-plus-16 flex items-center justify-center border-t border-x border-dashed border-success/40 sm:border-edge/50 bg-linear-to-b from-stacklight/50 to-stacklight/0 rounded-t-8"
                      >
                        <div className="absolute hidden sm:block top-0 left-0 w-full h-full bg-success/15 rounded-t-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"></div>
                        <div className="hidden sm:block absolute -top-28 text-center text-10/100">
                          Missed
                          <br />
                          opportunity
                        </div>
                        <div className="absolute -top-72 hidden sm:flex flex-col items-center justify-center gap-4 text-success/80 text-center text-10/110 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
                          32.2% of
                          <br />
                          segment
                          <div className="h-12 border-l border-success/40 border-dashed"></div>
                        </div>
                      </div>
                      <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                        <div
                          style={{ height: "23%" }}
                          className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-[#50B68D] to-[#50B68D]/70 z-10"
                        ></div>
                      </div>
                      <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                        <div
                          style={{ height: "10%" }}
                          className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-primary to-primary/80 z-10"
                        ></div>
                      </div>
                    </div>
                  </div>
                  <p className="relative w-full mt-1 sm:px-32 py-8 sm:py-16 text-11/100 md:text-14/100 text-center text-detail tracking-tight">
                    Near Prime
                  </p>
                </div>
                <div className="relative flex flex-col items-center justify-end group">
                  <div className="relative grid grid-cols-5 gap-6 sm:gap-12 items-end w-full h-full px-16">
                    <div className="relative grid grid-cols-2 col-span-2 gap-6 sm:gap-12 items-end w-full h-full">
                      <div
                        style={{ height: "calc(48% + .5rem)" }}
                        className="absolute bottom-0 -left-4 sm:-left-8 w-plus-8 sm:w-plus-16 flex items-center justify-center border-t border-x border-dashed border-error/30 sm:border-edge/50 bg-linear-to-b from-stacklight/50 to-stacklight/0 rounded-t-8"
                      >
                        <div className="absolute hidden sm:block top-0 left-0 w-full h-full bg-error/4 rounded-t-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"></div>
                        <div className="absolute -top-28 text-center text-10/100">
                          Avoidable
                          <br />
                          risk
                        </div>
                        <div className="absolute -top-72 hidden sm:flex flex-col items-center justify-center gap-4 text-detail text-center text-10/110 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
                          31.1% of
                          <br />
                          segment
                          <div className="h-12 border-l border-detail/80 border-dashed"></div>
                        </div>
                      </div>
                      <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                        <div
                          style={{ height: "48%" }}
                          className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-[#9F53FB] to-[#9F53FB]/40 z-10"
                        ></div>
                      </div>
                      <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                        <div
                          style={{ height: "27%" }}
                          className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-accent to-accent/50 z-10"
                        ></div>
                      </div>
                    </div>
                    <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                      <div
                        style={{ height: "20%" }}
                        className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-[#00AAD9] to-[#00AAD9]/60 z-10"
                      ></div>
                    </div>
                    <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                      <div
                        style={{ height: "14%" }}
                        className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-[#50B68D] to-[#50B68D]/70 z-10"
                      ></div>
                    </div>
                    <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                      <div
                        style={{ height: "5%" }}
                        className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-primary to-primary/80 z-10"
                      ></div>
                    </div>
                  </div>
                  <p className="relative w-full mt-1 px-32 py-8 sm:py-16 text-11/100 md:text-14/100 text-center text-detail tracking-tight">
                    Prime
                  </p>
                </div>
                <div className="hidden relative sm:flex flex-col items-center justify-end group">
                  <div className="relative grid grid-cols-5 gap-12 items-end w-full h-full px-16">
                    <div className="relative grid grid-cols-1 col-span-1 gap-12 items-end w-full h-full">
                      <div
                        style={{ height: "calc(15% + .5rem)" }}
                        className="absolute bottom-0 -left-8 w-plus-16 flex items-center justify-center border-t border-x border-dashed border-edge/50 bg-linear-to-b from-stacklight/50 to-stacklight/0 rounded-t-8"
                      >
                        <div className="absolute hidden sm:block top-0 left-0 w-full h-full bg-error/4 rounded-t-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"></div>
                        <div className="absolute -top-28 text-center text-10/100">
                          Avoidable
                          <br />
                          risk
                        </div>
                        <div className="absolute -top-72 hidden sm:flex flex-col items-center justify-center gap-4 text-detail text-center text-10/110 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
                          8.7% of
                          <br />
                          segment
                          <div className="h-12 border-l border-detail/80 border-dashed"></div>
                        </div>
                      </div>
                      <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                        <div
                          style={{ height: "15%" }}
                          className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-[#9F53FB] to-[#9F53FB]/40 z-10"
                        ></div>
                      </div>
                    </div>
                    <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                      <div
                        style={{ height: "6%" }}
                        className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-accent to-accent/50 z-10"
                      ></div>
                    </div>
                    <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                      <div
                        style={{ height: "4%" }}
                        className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-[#00AAD9] to-[#00AAD9]/60 z-10"
                      ></div>
                    </div>
                    <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                      <div
                        style={{ height: "2%" }}
                        className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-[#50B68D] to-[#50B68D]/70 z-10"
                      ></div>
                    </div>
                    <div className="relative w-full h-full flex flex-col justify-end gap-4 shrink-0">
                      <div
                        style={{ height: "2%" }}
                        className="relative w-full rounded-t-4 px-1 pt-1 bg-linear-to-b from-primary to-primary/80 z-10"
                      ></div>
                    </div>
                  </div>
                  <p className="relative w-full mt-1 px-32 py-16 text-11/100 md:text-14/100 text-center text-detail tracking-tight">
                    Super Prime
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative flex items-center justify-start w-full h-24 px-32 border-t border-edge/6 text-12/100 text-detail">
            <div className="flex items-center gap-8">
              <div>Traditional credit rating</div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 16 16"
                width="16"
                height="16"
                className="h-auto w-12"
              >
                <title>Arrow right icon</title>
                <path
                  fill-rule="evenodd"
                  d="M2 8a.75.75 0 0 1 .75-.75h8.69L8.22 4.03a.75.75 0 0 1 1.06-1.06l4.5 4.5a.75.75 0 0 1 0 1.06l-4.5 4.5a.75.75 0 0 1-1.06-1.06l3.22-3.22H2.75A.75.75 0 0 1 2 8Z"
                  clip-rule="evenodd"
                ></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
