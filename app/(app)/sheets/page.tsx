import { Suspense } from "react";
import { WorkbookApp } from "@/components/sheets/workbook";

export default function SheetsPage() {
  return (
    <Suspense fallback={null}>
      <WorkbookApp />
    </Suspense>
  );
}
