import { gsap } from "gsap";
import React, { useEffect, useRef } from "react";
import { Icons } from "../ui/icons";

interface FAQItem {
  id: string;
  question: string;
  answer: string | React.ReactNode;
}

const faqData: FAQItem[] = [
  {
    id: "faq-1",
    question:
      "Does Prism Data comply with the Fair Credit Reporting Act and the Equal Credit Opportunity Act?",
    answer:
      "Yes, Prism is FCRA- and ECOA-compliant. CashScore can be used for approve, decline, and pricing decisions, with Adverse Action reason codes provided. Prism's models undergo rigorous Fair Lending review and have been shown not to create disparate impact.",
  },
  {
    id: "faq-2",
    question:
      "What should I do if I'm interested in an enterprise partnership or in reselling Prism Data's products?",
    answer: (
      <>
        We'd be excited to hear from you. Please{" "}
        <a
          href="/contact-sales/"
          target="_blank"
          className="relative text-link underline underline-offset-4 outline-none hover:opacity-80 focus-visible:bg-primary focus-visible:border-0 focus-visible:shadow-focus focus-visible:text-white transition duration-200 ease-out"
        >
          fill out this form
        </a>{" "}
        and someone from our team will be in touch.
      </>
    ),
  },
  {
    id: "faq-3",
    question: "How does CashScore compare with a traditional credit score?",
    answer: (
      <>
        CashScore® by Prism Data predicts the probability of credit default,
        just like a traditional credit score, but based on deposit account data
        rather than credit history. CashScore has proven to be just as
        predictive as traditional credit scores when used on its own, and
        orthogonal to traditional scores when used in combination with them,
        resulting in significantly increased predictive power. CashScore also
        allows underwriters to score consumers that lack traditional credit
        history. You can read more about CashScore{" "}
        <a
          href="/cashscore/"
          target="_blank"
          className="relative text-link underline underline-offset-4 outline-none hover:opacity-80 focus-visible:bg-primary focus-visible:border-0 focus-visible:shadow-focus focus-visible:text-white transition duration-200 ease-out"
        >
          here
        </a>
        .
      </>
    ),
  },
  {
    id: "faq-4",
    question: "Does Prism Data provide consumer financial transaction data?",
    answer: (
      <>
        No, Prism Data helps partners analyze deposit account data they've
        already obtained. Prism Data is compatible with leading financial
        transaction data aggregators and all standard DDA file formats. We're
        also integrated with a growing number of aggregators, decision engines,
        CRAs, and core providers.{" "}
        <a
          href="/contact-sales/"
          target="_blank"
          className="relative text-link underline underline-offset-4 outline-none hover:opacity-80 focus-visible:bg-primary focus-visible:border-0 focus-visible:shadow-focus focus-visible:text-white transition duration-200 ease-out"
        >
          Contact us for details
        </a>
        .
      </>
    ),
  },
];

interface FAQItemComponentProps {
  faq: FAQItem;
  isLast: boolean;
}

function FAQItemComponent({ faq, isLast }: FAQItemComponentProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const contentOuterRef = useRef<HTMLDivElement>(null);
  const contentInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const details = detailsRef.current;
    const contentOuter = contentOuterRef.current;
    const contentInner = contentInnerRef.current;

    if (!details || !contentOuter || !contentInner) return;

    const handleClick = (event: Event) => {
      event.preventDefault();

      if (details.hasAttribute("open")) {
        // Close animation
        gsap
          .timeline({
            onComplete: () => {
              details.removeAttribute("open");
            },
          })
          .to(contentOuter, {
            height: 0,
            duration: 0.5,
            ease: "power3.inOut",
          });
      } else {
        // Open animation
        details.setAttribute("open", "");
        const contentHeight = contentInner.scrollHeight;

        gsap.set(contentOuter, { height: 0 });
        gsap.to(contentOuter, {
          height: contentHeight,
          duration: 0.5,
          ease: "power3.inOut",
        });
      }
    };

    const summary = details.querySelector("summary");
    if (summary) {
      summary.addEventListener("click", handleClick);

      return () => {
        summary.removeEventListener("click", handleClick);
      };
    }
  }, []);

  return (
    <li
      className={`relative w-full group ${
        isLast ? "border-y" : "border-t"
      } border-edge/15`}
    >
      <div className="relative w-full overflow-hidden">
        <details
          ref={detailsRef}
          data-details-summary
          className="relative w-full group -mb-1"
        >
          <summary className="relative flex items-start justify-between gap-16 py-24 pr-2 cursor-pointer outline-none group hover:text-link transition duration-300 ease-out">
            <h4 className="relative text-20/140 sm:text-24/140 tracking-tighter font-medium pb-2 group-focus-visible:text-link">
              {faq.question}
            </h4>
            <div className="relative flex shrink-0 items-center justify-center w-24 sm:w-32 h-24 sm:h-32 bg-middleground rounded-full border border-edge/10 group-hover:bg-foreground group-hover:shadow-md group-hover:border-edge/15 group-focus-visible:bg-primary group-focus-visible:border-0 group-focus-visible:shadow-focus group-focus-visible:text-white transition duration-300 ease-out">
              <Icons.chevronDown className="h-auto hover-flip translate-y-1 group-open:rotate-180 group-open:translate-y-0 transition duration-300 ease-out" />
            </div>
          </summary>
          <div
            ref={contentOuterRef}
            data-details-summary-content-outer
            style={{ height: 0, overflow: "hidden" }}
            className="relative w-full"
          >
            <div
              ref={contentInnerRef}
              data-details-summary-content-inner
              className="absolute top-0 left-0 w-full shrink-0 flex flex-col gap-12 pb-32 text-16/200 text-content text-pretty transition ease-in-out duration-500"
            >
              <p>{faq.answer}</p>
            </div>
          </div>
        </details>
      </div>
    </li>
  );
}

export function FAQs() {
  return (
    <section className="w-full flex items-center justify-center flex-col px-24 relative">
      <div className="w-full max-w-1040 relative pt-24 pb-96 sm:pt-80 sm:pb-128">
        <div className="relative flex text-40/120 sm:text-56/120 tracking-tight mb-24 text-detail/70">
          <h2 id="frequently-asked-questions">Frequently asked questions</h2>
        </div>
        <ul className="relative flex flex-col">
          {faqData.map((faq, index) => (
            <FAQItemComponent
              key={faq.id}
              faq={faq}
              isLast={index === faqData.length - 1}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
