import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Reveal, TextReveal } from "../../../../components/site/anim";

const faqs = [
  {
    question: "What does Smotiva Digital Ltd do?",
    answer:
      "We’re a digital agency helping businesses strengthen their brands and online presence through brand strategy, identity design, websites, content creation and digital marketing. Our goal is to help businesses reach more customers and make it easier for those customers to connect with them.",
  },
  {
    question: "Do I need all your services to work with you?",
    answer:
      "Not at all. You can work with us on a single project or combine different services depending on what your business needs. We'll help you figure out what makes the most sense for your goals and budget.",
  },
  {
    question: "Can you help if I already have a logo or website?",
    answer:
      "Absolutely. You don't have to start from scratch. We can work with what you already have, improve your existing brand identity, redesign your website, or help you get more out of your current digital presence.",
  },
  {
    question: "Do you design and build websites?",
    answer:
      "Yes! We handle both the design and development of websites, from business websites and landing pages to more advanced web applications. We focus on creating websites that look great, work smoothly, and make it easier for your customers to connect with your business.",
  },
  {
    question: "Who do you offer your services to?",
    answer:
      "We offer our services to startups, small businesses, growing brands, established companies, and organisations across different industries. Whether you're just starting out or looking to take your business further, we're here to help you build, improve, and grow.",
  },
  {
    question: "How much do your services cost?",
    answer:
      "Our pricing depends on the type of service, project requirements, and the level of work involved. We don't believe in a one-size-fits-all price, so we'll discuss your needs and provide a clear proposal that fits your goals and budget.",
  },
  {
    question: "How do we get started?",
    answer:
      "It's simple. Reach out to us and tell us a little about your business and what you're looking to achieve. We'll discuss your needs, recommend the right approach, and walk you through the next steps to get your project started.",
  },
];

const FaqItem = ({
  item,
  open,
  onToggle,
}: {
  item: { question: string; answer: string };
  open: boolean;
  onToggle: () => void;
}): JSX.Element => (
  <div className="border-b border-ink">
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={`faq-answer-${item.question}`}
      className={`group flex w-full items-center justify-between gap-6 text-left ${
        open ? "pb-0 pt-6 lg:pt-[30px]" : "py-6 lg:py-[29.5px]"
      }`}
    >
      <span className="font-general text-[17px] font-semibold leading-7 text-ink lg:text-[18px] lg:leading-[27px]">
        {item.question}
      </span>
      <span
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-cream transition-transform duration-300 group-hover:scale-105"
      >
        <span className="relative block h-4 w-4">
          <span className="absolute left-1/2 top-1/2 h-[1.5px] w-4 -translate-x-1/2 -translate-y-1/2 rounded bg-cream" />
          <span
            className={`absolute left-1/2 top-1/2 h-4 w-[1.5px] origin-center -translate-x-1/2 -translate-y-1/2 rounded bg-cream transition-transform duration-300 ${
              open ? "scale-y-0" : "scale-y-100"
            }`}
          />
        </span>
      </span>
    </button>
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="answer"
          id={`faq-answer-${item.question}`}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <p className="pb-6 pr-16 font-general text-[16px] font-normal leading-6 text-brand lg:pb-[29px] lg:pt-[6px]">
            {item.answer}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export const FaqSection = (): JSX.Element => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative w-full bg-cream py-16 lg:py-[80px]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center px-5 md:px-8 lg:px-0">
        <Reveal className="flex flex-col items-start text-left md:items-center md:text-center">
          <h2 className="font-lufga text-[32px] font-semibold leading-10 text-ink lg:text-[38px] lg:leading-[57px]">
            <TextReveal text="Frequently Asked Questions" />
          </h2>
          <p className="mt-4 max-w-[980px] font-general text-base font-normal leading-7 text-ink lg:mt-[14px] lg:text-[18px] lg:leading-[27px]">
            Got questions? We&apos;ve got answers. Check out our frequently asked
            questions section to find valuable insights into our processes,
            pricing, and more. Transparency is at the core of our client
            interactions.
          </p>
        </Reveal>

        <div className="mt-12 grid w-full grid-cols-1 gap-x-[94px] lg:mt-[86px] lg:grid-cols-2">
          {[faqs.slice(0, 4), faqs.slice(4)].map((column, columnIndex) => (
            <div key={columnIndex} className="w-full">
              {column.map((item, index) => {
                const absolute = columnIndex === 0 ? index : index + 4;
                return (
                  <FaqItem
                    key={item.question}
                    item={item}
                    open={openIndex === absolute}
                    onToggle={() =>
                      setOpenIndex(openIndex === absolute ? -1 : absolute)
                    }
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
