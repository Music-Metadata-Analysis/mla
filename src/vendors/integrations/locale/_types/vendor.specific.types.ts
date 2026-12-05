import { appWithTranslation } from "next-i18next/pages";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";

export type VendorSSRClientReturnType = ReturnType<
  typeof serverSideTranslations
>;

export type VendorHOCType = typeof appWithTranslation;
