"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import EnquiryModal from "./EnquiryModal";
import {
  EnquiryContext,
  type EnquiryTopic,
} from "./enquiry-context";

const TITLES: Record<EnquiryTopic, string> = {
  general: "Start an Enquiry",
  buy: "Buy a property",
  sell: "Sell your property",
  rent: "Rent out your property",
  commercial: "Commercial real estate",
  "health-check": "Request a Property Review",
};

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState<EnquiryTopic>("general");
  const [title, setTitle] = useState(TITLES.general);

  const openEnquiry = useCallback(
    (nextTopic: EnquiryTopic = "general", nextTitle?: string) => {
      setTopic(nextTopic);
      setTitle(nextTitle || TITLES[nextTopic]);
      setOpen(true);
    },
    [],
  );

  const closeEnquiry = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const value = useMemo(
    () => ({ open, topic, title, openEnquiry, closeEnquiry }),
    [open, topic, title, openEnquiry, closeEnquiry],
  );

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryModal
        open={open}
        onClose={closeEnquiry}
        topic={topic}
        title={title}
      />
    </EnquiryContext.Provider>
  );
}

export { useEnquiry } from "./enquiry-context";
