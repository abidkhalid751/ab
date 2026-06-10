"use client";

import { ContactForm } from "@/components/ContactForm";
import { SectionHeader } from "@/components/motion";

export function ContactPageContent() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24">
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Reach Us Today"
          title="Contact Us"
          description="Let's discuss how we can grow your brand with smart marketing strategies."
          align="center"
        />
        <div className="mt-16">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
