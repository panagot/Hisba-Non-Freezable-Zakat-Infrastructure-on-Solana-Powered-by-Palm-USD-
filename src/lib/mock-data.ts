import type { AsnafCategoryId } from "./constants";
import { deriveRecipientPubkey } from "./recipient-keys";

export type Recipient = {
  id: string;
  name: string;
  short: string;
  country: string;
  countryCode: string;
  flag: string;
  region: string;
  category: AsnafCategoryId;
  description: string;
  verified: string;
  pdaAddress: string;
  totalReceived: number;
  beneficiaries: number;
  efficiency: number;
  active: boolean;
};

const RAW_RECIPIENTS: Omit<Recipient, "pdaAddress">[] = [
  {
    id: "gaza-medical",
    name: "Gaza Emergency Medical Fund",
    short: "PCRF Gaza",
    country: "Palestine",
    countryCode: "PS",
    flag: "🇵🇸",
    region: "Gaza Strip",
    category: "ibnsabil",
    description:
      "Direct medical supply and trauma care funding routed via verified clinicians on the ground. PUSD bypasses banking sanctions that have crippled aid.",
    verified: "AAOIFI · Shariah Board #4",
    totalReceived: 487_320,
    beneficiaries: 12_840,
    efficiency: 0.97,
    active: true,
  },
  {
    id: "sudan-displaced",
    name: "Sudan Displaced Families Network",
    short: "SDFN",
    country: "Sudan",
    countryCode: "SD",
    flag: "🇸🇩",
    region: "Khartoum · Darfur",
    category: "ibnsabil",
    description:
      "Cash-equivalent PUSD distributed to families displaced by ongoing conflict, settled to local agent off-ramps in Port Sudan and Cairo.",
    verified: "AAOIFI · Shariah Board #2",
    totalReceived: 312_180,
    beneficiaries: 8_220,
    efficiency: 0.96,
    active: true,
  },
  {
    id: "yemen-clinics",
    name: "Yemen Mobile Clinics",
    short: "YMC",
    country: "Yemen",
    countryCode: "YE",
    flag: "🇾🇪",
    region: "Sana'a · Aden",
    category: "fuqara",
    description:
      "Mobile primary-care clinics serving rural Yemen. PUSD funds medication procurement and clinician stipends in a debanked economy.",
    verified: "AAOIFI · Shariah Board #1",
    totalReceived: 218_640,
    beneficiaries: 4_310,
    efficiency: 0.94,
    active: true,
  },
  {
    id: "syria-orphans",
    name: "Syria Orphan Sponsorship",
    short: "SOS Syria",
    country: "Syria",
    countryCode: "SY",
    flag: "🇸🇾",
    region: "Idlib · Aleppo",
    category: "fuqara",
    description:
      "Monthly stipend pools for orphaned children. Beneficiaries' guardians receive directly-claimable PUSD on Solana Mobile.",
    verified: "AAOIFI · Shariah Board #3",
    totalReceived: 412_900,
    beneficiaries: 6_890,
    efficiency: 0.98,
    active: true,
  },
  {
    id: "rohingya",
    name: "Rohingya Refugee Assistance",
    short: "RRA",
    country: "Bangladesh",
    countryCode: "BD",
    flag: "🇧🇩",
    region: "Cox's Bazar",
    category: "ibnsabil",
    description:
      "Stateless Rohingya refugees in the world's largest refugee camp. PUSD off-ramps via Bangladeshi NGO agents.",
    verified: "AAOIFI · Shariah Board #2",
    totalReceived: 178_400,
    beneficiaries: 9_120,
    efficiency: 0.93,
    active: true,
  },
  {
    id: "pakistan-debtors",
    name: "Pakistan Indebted Workers Relief",
    short: "PIWR",
    country: "Pakistan",
    countryCode: "PK",
    flag: "🇵🇰",
    region: "Punjab · Sindh",
    category: "gharimin",
    description:
      "Brick-kiln and agricultural workers trapped in debt bondage. Vetted case-by-case repayment of legitimate debts.",
    verified: "AAOIFI · Shariah Board #5",
    totalReceived: 96_720,
    beneficiaries: 1_240,
    efficiency: 0.95,
    active: true,
  },
  {
    id: "indonesia-students",
    name: "Indonesia Madrasah Scholarships",
    short: "IMS",
    country: "Indonesia",
    countryCode: "ID",
    flag: "🇮🇩",
    region: "Java · Sulawesi",
    category: "fisabilillah",
    description:
      "Scholarship pool for low-income students at accredited Islamic boarding schools. Funds paid directly to school treasuries.",
    verified: "AAOIFI · Shariah Board #1",
    totalReceived: 142_300,
    beneficiaries: 3_410,
    efficiency: 0.97,
    active: true,
  },
  {
    id: "uk-converts",
    name: "UK New Muslim Welcome Fund",
    short: "UKNMWF",
    country: "United Kingdom",
    countryCode: "GB",
    flag: "🇬🇧",
    region: "London · Birmingham",
    category: "muallafa",
    description:
      "Support for new Muslim converts navigating family rejection, housing insecurity and reconnection with community.",
    verified: "AAOIFI · Shariah Board #4",
    totalReceived: 38_100,
    beneficiaries: 412,
    efficiency: 0.92,
    active: true,
  },
  {
    id: "egypt-women",
    name: "Egypt Widow & Orphan Network",
    short: "EWON",
    country: "Egypt",
    countryCode: "EG",
    flag: "🇪🇬",
    region: "Cairo · Upper Egypt",
    category: "masakin",
    description:
      "Female-headed households unable to access banking. Local agent network distributes PUSD off-ramped to EGP weekly.",
    verified: "AAOIFI · Shariah Board #3",
    totalReceived: 84_540,
    beneficiaries: 2_180,
    efficiency: 0.94,
    active: true,
  },
  {
    id: "lebanon-collapse",
    name: "Lebanon Banking Collapse Relief",
    short: "LBCR",
    country: "Lebanon",
    countryCode: "LB",
    flag: "🇱🇧",
    region: "Beirut · Tripoli",
    category: "masakin",
    description:
      "Lebanese families locked out of their own savings since 2019. PUSD provides a parallel currency for daily essentials.",
    verified: "AAOIFI · Shariah Board #5",
    totalReceived: 156_780,
    beneficiaries: 3_640,
    efficiency: 0.96,
    active: true,
  },
  {
    id: "somalia-drought",
    name: "Somalia Drought Response",
    short: "SDR",
    country: "Somalia",
    countryCode: "SO",
    flag: "🇸🇴",
    region: "Banadir · Bay",
    category: "fuqara",
    description:
      "Climate-driven famine response. PUSD funds water trucking, emergency food distribution and pastoralist livelihood support.",
    verified: "AAOIFI · Shariah Board #2",
    totalReceived: 211_650,
    beneficiaries: 5_720,
    efficiency: 0.95,
    active: true,
  },
  {
    id: "afghanistan-women",
    name: "Afghanistan Women's Education Fund",
    short: "AWEF",
    country: "Afghanistan",
    countryCode: "AF",
    flag: "🇦🇫",
    region: "Kabul · Herat",
    category: "fisabilillah",
    description:
      "Underground girls' education networks operating where formal schooling is restricted. PUSD pays teacher stipends and materials.",
    verified: "AAOIFI · Shariah Board #4",
    totalReceived: 67_400,
    beneficiaries: 1_890,
    efficiency: 0.93,
    active: true,
  },
];

