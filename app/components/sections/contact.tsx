export function ContactSection() {
  return (
    <section className="relative w-full flex items-center justify-center flex-col px-24 z-10 pt-16 sm:pt-0">
      <div className="w-full max-w-1040 relative grid md:grid-cols-2 gap-16 pt-48 sm:pt-96 pb-64 sm:pb-128">
        <div className="relative flex flex-col justify-center z-30">
          <div className="relative flex flex-col items-center text-center md:text-left md:items-start">
            <div className="relative flex items-center gap-18 mb-10 text-18/150 font-medium text-headline">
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
              <p>Get started</p>
            </div>
            <h2
              className="relative text-40/120 sm:text-56/120 tracking-tight mb-16 text-balance"
              id="unlock-better-cash-flow-underwriting"
            >
              Unlock better cash flow underwriting
            </h2>
            <p className="text-18/180 sm:text-20/180 text-detail max-w-384 sm:max-w-416 mb-24 text-balance">
              To connect with us, please fill out{" "}
              <span className="whitespace-nowrap">the form.</span>
              Expect a response{" "}
              <span className="whitespace-nowrap">
                within one business day.
              </span>
            </p>
            <ul className="relative hidden md:flex flex-col gap-12 text-18/130 mb-28">
              <li className="flex item-start gap-16">
                <div className="w-6 h-6 rounded-full bg-headline mt-8 translate-y-1"></div>
                <p>Request a product overview</p>
              </li>
              <li className="flex item-start gap-16">
                <div className="w-6 h-6 rounded-full bg-headline mt-8 translate-y-1"></div>
                <p>Set up a retro study or POC</p>
              </li>
              <li className="flex item-start gap-16">
                <div className="w-6 h-6 rounded-full bg-headline mt-8 translate-y-1"></div>
                <p>Get help onboarding</p>
              </li>
            </ul>
          </div>
        </div>
        <div className="relative flex flex-col items-center justify-center">
          <div className="relative flex flex-col items-center justify-center w-full">
            <div className="relative w-full max-w-640 md:max-w-none rounded-16 bg-headline/6 shadow-xl p-1">
              <div className="absolute top-0 left-0 w-full h-full rounded-16 overflow-hidden flex items-center justify-center blur-2xl opacity-50">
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
                  className="absolute flex h-plus-224 w-auto max-w-none aspect-square animate-spin-20"
                ></div>
              </div>
              <div className="relative w-full bg-middleground rounded-15 pt-16 md:pt-24">
                <div
                  style={{ opacity: 0, visibility: "hidden" }}
                  className="absolute top-0 left-0 w-full h-full rounded-16 border border-success"
                ></div>
                <div className="relative w-full px-24 md:px-32 text-20/170 font-medium">
                  <h2 className="relative" id="contact-us">
                    Contact us
                  </h2>
                  <div
                    style={{
                      transform: "translate3d(0,1.5rem,0)",
                      opacity: 0,
                      visibility: "hidden",
                    }}
                    className="absolute left-24 md:left-32 top-0"
                  >
                    <div>We'll be in touch soon</div>
                  </div>
                </div>
                <div className="relative px-24 md:px-32 pt-16 pb-24 md:pb-32">
                  <form
                    className="relative z-20 flex flex-col gap-20"
                    method="POST"
                    name="contact-sales"
                    noValidate
                  >
                    <input
                      type="hidden"
                      name="form-name"
                      value="contact-sales"
                    />
                    <label
                      htmlFor="bot-field"
                      style={{
                        opacity: 0,
                        position: "absolute",
                        height: 0,
                        width: 0,
                        pointerEvents: "none",
                      }}
                    >
                      Field
                    </label>
                    <input
                      name="bot-field"
                      id="bot-field"
                      style={{
                        opacity: 0,
                        position: "absolute",
                        height: 0,
                        width: 0,
                        pointerEvents: "none",
                      }}
                    />
                    <div className="relative flex flex-col gap-8 group plausible-event-name=Click+form+name">
                      <label
                        htmlFor="name"
                        className="font-medium text-12/100 text-detail transition group-focus-within:text-headline"
                      >
                        Name
                      </label>
                      <input
                        autoComplete="off"
                        type="text"
                        name="name"
                        id="name"
                        placeholder="Alex Thompson"
                        required
                        className="relative flex w-full items-center pb-1 rounded-8 px-14 bg-foreground border border-edge/8 placeholder:text-detail/60 focus-visible:placeholder:text-detail/0 transition duration-200 outline-none h-button-h-md text-16/100 sm:text-14/100 text-headline hover:bg-highlight/70 hover:shadow-sm hover:border-edge/20 focus-visible:shadow-sm focus-visible:bg-highlight focus-visible:border-edge/30"
                      />
                    </div>
                    <div className="relative flex flex-col gap-8 group plausible-event-name=Click+form+email">
                      <label
                        htmlFor="email"
                        className="font-medium text-12/100 text-detail transition group-focus-within:text-headline"
                      >
                        Business email
                      </label>
                      <input
                        autoComplete="off"
                        type="email"
                        name="email"
                        id="email"
                        placeholder="alex@company.com"
                        required
                        className="relative flex w-full items-center pb-1 rounded-8 px-14 bg-foreground border border-edge/8 placeholder:text-detail/60 focus-visible:placeholder:text-detail/0 transition duration-200 outline-none h-button-h-md text-16/100 sm:text-14/100 text-headline hover:bg-highlight/70 hover:shadow-sm hover:border-edge/20 focus-visible:shadow-sm focus-visible:bg-highlight focus-visible:border-edge/30"
                      />
                    </div>
                    <fieldset className="relative flex flex-col gap-8">
                      <legend className="w-full mb-8 font-medium text-12/100 text-detail transition">
                        Reason
                      </legend>
                      <div className="flex gap-8">
                        <div className="relative flex w-full items-center pb-1 rounded-8 px-14 bg-foreground border border-edge/8 placeholder:text-detail/60 focus-visible:placeholder:text-detail/0 transition duration-200 ease-out outline-none h-button-h-md text-16/100 sm:text-14/100 text-detail has-checked:border-headline/30 has-checked:text-headline has-checked:bg-highlight has-[input:hover]:border-edge/20 has-[input:hover]:bg-highlight/70 has-[input:hover]:text-headline has-[input:hover]:shadow-sm focus-within:border-edge/20 focus-within:bg-highlight focus-within:text-headline focus-within:shadow-sm has-[input:checked:hover]:border-headline/30 has-[input:checked:hover]:text-headline has-[input:checked:hover]:bg-highlight">
                          <label htmlFor="sales">Sales</label>
                          <input
                            type="radio"
                            id="sales"
                            name="reason"
                            value="sales"
                            required
                            className="opacity-0 absolute top-0 left-0 w-full h-full border cursor-pointer outline-none"
                          />
                        </div>
                        <div className="relative flex w-full items-center pb-1 rounded-8 px-14 bg-foreground border border-edge/8 placeholder:text-detail/60 focus-visible:placeholder:text-detail/0 transition duration-200 ease-out outline-none h-button-h-md text-16/100 sm:text-14/100 text-detail has-checked:border-headline/30 has-checked:text-headline has-checked:bg-highlight has-[input:hover]:border-edge/20 has-[input:hover]:bg-highlight/70 has-[input:hover]:text-headline has-[input:hover]:shadow-sm focus-within:border-edge/20 focus-within:bg-highlight focus-within:text-headline focus-within:shadow-sm has-[input:checked:hover]:border-headline/30 has-[input:checked:hover]:text-headline has-[input:checked:hover]:bg-highlight">
                          <label htmlFor="support">Support</label>
                          <input
                            type="radio"
                            id="support"
                            name="reason"
                            value="support"
                            className="opacity-0 absolute top-0 left-0 w-full h-full border cursor-pointer outline-none"
                          />
                        </div>
                        <div className="relative flex w-full items-center pb-1 rounded-8 px-14 bg-foreground border border-edge/8 placeholder:text-detail/60 focus-visible:placeholder:text-detail/0 transition duration-200 ease-out outline-none h-button-h-md text-16/100 sm:text-14/100 text-detail has-checked:border-headline/30 has-checked:text-headline has-checked:bg-highlight has-[input:hover]:border-edge/20 has-[input:hover]:bg-highlight/70 has-[input:hover]:text-headline has-[input:hover]:shadow-sm focus-within:border-edge/20 focus-within:bg-highlight focus-within:text-headline focus-within:shadow-sm has-[input:checked:hover]:border-headline/30 has-[input:checked:hover]:text-headline has-[input:checked:hover]:bg-highlight">
                          <label htmlFor="other">Other</label>
                          <input
                            type="radio"
                            id="other"
                            name="reason"
                            value="other"
                            className="opacity-0 absolute top-0 left-0 w-full h-full border cursor-pointer outline-none"
                          />
                        </div>
                      </div>
                    </fieldset>
                    <div className="relative flex flex-col gap-8 group plausible-event-name=Click+form+message">
                      <label
                        htmlFor="message"
                        className="font-medium text-12/100 text-detail transition group-focus-within:text-headline"
                      >
                        How can we help you?
                      </label>
                      <textarea
                        name="message"
                        id="message"
                        placeholder="Type your message"
                        rows={3}
                        required
                        className="relative flex w-full items-center pb-1 rounded-8 px-14 bg-foreground border border-edge/8 text-headline placeholder:text-detail/60 py-10 text-16/150 sm:text-14/150 focus-visible:placeholder:text-detail/0 outline-none transition duration-200 hover:bg-highlight/70 hover:shadow-sm hover:border-edge/20 focus-visible:shadow-sm focus-visible:bg-highlight focus-visible:border-edge/30"
                      ></textarea>
                    </div>
                    <div className="relative w-full flex mt-6 rounded-8 overflow-hidden focus-within:shadow-focus transition duration-300 ease-out">
                      <button
                        type="submit"
                        aria-label="Submit form"
                        className="h-button-h-md px-button-p-md text-button-md rounded-8 gap-button-gap-md text-button-text-disabled bg-button-bg-disabled border-button-border-disabled shadow-button-disabled backdrop-blur-button-disabled cursor-button-disabled hover:text-button-text-hover-disabled hover:bg-button-bg-hover-disabled hover:border-button-border-hover-disabled hover:shadow-button-hover-disabled border leading-100 flex items-center justify-center py-0 font-medium outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-button-text-focus-disabled transition duration-300 ease-out group w-full"
                      >
                        <span className="pb-button-offset-md relative flex items-center justify-center whitespace-nowrap shrink-0">
                          Submit
                        </span>
                      </button>
                      <div
                        style={{
                          transform: "translate3d(0,2.5rem,0)",
                          opacity: 0,
                          visibility: "hidden",
                        }}
                        className="absolute top-0 left-0 w-full h-full flex items-center justify-center pb-1 text-14/100 text-theme font-medium bg-success"
                      >
                        Thank you for your submission!
                      </div>
                    </div>
                  </form>
                  <div className="absolute top-10 left-0 w-full h-full flex flex-col justify-between px-24 md:px-32 pb-96 text-18">
                    <div className="relative w-full text-16/150 sm:text-18/150">
                      <p
                        style={{
                          transform: "translate3d(0,1.5rem,0)",
                          opacity: 0,
                          visibility: "hidden",
                        }}
                      >
                        Our team has received your message.
                      </p>
                      <p
                        style={{
                          transform: "translate3d(0,1.5rem,0)",
                          opacity: 0,
                          visibility: "hidden",
                        }}
                      >
                        Here's what to expect for next steps:
                      </p>
                      <ul className="relative flex flex-col gap-12 text-16/130 sm:text-18/130 mt-18">
                        <li
                          style={{
                            transform: "translate3d(0,1.5rem,0)",
                            opacity: 0,
                            visibility: "hidden",
                          }}
                          className="flex items-start gap-12"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                            width="16"
                            height="16"
                            className="h-auto w-18 text-success -ml-2 translate-y-1 shrink-0 mt-3"
                          >
                            <title>Checkmark icon</title>
                            <path
                              fillRule="evenodd"
                              d="M12.42 3.38a.75.75 0 0 1 .2 1.04l-5 7.5a.75.75 0 0 1-1.15.11l-3-3a.75.75 0 0 1 1.06-1.06l2.35 2.35 4.5-6.74a.75.75 0 0 1 1.04-.2Z"
                              clipRule="evenodd"
                            ></path>
                          </svg>
                          <p>
                            Response from solutions specialist within one
                            business day
                          </p>
                        </li>
                        <li
                          style={{
                            transform: "translate3d(0,1.5rem,0)",
                            opacity: 0,
                            visibility: "hidden",
                          }}
                          className="flex items-start gap-12"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                            width="16"
                            height="16"
                            className="h-auto w-18 text-success -ml-2 translate-y-1 shrink-0 mt-3"
                          >
                            <title>Checkmark icon</title>
                            <path
                              fillRule="evenodd"
                              d="M12.42 3.38a.75.75 0 0 1 .2 1.04l-5 7.5a.75.75 0 0 1-1.15.11l-3-3a.75.75 0 0 1 1.06-1.06l2.35 2.35 4.5-6.74a.75.75 0 0 1 1.04-.2Z"
                              clipRule="evenodd"
                            ></path>
                          </svg>
                          <p>Schedule 30 minute call to dive in</p>
                        </li>
                      </ul>
                    </div>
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
