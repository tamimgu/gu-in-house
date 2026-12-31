/* ============================================================
   GU Garments Operations Hub — DATA FILE
   ------------------------------------------------------------
   সব কনটেন্ট এই এক ফাইলে আছে। নতুন ডকুমেন্ট / স্যাম্পল /
   এক্সেল ফাইল যোগ করতে শুধু নিচের তালিকায় নতুন এন্ট্রি
   যোগ করলেই UI-তে নিজে নিজে দেখা যাবে।
   - ডকুমেন্টের ছবি রাখুন:  assets/images/
   - এক্সেল ফাইল রাখুন:     assets/excel/
   ============================================================ */

/* ---------- Module 1: Production Flow ---------- */
const PRODUCTION_STAGES = [
  {
    id: "po-order-confirmation",
    step: 1,
    titleEn: "PO / Order Confirmation",
    titleBn: "PO / Order Confirmation",
    dept: "",
    deptBn: "",
    responsibilities: [
      "PO / Order Confirmation Receive করার পর প্রয়োজনীয় Sample ও Document Collect করা Ensure করা।"
    ],
    steps: [
      "PO / Order Confirmation Receive করা।",
      "Merchandiser-এর কাছ থেকে APP Sample ও Sample Base Document Collect করা।",
      "MCD / Store থেকে Trim Card Collect করা।"
    ],
    checkpoints: [
      "APP Sample, Sample Base Document ও Trim Card — তিনটিই Collect করা হয়েছে কি না Verify করা।"
    ]
  },
  {
    id: "otm-1",
    step: 2,
    titleEn: "OTM-1",
    titleBn: "OTM-1",
    dept: "",
    deptBn: "",
    responsibilities: [
      "Size Set Sewing করে নির্ধারিত তারিখের আগে Third-Party PQC-কে Offer করা এবং Buyer Comments Collect করা।"
    ],
    steps: [
      "প্রতি কালারের প্রতি সাইজ থেকে ন্যূনতম ৩ পিস গার্মেন্টস পাইলট লাইনে Sewing করা, Size Set হিসেবে।",
      "OTM-1 Meeting-এর নির্ধারিত তারিখের আগে Third-Party PQC-কে Size Set গার্মেন্টস Inspection-এর জন্য Offer করা।",
      "OTM-1 Meeting-এ Buyer, PQC Report Review করে Comments দেবেন।"
    ],
    checkpoints: [
      "নির্ধারিত তারিখের আগেই PQC-কে Offer করা।",
      "Meeting-এ PQC Report উপস্থাপন করা ও Buyer Comments Collect করা।"
    ]
  },
  {
    id: "otm-2",
    step: 3,
    titleEn: "OTM-2",
    titleBn: "OTM-2",
    dept: "",
    deptBn: "",
    responsibilities: [
      "OTM-1-এর Buyer Comments অনুযায়ী Pilot Sewing Complete করে Bulk Approval Collect করা।"
    ],
    steps: [
      "OTM-1-এর Buyer Comments অনুযায়ী পাইলট লাইনে Buyer-recommended ন্যূনতম প্রতি কালার থেকে ১০০ পিস গার্মেন্টস Sewing করা।",
      "Sewing-এর পর Styling Check করা।",
      "Sewing-এর পর Third-Party PQC-কে Inspection-এর জন্য Offer করা।",
      "OTM-2 Meeting-এ Buyer, Third-Party PQC Report Monitoring ও Review করে Comments দেবেন এবং Bulk Approval দেবেন।"
    ],
    checkpoints: [
      "Styling Check Complete করা।",
      "PQC-কে Offer করা ও Bulk Approval Collect করা।"
    ]
  },
  {
    id: "bulk",
    step: 4,
    titleEn: "Bulk",
    titleBn: "Bulk",
    dept: "",
    deptBn: "",
    responsibilities: [
      "Bulk-এর Quality, OTM-1, OTM-2 ও GUBD Comments অনুযায়ী Monitoring করা।"
    ],
    steps: [
      "গার্মেন্টস Bulk-এ যাওয়ার পর Bulk Monitoring করা এবং প্রয়োজনীয় Approval দেওয়া।",
      "Bulk-এর প্রথম Output-এর পর Styling Check করা।",
      "Bulk Running অবস্থায় প্রতিদিন Inline Inspection ও End-Line Inspection করা।"
    ],
    checkpoints: [
      "Bulk-এ যাওয়ার আগে প্রয়োজনীয় সব Approval Ensure করা।",
      "প্রয়োজনীয় সব Approval Verify করে দেওয়া।",
      "প্রতিদিন Inline ও End-Line Inspection Complete করা।"
    ]
  },
  {
    id: "finishing",
    step: 5,
    titleEn: "Finishing",
    titleBn: "Finishing",
    dept: "",
    deptBn: "",
    responsibilities: [
      "Finishing-এর প্রতিটি Process, Buyer Recommendation অনুযায়ী Monitoring করা এবং Approval দেওয়া।"
    ],
    steps: [
      "১. Button / Rivet Approval ও Inside / Top-Side Ironing Approval দেওয়া।",
      "২. Metal / Needle Detection ও Final Appearance Check করা।",
      "৩. Folding Check, Carton Packing Check ও Carton Marking Check করা।",
      "৪. Finishing Inline Inspection করা।"
    ],
    checkpoints: [
      "১. Button / Rivet Approval দেওয়া।",
      "২. Inside / Top-Side Ironing Approval দেওয়া।",
      "৩. Metal / Needle Detection করা।",
      "৪. Final Appearance Check করা।",
      "৫. Folding Check করা।",
      "৬. Carton Packing Check করা।",
      "৭. Carton Marking-এর সঙ্গে PO Number, Style, Colour, Size ও Quantity মিলিয়ে Check করা।",
      "৮. Finishing Inline Inspection করা।"
    ]
  }
];

