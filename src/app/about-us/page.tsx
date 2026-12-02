import type { Metadata } from "next";
import { metadata as canonicalMetadata } from "../about/layout";
import AboutPage from "../about/page";

export const metadata: Metadata = {
  ...canonicalMetadata,
  robots: {
    index: false,
    follow: true,
  },
};

export default function AboutUsPage() {
  return <AboutPage />;
}
