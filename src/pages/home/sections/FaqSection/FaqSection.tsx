import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "../../../../components/site/anim";

const faqs = [
  {
    question: "What does Smotiva Digital Ltd do?",
    answer:
      "We’re a digital agency helping businesses strengthen their brands and online presence through brand strategy, identity design, websites, content creation and digital marketing. Our goal is to help businesses reach more customers and make it easier for those customers to connect with them.",
  },
  {
    question: "Do I need all your services to work with you?",
    answer:
      "Not at all. You can start with a single piece, such as a website or a new identity, or bring us in for a wider project. We’ll help you work out what makes the most sense for your business.",
  },
  {
    question: "Can you help if I already have a logo or website?",
    answer:
      "Yes. Plenty of the work we do starts with something that already exists. We can refine what’s there, connect the pieces or rebuild where it makes sense.",
  },
  {
    question: "Do you design and build websites?",
    answer:
      "We do. Websites are designed and built in-house, from the structure and copy through to the finished site and the handover.",
  },
  {
    question: "Who do you work with?",
    answer:
      "We work with businesses at different stages, from newer companies finding their footing to established teams whose brand no longer reflects where they are now.",
  },
  {
    question: "How much do your services cost?",
    answer:
      "It depends on the scope. We’ll talk through what you need, then give you a clear proposal with the work, the timeline and the cost before anything starts.",
  },
  {
    question: "How do we get started?",
    answer:
      "Tell us what you’re working toward. We’ll learn about your business, discuss the options and suggest the most useful next step.",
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
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative block h-4 w-4"
        >
          <span className="absolute left-1/2 top-1/2 h-[1.5px] w-4 -translate-x-1/2 -translate-y-1/2 rounded bg-cream" />
          <span className="absolute left-1/2 top-1/2 h-4 w-[1.5px] -translate-x-1/2 -translate-y-1/2 rounded bg-cream" />
        </motion.span>
      </span>
    </button>
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="answer"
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
        <Reveal className="flex flex-col items-center text-center">
          <h2 className="font-lufga text-[32px] font-semibold leading-10 text-ink lg:text-[38px] lg:leading-[57px]">
            Frequently Asked Questions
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