/* ---------- Module 2: Final Inspection ---------- */
/* Exactly as printed on the GU Final Inspection Report Check Sheet —
   item names only, all capitals, no added descriptions. */
const INSPECTION_CHECKLIST = [
  { id: "c1", no: 1, text: "CFM SAMPLE" },
  { id: "c2", no: 2, text: "TRIMS CARD" },
  { id: "c3", no: 3, text: "FABRIC APPROVAL" },
  { id: "c4", no: 4, text: "FOLDING APPROVAL" },
  { id: "c5", no: 5, text: "BULK ATTENTION SHEET" },
  { id: "c6", no: 6, text: "INSTRUCTION SHEET" },
  { id: "c7", no: 7, text: "FOLDING SHEET" },
  { id: "c8", no: 8, text: "TRIMS SHEET" },
  { id: "c9", no: 9, text: "PO SHEET" },
  { id: "c10", no: 10, text: "FABRIC TEST REPORT" },
  { id: "c11", no: 11, text: "QUALITY TEST REPORT" },
  { id: "c12", no: 12, text: "SGS TEST REPORT" },
  { id: "c13", no: 13, text: "MOISTURE" }
];

/* Final Inspection — মূল দায়িত্ব ও Final-এর আগে Ensure করতে হবে।
   Production Flow-এর মতো সাজানো: মূল দায়িত্ব, তারপর Ensure তালিকা। */
const FINAL_ENSURE = {
  titleEn: "Final Inspection",
  titleBn: "ফাইনাল ইন্সপেকশন",
  responsibilities: [
    "Final-এর আগে সব Documents, Approval ও Packing List আপডেট ও Verify করা Ensure করা।"
  ],
  ensure: [
    "Checklist অনুযায়ী সব Documents Verify করতে হবে, এবং Final-এর আগে Checklist-এর সব কিছু আপডেট রাখতে হবে।",
    "সকল Approval আপডেট রাখতে হবে, এবং সকল Approval-এর Evidence নিশ্চিত করতে হবে ও রাখতে হবে। উদাহরণ: Garments-এর Pocketing-এর Shade CFM/APP Sample থেকে ভিন্ন হলে, আগেই Buyer থেকে Approval নিয়ে রাখতে হবে।",
    "ফাইলের সকল Document আপডেট থাকতে হবে।",
    "Packing List Check করতে হবে — Packing List-এর সঙ্গে Carton-এর Size Wise Quantity মিলিয়ে দেখতে হবে, এবং Packing List-এর সকল কিছু আপডেট রাখতে হবে। Packing List-এ থাকতে হবে: ১. Packing List, ২. Size Wise Order Quantity, ৩. Port Wise Audit Number List, ৪. Carton-এর Size Wise List, ৫. QAD Product Safety Report, ৬. Accessories Test Report, ৭. 100% PQC Report, ৮. Needle Detection Report, ৯. Moisture Report",
    "Approval Shade Band থাকতে হবে এবং Approval Shade Range থাকতে হবে।",
    "Final Run-এর সময় Final-এর Garments দিয়ে Rubbing Test করতে হবে।"
  ]
};

