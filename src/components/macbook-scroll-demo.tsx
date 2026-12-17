import React from "react";
import { MacbookScroll } from "@/components/ui/macbook-scroll";

export default function MacbookScrollDemo() {
  return (
    <div className="w-full overflow-hidden bg-white dark:bg-[#0B0B0F]">
      <MacbookScroll
        title={
          <span>
            Interactive Analytics Dashboards. <br /> Built with SQL, Python &amp; BI.
          </span>
        }
        src="/projects/giro.webp"
        showGradient={false}
      />
    </div>
  );
}
