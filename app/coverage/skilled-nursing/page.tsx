import type { Metadata } from "next";
import SkilledNursingClient from "./SkilledNursingClient";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the 3-day hospital stay rule for skilled nursing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Original Medicare generally requires at least 3 consecutive inpatient hospital days, excluding the discharge day. Observation and emergency room time before admission do not count. Approved ACO waivers and some Medicare Advantage plans may waive the minimum. Confirm your status and any applicable exception with the hospital and your plan."
      }
    },
    {
      "@type": "Question",
      "name": "What counts as skilled care in a nursing facility?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Skilled care means services that can only be safely and effectively performed by or under the supervision of licensed professionals. Examples include physical therapy after a hip replacement, skilled nursing for wound care or IV antibiotics, occupational therapy to regain daily living skills after a stroke, and speech therapy after a neurological event. Custodial care, such as help with bathing, dressing, and eating, does not qualify as skilled care under Medicare."
      }
    },
    {
      "@type": "Question",
      "name": "How long does Medicare cover skilled nursing facility care?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Part A covers eligible SNF care for up to 100 days per benefit period, only while all requirements remain met. In 2026, days 1 through 20 have $0 daily coinsurance after the $1,736 Part A deductible; you do not pay that deductible again if already paid for hospital care in the same benefit period. Days 21 through 100 cost $217 daily. After day 100, you pay all SNF costs. Medicare Advantage cost sharing can differ."
      }
    },
    {
      "@type": "Question",
      "name": "What is the difference between a skilled nursing facility and a nursing home?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A skilled nursing facility provides short-term, medically necessary skilled care, typically for rehabilitation after a hospital stay. A nursing home, or long-term care facility, provides ongoing custodial care for people who can no longer live independently. Medicare covers SNF care but does not cover long-term nursing home custodial care. Long-term care insurance or Medicaid may cover nursing home costs."
      }
    },
    {
      "@type": "Question",
      "name": "Can Medicare stop covering my SNF stay early?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Coverage can end before day 100 if eligibility requirements are no longer met. Skilled care can qualify to maintain a condition or prevent worsening, even without expected improvement. Read your Notice of Medicare Non-Coverage and follow its fast appeal instructions and deadline. Continuing care after the coverage end date may leave you responsible for costs; an appeal does not automatically guarantee payment."
      }
    },
    {
      "@type": "Question",
      "name": "Does Medicare cover SNF care for someone with Alzheimer's or dementia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A person with dementia may qualify when they need eligible daily skilled care and meet the other SNF requirements, including the qualifying hospital stay or an applicable exception. Medicare does not cover long-term custodial memory care by itself. Ask the care team about care needs and other payment options."
      }
    },
    {
      "@type": "Question",
      "name": "What happens after Medicare stops covering my SNF stay?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "After day 100, or when Medicare determines skilled care is no longer needed, you are responsible for all SNF costs. If you cannot return home and need continued care, you may need to pay privately, use long-term care insurance, or apply for Medicaid if you meet income and asset requirements. A licensed Medicare advisor can help you understand your options before a SNF stay occurs."
      }
    }
  ]
} as const;

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Does Medicare Cover Skilled Nursing Facility Care? | MedicareInfoPro",
  description: "Understand Medicare skilled nursing eligibility, three-day stay exceptions, 2026 costs, and how Medicare Advantage and Medigap benefits differ.",
  keywords: [
    "does Medicare cover skilled nursing",
    "Medicare skilled nursing facility coverage",
    "Medicare SNF 2026",
    "Medicare 3-day hospital rule",
    "Medicare skilled nursing Brandon FL",
    "Medicare skilled nursing Tampa",
    "Medicare SNF coinsurance 2026",
    "Medicare observation status",
  ],
  openGraph: {
    title: "Does Medicare Cover Skilled Nursing Facility Care? | MedicareInfoPro",
    description: "Understand Medicare skilled nursing eligibility, three-day stay exceptions, 2026 costs, and how Medicare Advantage and Medigap benefits differ.",
    url: "https://medicareinfopro.com/coverage/skilled-nursing/",
    siteName: "MedicareInfoPro",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Does Medicare Cover Skilled Nursing Facility Care?",
    description: "Understand Medicare skilled nursing eligibility, three-day stay exceptions, 2026 costs, and how Medicare Advantage and Medigap benefits differ.",
  },
  alternates: {
    canonical: "https://medicareinfopro.com/coverage/skilled-nursing/",
  },
};

export default function SkilledNursingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SkilledNursingClient />
    </>
  );
}

