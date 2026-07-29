import PageHero from "@/components/PageHero";
import MagneticButton from "@/components/MagneticButton";

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="404" title="This Path Leads Nowhere" tone="night" />
      <section className="flex flex-col items-center gap-8 bg-bg px-6 py-24 text-center">
        <p className="max-w-md text-muted">
          Even the river changes course sometimes. The page you&rsquo;re
          looking for has drifted away — let&rsquo;s take you back to the
          palace.
        </p>
        <MagneticButton href="/">Return Home</MagneticButton>
      </section>
    </>
  );
}
