import { gsap } from "gsap";
import { useEffect } from "react";

export function Products() {
  useEffect(() => {
    function marqueeProducts() {
      document.querySelectorAll("[data-marquee]").forEach((e) => {
        const element = e as HTMLElement;
        const direction = element.getAttribute("data-marquee");
        const firstDiv = element.querySelector("div") as HTMLElement;

        if (!firstDiv) return;

        const scrollWidth = firstDiv.offsetWidth + 16;
        const duration = scrollWidth / 30;
        const timeline = gsap.timeline({
          repeat: -1,
        });

        if (direction === "left") {
          timeline.to(element, {
            x: scrollWidth,
            duration: duration,
            ease: "linear",
          });
        } else {
          timeline.to(element, {
            x: -scrollWidth,
            duration: duration,
            ease: "linear",
          });
        }
      });
    }

    marqueeProducts();
  }, []);

  return (
    <section className="w-full flex items-center justify-center flex-col px-24 relative sm:pb-48">
      <div className="w-full max-w-1040 relative flex flex-col items-center justify-center gap-16 mask-linear-x-25 overflow-hidden text-16/100 font-medium text-detail">
        <div
          data-marquee="right"
          className="relative w-full flex items-center justify-start gap-16 shrink-0"
        >
          <div className="relative shrink-0 flex items-center h-56 gap-16">
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Auto Finance
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Buy-Now-Pay-Later
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Cash Advance / EWA
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Credit Cards
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Debt Consolidation
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                HELOC
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Home Improvement
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Merchant Cash Advance
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Mortgage
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Payments
              </div>
            </div>
          </div>
          <div className="relative shrink-0 flex items-center h-56 gap-16">
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Auto Finance
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Buy-Now-Pay-Later
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Cash Advance / EWA
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Credit Cards
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Debt Consolidation
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                HELOC
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Home Improvement
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Merchant Cash Advance
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Mortgage
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Payments
              </div>
            </div>
          </div>
        </div>
        <div
          data-marquee="left"
          className="relative w-full flex items-center justify-end gap-16 shrink-0"
        >
          <div className="relative shrink-0 flex items-center h-56 gap-16">
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Personal Loans
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                POS Financing
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Rent Splitting
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                RTO/LTO
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Small Dollar Lending
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                SMB Lending
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Student Lending
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Tenant Screening
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Utility/Telco Screening
              </div>
            </div>
          </div>
          <div className="relative shrink-0 flex items-center h-56 gap-16">
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Personal Loans
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                POS Financing
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Rent Splitting
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                RTO/LTO
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Small Dollar Lending
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                SMB Lending
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Student Lending
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Tenant Screening
              </div>
            </div>
            <div className="relative shrink-0 bg-headline/6 p-1 h-full rounded-16">
              <div className="relative flex items-center justify-center h-full px-24 pb-1 bg-frame rounded-15">
                Utility/Telco Screening
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
