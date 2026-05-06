export const PUSD = {
  symbol: "PUSD",
  name: "Palm USD",
  mintSolana: "CZzgUBvxaMLwMhVSLgqJn3npmxoTo6nzMNQPAnwtHF3s",
  decimals: 6,
};

export const HISBA = {
  programId: "Hsb1Z4kt8XU2cZqV9p2YbFt8jPnwWmKqZ3yC4xB1vJ7t",
  treasuryPda: "HsbTr3aSuRy8KqMvNxC1d4eF5gH6iJ7kL8mN9oP0qRsT",
  registryPda: "HsbReg1sTrYmKqZ3yC4xB1vJ7t8XU2cZqV9p2YbFt8j",
};

export const ZAKAT = {
  rate: 0.025,
  nisabGoldGrams: 87.48,
  nisabSilverGrams: 612.36,
  goldPriceUSD: 76.4,
  silverPriceUSD: 0.95,
  hawlDays: 354,
};

export function nisabUSD() {
  const gold = ZAKAT.nisabGoldGrams * ZAKAT.goldPriceUSD;
  const silver = ZAKAT.nisabSilverGrams * ZAKAT.silverPriceUSD;
  return Math.min(gold, silver);
}

export const ASNAF_CATEGORIES = [
  {
    id: "fuqara",
    arabic: "الفقراء",
    label: "Fuqarā'",
    title: "The Poor",
    desc: "Those who lack basic means and live in absolute poverty.",
  },
  {
    id: "masakin",
    arabic: "المساكين",
    label: "Masākīn",
    title: "The Needy",
    desc: "Those whose income does not meet basic living requirements.",
  },
  {
    id: "amilin",
    arabic: "العاملين عليها",
    label: "ʿĀmilīn",
    title: "Zakat Administrators",
    desc: "Those who collect, manage and distribute zakat funds.",
  },
  {
    id: "muallafa",
    arabic: "المؤلفة قلوبهم",
    label: "Muʾallafa Qulūbuhum",
    title: "Reconciled Hearts",
    desc: "New Muslims and friends of the Muslim community needing support.",
  },
  {
    id: "riqab",
    arabic: "في الرقاب",
    label: "Fī al-Riqāb",
    title: "Freedom of the Captive",
    desc: "Those bonded in modern slavery, debt bondage or wrongful detention.",
  },
  {
    id: "gharimin",
    arabic: "الغارمين",
    label: "Ghārimīn",
    title: "The Indebted",
    desc: "Those overburdened by legitimate debts they cannot repay.",
  },
  {
    id: "fisabilillah",
    arabic: "في سبيل الله",
    label: "Fī Sabīlillāh",
    title: "In the Path of God",
    desc: "Causes that benefit the public good — education, da'wah, justice work.",
  },
  {
    id: "ibnsabil",
    arabic: "ابن السبيل",
    label: "Ibn al-Sabīl",
    title: "The Wayfarer",
    desc: "Refugees, displaced people and stranded travelers.",
  },
] as const;

export type AsnafCategoryId = (typeof ASNAF_CATEGORIES)[number]["id"];

export const NAV_LINKS = [
  { href: "/calculate", label: "Calculate" },
  { href: "/distribute", label: "Distribute" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/transparency", label: "Transparency" },
  { href: "/about", label: "About" },
] as const;
