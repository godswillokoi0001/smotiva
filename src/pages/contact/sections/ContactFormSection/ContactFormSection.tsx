import { ChevronDown, Clock, ShieldCheck } from "lucide-react";

const inputClass =
  "mt-[25px] block h-[56px] w-full rounded-full border border-[#1f1f1f] bg-transparent px-6 font-general text-base font-normal leading-7 text-ink placeholder:text-ink/60 focus:outline-none focus:ring-2 focus:ring-brand/40";

const labelClass =
  "block font-general text-base font-normal leading-[27px] text-ink lg:text-[18px]";

const services = [
  "Brand Strategy",
  "Brand Identity & Design",
  "Website Design & Development",
  "Content Creation",
  "Content & Brand Communication",
];

const subjects = ["General Inquiry", "Project Request", "Collaboration", "Support"];

const cards = [
  {
    title: "Our Response",
    icon: Clock,
    body: "We understand the importance of timely responses, and our team is committed to addressing your inquiries promptly. Whether you have a specific project in mind, need advice on digital strategies, or want to explore partnership opportunities, we are here to assist you at every step.",
  },
  {
    title: "Privacy Assurance",
    icon: ShieldCheck,
    body: "At Smotiva, we prioritize your privacy and protect your personal information in compliance with data protection regulations. Rest assured that your details will only be used for the purpose of addressing your inquiries and will not be shared with third parties without your consent",
  },
];

const SelectField = ({
  id,
  label,
  placeholder,
  options,
}: {
  id: string;
  label: string;
  placeholder: string;
  options: string[];
}): JSX.Element => (
  <div>
    <label className={labelClass} htmlFor={id}>
      {label}
    </label>
    <div className="relative">
      <select
        id={id}
        name={id}
        defaultValue=""
        className={`${inputClass} appearance-none pr-12`}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-6 top-1/2 mt-1 h-5 w-5 -translate-y-1/2 text-ink"
        aria-hidden="true"
      />
    </div>
  </div>
);

export const ContactFormSection = (): JSX.Element => {
  return (
    <section className="flex w-full justify-center bg-cream px-5 md:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1120px] pt-16 md:pt-20">
        <div className="text-center">
          <h2 className="font-lufga text-xl font-semibold leading-9 text-ink lg:text-[24px]">
            Online Inquiry Form
          </h2>
          <p className="mt-[14px] font-general text-base font-normal leading-[27px] text-ink lg:text-[18px]">
            Please fill in the following details, and we&apos;ll get back to you
            within 24 hours.
          </p>
        </div>

        <form
          id="inquiry-form"
          className="mt-[50px] rounded-[20px] p-6 ring-1 ring-inset ring-[#1f1f1f] md:p-10 lg:p-20"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="grid gap-[50px] md:grid-cols-3">
            <div>
              <label className={labelClass} htmlFor="name">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your Name"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your Email"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="phone">
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your Phone Number"
                className={inputClass}
              />
            </div>
            <SelectField
              id="service"
              label="Select Service"
              placeholder="Select your Service"
              options={services}
            />
            <div>
              <label className={labelClass} htmlFor="company">
                Company / Organization Name
              </label>
              <input
                id="company"
                name="company"
                type="text"
                placeholder="Enter Name"
                className={inputClass}
              />
            </div>
            <SelectField
              id="subject"
              label="Subject"
              placeholder="Select your Subject"
              options={subjects}
            />
          </div>

          <div className="mt-[50px]">
            <label className={labelClass} htmlFor="message">
              Tell us about your business and what you&apos;d like to achieve
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Enter your Message"
              className="mt-[14px] block h-[153px] w-full rounded-[20px] border border-[#1f1f1f] bg-transparent px-6 py-5 font-general text-base font-normal leading-7 text-ink placeholder:text-ink/60 focus:outline-none focus:ring-2 focus:ring-brand/40"
            />
          </div>
        </form>

        <div className="mt-[50px] flex justify-center">
          <button
            form="inquiry-form"
            type="submit"
            className="inline-flex h-[60px] items-center justify-center rounded-xl bg-brand px-8 font-lufga text-base font-semibold leading-7 text-white shadow-effect-shadow-small transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            Send My Enquiry
          </button>
        </div>

        <div className="mt-[50px] grid gap-[50px] md:grid-cols-2">
          {cards.map((card) => (
            <article
              key={card.title}
              className="rounded-[20px] p-6 ring-1 ring-inset ring-[#1f1f1f] md:p-10 lg:p-[50px]"
            >
              <div className="flex min-h-[74px] items-center gap-5">
                <span className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#ff9d9d] to-coral text-white">
                  <card.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="font-lufga text-xl font-semibold leading-9 text-ink lg:text-[24px]">
                  {card.title}
                </h3>
              </div>
              <p className="mt-6 max-w-[435px] font-general text-base font-normal leading-[27px] text-ink lg:text-[18px]">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