/* ---------- Module 3: File and Documents Vault ---------- */
const FILE_CHECKLIST = [
  "Trim Card with GUOS's Signature - MCD/Store",
  "All Test Report - Merchant",
  "Bulk Instruction & APP Comments Sheet - In-house",
  "Bulk Folding Sheet - Merchant",
  "Bulk Attention Sheet - In-house",
  "Trims Sheet - MCD/Store",
  "MD Sheet - MCD/Store",
  "PO/Order Sheet - Merchant",
  "OTM-1/2 Board Picture & Inspection Report - In-house",
  "Wash Recipe - Washing",
  "Fabric Shrinkage Report - Quality",
  "All Mail",
  "All Approval",
  "Thread Consumption - IE"
];

const TEST_REPORT_LIST = [
  "Garments Test Report",
  "Fabric Test Report",
  "Shrinkage Report"
];

const FILE_SAMPLE_NOTE = "অবশ্যই স্যাম্পলের যেসব ডকুমেন্টস আছে তা বাল্কে গার্মেন্টস যাওয়ার আগেই সংগ্রহ করতে হবে।";

const REPORT_DEFS = [
  {
    title: "Garments Test Report",
    text: "এটা তৈরি গার্মেন্টসের টেস্ট রিপোর্ট। সেলাই ও ওয়াশের পর তৈরি জামা/প্যান্ট নিয়ে ল্যাবে পরীক্ষা করা হয় — Appearance, Sewing, Puckering, Colour Change, Bleeding, Twisting, Measurement-এর Dimensional Change, pH, Formaldehyde, আর Rubbing। এতে বোঝা যায়, তৈরি গার্মেন্টস ধোয়ার পর দেখতে, মাপে আর রঙে ঠিক থাকছে কি না। রিপোর্টে শুধু পরীক্ষা করা স্যাম্পলের ফল থাকে, পুরো লটের গ্যারান্টি থাকে না। Pass/Fail বায়ারের নির্ধারিত মানের সঙ্গে মিলিয়ে দেখতে হয়, সেই মান এই তালিকায় দেওয়া নেই।"
  },
  {
    title: "Fabric Test Report",
    text: "এটা কাপড়ের টেস্ট রিপোর্ট, গার্মেন্টস বানানোর আগে কাপড় ঠিক আছে কি না দেখার জন্য। এতে দেখা হয় Colourfastness — Light, Washing, Perspiration, Rubbing, Dry Cleaning — আর Weight/GSM, Tearing Strength, Seam Slippage, Dimensional Change, pH, Formaldehyde আর Composition। Garments Test Report-এর সঙ্গে পার্থক্য এটাই: Fabric Test Report কাপড়ের পর্যায়ের, Garments Test Report তৈরি গার্মেন্টসের পর্যায়ের।"
  },
  {
    title: "Shrinkage Report",
    text: "এটা কাপড়ের Dimensional Change / Stability-এর রিপোর্ট। কাপড়ে দাগ দিয়ে মেপে, ধুয়ে, শুকিয়ে আবার মাপা হয়। ফল Warp আর Weft আলাদা করে শতাংশে দেওয়া হয় — মাইনাস মানে কাপড় ছোট হয়েছে, প্লাস মানে বেড়েছে। Wash-এর পদ্ধতি, ধোয়ার সংখ্যা আর শুকানোর পদ্ধতি ফলের সঙ্গে মিলিয়ে দেখতে হয়, আর কাটিংয়ের আগে এই ফল Pattern-এর Allowance-এর সঙ্গে মিলিয়ে নিতে হয়। Fabric Test Report-এর ভেতরেও Dimensional Change থাকে, Shrinkage Report-এ সেই বিষয়টাই আলাদাভাবে দেখা হয়।"
  }
];

