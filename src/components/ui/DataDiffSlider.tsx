import { useState } from 'react';

interface DataDiffSliderProps {
  caseStudyId: 'unicorn' | 'adidas' | 'sales';
}

const diffData = {
  unicorn: {
    rawTitle: "RAW UNPROCESSED INPUT (CSV / WEBSCRAPE)",
    rawSnippet: [
      `"Company","Valuation ($B)","Date Joined","Country","City","Industry","Select Investors"`,
      `"ByteDance","$140","4/7/2017","China","Beijing","Artificial intelligence","Sequoia Capital China, SIG Asia Investments..."`,
      `"SpaceX","$100","12/1/2012","United States","Hawthorne","Other","Founders Fund, Draper Fisher Jurvetson..."`,
      `"SHEIN","$100","7/3/2018","China","Shenzhen","E-commerce & direct-to-consumer","Tiger Global Management, Sequoia Capital..."`,
      `"Stripe","$95","1/23/2014","United States","San Francisco","Fintech","Khosla Ventures, Lowercase Capital..."`,
    ],
    cleanTitle: "STAR-SCHEMA MODEL & DAX AGGREGATES",
    cleanSnippet: [
      `[DIM_COMPANY]: ID, Name, HQ_Region (North America / Asia / Europe)`,
      `[FACT_FUNDING]: Total_Valuation = $3,711B | Capital_Raised = $591.8B`,
      `[DAX_MEASURE]: Capital_Efficiency = DIVIDE([Total_Valuation], [Total_Funding], 0) => 6.27x`,
      `[DAX_MEASURE]: Years_To_Unicorn = DATEDIFF(Joined_Date, Founded_Date, YEAR) => Avg 7.0 Yrs`,
      `[INSIGHT]: 520 Unicorns (48.4%) formed during 2021 surge with 5x capital velocity`,
    ],
  },
  adidas: {
    rawTitle: "RAW TRANSACTION LOGS (15 UNSTRUCTURED COLS)",
    rawSnippet: [
      `Retailer,Retailer ID,Invoice Date,Region,State,City,Product,Price per Unit,Units Sold,Total Sales,Operating Profit`,
      `Foot Locker,1185732,1/1/2020,Northeast,New York,New York,Men's Street Footwear,$50,1200,$600000,$300000`,
      `Foot Locker,1185732,1/2/2020,Northeast,New York,New York,Men's Athletic Footwear,$50,1000,$500000,$150000`,
      `Sports Direct,1197831,1/3/2020,South,Texas,Houston,Women's Apparel,$40,850,$340000,$136000`,
    ],
    cleanTitle: "EXECUTIVE PROFITABILITY & CHANNEL BI",
    cleanSnippet: [
      `[REVENUE]: Total $899.9M Gross Sales | $332.1M Net Operating Profit`,
      `[MARGIN BREAKDOWN]: Online Channel (46.4% Margin) vs In-Store (35.6% Margin)`,
      `[STATISTICAL ANOMALY]: Daily spikes > 2 Standard Deviations isolated via NumPy`,
      `[REGIONAL BI]: West Region dominates at 30% Market Share with +294.2% YoY Growth`,
    ],
  },
  sales: {
    rawTitle: "RAW REGIONAL INVOICES (UNINDEXED CSV)",
    rawSnippet: [
      `InvoiceID,CustID,Region,ProductGroup,GrossAmt,DiscountPct,TaxAmt,NetTotal,ReturnFlag`,
      `INV-8821,C-901,EMEA,Hardware,$12400.00,0.15,$1054.00,$11594.00,0`,
      `INV-8822,C-402,APAC,Enterprise SaaS,$45000.00,0.05,$3825.00,$46575.00,0`,
    ],
    cleanTitle: "CLEANED ANALYTICS CUBE & RETENTION BI",
    cleanSnippet: [
      `[CUBE_METRICS]: Gross Revenue: $14.2M | Net Realized: $12.8M`,
      `[RETENTION DAX]: Cohort NRR: 118% | Churn Probability: < 2.4%`,
      `[DIMENSION HIERARCHY]: Enterprise Tier accounts for 68% of Net Expansion`,
    ],
  }
} as const;

export const DataDiffSlider = ({ caseStudyId }: DataDiffSliderProps) => {
  const [rawShare, setRawShare] = useState(50);
  const sample = diffData[caseStudyId];

  return (
    <div className="data-diff">
      <div className="data-diff-panes">
        <div className="data-diff-pane data-diff-clean" aria-hidden={rawShare === 100}>
          <h5>{sample.cleanTitle}</h5>
          <ul>{sample.cleanSnippet.map(line => <li key={line}><code>{line}</code></li>)}</ul>
        </div>
        <div
          className="data-diff-pane data-diff-raw"
          style={{ clipPath: `inset(0 ${100 - rawShare}% 0 0)` }}
          aria-hidden={rawShare === 0}
        >
          <h5>{sample.rawTitle}</h5>
          <ul>{sample.rawSnippet.map(line => <li key={line}><code>{line}</code></li>)}</ul>
        </div>
        {rawShare > 0 && rawShare < 100 && (
          <span className="data-diff-divider" style={{ insetInlineStart: `${rawShare}%` }} aria-hidden="true" />
        )}
      </div>
      <div className="data-diff-control">
        <span>Cleaned only</span>
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={rawShare}
          onChange={(event) => setRawShare(event.currentTarget.valueAsNumber)}
          aria-label="Data comparison slider"
          aria-valuetext={`${rawShare}% raw data, ${100 - rawShare}% cleaned model`}
        />
        <span>Raw only</span>
      </div>
    </div>
  );
};
