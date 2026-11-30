import { seo_terms } from "@/shared/data/seo-content/content";
import AllPartnershipAgreement from "@/shared/layout-components/public-comp/AllPartnershipAgreement";

// TODO: apni seo-content file me `seo_partnership` bana kar yahan use karein
export const metadata = {
  ...seo_terms,
  title: "Technology Partnership Agreement – ScrapeGenius Webhook Integration",
};

const PartnershipAgreement = () => {
  return (
    <>
      <header className='py-14 lg:pt-28 lg:pb-20 bg-gray-100'>
        <div className='w-full text-center px-4 lg:px-16'>
          <h1 className='text-3xl lg:text-[64px] font-semibold mb-4 lg:mb-12 text-black-800 w-full'>Technology Partnership Agreement</h1>
          <h3 className='text-xl font-medium text-gray-600'>ScrapeGenius Webhook Integration</h3>
        </div>
      </header>

      <AllPartnershipAgreement />
    </>
  );
};

export default PartnershipAgreement;