/* ---------- Module 4: Sample Guide ---------- */
/* category: development | preproduction | production | finishing */
const SAMPLES = [
  {
    id: "proto",
    nameEn: "Proto / Development Sample",
    nameBn: "প্রোটো / ডেভেলপমেন্ট স্যাম্পল",
    category: "development",
    categoryBn: "ডেভেলপমেন্ট",
    purpose: "নতুন স্টাইলের প্রথম রূপ — Design, Construction ও Fabric-এর ধারণা Buyer-কে দেখানোর জন্য তৈরি হয়। সাধারণত Available (Substitute) Fabric দিয়ে বানানো হয়।",
    qty: "সাধারণত 1–2 pcs",
    stage: "Order Confirmation-এর আগে / Development Stage"
  },
  {
    id: "fit",
    nameEn: "Fit Sample",
    nameBn: "ফিট স্যাম্পল",
    category: "development",
    categoryBn: "ডেভেলপমেন্ট",
    purpose: "Garment-এর Fit, Measurement ও Silhouette যাচাইয়ের জন্য। Buyer Fit Session-এ Live Model বা Dress Form-এ পরে Comment দেয়।",
    qty: "সাধারণত 1–2 pcs (Base Size)",
    stage: "Proto Approval-এর পর / Size Spec চূড়ান্ত করার আগে"
  },
  {
    id: "size-set",
    nameEn: "Size Set Sample",
    nameBn: "সাইজ সেট স্যাম্পল",
    category: "preproduction",
    categoryBn: "প্রি-প্রোডাকশন",
    purpose: "সব Size-এর Grading ঠিক আছে কি না যাচাইয়ের জন্য প্রতিটি Size থেকে একটি করে Sample। Measurement Jump ও Fit সব Size-এ মিলিয়ে দেখা হয়।",
    qty: "প্রতিটি Size 1 pc করে (Full Size Set)",
    stage: "PP Sample-এর আগে / Grading যাচাইয়ের সময়"
  },
  {
    id: "cfm",
    nameEn: "CFM (Confirm) Sample",
    nameBn: "সিএফএম (কনফার্ম) স্যাম্পল",
    category: "production",
    categoryBn: "প্রোডাকশন",
    detailTitle: "CFM Sample — Confirm Sample",
    detailIntro: [],
    detailSteps: [
      "প্রথম দিন Bulk Running-এর পর Cutting-কে CFM Sample-এর জন্য Mail দিতে হবে।",
      "Size-গুলো Colour অনুযায়ী ভাগ করে Cutting করতে হবে, আর M Size-কে Standard Size হিসেবে ধরে প্রতি Colour-এই M Size থাকবে — M Size প্রতি Colour থেকে 4 pcs, বাকি প্রতি Size 4 pcs করে। উদাহরণ: White Colour থেকে XS, S, M; Black Colour থেকে M, L, XL; Navy Colour থেকে M, 2XL, 3XL।",
      "Cutting থেকে Bulk-এ যাওয়ার পর Monitoring করতে হবে।",
      "Back Part ও Front Part Complete হওয়ার পর আলাদাভাবে Size, Spec ও Quality Check করতে হবে।",
      "Full Garments Complete হওয়ার পর Final Check করে Wash-এ দিতে হবে।",
      "Wash Complete হওয়ার পর আবার Shade ও Fully Check করতে হবে।",
      "সেখান থেকে Best Quality Garments Approve করে নিতে হবে।",
      "Buyer-এর কাছে দেওয়ার পর Buyer Approve দিলেই CFM Sample হিসেবে Collect করা যাবে।"
    ]
  },
  {
    id: "marketing",
    nameEn: "Marketing Sample",
    nameBn: "",
    category: "finishing",
    categoryBn: "Finishing",
    detailTitle: "Marketing Sample",
    detailIntro: [
      "Purpose: Buyer-এর Marketing-এর জন্য।",
      "Timing: CFM Sample-এর পর, Merchant Mail দিলে।"
    ],
    detailSteps: [
      "Finishing থেকে Garments-এর Size Spec ও Quality সব Check করতে হবে।",
      "Waist Tag ও Size Tag লাগাতে হবে।",
      "Buyer Requirement অনুযায়ী Packing শেষ করতে হবে।",
      "সব শেষে Merchant-কে Handover করতে হবে।"
    ]
  },
  {
    id: "monitoring",
    nameEn: "Monitoring Sample",
    nameBn: "",
    category: "finishing",
    categoryBn: "Finishing",
    detailTitle: "Monitoring Sample",
    detailIntro: [
      "Purpose: Buyer কর্তৃক পরিধান করে যাচাই করার জন্য — Garments-এর কোনো অংশ ছিঁড়ে যাওয়ার ঝুঁকি আছে কিনা, অথবা পরিধানে কোনো অস্বস্তি অনুভূত হয় কিনা, তা নিশ্চিত করা।",
      "Timing: Buyer-এর চাহিদা অনুযায়ী, Buyer কর্তৃক নির্ধারিত Size-এ।"
    ],
    detailSteps: [
      "Buyer-এর Requirement অনুযায়ী নির্ধারিত Size-এর Garments প্রস্তুত করতে হবে।",
      "Spec অনুযায়ী Size, Measurement ও Quality সম্পূর্ণরূপে Check করতে হবে।",
      "সকল Check সম্পন্ন হওয়ার পর Garments Buyer-এর নিকট প্রেরণ করতে হবে।"
    ]
  }
];