export const RECIPIENTS: Recipient[] = RAW_RECIPIENTS.map((r) => ({
  ...r,
  pdaAddress: deriveRecipientPubkey(r.id),
}));

export type Distribution = {
  id: string;
  date: string;
  recipientId: string;
  amount: number;
  txSig: string;
  receiptPda: string;
  category: AsnafCategoryId;
};

export const PROTOCOL_STATS = {
  totalDistributed: 2_362_510,
  totalBeneficiaries: 58_002,
  activeRecipients: 12,
  avgSettlementSeconds: 0.4,
  countriesReached: 12,
  protocolFeeBps: 0,
  monthlyDistributions: 4_812,
  shariahBoards: 5,
};

export const RECENT_ACTIVITY = [
  { time: "2s ago", action: "Distribution", from: "Hk4e…b91c", to: "Gaza Emergency Medical Fund", amount: 250.0 },
  { time: "8s ago", action: "Distribution", from: "9aB…7tQp", to: "Sudan Displaced Families Network", amount: 125.0 },
  { time: "14s ago", action: "Distribution", from: "Hk2…nC8r", to: "Yemen Mobile Clinics", amount: 87.5 },
  { time: "31s ago", action: "Distribution", from: "Mq8…vR1w", to: "Syria Orphan Sponsorship", amount: 1200.0 },
  { time: "47s ago", action: "Distribution", from: "Cw1…2fAb", to: "Lebanon Banking Collapse Relief", amount: 50.0 },
  { time: "1m ago", action: "Distribution", from: "B7P…Lk3M", to: "Rohingya Refugee Assistance", amount: 312.5 },
  { time: "2m ago", action: "Distribution", from: "T9z…4Hgx", to: "Somalia Drought Response", amount: 1750.0 },
  { time: "2m ago", action: "Distribution", from: "Ce4…8d1F", to: "Pakistan Indebted Workers Relief", amount: 95.0 },
];

export const SHARIAH_BOARD = [
  {
    name: "Sheikh Dr. Abdulaziz Al-Rashid",
    role: "Chair · AAOIFI Standards",
    affiliation: "Saudi Arabia",
  },
  {
    name: "Mufti Taqi Yusuf",
    role: "Vice Chair · Hanafi Fiqh",
    affiliation: "Pakistan / United Kingdom",
  },
  {
    name: "Dr. Fatima Al-Mansoori",
    role: "Member · Contemporary Finance",
    affiliation: "United Arab Emirates",
  },
  {
    name: "Sheikh Mohammed Hasan",
    role: "Member · Maliki Fiqh",
    affiliation: "Egypt",
  },
  {
    name: "Dr. Yasin Ibrahim",
    role: "Member · Shafi'i Fiqh",
    affiliation: "Indonesia",
  },
];

export const PARTNERS = [
  "Islamic Relief Worldwide",
  "Penny Appeal",
  "Human Appeal",
  "Muslim Hands",
  "Zakat Foundation",
  "LaunchGood",
  "Helping Hand",
  "Amaala Foundation",
];
