"use client";

import { useSearchParams } from "next/navigation";
import { serviceList } from "@/content/services";
import { EnquiryForm } from "./enquiry-form";

/** Preselects a service when the visitor arrives from /contact?service=<slug>. */
export function EnquiryFromLink() {
  const slug = useSearchParams().get("service");
  const service = serviceList.find((s) => s.slug === slug)?.name;
  return <EnquiryForm key={service} initialService={service} />;
}