const SAMPLE_RULES = [
  { title: "Tagging", text: "প্রতিটি Sample-এ Sample Tag বাঁধতে হবে — Style No, Sample Type, Size, Date ও Round (1st / 2nd / Revised) স্পষ্টভাবে লিখতে হবে। Tag ছাড়া কোনো Sample Sample Room-এর বাইরে যাবে না।" },
  { title: "Tracking & Log Book", text: "Sample Register / Tracker-এ প্রতিটি Sample-এর Entry রাখতে হবে — কবে তৈরি হলো, কবে Buyer-এর কাছে পাঠানো হলো, কোন Courier / মাধ্যমে গেল।" },
  { title: "Buyer Comment Preservation", text: "Buyer-এর প্রতিটি Comment আলাদা Comment Sheet-এ তারিখসহ লিখে সংশ্লিষ্ট Sample-এর সঙ্গে Pin করে রাখতে হবে। পরের Round-এর Sample বানানোর আগে আগের সব Comment Check করে নিতে হবে।" },
  { title: "Keep Reference Samples Separate", text: "Approved PP Sample ও Gold Seal Sample কখনো Production Floor-এ ব্যবহার করা যাবে না — এগুলো Locked Cabinet-এ Reference হিসেবে রাখতে হবে, যাতে Final Inspection-এ মূল অবস্থায় পাওয়া যায়।" },
  { title: "Archive", text: "Shipment শেষ হওয়ার পর Style-এর সব Sample একসঙ্গে Bundle করে Style No লিখে Archive Room-এ রাখতে হবে। Buyer Claim বা Re-order-এর ক্ষেত্রে এই Archive-ই প্রমাণ হিসেবে কাজ করে — সাধারণত কমপক্ষে 1 Season সংরক্ষণ করা হয়।" }
];

/* ---------- Module 5: Excel Hub ---------- */
/* category: quality */
const EXCEL_FILES = [
  {
    id: "floor-feedback-cap",
    name: "Floor Feedback CAP",
    file: "Floor-Feedback-CAP.xlsx",
    path: "assets/excel/Floor-Feedback-CAP.xlsx",
    category: "quality",
    categoryBn: "Quality",
    desc: "Ready-made Floor Feedback CAP শিট — Factory, Date, Sl. No., Section, Key Findings, Countermeasures/ Improvements, DRI, DL, Before Image ও After Image কলামসহ। FACTORY NAME-এর জায়গায় নিজের Factory-র নাম লিখলেই সরাসরি ব্যবহার করা যাবে।"
  },
  {
    id: "final-inspection-report",
    name: "Final Inspection Report Check Sheet",
    file: "Final-Inspection-Report-Check-Sheet.xlsx",
    path: "assets/excel/Final-Inspection-Report-Check-Sheet.xlsx",
    category: "quality",
    categoryBn: "Quality",
    desc: "Ready-made Final Inspection Report Check Sheet — REPORT NO, STYLE, COLOR, DATE আর ১ থেকে ১২ নম্বর Item ও MOISTURE-সহ, প্রতিটার পাশে লেখার ফাঁকা লাইন দেওয়া। Download দিলেই সরাসরি লিখে ব্যবহার করা যাবে।"
  },
  {
    id: "measurement-table-spec",
    name: "Measurement Table Spec",
    file: "Measurement-Table-Spec.xlsx",
    path: "assets/excel/Measurement-Table-Spec.xlsx",
    category: "quality",
    categoryBn: "Quality",
    desc: "Ready-made Measurement Table (Spec) — XS থেকে 3XL পর্যন্ত সব Size-এর Measurement, SIZE FOR (COUNTRY) হেডার আর পাশে Check লেখার ফাঁকা ঘরসহ। Sample No, Country, Report, Date, Factory, Item Code, Item Name ও Inspector লেখার হলুদ ঘর দেওয়া আছে।"
  }
];
