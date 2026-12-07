import LandingPage from "@/components/LandingPage";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  HOME_FAQS,
  SITE_NAME,
  buildPageMetadata,
  buildStructuredData,
} from "@/config/seo";

export const metadata = {
  ...buildPageMetadata({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    path: "/",
  }),
  title: {
    absolute: DEFAULT_TITLE,
  },
};

export default function Home() {
  const structuredData = buildStructuredData({
    name: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    path: "/",
    faqs: HOME_FAQS,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LandingPage />
    </>
  );
}