import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { WorkGrid } from "@/components/work/work-grid";
import { ClosingCta } from "@/components/home/closing-cta";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work from Webstrakt. Websites, brands, search and social for businesses that wanted the whole thing handled by one small team.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        title="Proof, not promises."
        intro="A look at what happens when one small team owns the whole thing, from the first sketch to the live site and beyond. Filter by what you need."
      />
      <section className="mx-auto w-full max-w-7xl px-5 pb-24 sm:px-8 sm:pb-32">
        <WorkGrid />
      </section>
      <ClosingCta />
    </>
  );
}
