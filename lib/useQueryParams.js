"use client";

import { useSearchParams } from "next/navigation";

export function useQueryParam(name) {
  const searchParams = useSearchParams();
  return searchParams?.get(name) || "";
}