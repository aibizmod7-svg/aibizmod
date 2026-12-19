import BrandAuditPage, { metadata } from "@/app/tools/brand-audit/page";

export { metadata };

export default function BrandAuditPageWrapper() {
  return (
    <>
      <link rel="canonical" href="https://www.aibizmod.com/tools/brand-audit" />
      <BrandAuditPage />
    </>
  );
}
