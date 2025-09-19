import { useEffect, useState } from "react";

export function Categories() {
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);
  const [prismScale, setPrismScale] = useState(1);

  const categories = [
    { desktop: "Paycheck", mobile: "Paycheck" },
    { desktop: "Internal Transfer", mobile: "Transfer" },
    { desktop: "Travel", mobile: "Travel" },
    { desktop: "Groceries", mobile: "Groceries" },
    { desktop: "Dining", mobile: "Dining" },
    { desktop: "Rent", mobile: "Rent" },
    { desktop: "Utilities", mobile: "Utilities" },
    { desktop: "Loans", mobile: "Loans" },
    { desktop: "Buy-Now-Pay-Later", mobile: "BNPL" },
    { desktop: "Insurance", mobile: "Insurance" },
    { desktop: "Debt Collection", mobile: "Debt" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      // Animate prism scale up then down
      setPrismScale(1.1);
      setTimeout(() => setPrismScale(1), 250);

      // Move to next category
      setCurrentCategoryIndex((prev) => (prev + 1) % (categories.length + 1)); // +1 for the end state
    }, 2000);

    return () => clearInterval(interval);
  }, [categories.length]);

  useEffect(() => {
    // Add CSS keyframes for marquee animation
    const style = document.createElement("style");
    style.textContent = `
      @keyframes marquee-slide {
        0% {
          transform: translateX(0);
        }
        100% {
          transform: translateX(50%);
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <section
      id="module-categories"
      className="w-full flex items-center justify-center flex-col px-24 relative overflow-hidden pt-80 sm:pt-0"
    >
      <div className="w-full max-w-1040 relative flex flex-col sm:grid sm:grid-cols-2">
        <div
          id="categories"
          className="relative flex flex-col items-start pb-40 sm:py-80 sm:pr-80"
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
                  fillOpacity=".5"
                  d="m24 36 18.23-7.13L48 38 24 48V36Z"
                ></path>
                <path d="M24 36 5.77 28.87 0 38l24 10V36Z"></path>
                <path
                  fillOpacity=".2"
                  d="m24 22 11.14-4.36 4.73 7.5L24 31v-9Z"
                ></path>
                <path
                  fillOpacity=".5"
                  d="m24 22-11.14-4.36-4.73 7.5L24 31v-9Z"
                ></path>
                <path fillOpacity=".2" d="m24 0 8.7 13.78L24 17V0Z"></path>
                <path fillOpacity=".5" d="m24 0-8.7 13.78L24 17V0Z"></path>
                <path
                  fillOpacity=".1"
                  d="M11.82 26.5 24 31l12.18-4.5 6.05 2.37L24 36 5.77 28.87l6.05-2.37Z"
                ></path>
                <path
                  fillOpacity=".1"
                  d="M19.11 15.2 24 17l4.89-1.8 6.25 2.44L24 22l-11.14-4.36 6.25-2.45Z"
                ></path>
              </svg>
            </div>
            <p className="font-medium text-detail">Categories</p>
          </div>
          <h2
            className="text-32/130 sm:text-40/120 tracking-tight mb-20 text-balance"
            id="accurate-transaction-categorization"
          >
            Accurate transaction categorization
          </h2>
          <p className="text-18/170 sm:text-20/170 text-detail text-balance mb-32">
            Refine and categorize disorganized transaction data to generate
            clean, simple, and accurate account activity suitable for
            underwriting.
          </p>
          <div className="relative flex items-center gap-8">
            <a
              data-link=""
              data-btn=""
              href="/categories/"
              className="h-button-h-md px-button-p-md text-button-md rounded-button-md gap-button-gap-md text-button-text-theme bg-button-bg-theme border-button-border-theme shadow-button-theme backdrop-blur-button-theme cursor-button-theme hover:text-button-text-hover-theme hover:bg-button-bg-hover-theme hover:border-button-border-hover-theme hover:shadow-button-hover-theme border leading-100 flex items-center justify-center py-0 font-medium outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white transition duration-300 ease-out group plausible-event-name=Click+categories+explore"
            >
              <span className="pb-button-offset-md relative flex items-center justify-center whitespace-nowrap shrink-0">
                Prism Categories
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
              className="h-button-h-md px-button-p-md text-button-md rounded-button-md gap-button-gap-md text-button-text-outline bg-button-bg-outline border-button-border-outline shadow-button-outline backdrop-blur-button-outline cursor-button-outline hover:text-button-text-hover-outline hover:bg-button-bg-hover-outline hover:border-button-border-hover-outline hover:shadow-button-hover-outline border leading-100 flex items-center justify-center py-0 font-medium outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white transition duration-300 ease-out group plausible-event-name=Click+categories+contact"
            >
              <span className="pb-button-offset-md relative flex items-center justify-center whitespace-nowrap shrink-0">
                Get a demo
              </span>
            </a>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="relative w-full bg-headline/6 sm:rounded-r-16 sm:rounded-bl-16 p-1"
        >
          <div className="relative w-full aspect-square sm:aspect-auto sm:h-full flex items-center justify-center sm:rounded-r-15 sm:rounded-bl-15 bg-frame overflow-hidden">
            <div
              style={{
                background:
                  "conic-gradient(in oklch increasing hue from 45deg at 50% 50%,oklch(var(--lch-prismstart)/1) 0deg,oklch(var(--lch-prismend)/1) 90deg,oklch(var(--lch-prismstart)/1) 180deg,oklch(var(--lch-prismend)/1) 270deg,oklch(var(--lch-prismstart)/1) 360deg)",
              }}
              className="absolute w-plus-224 flex aspect-square mask-radial animate-spin-10"
            ></div>
            <div className="absolute right-0 top-0 h-full flex items-center justify-center w-3/6 text-12/100 sm:text-14/100">
              <div
                data-slidein-category-start=""
                className={`absolute flex items-center h-28 px-12 font-medium bg-stacklight/80 rounded-full shadow-lg transition-all duration-1000 ease-in-out ${
                  currentCategoryIndex === 0
                    ? "translate-x-0 opacity-100 scale-100"
                    : "translate-x-48 opacity-0 scale-0"
                }`}
              >
                <div className="hidden sm:block">Paycheck</div>
                <div className="block sm:hidden">Paycheck</div>
              </div>
              {categories.map((category, index) => (
                <div
                  key={index}
                  data-slidein-category=""
                  className={`absolute flex items-center h-28 px-12 font-medium bg-stacklight/80 rounded-full shadow-lg transition-all duration-1000 ease-in-out ${
                    currentCategoryIndex === index + 1
                      ? "translate-x-0 opacity-100 scale-100"
                      : "translate-x-48 opacity-0 scale-0"
                  }`}
                >
                  <div className="hidden sm:block">{category.desktop}</div>
                  <div className="block sm:hidden">{category.mobile}</div>
                </div>
              ))}
              <div
                data-slidein-category-end=""
                className={`absolute flex items-center h-28 px-12 font-medium bg-stacklight/80 rounded-full shadow-lg transition-all duration-1000 ease-in-out ${
                  currentCategoryIndex === categories.length + 1
                    ? "translate-x-0 opacity-100 scale-100"
                    : "translate-x-48 opacity-0 scale-0"
                }`}
              >
                <div className="hidden sm:block">Paycheck</div>
                <div className="block sm:hidden">Paycheck</div>
              </div>
            </div>
            <div className="absolute top-0 left-0 w-3/6 h-full flex items-center justify-end bg-frame text-11/100 sm:text-12/100 font-mono text-detail overflow-hidden">
              <div className="relative w-full h-full flex items-center justify-end">
                <div className="absolute right-0 w-0 h-0 flex items-center justify-center">
                  <div className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap rotate-40">
                    <div
                      className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap"
                      style={{
                        animation: "marquee-slide 180s linear infinite",
                      }}
                    >
                      <div className="shrink-0">{`{"transactions":[{"id":"tx101","date":"2025-04-10","amount":-15.99,"currency":"USD","merchant":"Netflix"},{"id":"tx102","date":"2025-04-09","amount":-5.25,"currency":"USD","merchant":"Dunkin' Donuts"},{"id":"tx103","date":"2025-04-08","amount":-200.00,"currency":"USD","merchant":"Apple"},{"id":"tx104","date":"2025-04-07","amount":1800.00,"currency":"USD","merchant":"Globex Inc"},{"id":"tx105","date":"2025-04-06","amount":-30.00,"currency":"USD","merchant":"Lyft"}]}`}</div>
                      <div className="shrink-0">{`{"transactions":[{"id":"tx101","date":"2025-04-10","amount":-15.99,"currency":"USD","merchant":"Netflix"},{"id":"tx102","date":"2025-04-09","amount":-5.25,"currency":"USD","merchant":"Dunkin' Donuts"},{"id":"tx103","date":"2025-04-08","amount":-200.00,"currency":"USD","merchant":"Apple"},{"id":"tx104","date":"2025-04-07","amount":1800.00,"currency":"USD","merchant":"Globex Inc"},{"id":"tx105","date":"2025-04-06","amount":-30.00,"currency":"USD","merchant":"Lyft"}]}`}</div>
                    </div>
                  </div>
                  <div className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap rotate-30">
                    <div
                      className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap"
                      style={{
                        animation: "marquee-slide 180s linear infinite",
                      }}
                    >
                      <div className="shrink-0">{`"transactions":[{"id":"tx201","date":"2025-04-11","amount":-22.50,"currency":"USD","merchant":"Chipotle"},{"id":"tx202","date":"2025-04-10","amount":-75.00,"currency":"USD","merchant":"Best Buy"},{"id":"tx203","date":"2025-04-09","amount":1320.00,"currency":"USD","merchant":"Initech"},{"id":"tx204","date":"2025-04-08","amount":-8.75,"currency":"USD","merchant":"Subway"},{"id":"tx205","date":"2025-04-07","amount":-40.00,"currency":"USD","merchant":"Uber Eats"}]`}</div>
                      <div className="shrink-0">{`"transactions":[{"id":"tx201","date":"2025-04-11","amount":-22.50,"currency":"USD","merchant":"Chipotle"},{"id":"tx202","date":"2025-04-10","amount":-75.00,"currency":"USD","merchant":"Best Buy"},{"id":"tx203","date":"2025-04-09","amount":1320.00,"currency":"USD","merchant":"Initech"},{"id":"tx204","date":"2025-04-08","amount":-8.75,"currency":"USD","merchant":"Subway"},{"id":"tx205","date":"2025-04-07","amount":-40.00,"currency":"USD","merchant":"Uber Eats"}]`}</div>
                    </div>
                  </div>
                  <div className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap rotate-20">
                    <div
                      className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap"
                      style={{
                        animation: "marquee-slide 180s linear infinite",
                      }}
                    >
                      <div className="shrink-0">{`"transactions":[{"id":"tx301","date":"2025-04-12","amount":-9.99,"currency":"USD","merchant":"Hulu"},{"id":"tx302","date":"2025-04-11","amount":-150.00,"currency":"USD","merchant":"Target"},{"id":"tx303","date":"2025-04-10","amount":-35.00,"currency":"USD","merchant":"Shell"},{"id":"tx304","date":"2025-04-09","amount":2100.00,"currency":"USD","merchant":"Hooli"},{"id":"tx305","date":"2025-04-08","amount":-12.00,"currency":"USD","merchant":"Panera Bread"}]`}</div>
                      <div className="shrink-0">{`"transactions":[{"id":"tx301","date":"2025-04-12","amount":-9.99,"currency":"USD","merchant":"Hulu"},{"id":"tx302","date":"2025-04-11","amount":-150.00,"currency":"USD","merchant":"Target"},{"id":"tx303","date":"2025-04-10","amount":-35.00,"currency":"USD","merchant":"Shell"},{"id":"tx304","date":"2025-04-09","amount":2100.00,"currency":"USD","merchant":"Hooli"},{"id":"tx305","date":"2025-04-08","amount":-12.00,"currency":"USD","merchant":"Panera Bread"}]`}</div>
                    </div>
                  </div>
                  <div className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap rotate-10">
                    <div
                      className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap"
                      style={{
                        animation: "marquee-slide 180s linear infinite",
                      }}
                    >
                      <div className="shrink-0">{`"transactions":[{"id":"tx401","date":"2025-04-13","amount":-13.49,"currency":"USD","merchant":"YouTube Premium"},{"id":"tx402","date":"2025-04-12","amount":-23.85,"currency":"USD","merchant":"Whole Foods"},{"id":"tx403","date":"2025-04-11","amount":-125.00,"currency":"USD","merchant":"Walmart"},{"id":"tx404","date":"2025-04-10","amount":1750.00,"currency":"USD","merchant":"Stark Industries"},{"id":"tx405","date":"2025-04-09","amount":-45.00,"currency":"USD","merchant":"Doordash"}]`}</div>
                      <div className="shrink-0">{`"transactions":[{"id":"tx401","date":"2025-04-13","amount":-13.49,"currency":"USD","merchant":"YouTube Premium"},{"id":"tx402","date":"2025-04-12","amount":-23.85,"currency":"USD","merchant":"Whole Foods"},{"id":"tx403","date":"2025-04-11","amount":-125.00,"currency":"USD","merchant":"Walmart"},{"id":"tx404","date":"2025-04-10","amount":1750.00,"currency":"USD","merchant":"Stark Industries"},{"id":"tx405","date":"2025-04-09","amount":-45.00,"currency":"USD","merchant":"Doordash"}]`}</div>
                    </div>
                  </div>
                  <div className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap">
                    <div
                      className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap"
                      style={{
                        animation: "marquee-slide 180s linear infinite",
                      }}
                    >
                      <div className="shrink-0">{`"transactions":[{"id":"tx501","date":"2025-04-14","amount":-6.50,"currency":"USD","merchant":"McDonald's"},{"id":"tx502","date":"2025-04-13","amount":-99.99,"currency":"USD","merchant":"eBay"},{"id":"tx503","date":"2025-04-12","amount":1980.00,"currency":"USD","merchant":"Vehement Capital"},{"id":"tx504","date":"2025-04-11","amount":-17.99,"currency":"USD","merchant":"HBO Max"},{"id":"tx505","date":"2025-04-10","amount":-27.00,"currency":"USD","merchant":"Starbucks"}]`}</div>
                      <div className="shrink-0">{`"transactions":[{"id":"tx501","date":"2025-04-14","amount":-6.50,"currency":"USD","merchant":"McDonald's"},{"id":"tx502","date":"2025-04-13","amount":-99.99,"currency":"USD","merchant":"eBay"},{"id":"tx503","date":"2025-04-12","amount":1980.00,"currency":"USD","merchant":"Vehement Capital"},{"id":"tx504","date":"2025-04-11","amount":-17.99,"currency":"USD","merchant":"HBO Max"},{"id":"tx505","date":"2025-04-10","amount":-27.00,"currency":"USD","merchant":"Starbucks"}]`}</div>
                    </div>
                  </div>
                  <div className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap -rotate-10">
                    <div
                      className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap"
                      style={{
                        animation: "marquee-slide 180s linear infinite",
                      }}
                    >
                      <div className="shrink-0">{`"transactions":[{"id":"tx601","date":"2025-04-15","amount":-33.00,"currency":"USD","merchant":"Kroger"},{"id":"tx602","date":"2025-04-14","amount":-250.00,"currency":"USD","merchant":"Apple Store"},{"id":"tx603","date":"2025-04-13","amount":1600.00,"currency":"USD","merchant":"Wayne Enterprises"},{"id":"tx604","date":"2025-04-12","amount":-20.00,"currency":"USD","merchant":"CVS Pharmacy"},{"id":"tx605","date":"2025-04-11","amount":-14.25,"currency":"USD","merchant":"Peet's Coffee"}]`}</div>
                      <div className="shrink-0">{`"transactions":[{"id":"tx601","date":"2025-04-15","amount":-33.00,"currency":"USD","merchant":"Kroger"},{"id":"tx602","date":"2025-04-14","amount":-250.00,"currency":"USD","merchant":"Apple Store"},{"id":"tx603","date":"2025-04-13","amount":1600.00,"currency":"USD","merchant":"Wayne Enterprises"},{"id":"tx604","date":"2025-04-12","amount":-20.00,"currency":"USD","merchant":"CVS Pharmacy"},{"id":"tx605","date":"2025-04-11","amount":-14.25,"currency":"USD","merchant":"Peet's Coffee"}]`}</div>
                    </div>
                  </div>
                  <div className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap -rotate-20">
                    <div
                      className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap"
                      style={{
                        animation: "marquee-slide 180s linear infinite",
                      }}
                    >
                      <div className="shrink-0">{`"transactions":[{"id":"tx701","date":"2025-04-16","amount":-11.00,"currency":"USD","merchant":"Taco Bell"},{"id":"tx702","date":"2025-04-15","amount":-300.00,"currency":"USD","merchant":"Home Depot"},{"id":"tx703","date":"2025-04-14","amount":-19.95,"currency":"USD","merchant":"Redbox"},{"id":"tx704","date":"2025-04-13","amount":1400.00,"currency":"USD","merchant":"Oscorp"},{"id":"tx705","date":"2025-04-12","amount":-21.99,"currency":"USD","merchant":"Barnes &amp;Noble"}]`}</div>
                      <div className="shrink-0">{`"transactions":[{"id":"tx701","date":"2025-04-16","amount":-11.00,"currency":"USD","merchant":"Taco Bell"},{"id":"tx702","date":"2025-04-15","amount":-300.00,"currency":"USD","merchant":"Home Depot"},{"id":"tx703","date":"2025-04-14","amount":-19.95,"currency":"USD","merchant":"Redbox"},{"id":"tx704","date":"2025-04-13","amount":1400.00,"currency":"USD","merchant":"Oscorp"},{"id":"tx705","date":"2025-04-12","amount":-21.99,"currency":"USD","merchant":"Barnes &amp;Noble"}]`}</div>
                    </div>
                  </div>
                  <div className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap -rotate-30">
                    <div
                      className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap"
                      style={{
                        animation: "marquee-slide 180s linear infinite",
                      }}
                    >
                      <div className="shrink-0">{`"transactions":[{"id":"tx801","date":"2025-04-17","amount":-10.00,"currency":"USD","merchant":"Jamba Juice"},{"id":"tx802","date":"2025-04-16","amount":-199.99,"currency":"USD","merchant":"Nordstrom"},{"id":"tx803","date":"2025-04-15","amount":2300.00,"currency":"USD","merchant":"Pied Piper"},{"id":"tx804","date":"2025-04-14","amount":-28.50,"currency":"USD","merchant":"Blue Bottle"},{"id":"tx805","date":"2025-04-13","amount":-60.00,"currency":"USD","merchant":"Lyft"}]`}</div>
                      <div className="shrink-0">{`"transactions":[{"id":"tx801","date":"2025-04-17","amount":-10.00,"currency":"USD","merchant":"Jamba Juice"},{"id":"tx802","date":"2025-04-16","amount":-199.99,"currency":"USD","merchant":"Nordstrom"},{"id":"tx803","date":"2025-04-15","amount":2300.00,"currency":"USD","merchant":"Pied Piper"},{"id":"tx804","date":"2025-04-14","amount":-28.50,"currency":"USD","merchant":"Blue Bottle"},{"id":"tx805","date":"2025-04-13","amount":-60.00,"currency":"USD","merchant":"Lyft"}]`}</div>
                    </div>
                  </div>
                  <div className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap -rotate-40">
                    <div
                      className="absolute right-0 shrink-0 flex justify-end items-center whitespace-nowrap"
                      style={{
                        animation: "marquee-slide 180s linear infinite",
                      }}
                    >
                      <div className="shrink-0">{`"transactions":[{"id":"tx901","date":"2025-04-18","amount":-16.99,"currency":"USD","merchant":"Paramount+"},{"id":"tx902","date":"2025-04-17","amount":-64.00,"currency":"USD","merchant":"REI"},{"id":"tx903","date":"2025-04-16","amount":1850.00,"currency":"USD","merchant":"Massive Dynamics"},{"id":"tx904","date":"2025-04-15","amount":-18.75,"currency":"USD","merchant":"Shake Shack"},{"id":"tx905","date":"2025-04-14","amount":-24.99,"currency":"USD","merchant":"Spotify"}]`}</div>
                      <div className="shrink-0">{`"transactions":[{"id":"tx901","date":"2025-04-18","amount":-16.99,"currency":"USD","merchant":"Paramount+"},{"id":"tx902","date":"2025-04-17","amount":-64.00,"currency":"USD","merchant":"REI"},{"id":"tx903","date":"2025-04-16","amount":1850.00,"currency":"USD","merchant":"Massive Dynamics"},{"id":"tx904","date":"2025-04-15","amount":-18.75,"currency":"USD","merchant":"Shake Shack"},{"id":"tx905","date":"2025-04-14","amount":-24.99,"currency":"USD","merchant":"Spotify"}]`}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              style={{
                background:
                  "conic-gradient(from 90deg at 50% 50%,oklch(var(--lch-frame)/0) 30deg,oklch(var(--lch-frame)/1) 45deg,oklch(var(--lch-frame)/1) 134.99deg,oklch(var(--lch-frame)/0) 135deg,oklch(var(--lch-frame)/0) 224.9deg,oklch(var(--lch-frame)/1) 225deg,oklch(var(--lch-frame)/1) 314.9deg,oklch(var(--lch-frame)/0) 345deg)",
              }}
              className="absolute w-plus-224 flex aspect-square"
            ></div>
            <div className="absolute w-72 h-72 flex items-center justify-center">
              <div
                data-category-prism=""
                className="absolute w-full h-full bg-stacklight/70 backdrop-blur-md shadow-xl rounded-full transition-transform duration-250 ease-out"
                style={{ transform: `scale(${prismScale})` }}
              ></div>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                className="h-auto relative w-24"
              >
                <title>Prism logo</title>
                <path d="M0.426188 8.19876H7.81475V15.5756C7.81475 15.9536 8.27427 16.1423 8.54181 15.8741L15.8756 8.52335C16.1421 8.25612 15.9521 7.80124 15.5738 7.80124H8.18523L8.18524 0.424424C8.18524 0.0463975 7.72572 -0.142285 7.45817 0.125883L0.124458 7.47665C-0.142152 7.74388 0.0479174 8.19876 0.426188 8.19876Z"></path>
                <path d="M11.0055 3.15917C10.8655 3.18243 10.8655 3.38301 11.0055 3.40626C11.8007 3.53824 12.4238 4.15876 12.5563 4.9506C12.5796 5.09016 12.7811 5.09016 12.8044 4.9506C12.937 4.15876 13.5601 3.53825 14.3552 3.40626C14.4953 3.383 14.4953 3.18243 14.3552 3.15917C13.5601 3.0272 12.937 2.40668 12.8044 1.61483C12.7811 1.47529 12.5796 1.47528 12.5563 1.61483C12.4238 2.40668 11.8007 3.0272 11.0055 3.15917Z"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
