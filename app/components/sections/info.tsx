import React from "react";
import { Icons } from "../ui/icons";

export function InfoSection() {
  return (
    <section className="w-full flex items-center justify-center flex-col px-24 relative pt-32 sm:pt-72 pb-24 sm:pb-48">
      <div className="w-full max-w-1040 relative">
        <h2
          className="relative text-40/120 sm:text-64/120 tracking-tight text-detail mb-32 sm:mb-48"
          id="prism-transforms-raw-transaction-data-into-actionable-insights-and-scores"
        >
          <span className="gradient-text bg-detail/70 tracking-[-0.04em]">
            Prism transforms raw transaction data{" "}
          </span>
          <span className="text-headline">
            into actionable insights and scores
          </span>
        </h2>
        <ul className="relative grid sm:grid-cols-4 gap-x-16 gap-y-24 sm:gap-y-48 text-16/150 md:text-18/150 text-detail text-balance py-24 sm:py-0 border-y border-headline/8 sm:border-none">
          <li className="relative">
            <a
              href="#module-cashscore"
              className="relative flex flex-col gap-2 rounded-16 group outline-none pb-24 sm:pb-0 border-b border-headline/8 sm:border-none plausible-event-name=Click+overview+cashscore"
            >
              <div className="absolute -top-16 -left-16 h-plus-32 w-plus-32 rounded-16 group-focus-visible:shadow-focus group-focus-visible:bg-primary group-focus-visible:text-white outline-none transition duration-300 ease-out"></div>
              <div className="relative flex items-center text-18 md:text-20 text-headline font-medium gap-2 shrink-0">
                <div className="relative flex items-center justify-center w-28 h-28 bg-stacklight/40 rounded-6 shadow-lg mr-6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 48 48"
                    className="w-18 h-auto mb-1"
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
                <h3 className="relative flex items-start" id="cashscore-(r)">
                  <span>CashScore</span>
                  <span className="text-14/100 inline-block translate-y-2 opacity-40">
                    ®
                  </span>
                </h3>
                <Icons.chevronRight className="h-auto hover-left w-20 mt-2 group-hover:translate-x-4 transition duration-200 ease-out" />
              </div>
              <p className="relative group-focus-visible:text-headline/70">
                Powerful credit and fraud risk predictions
              </p>
            </a>
          </li>
          <li className="relative">
            <a
              href="#module-insights"
              className="relative flex flex-col gap-2 group outline-none pb-24 sm:pb-0 border-b border-headline/8 sm:border-none plausible-event-name=Click+overview+insights"
            >
              <div className="absolute -top-16 -left-16 h-plus-32 w-plus-32 rounded-16 group-focus-visible:shadow-focus group-focus-visible:bg-primary group-focus-visible:text-white outline-none transition duration-300 ease-out"></div>
              <div className="relative flex items-center text-18 md:text-20 text-headline font-medium gap-2 shrink-0">
                <div className="relative flex items-center justify-center w-28 h-28 bg-stacklight/40 rounded-6 shadow-lg mr-6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 48 48"
                    className="w-18 h-auto mb-1"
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
                <h3 id="insights">Insights</h3>
                <Icons.chevronRight className="h-auto hover-left w-20 mt-2 group-hover:translate-x-4 transition duration-200 ease-out" />
              </div>
              <p className="relative group-focus-visible:text-headline/70">
                Comprehensive attributes from transaction data
              </p>
            </a>
          </li>
          <li className="relative">
            <a
              href="#module-income"
              className="relative flex flex-col gap-2 group outline-none pb-24 sm:pb-0 border-b border-headline/8 sm:border-none plausible-event-name=Click+overview+income"
            >
              <div className="absolute -top-16 -left-16 h-plus-32 w-plus-32 rounded-16 group-focus-visible:shadow-focus group-focus-visible:bg-primary group-focus-visible:text-white outline-none transition duration-300 ease-out"></div>
              <div className="relative flex items-center text-18 md:text-20 text-headline font-medium gap-2 shrink-0">
                <div className="relative flex items-center justify-center w-28 h-28 bg-stacklight/40 rounded-6 shadow-lg mr-6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 48 48"
                    className="w-18 h-auto mb-1"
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
                <h3 id="income">Income</h3>
                <Icons.chevronRight className="h-auto hover-left w-20 mt-2 group-hover:translate-x-4 transition duration-200 ease-out" />
              </div>
              <p className="relative group-focus-visible:text-headline/70 max-w-224">
                <span className="whitespace-nowrap">Real-time income</span>{" "}
                assessment
              </p>
            </a>
          </li>
          <li className="relative">
            <a
              href="#module-categories"
              className="relative flex flex-col gap-2 group outline-none plausible-event-name=Click+overview+categories"
            >
              <div className="absolute -top-16 -left-16 h-plus-32 w-plus-32 rounded-16 group-focus-visible:shadow-focus group-focus-visible:bg-primary group-focus-visible:text-white outline-none transition duration-300 ease-out"></div>
              <div className="relative flex items-center text-18 md:text-20 text-headline font-medium gap-2">
                <div className="relative flex items-center justify-center w-28 h-28 bg-stacklight/40 rounded-6 shadow-lg mr-6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 48 48"
                    className="w-18 h-auto mb-1"
                  >
                    <path
                      fill-opacity=".5"
                      d="m24 36 18.23-7.13L48 38 24 48V36Z"
                    ></path>
                    <path d="M24 36 5.77 28.87 0 38l24 10V36Z"></path>
                    <path
                      fill-opacity=".2"
                      d="m24 22 11.14-4.36 4.73 7.5L24 31v-9Z"
                    ></path>
                    <path
                      fill-opacity=".5"
                      d="m24 22-11.14-4.36-4.73 7.5L24 31v-9Z"
                    ></path>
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
                <h3 id="categories">Categories</h3>
                <Icons.chevronRight className="h-auto hover-left w-20 mt-2 group-hover:translate-x-4 transition duration-200 ease-out" />
              </div>
              <p className="relative group-focus-visible:text-headline/70">
                Accurate transaction categorization
              </p>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
