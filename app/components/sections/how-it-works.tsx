export function HowItWorks() {
  return (
    <section className="w-full flex items-center justify-center flex-col px-24 relative pt-48 sm:pt-96">
      <div className="w-full max-w-1040 relative grid sm:grid-cols-2 sm:gap-96">
        <div className="relative sm:hidden w-full border-t border-headline/12 sm:border-t-none mb-40"></div>
        <h2
          className="text-40/120 md:text-64/120 tracking-tight text-balance"
          id="how-it-works"
        >
          How it works
        </h2>
        <ul className="relative flex flex-col gap-16 text-18/170 text-detail mt-36">
          <li className="relative flex items-start gap-20 border-b border-headline/8 pb-24">
            <div className="flex items-center justify-center w-32 h-32 bg-headline/3 rounded-4 border border-headline/8 shrink-0 text-14/110 tracking-wide font-medium font-mono text-content">
              01
            </div>
            <p>
              Client pulls deposit account data through any data aggregator or
              directly from client systems.
            </p>
          </li>
          <li className="relative flex items-start gap-20 border-b border-headline/8 pt-10 pb-24">
            <div className="flex items-center justify-center w-32 h-32 bg-headline/3 rounded-4 border border-headline/8 shrink-0 text-14/110 tracking-wide font-medium font-mono text-content">
              02
            </div>
            <p>
              De-identified data is shared with Prism via data aggregators,
              decision engines, or secure, single-endpoint API connection.
            </p>
          </li>
          <li className="relative flex items-start gap-20 border-b border-headline/8 pt-10 pb-24">
            <div className="flex items-center justify-center w-32 h-32 bg-headline/3 rounded-4 border border-headline/8 shrink-0 text-14/110 tracking-wide font-medium font-mono text-content">
              03
            </div>
            <p>
              Data is processed and outputs are returned with sub-second
              response times and &gt;99.9% availability.
            </p>
          </li>
          <li className="relative flex items-start gap-20 border-b border-headline/8 pt-10 pb-24">
            <div className="flex items-center justify-center w-32 h-32 bg-headline/3 rounded-4 border border-headline/8 shrink-0 text-14/110 tracking-wide font-medium font-mono text-content">
              04
            </div>
            <p>
              Client receives Prism products and uses them to determine credit
              approval, pricing, portfolio management, and more.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
