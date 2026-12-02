import type { Metadata } from "next";
import { metadata as canonicalMetadata } from "../contact/layout";
import ContactPage from "../contact/page";

export const metadata: Metadata = {
  ...canonicalMetadata,
  robots: {
    index: false,
    follow: true,
  },
};

export default function ContactUsPage() {
  return <ContactPage />;
}
