"use client";

import { createContext, useContext } from "react";

export type EnquiryTopic =
  | "general"
  | "buy"
  | "sell"
  | "rent"
  | "commercial"
  | "health-check";

export type EnquiryContextValue = {
  open: boolean;
  topic: EnquiryTopic;
  title: string;
  openEnquiry: (topic?: EnquiryTopic, title?: string) => void;
  closeEnquiry: () => void;
};

export const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiry must be used within EnquiryProvider");
  }
  return ctx;
}
