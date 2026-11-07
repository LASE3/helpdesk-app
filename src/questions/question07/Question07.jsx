import { useState } from "react";
import TicketReport from "./TicketReport";
import "../../style/question07.css";

export default function Question07() {
  const [showReport, setShowReport] = useState(true);

  return (
    <main className="waiting-page" dir="rtl">
      <div className="waiting-toolbar">
        <h1>واجب الحصة الخامسة</h1>
        <button
          type="button"
          onClick={() => setShowReport((previous) => !previous)}
        >
          {showReport ? "إخفاء التقرير" : "إظهار التقرير"}
        </button>
      </div>
      {showReport && <TicketReport />}
    </main>
  );
}
