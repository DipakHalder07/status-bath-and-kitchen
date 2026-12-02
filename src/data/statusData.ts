import rawData from "./statusData.json";
import { CareService, CategoryTab, FAQItem, MegaMenuItem } from "@/types";

export const siteBrand = rawData.brand;
export const careServicesList: CareService[] = rawData.services;
export const megaMenuItems: MegaMenuItem[] = rawData.megaMenu;
export const howCanWeHelpTabs: CategoryTab[] = rawData.howCanWeHelpTabs;
export const liveFaqs: FAQItem[] = rawData.liveFaqs;
