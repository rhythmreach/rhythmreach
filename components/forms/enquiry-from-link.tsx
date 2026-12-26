"use client";

import { useSearchParams } from "next/navigation";
import { clientTypes } from "@/content/home";
import { serviceList } from "@/content/services";
import { EnquiryForm } from "./enquiry-form";

const types: Record<string, string> = { artist: clientTypes[0], label: clientTypes[2] };

/** Preselects answers from links such as /contact?service=music-seo or /contact?type=label. */
export function EnquiryFromLink() {
  const params = useSearchParams();
  const slug = params.get("service");
  const type = types[params.get("type") ?? ""];
  const service = serviceList.find((s) => s.slug === slug)?.name;
  return <EnquiryForm key={`${service}-${type}`} initialService={service} initialType={type} />;
}
