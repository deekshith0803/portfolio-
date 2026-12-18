"use client";

import { createContext, useContext, type ReactNode } from "react";

interface ResumeContextValue {
  openResume: () => void;
}

const ResumeContext = createContext<ResumeContextValue | undefined>(undefined);

export function ResumeProvider({
  onOpenResume,
  children,
}: {
  onOpenResume: () => void;
  children: ReactNode;
}) {
  return (
    <ResumeContext.Provider value={{ openResume: onOpenResume }}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume(): ResumeContextValue {
  const ctx = useContext(ResumeContext);
  if (!ctx) {
    throw new Error("useResume must be used within a ResumeProvider");
  }
  return ctx;
}
