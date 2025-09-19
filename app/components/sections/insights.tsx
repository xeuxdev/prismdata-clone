export function Insights() {
  return (
    <section
      id="module-insights"
      className="w-full flex items-center justify-center flex-col px-24 relative overflow-hidden pt-24 sm:pt-80"
    >
      <div className="w-full max-w-1040 relative flex flex-col sm:grid sm:grid-cols-2">
        <div
          id="insights"
          className="relative flex flex-col items-start pt-48 pb-40 sm:py-80 sm:pr-80"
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
            <p className="font-medium text-detail">Insights</p>
          </div>
          <h2
            className="text-32/130 sm:text-40/120 tracking-tight mb-20 text-balance"
            id="risk-signals-from-transaction-data"
          >
            Risk signals from transaction data
          </h2>
          <p className="text-18/170 sm:text-20/170 text-detail text-balance mb-32">
            Surface thousands of trended attributes describing income, asset,
            and expense activity, financial behaviors, red flags, and more.
          </p>
          <div className="relative flex items-center gap-8">
            <a
              data-link=""
              data-btn=""
              href="/insights/"
              className="h-button-h-md px-button-p-md text-button-md rounded-button-md gap-button-gap-md text-button-text-theme bg-button-bg-theme border-button-border-theme shadow-button-theme backdrop-blur-button-theme cursor-button-theme hover:text-button-text-hover-theme hover:bg-button-bg-hover-theme hover:border-button-border-hover-theme hover:shadow-button-hover-theme border leading-100 flex items-center justify-center py-0 font-medium outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white transition duration-300 ease-out group plausible-event-name=Click+insights+explore"
            >
              <span className="pb-button-offset-md relative flex items-center justify-center whitespace-nowrap shrink-0">
                Prism Insights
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
              className="h-button-h-md px-button-p-md text-button-md rounded-button-md gap-button-gap-md text-button-text-outline bg-button-bg-outline border-button-border-outline shadow-button-outline backdrop-blur-button-outline cursor-button-outline hover:text-button-text-hover-outline hover:bg-button-bg-hover-outline hover:border-button-border-hover-outline hover:shadow-button-hover-outline border leading-100 flex items-center justify-center py-0 font-medium outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white transition duration-300 ease-out group plausible-event-name=Click+insights+contact"
            >
              <span className="pb-button-offset-md relative flex items-center justify-center whitespace-nowrap shrink-0">
                Talk to sales
              </span>
            </a>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="relative w-full bg-headline/6 sm:rounded-r-16 sm:rounded-tl-16 p-1"
        >
          <div className="relative w-full aspect-square sm:aspect-auto sm:h-full flex items-center justify-center sm:rounded-r-15 sm:rounded-tl-15 bg-frame overflow-hidden">
            <div className="absolute left-16 sm:left-48 h-full border-l border-headline/10 border-dashed"></div>
            <div className="absolute right-16 sm:right-48 h-full border-r border-headline/10 border-dashed"></div>
            <div className="absolute top-16 sm:top-48 w-full border-t border-headline/10 border-dashed"></div>
            <div className="absolute bottom-16 sm:bottom-48 w-full border-t border-headline/10 border-dashed"></div>
            <div className="hidden sm:block absolute font-mono uppercase text-12/100 text-detail top-24 left-64">
              Monthly cashflow
            </div>
            <div className="hidden sm:block absolute font-mono uppercase text-12/100 text-detail top-24 right-64">
              May 2025
            </div>
            <div className="hidden absolute top-48 left-0 sm:flex flex-col items-end justify-around w-48 h-minus-96 pr-8 font-mono uppercase text-10/100 text-detail">
              <div>$2000</div>
              <div>$1500</div>
              <div>$1000</div>
              <div>$500</div>
            </div>
            <div className="relative flex flex-col items-center justify-start w-full h-full">
              <div className="relative flex items-center justify-center w-full h-full">
                <div className="absolute flex items-center justify-center top-0 w-[calc(100%-100px)] h-full rounded-t-12 blur-2xl opacity-30 overflow-hidden">
                  <div className="absolute flex h-plus-224 w-auto max-w-none aspect-square animate-spin-10 opacity-40 bg-[conic-gradient(in_oklch_increasing_hue_from_45deg_at_50%_50%,oklch(var(--lch-prismstart)/1)_0deg,oklch(var(--lch-prismend)/1)_90deg,oklch(var(--lch-prismstart)/1)_180deg,oklch(var(--lch-prismend)/1)_270deg,oklch(var(--lch-prismstart)/1)_360deg)]"></div>
                </div>
                <svg
                  width="282"
                  height="137"
                  viewBox="0 0 282 137"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-auto w-minus-32 sm:w-minus-96 opacity-70 mb-80"
                >
                  <title>Graph line</title>
                  <path
                    fill="url(#a)"
                    d="M17 66C6.6 63.2 2 33.1667 1 18.5V137h280V67c-2-2.8333-6.6-9.1-9-11.5-3-3-8-.5-11 0s-5.5-6-9-5.5-8 19-11.5 20-8.5-6.5-14-8.5-7.5-15.5-17-16S199.5 35 193 33s-11-.5-14.5-3.5-9-7.5-21-7.5S143 1 138 1s-10 129.5-17.5 113.5S106 98 94 99s-9-.5-25.5-3.5-17-16-19.5-20.5-8.5.5-12.5 0S30 69.5 17 66Z"
                  ></path>
                  <defs>
                    <linearGradient
                      id="a"
                      x1="141"
                      x2="141"
                      y1="1"
                      y2="137"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#fff" stopOpacity=".7"></stop>
                      <stop offset="1" stopColor="#fff" stopOpacity="0"></stop>
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute top-96 sm:top-224 w-minus-32 sm:w-minus-96 border-t-1 border-headline/30 border-dashed"></div>
              </div>
              <div className="absolute bottom-32 sm:bottom-64 sm:right-64 flex flex-col items-start w-256 gap-12 p-12 bg-stacklight/40 border border-headline/6 rounded-12 text-13/130 backdrop-blur-lg shadow-lg">
                <div className="flex items-center gap-6 px-8 py-4 bg-error/4 rounded-4 shadow-md border border-headline/6">
                  <div className="text-12/110 text-content">Recent changes</div>
                </div>
                <div className="flex items-start w-full gap-6">
                  <div className="w-4 h-4 rounded-full bg-detail shrink-0 mt-6"></div>
                  <div className="text-detail tracking-tight font-medium">
                    Sum of balance in credit card account(s)
                  </div>
                </div>
                <div className="flex items-start w-full gap-6">
                  <div className="w-4 h-4 rounded-full bg-detail shrink-0 mt-6"></div>
                  <div className="text-detail tracking-tight font-medium">
                    Sum of gambling outflow amount in most recent 12 months of
                    history
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
