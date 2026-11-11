import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../components/ui/accordion";

const leftQuestions = [
  {
    id: "single-service",
    question: "Can I hire Smotiva for just one service?",
    answer:
      "Yes. You don't have to use every service. We'll discuss your specific needs and agree on the work that makes sense for your project.",
  },
  {
    id: "existing-brand",
    question: "Can you improve an existing brand or website?",
    answer:
      "Yes. We'll review what's already working before making changes, then refine the brand, messaging or website so it fits where your business is now.",
  },
  {
    id: "small-businesses",
    question: "Do you work with startups and small businesses?",
    answer:
      "Yes. Many of our clients are small, growing teams. We start with the work that makes the biggest difference and can build on it as your business grows.",
  },
];

const rightQuestions = [
  {
    id: "service-cost",
    question: "How much do your services cost?",
    answer:
      "Every project is different, so pricing depends on scope. After a short conversation about your goals, we'll give you a clear price before any work begins.",
  },
  {
    id: "after-contact",
    question: "What happens after I contact you?",
    answer:
      "We'll reply within one working day, ask a few questions about your business and suggest a sensible next step. There's no pressure and no jargon.",
  },
];

const PlusIcon = () => (
  <svg
    className="faq-plus block h-11 w-11"
    viewBox="0 0 44 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect width="44" height="44" rx="22" fill="#061026" />
    <path
      d="M29 21H23V15C23 14.735 22.8946 14.48 22.7071 14.293C22.5196 14.105 22.2652 14 22 14C21.7348 14 21.4804 14.105 21.2929 14.293C21.1054 14.48 21 14.735 21 15V21H15C14.7348 21 14.4804 21.105 14.2929 21.293C14.1054 21.48 14 21.735 14 22C14 22.265 14.1054 22.52 14.2929 22.707C14.4804 22.895 14.7348 23 15 23H21V29C21 29.265 21.1054 29.52 21.2929 29.707C21.4804 29.895 21.7348 30 22 30C22.2652 30 22.5196 29.895 22.7071 29.707C22.8946 29.52 23 29.265 23 29V23H29C29.2652 23 29.5196 22.895 29.7071 22.707C29.8946 22.52 30 22.265 30 22C30 21.735 29.8946 21.48 29.7071 21.293C29.5196 21.105 29.2652 21 29 21Z"
      fill="#FFFDF0"
    />
  </svg>
);

const MinusIcon = () => (
  <svg
    className="faq-minus absolute inset-0 hidden h-11 w-11"
    viewBox="0 0 44 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect width="44" height="44" rx="22" fill="#061026" />
    <path
      d="M29 21H15C14.7348 21 14.4804 21.1054 14.2929 21.2929C14.1054 21.4804 14 21.7348 14 22C14 22.2652 14.1054 22.5196 14.2929 22.7071C14.4804 22.8946 14.7348 23 15 23H29C29.2652 23 29.5196 22.8946 29.7071 22.7071C29.8946 22.5196 30 22.2652 30 22C30 21.7348 29.8946 21.4804 29.7071 21.2929C29.5196 21.1054 29.2652 21 29 21Z"
      fill="#FFFDF0"
    />
  </svg>
);

const QuestionItem = ({
  id,
  question,
  answer,
}: {
  id: string;
  question: string;
  answer: string;
}) => (
  <AccordionItem value={id} className="border-b border-ink/40">
    <AccordionTrigger className="flex items-center gap-[20px] px-[30px] py-[30px] text-left hover:no-underline [&>svg]:hidden [&[data-state=open]_.faq-minus]:block [&[data-state=open]_.faq-plus]:hidden">
      <span className="flex-1 font-lufga text-lg font-semibold leading-[27px] text-ink">
        {question}
      </span>
      <span className="relative block h-11 w-11 shrink-0">
        <PlusIcon />
        <MinusIcon />
      </span>
    </AccordionTrigger>
    <AccordionContent className="px-[30px] pb-[30px] pt-0">
      <p className="max-w-[415px] font-general text-base font-normal leading-6 text-brand">
        {answer}
      </p>
    </AccordionContent>
  </AccordionItem>
);

export const ServicesFaqSection = (): JSX.Element => {
  return (
    <section className="w-full bg-cream px-5 pt-12 md:px-8 md:pt-16 lg:px-20 lg:pb-[155px] lg:pt-[26px]">
      <div className="mx-auto flex w-full max-w-[1356px] flex-col items-center gap-10">
        <header className="flex w-full flex-col items-center gap-3.5 text-center">
          <div className="flex w-full max-w-[1196px] flex-col items-center gap-3.5 xl:px-[150px]">
            <h2 className="w-full text-center font-lufga text-[32px] font-semibold leading-[41px] text-ink md:text-[34px] md:leading-[48px] lg:text-[38px] lg:leading-[57px]">
              Frequently Asked Questions
            </h2>
            <p className="w-full text-center font-general text-base font-normal leading-[27px] text-ink lg:text-lg">
              Got questions? We&apos;ve got answers. Check out our frequently
              asked questions section to find valuable insights into our
              processes, pricing, and more. Transparency is at the core of our
              client interactions.
            </p>
          </div>
        </header>

        <div className="flex w-full max-w-[1196px] flex-col items-stretch justify-center lg:flex-row lg:items-start lg:gap-[94px]">
          <div className="flex min-w-0 flex-1 flex-col">
            <Accordion
              type="single"
              collapsible
              defaultValue="single-service"
              className="w-full"
            >
              {leftQuestions.map((item) => (
                <QuestionItem
                  key={item.id}
                  id={item.id}
                  question={item.question}
                  answer={item.answer}
                />
              ))}
            </Accordion>
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <Accordion type="single" collapsible className="w-full">
              {rightQuestions.map((item) => (
                <QuestionItem
                  key={item.id}
                  id={item.id}
                  question={item.question}
                  answer={item.answer}
                />
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};
