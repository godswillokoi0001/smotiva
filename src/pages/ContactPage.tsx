import { Navbar } from "../components/site/Navbar";
import { Footer } from "../components/site/Footer";
import { Brush } from "../components/site/Brush";

export const ContactPage = (): JSX.Element => {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center overflow-x-clip bg-cream">
      <Navbar />
      <section
        className="w-full bg-cream px-5 pb-8 pt-3 md:px-8 lg:px-12 lg:pb-12"
      >
        <div className="relative mx-auto flex w-full max-w-[1344px] flex-col overflow-hidden rounded-[32px] bg-ink lg:h-[856px] lg:rounded-[48px]">
          <img
            className="absolute inset-0 h-full w-full object-cover"
            alt="Warehouse staff moving goods"
            src="/images/warehouse-bg.jpg"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,5,13,0.96)_0%,rgba(3,9,22,0.9)_36%,rgba(4,11,24,0.66)_66%,rgba(6,16,38,0.36)_100%)]"
          />

          <div className="relative z-10 flex w-full flex-col items-start gap-12 px-5 pb-10 pt-12 md:px-8 md:pb-12 md:pt-14 lg:px-[148px] lg:pb-0 lg:pt-[176px]">
            <h1 className="max-w-[778px] font-lufga text-[32px] font-medium leading-[43px] tracking-[-0.05em] text-cream md:text-[44px] md:leading-[54px] lg:text-[52px] lg:leading-[62px] xl:text-[64px] xl:leading-[72px]">
              Get in touch
              <span className="relative inline-block">
                <Brush className="w-[180px] lg:w-[240px] xl:w-[301px]" />
              </span>
            </h1>

            <div className="flex max-w-[700px] flex-col gap-[30px] font-general text-base font-medium leading-7 text-cream md:text-[17px] md:leading-[28px] xl:text-lg xl:leading-[30px]">
              <p>
                We'd love to hear about your project. Whether you're looking for a full-brand
                overhaul or just need help with a specific component, we're here to help.
              </p>
              <p>
                Fill out the form below or email us directly at hello@smotiva.com, and we'll
                get back to you within 48 hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="flex w-full justify-center bg-cream px-5 py-12 md:px-8 md:py-16 lg:px-[42px] lg:py-[72px]"
      >
        <div className="relative mx-auto w-full max-w-[1356px] overflow-hidden rounded-[32px] lg:min-h-[563px] lg:rounded-[48px]">
          <img
            className="absolute inset-0 h-full w-full object-cover"
            src="/images/cta-bg.jpg"
            alt="Illustration of people talking about a business"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-ink/35" />

          <div className="relative z-10 flex w-full flex-col items-center gap-8 px-5 py-14 text-center md:px-12 md:py-16 lg:gap-[62px] lg:px-12 lg:pb-[47px] lg:pt-20">
            <div className="flex max-w-[708px] flex-col items-center gap-6 lg:gap-[37px]">
              <h2 className="relative max-w-[526px] text-center font-lufga text-[32px] font-medium leading-[43px] text-white md:text-[44px] md:leading-[56px] xl:text-[56px] xl:leading-[72px]">
                Not sure where your business fits?
                <span className="relative inline-block whitespace-nowrap">
                  <Brush className="w-[210px] xl:w-[289px]" />
                </span>
              </h2>
              <p className="max-w-[570px] font-general text-base font-normal leading-[27px] text-white md:text-lg">
                You don't have to figure everything out before contacting us. Tell us about
                your business, what's working and what you'd like to improve. We'll help you
                work out a sensible next step.
              </p>
            </div>

            <div className="inline-flex h-[60px] w-[285px] items-center justify-center rounded-xl bg-coral px-4 font-lufga text-base font-semibold leading-7 text-white shadow-effect-shadow-small transition-colors hover:bg-coral/90">
              Let's Talk About Your Business
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};