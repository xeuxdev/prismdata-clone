import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { TextPlugin } from "gsap/TextPlugin";
import { useCallback, useEffect, useLayoutEffect } from "react";
import { Footer } from "~/components/footer";
import { Header } from "~/components/header";
import { CashScore } from "~/components/sections/cashscore";
import { Categories } from "~/components/sections/categories";
import { ContactSection } from "~/components/sections/contact";
import { FAQs } from "~/components/sections/faqs";
import { HeroSection } from "~/components/sections/hero";
import { HowItWorks } from "~/components/sections/how-it-works";
import { Improvements } from "~/components/sections/improvements";
import { Income } from "~/components/sections/income";
import { InfoSection } from "~/components/sections/info";
import { Insights } from "~/components/sections/insights";
import { LogoSection } from "~/components/sections/logo";
import { Products } from "~/components/sections/products";
import { Spotlight } from "~/components/sections/spotlight";
import { UseCasesSection } from "~/components/sections/use-cases";
import { WhySection } from "~/components/sections/why";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    {
      title:
        "Prism Data: Expand approvals and lower losses with cash flow underwriting",
    },
    {
      name: "description",
      content:
        "Prism Data is a cash flow underwriting infrastructure and analytics platform helping lenders expand approvals, lower losses, and more.",
    },
    {
      property: "og:site_name",
      content: "Prism Data",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:title",
      content:
        "Prism Data: Expand approvals and lower losses with cash flow underwriting",
    },
    {
      property: "og:description",
      content:
        "Prism Data is a cash flow underwriting infrastructure and analytics platform helping lenders expand approvals, lower losses, and more.",
    },
    {
      property: "og:url",
      content: "https://prismdata.com/",
    },
    {
      property: "og:image",
      content: "https://prismdata.com/assets/images/og/default.jpg",
    },
    {
      property: "og:image:alt",
      content: "",
    },
    {
      name: "twitter:card",
      content: "summary",
    },
    {
      name: "twitter:site",
      content: "GetPrismData",
    },
    {
      name: "twitter:creator",
      content: "GetPrismData",
    },
  ];
}

export default function Home() {
  useLayoutEffect(() => {
    gsap.registerPlugin(
      ScrollTrigger,
      ScrollToPlugin,
      SplitText,
      Draggable,
      TextPlugin,
      InertiaPlugin
    );
  }, []);

  const handleAnchorClick = useCallback((event: Event) => {
    event.preventDefault();

    const target = event.target as HTMLAnchorElement;
    const href = target.getAttribute("href");

    if (!href || !href.startsWith("#")) return;

    const targetElement = document.querySelector(href);
    if (!targetElement) return;

    const computedStyle = window.getComputedStyle(targetElement);
    const scrollMarginTop = parseFloat(computedStyle.scrollMarginTop) || 0;

    gsap.to(window, {
      duration: 1,
      scrollTo: {
        y: targetElement,
        offsetY: scrollMarginTop,
      },
      ease: "power3.inOut",
    });
  }, []);

  useEffect(() => {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach((link) => {
      link.addEventListener("click", handleAnchorClick);
    });

    // Cleanup function to remove event listeners
    return () => {
      anchorLinks.forEach((link) => {
        link.removeEventListener("click", handleAnchorClick);
      });
    };
  }, [handleAnchorClick]);

  return (
    <div>
      <div>
        <Header />

        <main id="main">
          <HeroSection />
          <LogoSection />
          <InfoSection />
          <CashScore />
          <Insights />
          <Income />
          <Categories />
          <Spotlight />
          <UseCasesSection />
          <Products />
          <Improvements />
          <WhySection />
          <HowItWorks />
          <ContactSection />
          <FAQs />
        </main>
        <Footer />
      </div>
    </div>
  );
}
