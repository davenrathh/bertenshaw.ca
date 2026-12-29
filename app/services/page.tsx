import type { Metadata } from "next";
import { ServiceList } from "@/components/service-list";

export const metadata: Metadata = { title: "Services" };

export default function Services() {
  return (
    <>
      <h1 className="mb-6 text-4xl font-bold text-brand sm:text-5xl">Services</h1>
      <ServiceList />
    </>
  );
}
