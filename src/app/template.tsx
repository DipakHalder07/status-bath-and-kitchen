import React from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="sbk-page-shell flex-1 flex flex-col">{children}</div>;
}
