import type { Metadata } from "next";
import { metadata as canonicalMetadata } from "../products/layout";
import ProductsPage from "../products/page";

export const metadata: Metadata = {
  ...canonicalMetadata,
  robots: {
    index: false,
    follow: true,
  },
};

export default function AllProductsPage() {
  return <ProductsPage />;
}
