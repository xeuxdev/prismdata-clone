import { gsap } from "gsap";
import { useCallback, useEffect, useRef } from "react";
import { Icons } from "./ui/icons";

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const navigationBgRef = useRef<HTMLDivElement>(null);
  const tabGroupRef = useRef<HTMLDivElement>(null);
  const tabIndicatorRef = useRef<HTMLDivElement>(null);
  const activeDropdownRef = useRef<HTMLButtonElement | null>(null);

  // Close dropdown function
  const closeDropdown = useCallback(() => {
    if (!activeDropdownRef.current) return;

    const button = activeDropdownRef.current;
    const chevron = button.querySelector("[data-chevron]") as HTMLElement;
    const dropdown = button.nextElementSibling as HTMLElement;

    if (chevron && dropdown) {
      gsap
        .timeline()
        .to(
          dropdown,
          {
            autoAlpha: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          0
        )
        .to(
          chevron,
          {
            rotate: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          0
        );

      button.setAttribute("aria-expanded", "false");
      dropdown.removeEventListener("focusout", handleFocusOut);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleClickOutside);
    }

    activeDropdownRef.current = null;
  }, []);

  // Open dropdown function
  const openDropdown = useCallback(
    (button: HTMLButtonElement) => {
      if (activeDropdownRef.current === button) {
        closeDropdown();
        return;
      }

      // Close any existing dropdown first
      if (activeDropdownRef.current) {
        closeDropdown();
      }

      const chevron = button.querySelector("[data-chevron]") as HTMLElement;
      const dropdown = button.nextElementSibling as HTMLElement;

      if (chevron && dropdown) {
        gsap
          .timeline()
          .to(
            dropdown,
            {
              autoAlpha: 1,
              duration: 0.5,
              ease: "power3.out",
            },
            0
          )
          .to(
            chevron,
            {
              rotate: 180,
              duration: 0.5,
              ease: "power3.out",
            },
            0
          );

        button.setAttribute("aria-expanded", "true");
        activeDropdownRef.current = button;

        // Add event listeners
        dropdown.addEventListener("focusout", handleFocusOut);
        window.addEventListener("scroll", handleScroll);
        document.addEventListener("click", handleClickOutside);
      }
    },
    [closeDropdown]
  );

  // Event handlers
  const handleFocusOut = useCallback(
    (event: FocusEvent) => {
      if (
        activeDropdownRef.current &&
        !activeDropdownRef.current.contains(event.relatedTarget as Node)
      ) {
        closeDropdown();
      }
    },
    [closeDropdown]
  );

  const handleScroll = useCallback(() => {
    closeDropdown();
  }, [closeDropdown]);

  const handleClickOutside = useCallback(
    (event: MouseEvent) => {
      if (!activeDropdownRef.current) return;

      const button = activeDropdownRef.current;
      const dropdown = button.nextElementSibling as HTMLElement;
      const target = event.target as Node;

      if (!button.contains(target) && !dropdown.contains(target)) {
        closeDropdown();
      }
    },
    [closeDropdown]
  );

  // Handle dropdown clicks
  const handleDropdownClick = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      openDropdown(event.currentTarget);
    },
    [openDropdown]
  );

  // Navigation scroll animations with matchMedia
  useEffect(() => {
    if (!headerRef.current || !navigationBgRef.current) return;

    const navigation = headerRef.current;
    const navigationBg = navigationBgRef.current;

    // Create matchMedia instance
    const mm = gsap.matchMedia();

    // Mobile breakpoint (max-width: 767px)
    mm.add("(max-width: 767px)", () => {
      gsap.set(navigation, {
        y: 0,
        clearProps: "all",
      });

      gsap.set(navigationBg, {
        autoAlpha: 1,
        y: 0,
        clearProps: "all",
      });
    });

    // Desktop breakpoint (min-width: 768px)
    mm.add("(min-width: 768px)", () => {
      const scrollTriggerTimeline = gsap
        .timeline({
          scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "+=128",
            scrub: 1,
          },
        })
        .to(navigation, {
          y: 0,
          duration: 1,
          ease: "power3.inOut",
        })
        .to(
          navigationBg,
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: "power3.inOut",
          },
          0
        );

      // Return cleanup function for this media query
      return () => {
        scrollTriggerTimeline.kill();
      };
    });

    // Cleanup function
    return () => {
      mm.revert();
    };
  }, []);

  // Tabs hover effect functionality
  useEffect(() => {
    if (!tabGroupRef.current || !tabIndicatorRef.current) return;

    const tabGroup = tabGroupRef.current;
    const tabIndicator = tabIndicatorRef.current;
    const tabItems = tabGroup.querySelectorAll(
      "ul > li > a, ul > li > div > button, ul > li > details"
    ) as NodeListOf<HTMLElement>;

    if (tabItems.length === 0) return;

    const eventListeners: Array<{
      element: HTMLElement | Window;
      event: string;
      handler: EventListener;
    }> = [];

    // Initialize tab indicator position
    const initializeTabPosition = () => {
      if (tabItems[0]) {
        tabIndicator.style.transition = "all 300ms ease 0ms";
        tabIndicator.style.width = `${tabItems[0].offsetWidth}px`;
        tabIndicator.style.height = `${tabItems[0].offsetHeight}px`;
        tabIndicator.style.top = `${tabItems[0].offsetTop}px`;
        tabIndicator.style.left = `${tabItems[0].offsetLeft}px`;
      }
    };

    // Set initial position
    initializeTabPosition();

    // Add hover effects to each tab item
    tabItems.forEach((tabItem) => {
      const handleMouseOver = () => {
        tabIndicator.style.opacity = "1";
        tabIndicator.style.top = `${tabItem.offsetTop}px`;
        tabIndicator.style.left = `${tabItem.offsetLeft}px`;
        tabIndicator.style.width = `${tabItem.offsetWidth}px`;
        tabIndicator.style.height = `${tabItem.offsetHeight}px`;
      };

      const handleMouseOut = () => {
        tabIndicator.style.opacity = "0";
      };

      tabItem.addEventListener("mouseover", handleMouseOver);
      tabItem.addEventListener("mouseout", handleMouseOut);

      // Store event listeners for cleanup
      eventListeners.push(
        { element: tabItem, event: "mouseover", handler: handleMouseOver },
        { element: tabItem, event: "mouseout", handler: handleMouseOut }
      );
    });

    // Handle window resize
    const handleResize = () => {
      initializeTabPosition();
    };

    window.addEventListener("resize", handleResize);
    eventListeners.push({
      element: window,
      event: "resize",
      handler: handleResize,
    });

    // Cleanup function
    return () => {
      eventListeners.forEach(({ element, event, handler }) => {
        element.removeEventListener(event, handler);
      });
    };
  }, []);

  return (
    <header
      ref={headerRef}
      data-navigation
      style={{ transform: "translate3d(0,1.5rem,0)" }}
      className="w-full flex items-center justify-center flex-col px-24 fixed top-0 left-0 z-50"
    >
      <div
        ref={navigationBgRef}
        data-navigation-bg
        style={{
          boxShadow:
            "0 .125rem .125rem 0 oklch(var(--lch-black)/.02),0 .125rem .25rem 0 oklch(var(--lch-black)/.02)",
          transform: "translate(0px, 0px)",
          opacity: 0,
          visibility: "inherit",
        }}
        className="absolute top-0 -left-16 sm:left-0 w-plus-32 sm:w-full h-full bg-gradient-to-t to-background/50 from-background backdrop-blur-md border-b border-headline/6 sm:-translate-y-24 sm:opacity-0 sm:visibility-hidden"
      ></div>
      <div className="w-full max-w-1040 relative h-66">
        <div data-navigation-contents className="relative w-full flex flex-col">
          <div className="relative w-full h-66 flex items-center justify-between group/hamburger">
            <a
              data-link
              data-btn
              href="#main"
              className="h-button-h-3xs px-button-p-3xs text-button-3xs rounded-button-3xs gap-button-gap-3xs text-button-text-primary bg-button-bg-primary border-button-border-primary shadow-button-primary backdrop-blur-button-primary cursor-button-primary hover:text-button-text-hover-primary hover:bg-button-bg-hover-primary hover:border-button-border-hover-primary hover:shadow-button-hover-primary border leading-100 flex items-center justify-center py-0 font-medium outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white transition duration-300 ease-out group absolute z-10 top-40 -ml-6 size-3xs opacity-0 pointer-events-none focus-visible:opacity-100 focus-visible:pointer-events-auto"
            >
              <span className="pb-button-offset-3xs relative flex items-center justify-center whitespace-nowrap shrink-0">
                Skip to content
              </span>
            </a>
            <div className="relative flex items-center mr-4 shrink:0 sm:min-w-144">
              <a
                href="/"
                title="Prism homepage"
                className="flex items-center h-36 px-8 -ml-8 shrink-0 border border-transparent outline-none rounded-6 focus-visible:shadow-focus"
              >
                <Icons.logo className="w-128 h-auto" />
              </a>
            </div>
            <div className="relative hidden md:flex items-center justify-center">
              <nav className="relative flex items-center justify-center">
                <div
                  ref={tabGroupRef}
                  data-tab-group
                  // tab="bg-headline/8 rounded-button-md hidden"
                  className="hidden md:block relative"
                >
                  <div
                    ref={tabIndicatorRef}
                    data-tab
                    className="absolute sm:block opacity-0 bg-headline/8 rounded-button-md hidden"
                  ></div>
                  <ul
                    data-navigation-variant="default"
                    className="relative flex items-center"
                  >
                    <li>
                      <div className="relative">
                        <button
                          data-btn
                          data-tab
                          aria-expanded="false"
                          aria-controls="products-dropdown"
                          data-nav-dropdown-desktop="products-dropdown"
                          onClick={handleDropdownClick}
                          className="h-button-h-sm px-button-p-sm text-button-sm rounded-8 gap-button-gap-sm text-button-text-tab bg-button-bg-tab border-button-border-tab shadow-button-tab backdrop-blur-button-tab cursor-button-tab hover:text-button-text-hover-tab hover:bg-button-bg-hover-tab hover:border-button-border-hover-tab hover:shadow-button-hover-tab border leading-100 flex items-center justify-center py-0 font-medium outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-button-text-focus-tab transition duration-300 ease-out group max-h-36"
                        >
                          <span className="pb-button-offset-sm relative flex items-center justify-center whitespace-nowrap shrink-0">
                            <span>Products</span>
                          </span>
                          <div className="w-button-text-sm h-button-text-sm -mr-button-gap-sm relative flex items-center justify-center shrink-0 *:w-full *:h-full">
                            <Icons.chevronDown
                              data-chevron
                              className="h-auto hover-flip"
                            />
                          </div>
                        </button>
                        <div
                          data-nav-dropdown-desktop-container
                          style={{
                            pointerEvents: "none",
                            visibility: "hidden",
                            opacity: 0,
                          }}
                          className="absolute top-40 left-0 w-256 px-16 py-12 rounded-12 bg-gradient-to-t to-background/50 from-background backdrop-blur-md border border-headline/6 shadow-md"
                        >
                          <ul className="relative flex flex-col items-start text-14/110">
                            <li>
                              <a
                                href="/"
                                className="flex -ml-8 px-8 py-8 font-medium text-headline/70 hover:text-headline button-focus"
                              >
                                <div className="relative w-16 h-16 flex items-center justify-center shrink-0 mr-8">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor"
                                    viewBox="0 0 48 48"
                                    className="w-full h-auto"
                                  >
                                    <path
                                      fillOpacity=".2"
                                      d="m24 36 18.23-7.13L48 38 24 48V36Z"
                                    ></path>
                                    <path
                                      fillOpacity=".5"
                                      d="M24 36 5.77 28.87 0 38l24 10V36Z"
                                    ></path>
                                    <path
                                      fillOpacity=".2"
                                      d="m24 22 11.14-4.36 4.73 7.5L24 31v-9Z"
                                    ></path>
                                    <path
                                      fillOpacity=".5"
                                      d="m24 22-11.14-4.36-4.73 7.5L24 31v-9Z"
                                    ></path>
                                    <path
                                      fillOpacity=".5"
                                      d="m24 0 8.7 13.78L24 17V0Z"
                                    ></path>
                                    <path d="m24 0-8.7 13.78L24 17V0Z"></path>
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
                                <span>CashScore</span>
                              </a>
                            </li>
                            <li>
                              <a
                                href="/"
                                className="flex -ml-8 px-8 py-8 font-medium text-headline/70 hover:text-headline button-focus"
                              >
                                <div className="relative w-16 h-16 flex items-center justify-center shrink-0 mr-8">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor"
                                    viewBox="0 0 48 48"
                                    className="w-full h-auto"
                                  >
                                    <path
                                      fillOpacity=".2"
                                      d="m24 36 18.23-7.13L48 38 24 48V36Z"
                                    ></path>
                                    <path
                                      fillOpacity=".5"
                                      d="M24 36 5.77 28.87 0 38l24 10V36Z"
                                    ></path>
                                    <path
                                      fillOpacity=".5"
                                      d="m24 22 11.14-4.36 4.73 7.5L24 31v-9Z"
                                    ></path>
                                    <path d="m24 22-11.14-4.36-4.73 7.5L24 31v-9Z"></path>
                                    <path
                                      fillOpacity=".2"
                                      d="m24 0 8.7 13.78L24 17V0Z"
                                    ></path>
                                    <path
                                      fillOpacity=".5"
                                      d="m24 0-8.7 13.78L24 17V0Z"
                                    ></path>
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
                                <span>Insights</span>
                              </a>
                            </li>
                            <li>
                              <a
                                href="/"
                                className="flex -ml-8 px-8 py-8 font-medium text-headline/70 hover:text-headline button-focus"
                              >
                                <div className="relative w-16 h-16 flex items-center justify-center shrink-0 mr-8">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor"
                                    viewBox="0 0 48 48"
                                    className="w-full h-auto"
                                  >
                                    <path
                                      fillOpacity=".2"
                                      d="m24 36 18.23-7.13L48 38 24 48V36Z"
                                    ></path>
                                    <path
                                      fillOpacity=".5"
                                      d="M24 36 5.77 28.87 0 38l24 10V36Z"
                                    ></path>
                                    <path
                                      fillOpacity=".5"
                                      d="m24 22 11.14-4.36 4.73 7.5L24 31v-9Z"
                                    ></path>
                                    <path d="m24 22-11.14-4.36-4.73 7.5L24 31v-9Z"></path>
                                    <path
                                      fillOpacity=".2"
                                      d="m24 0 8.7 13.78L24 17V0Z"
                                    ></path>
                                    <path
                                      fillOpacity=".5"
                                      d="m24 0-8.7 13.78L24 17V0Z"
                                    ></path>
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
                                <span>Income</span>
                              </a>
                            </li>
                            <li>
                              <a
                                href="/"
                                className="flex -ml-8 px-8 py-8 font-medium text-headline/70 hover:text-headline button-focus"
                              >
                                <div className="relative w-16 h-16 flex items-center justify-center shrink-0 mr-8">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor"
                                    viewBox="0 0 48 48"
                                    className="w-full h-auto"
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
                                    <path
                                      fillOpacity=".2"
                                      d="m24 0 8.7 13.78L24 17V0Z"
                                    ></path>
                                    <path
                                      fillOpacity=".5"
                                      d="m24 0-8.7 13.78L24 17V0Z"
                                    ></path>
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
                                <span>Categories</span>
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </li>
                    <li>
                      <a
                        data-link
                        data-btn
                        href="/"
                        className="h-button-h-sm px-button-p-sm text-button-sm rounded-button-sm gap-button-gap-sm text-button-text-tab bg-button-bg-tab border-button-border-tab shadow-button-tab backdrop-blur-button-tab cursor-button-tab hover:text-button-text-hover-tab hover:bg-button-bg-hover-tab hover:border-button-border-hover-tab hover:shadow-button-hover-tab border leading-100 flex items-center justify-center py-0 font-medium outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white transition duration-300 ease-out group max-h-36"
                      >
                        <span className="pb-button-offset-sm relative flex items-center justify-center whitespace-nowrap shrink-0">
                          <span>Case studies</span>
                        </span>
                      </a>
                    </li>
                    <li>
                      <a
                        data-link
                        data-btn
                        href="/"
                        className="h-button-h-sm px-button-p-sm text-button-sm rounded-button-sm gap-button-gap-sm text-button-text-tab bg-button-bg-tab border-button-border-tab shadow-button-tab backdrop-blur-button-tab cursor-button-tab hover:text-button-text-hover-tab hover:bg-button-bg-hover-tab hover:border-button-border-hover-tab hover:shadow-button-hover-tab border leading-100 flex items-center justify-center py-0 font-medium outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white transition duration-300 ease-out group max-h-36"
                      >
                        <span className="pb-button-offset-sm relative flex items-center justify-center whitespace-nowrap shrink-0">
                          <span>Blog</span>
                        </span>
                      </a>
                    </li>
                    <li>
                      <a
                        data-link
                        data-btn
                        href="/"
                        className="h-button-h-sm px-button-p-sm text-button-sm rounded-button-sm gap-button-gap-sm text-button-text-tab bg-button-bg-tab border-button-border-tab shadow-button-tab backdrop-blur-button-tab cursor-button-tab hover:text-button-text-hover-tab hover:bg-button-bg-hover-tab hover:border-button-border-hover-tab hover:shadow-button-hover-tab border leading-100 flex items-center justify-center py-0 font-medium outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white transition duration-300 ease-out group max-h-36"
                      >
                        <span className="pb-button-offset-sm relative flex items-center justify-center whitespace-nowrap shrink-0">
                          <span>Documentation</span>
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
            <div className="relative hidden md:flex items-center justify-end gap-12 shrink-0 min-w-144">
              <a
                data-link
                data-btn
                href="/"
                className="h-button-h-sm px-button-p-sm text-button-sm rounded-button-sm gap-button-gap-sm text-button-text-outline bg-button-bg-outline border-button-border-outline shadow-button-outline backdrop-blur-button-outline cursor-button-outline hover:text-button-text-hover-outline hover:bg-button-bg-hover-outline hover:border-button-border-hover-outline hover:shadow-button-hover-outline border leading-100 flex items-center justify-center py-0 font-medium outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white transition duration-300 ease-out group max-h-36"
              >
                <span className="pb-button-offset-sm relative flex items-center justify-center whitespace-nowrap shrink-0">
                  Contact sales
                </span>
                <div className="w-button-text-sm h-button-text-sm -mr-button-gap-sm relative flex items-center justify-center shrink-0 *:w-full *:h-full">
                  <Icons.chevronRight className="h-auto hover-left group-hover:translate-x-4 transition duration-300 ease-out" />
                </div>
              </a>
            </div>
            <div className="relative flex md:hidden flex-col items-center justify-center w-48 h-48 -mr-14 gap-6">
              <div className="relative w-20 h-2 bg-headline block transition duration-300 ease-out group-has-checked/hamburger:translate-y-4 group-has-checked/hamburger:rotate-45"></div>
              <div className="relative w-20 h-2 bg-headline block transition duration-300 ease-out group-has-checked/hamburger:-translate-y-4 group-has-checked/hamburger:-rotate-45"></div>
              <label
                htmlFor="hamburger"
                hidden
                className="relative w-48 h-48 flex flex-col items-center justify-center gap-4"
              >
                Toggle menu
              </label>
              <input
                type="checkbox"
                id="hamburger"
                className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
            <div
              style={{ transitionProperty: "height" }}
              className="-z-1 absolute block md:hidden top-full -left-24 w-plus-48 -mt-1 overflow-hidden h-0 group-has-checked/hamburger:h-426 transition duration-500 ease-out"
            >
              <div className="absolute bottom-0 left-0 w-full flex bg-background/75 backdrop-blur-2xl border border-headline/6">
                <nav className="relative flex flex-col w-full">
                  <ul
                    data-navigation-variant="default"
                    className="relative flex flex-col w-full"
                  >
                    <li className="text-18/100 border-b border-headline/12">
                      <a
                        href="/"
                        className="`relative flex items-center justify-between w-full py-16 px-24"
                      >
                        <span>CashScore</span>
                        <Icons.chevronRight className="h-auto hover-left w-18" />
                      </a>
                    </li>
                    <li className="text-18/100 border-b border-headline/12">
                      <a
                        href="/"
                        className="`relative flex items-center justify-between w-full py-16 px-24"
                      >
                        <span>Insights</span>
                        <Icons.chevronRight className="h-auto hover-left w-18" />
                      </a>
                    </li>
                    <li className="text-18/100 border-b border-headline/12">
                      <a
                        href="/"
                        className="`relative flex items-center justify-between w-full py-16 px-24"
                      >
                        <span>Income</span>
                        <Icons.chevronRight className="h-auto hover-left w-18" />
                      </a>
                    </li>
                    <li className="text-18/100 border-b border-headline/12">
                      <a
                        href="/"
                        className="`relative flex items-center justify-between w-full py-16 px-24"
                      >
                        <span>Categories</span>
                        <Icons.chevronRight className="h-auto hover-left w-18" />
                      </a>
                    </li>
                    <li className="text-18/100 border-b border-headline/12">
                      <a
                        href="/"
                        className="`relative flex items-center justify-between w-full py-16 px-24"
                      >
                        <span>Case studies</span>
                        <Icons.chevronRight className="h-auto hover-left w-18" />
                      </a>
                    </li>
                    <li className="text-18/100 border-b border-headline/12">
                      <a
                        href="/"
                        className="`relative flex items-center justify-between w-full py-16 px-24"
                      >
                        <span>Blog</span>
                        <Icons.chevronRight className="h-auto hover-left w-18" />
                      </a>
                    </li>
                    <li className="text-18/100 border-b border-headline/12">
                      <a
                        href=""
                        className="`relative flex items-center justify-between w-full py-16 px-24"
                      >
                        <span>Documentation</span>
                        <Icons.chevronRight className="h-auto hover-left w-18" />
                      </a>
                    </li>
                  </ul>
                  <div className="relative flex py-12 px-24">
                    <a
                      data-link
                      data-btn
                      href="/"
                      className="h-button-h-lg px-button-p-lg text-button-lg rounded-button-lg gap-button-gap-lg text-button-text-theme bg-button-bg-theme border-button-border-theme shadow-button-theme backdrop-blur-button-theme cursor-button-theme hover:text-button-text-hover-theme hover:bg-button-bg-hover-theme hover:border-button-border-hover-theme hover:shadow-button-hover-theme border leading-100 flex items-center justify-center py-0 font-medium outline-none focus-visible:shadow-focus focus-visible:bg-primary focus-visible:text-white transition duration-300 ease-out group"
                    >
                      <span className="pb-button-offset-lg relative flex items-center justify-center whitespace-nowrap shrink-0">
                        Contact sales
                      </span>
                      <div className="w-button-text-lg h-button-text-lg -mr-button-gap-lg relative flex items-center justify-center shrink-0 *:w-full *:h-full">
                        <Icons.chevronRight className="h-auto hover-left group-hover:translate-x-4 transition duration-300 ease-out" />
                      </div>
                    </a>
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
