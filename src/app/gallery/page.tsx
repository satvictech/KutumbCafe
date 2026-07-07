import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Gallery from "@/components/Gallery";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Gallery · The Kutumb Cafe, Nangloi",
  description:
    "Step inside The Kutumb Cafe — warm interiors, great food and happy moments in Nangloi.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="A Peek Inside"
        title="Gallery"
        subtitle="Warm light, good food and the little moments that make Kutumb, kutumb."
        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80"
      />
      <Gallery />
      <CtaBand />
    </>
  );
}
