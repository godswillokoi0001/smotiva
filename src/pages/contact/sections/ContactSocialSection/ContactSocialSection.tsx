import { SocialLinks } from "../../../../components/site/SocialLinks";

export const ContactSocialSection = (): JSX.Element => {
  return (
    <section className="flex w-full justify-center bg-cream px-5 md:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1120px] pb-[92px] pt-20">
        <div className="text-center">
          <h2 className="font-lufga text-xl font-semibold leading-9 text-ink lg:text-[24px]">
            Join Us on Social Media
          </h2>
          <p className="mt-[14px] font-general text-base font-normal leading-[27px] text-ink lg:text-[18px]">
            Stay updated with our latest projects, industry insights, and
            company news by following us on social media
          </p>
        </div>

        <div className="mt-[50px] rounded-[20px] px-6 py-[80px] text-center ring-1 ring-inset ring-[#1f1f1f]">
          <h3 className="font-lufga text-xl font-semibold leading-9 text-ink lg:text-[24px]">
            Thank You!
          </h3>
          <p className="mx-auto mt-[14px] max-w-[460px] font-general text-base font-normal leading-[27px] text-ink lg:text-[18px]">
            For considering Smotiva for your digital needs. We look forward to
            connecting with you and being part of your digital success!
          </p>
          <SocialLinks className="mt-[50px] justify-center" />
        </div>
      </div>
    </section>
  );
};
