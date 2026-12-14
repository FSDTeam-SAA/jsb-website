import type { Metadata } from "next";
import ReadyToStart from "../_components/ready-to-start";
import AllLeadTypesContainer from "./_components/all-lead-types-container";

export const metadata: Metadata = {
  title: "All Lead Types | Foreclosure Gold",
  description:
    "Explore Foreclosure, Pre-Foreclosure, Tax Lien, Probate, Bankruptcy, REO & Bank-Owned, Debt Settlement, and Mortgage leads from Foreclosure Gold.",
};

const LeadTypesPage = () => {
  return (
    <div>
      <AllLeadTypesContainer />
      <ReadyToStart />
    </div>
  );
};

export default LeadTypesPage;
