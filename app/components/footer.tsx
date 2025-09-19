import { Icons } from "./ui/icons";

export function Footer() {
  return (
    <footer
      data-footer
      className="w-full flex items-center justify-center flex-col px-24 relative border-t border-t-headline/6"
    >
      <div className="w-full max-w-1040 grid sm:grid-cols-6 items-start sm:items-stretch gap-16 py-48">
        <div className="relative w-full flex flex-col items-start justify-between sm:col-span-2 border-b border-b-headline/6 sm:border-b-0 pb-24 sm:pb-4">
          <div className="flex flex-col items-start">
            <div className="relative flex items-center mr-4">
              <a
                href="/"
                title="Getrich homepage"
                className="flex items-center h-36 px-8 -ml-8 shrink-0 button-focus plausible-event-name=Click+footer+logo"
              >
                <Icons.logo className="w-112 h-auto" />
              </a>
            </div>
            <p className="text-18/100 sm:text-14/100 text-content font-medium mt-10 sm:mt-4 tracking-tight">
              <span className="italic">The</span>
              cash flow underwriting solution
            </p>
          </div>
        </div>
        <div className="relative w-full mt-4 sm:col-span-4">
          <nav className="relative w-full text-14/100">
            <ul className="relative w-full grid grid-cols-2 sm:grid-cols-4 items-start gap-16">
              <li className="hidden sm:block"></li>
              <li className="flex flex-col items-start">
                <div className="flex -ml-8 px-8 py-8 font-medium">
                  <span className="whitespace-nowrap">Products</span>
                </div>
                <ul className="flex flex-col items-start">
                  <li>
                    <a
                      href="/cashscore/"
                      className="flex -ml-8 px-8 py-6 text-detail hover:text-link button-focus plausible-event-name=Click+footer+cashscore"
                    >
                      <span className="whitespace-nowrap">CashScore</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="/insights/"
                      className="flex -ml-8 px-8 py-6 text-detail hover:text-link button-focus plausible-event-name=Click+footer+insights"
                    >
                      <span className="whitespace-nowrap">Insights</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="/income/"
                      className="flex -ml-8 px-8 py-6 text-detail hover:text-link button-focus plausible-event-name=Click+footer+income"
                    >
                      <span className="whitespace-nowrap">Income</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="/categories/"
                      className="flex -ml-8 px-8 py-6 text-detail hover:text-link button-focus plausible-event-name=Click+footer+categories"
                    >
                      <span className="whitespace-nowrap">Categories</span>
                    </a>
                  </li>
                </ul>
              </li>
              <li className="flex flex-col items-start">
                <div className="flex -ml-8 px-8 py-8 font-medium">
                  <span className="whitespace-nowrap">Resources</span>
                </div>
                <ul className="flex flex-col items-start">
                  <li>
                    <a
                      href="/about/"
                      className="flex -ml-8 px-8 py-6 text-detail hover:text-link button-focus plausible-event-name=Click+footer+about"
                    >
                      <span className="whitespace-nowrap">About</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="/blog/"
                      className="flex -ml-8 px-8 py-6 text-detail hover:text-link button-focus plausible-event-name=Click+footer+blog"
                    >
                      <span className="whitespace-nowrap">Blog</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="/case-studies/"
                      className="flex -ml-8 px-8 py-6 text-detail hover:text-link button-focus plausible-event-name=Click+footer+case-studies"
                    >
                      <span className="whitespace-nowrap">Case studies</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://docs.prismdata.com/docs"
                      className="flex -ml-8 px-8 py-6 text-detail hover:text-link button-focus plausible-event-name=Click+footer+documentation"
                    >
                      <span className="whitespace-nowrap">Documentation</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="/careers/"
                      className="flex -ml-8 px-8 py-6 text-detail hover:text-link button-focus plausible-event-name=Click+footer+careers"
                    >
                      <span className="whitespace-nowrap">Careers</span>
                    </a>
                  </li>
                </ul>
              </li>
              <li className="flex flex-col items-start">
                <div className="flex -ml-8 px-8 py-8 font-medium">
                  <span className="whitespace-nowrap">Get in touch</span>
                </div>
                <ul className="flex flex-col items-start">
                  <li>
                    <a
                      href="mailto:hello@prismdata.com"
                      className="flex -ml-8 px-8 py-6 text-detail hover:text-link button-focus plausible-event-name=Click+footer+email"
                    >
                      <span className="whitespace-nowrap">Email</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://twitter.com/getprismdata"
                      className="flex -ml-8 px-8 py-6 text-detail hover:text-link button-focus plausible-event-name=Click+footer+x-twitter"
                    >
                      <span className="whitespace-nowrap">X (Twitter)</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://linkedin.com/company/prismdata"
                      className="flex -ml-8 px-8 py-6 text-detail hover:text-link button-focus plausible-event-name=Click+footer+linkedin"
                    >
                      <span className="whitespace-nowrap">LinkedIn</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="/contact-sales/"
                      className="flex -ml-8 px-8 py-6 text-detail hover:text-link button-focus plausible-event-name=Click+footer+contact-sales"
                    >
                      <span className="whitespace-nowrap">Contact sales</span>
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <div className="w-full max-w-1040 relative pb-16 sm:pb-0 sm:h-40 flex flex-col-reverse sm:flex-row justify-between items-start sm:items-center text-14/110 border-t border-edge/6">
        <div className="flex justify-between items-center text-detail mt-12 sm:mt-0">
          <p>©2025 Prism Data Technologies, Inc. All Rights Reserved.</p>
        </div>
        <ul className="flex items-center gap-12">
          <li>
            <a
              href="/privacy-policy/"
              className="flex -ml-8 px-8 py-6 text-detail hover:text-link button-focus plausible-event-name=Click+footer+privacy-policy"
            >
              <span className="whitespace-nowrap">Privacy Policy</span>
            </a>
          </li>
          <li>
            <a
              href="/security/"
              className="flex -ml-8 px-8 py-6 text-detail hover:text-link button-focus plausible-event-name=Click+footer+security"
            >
              <span className="whitespace-nowrap">Security</span>
            </a>
          </li>
          <li>
            <a
              href="/terms-of-use/"
              className="flex -ml-8 px-8 py-6 text-detail hover:text-link button-focus plausible-event-name=Click+footer+terms-of-use"
            >
              <span className="whitespace-nowrap">Terms of Use</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
