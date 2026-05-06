"use client";

import Link from "next/link";
import {
  BookOpenText,
  ShieldCheck,
  Code2,
  ArrowRight,
  Quote,
  Cpu,
  Lock,
  ScrollText,
  Users,
  Zap,
  Globe2,
} from "lucide-react";
import { SectionHeader } from "@/components/hisba/section-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SHARIAH_BOARD } from "@/lib/mock-data";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-20">
      <div className="flex flex-col gap-4">
        <span className="label-marker">About · Hisba</span>
        <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-balance text-[var(--foreground)] sm:text-6xl md:text-7xl">
          A protocol shaped by <em className="italic">fiqh.</em>
          <br />
          A receipt that <span className="gradient-text-gold">witnesses</span> for you.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-[var(--foreground-muted)]">
          Hisba (<span className="font-serif text-[var(--gold)]">حسبة</span>) is the Arabic word for
          "accountability before God." It is the term used historically for the office that ensured public
          welfare and just dealings in Muslim civilization. We borrowed the name on purpose: a Zakat
          protocol must answer first to faith, and only then to engineering.
        </p>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        <div className="surface relative overflow-hidden p-8 sm:p-10">
          <Quote className="absolute right-6 top-6 h-10 w-10 text-[var(--gold)]/15" />
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--gold)]">
            From the Qur'an
          </p>
          <p className="mt-4 font-serif text-xl leading-relaxed text-[var(--foreground)] sm:text-2xl">
            <em className="italic">"Indeed, charities are only for the poor and for the needy and for those
            employed for it and for bringing hearts together [for Islam] and for freeing captives [or
            slaves] and for those in debt and for the cause of God and for the [stranded] traveller —
            an obligation [imposed] by God."</em>
          </p>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-[var(--gold)]">
            Surat at-Tawbah · 9:60
          </p>
        </div>
        <div className="surface relative overflow-hidden p-8 sm:p-10">
          <Quote className="absolute right-6 top-6 h-10 w-10 text-[var(--gold)]/15" />
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--gold)]">
            From the Sunnah
          </p>
          <p className="mt-4 font-serif text-xl leading-relaxed text-[var(--foreground)] sm:text-2xl">
            <em className="italic">"Take from their wealth a charity by which you purify them and cause them to
            increase. And invoke blessings upon them; indeed, your prayer is reassurance for them."</em>
          </p>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-[var(--gold)]">
            Surat at-Tawbah · 9:103
          </p>
        </div>
      </div>

      <section className="mt-20 flex flex-col gap-6">
        <SectionHeader
          marker="History"
          title={
            <>
              Fourteen centuries.
              <br />
              <em className="italic">One obligation.</em>
            </>
          }
        />
        <div className="surface flex flex-col divide-y divide-[var(--border)] overflow-hidden">
          {[
            {
              year: "624 CE / 2 AH",
              title: "Zakat formalized in Madinah",
              desc: "The Prophet ﷺ establishes a treasury (bayt al-mal) and dispatches collectors to gather Zakat from those whose wealth exceeded the nisab threshold.",
            },
            {
              year: "~700–1500",
              title: "Bayt al-mal becomes statecraft",
              desc: "Across the Umayyad, Abbasid, and Ottoman periods, Zakat is administered as a state function — funding the poor, freeing captives, sponsoring scholars, and maintaining roads.",
            },
            {
              year: "1979",
              title: "First modern Islamic bank",
              desc: "Dar Al-Maal Al-Islami opens in Geneva, beginning the contemporary movement to align finance with Shariah. Zakat collection remains largely informal.",
            },
            {
              year: "1991",
              title: "AAOIFI founded in Bahrain",
              desc: "The Accounting and Auditing Organization for Islamic Financial Institutions begins issuing global Shariah standards — including Standard No. 35 on Zakat.",
            },
            {
              year: "2025",
              title: "Palm USD launches",
              desc: "The first non-freezable, Shariah-compliant stablecoin issued from the Gulf. Backed by AED and SAR reserves held in Murabaha, Sukuk, and Wakala instruments.",
            },
            {
              year: "2026",
              title: "Hisba",
              desc: "Zakat finally meets the rails it always deserved. A 1,400-year-old religious obligation, enforceable on a public chain, with cryptographic receipts and zero protocol fees.",
            },
          ].map((row, i) => (
            <div key={i} className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-[160px_1fr] sm:gap-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--gold)]">
                {row.year}
              </p>
              <div>
                <p className="font-serif text-base text-[var(--foreground)]">{row.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--foreground-muted)]">
                  {row.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20 flex flex-col gap-6">
        <SectionHeader marker="The thesis" title="Why a Zakat protocol, why on Solana, why with PUSD." />
        <div className="grid gap-4 sm:grid-cols-3">
          <Pillar
            icon={ShieldCheck}
            title="Shariah-pure end-to-end"
            desc="PUSD is backed by AED and SAR reserves held in Commodity Murabaha, Sukuk, and Wakala instruments — never interest-bearing assets. The currency itself is halal, not just the protocol layered on top."
          />
          <Pillar
            icon={Lock}
            title="Non-freezable by construction"
            desc="The PUSD smart contract has no freeze, blacklist, or pause function. Once your Zakat is sent, no government or issuer can intercept it before it reaches a refugee in Cox's Bazar or a clinic in Yemen."
          />
          <Pillar
            icon={Zap}
            title="Settles in under a second"
            desc="Solana's sub-second finality means you sign once and the recipient has the funds before you've closed the tab. No 3-day banking holds, no 'pending review,' no weekend cutoffs."
          />
        </div>
      </section>

      <section className="mt-20 flex flex-col gap-6">
        <SectionHeader
          marker="Architecture"
          title="How the protocol actually works."
          description="Hisba is intentionally minimal. There is no DAO, no governance token, no AUM to optimize. Three on-chain primitives, one off-chain Shariah board."
        />
        <div className="surface flex flex-col gap-6 p-7">
          <div className="grid gap-4 sm:grid-cols-3">
            <ArchCell
              icon={Users}
              n="01"
              title="Recipient Registry"
              desc="On-chain PDA listing every verified recipient organization, its asnaf category, and its review history."
            />
            <ArchCell
              icon={Cpu}
              n="02"
              title="Distribution Router"
              desc="A single instruction that splits a payer's PUSD across N recipients in one Solana transaction. Atomic — all succeed or none."
            />
            <ArchCell
              icon={ScrollText}
              n="03"
              title="Receipt PDA"
              desc="Per-distribution Program-Derived Account storing payer, recipient, amount, hawl year, and the Shariah cert ID at time of payment."
            />
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--background-elev-2)] p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
              Receipt PDA seed
            </p>
            <pre className="mt-2 overflow-x-auto font-mono text-xs text-[var(--foreground-muted)]">
{`["receipt", payer.key, recipient_pda.key, hawl_year.to_le_bytes()]`}
            </pre>
          </div>
        </div>
      </section>

      <section id="shariah" className="mt-20 flex scroll-mt-24 flex-col gap-6">
        <SectionHeader
          marker="Shariah board"
          title="Reviewed by scholars, not engineers."
          description="Every recipient organization is reviewed quarterly. Every methodology change requires unanimous approval. Reviews are signed and published as on-chain attestations."
        />
        <div className="surface overflow-hidden">
          {SHARIAH_BOARD.map((member, i) => (
            <div
              key={member.name}
              className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] p-5 last:border-b-0"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--gold)]/30 bg-[var(--gold-soft)] font-serif text-[var(--gold)]">
                  {member.name[0]}{member.name.split(" ").pop()?.[0]}
                </div>
                <div>
                  <p className="font-serif text-lg leading-tight text-[var(--foreground)]">
                    {member.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--foreground-dim)]">
                    {member.role}
                  </p>
                </div>
              </div>
              <p className="text-xs text-[var(--foreground-muted)]">{member.affiliation}</p>
            </div>
          ))}
        </div>
        <div className="surface flex items-start gap-4 p-5">
          <Badge variant="gold">
            <ShieldCheck className="h-3 w-3" /> AAOIFI-aligned
          </Badge>
          <p className="text-xs leading-relaxed text-[var(--foreground-muted)]">
            Hisba's methodology is aligned with AAOIFI Shariah Standard No. 35 on Zakat. Names above are
            illustrative for the prototype — the production protocol will publish real Shariah opinions
            with verified scholar credentials before mainnet launch.
          </p>
        </div>
      </section>

      <section className="mt-20 flex flex-col gap-6">
        <SectionHeader marker="Why Palm USD" title={<>The currency makes the <em className="italic">protocol.</em></>} />
        <div className="surface p-7">
          <p className="text-base leading-relaxed text-[var(--foreground-muted)]">
            Hisba could have been built on USDC, USDT, or any other stablecoin. We chose Palm USD because
            no other dollar meets all three requirements simultaneously:
          </p>
          <ul className="mt-5 flex flex-col gap-4">
            <Bullet
              title="Shariah-compliant reserves."
              text="PUSD is backed by AED and SAR held in Murabaha, Sukuk, and Wakala — instruments approved by Islamic scholars. USDC and USDT are backed by US Treasury bills, which earn interest (riba) and are categorically not permissible to underpin Zakat distribution at scale."
            />
            <Bullet
              title="Non-freezable contract."
              text="Zakat is a religious right of the recipient. A stablecoin that can be frozen by the issuer or a regulator turns Zakat into a conditional gift — which is theologically incoherent. PUSD's contract has no freeze, no blacklist, no pause."
            />
            <Bullet
              title="Built in the Gulf, global by design."
              text="The largest Muslim populations are in South Asia, Southeast Asia, and Africa — far from the rails that govern USDC. PUSD is operated from the world's most active Islamic finance hub and reaches 40+ countries through PSP integrations."
            />
          </ul>
        </div>
      </section>

      <section id="faq" className="mt-20 flex scroll-mt-24 flex-col gap-6">
        <SectionHeader marker="FAQ" title="Short answers to real questions." />
        <div className="surface overflow-hidden px-7">
          <Accordion type="single" collapsible className="divide-y divide-[var(--border)]">
            <FAQ
              q="Does Hisba take a fee?"
              a="No. Hisba does not take a protocol fee, ever. Distributions go directly from the payer's wallet to the recipient's PDA. Operating costs are funded by voluntary tips and grants — never by skimming Zakat itself, which would compromise its religious validity."
            />
            <FAQ
              q="How is the nisab calculated?"
              a="Hisba uses the silver standard: 612.36 grams of silver at the current spot price. We use the silver standard because it produces a lower threshold than the gold standard, making more Muslims obligated to give and more poor people eligible to receive — consistent with the principle of maximizing aid (maslaha)."
            />
            <FAQ
              q="What if I don't have a full lunar year of holdings?"
              a="Then your hawl is not yet complete and Zakat is not owed on those funds. Hisba tracks your hawl progress automatically based on your wallet's earliest qualifying balance. You can still give voluntary sadaqah (charitable giving) at any time."
            />
            <FAQ
              q="How are recipients verified?"
              a="Recipients undergo an initial review by Hisba's Shariah board, are categorized into one of the eight Quranic asnaf, and undergo quarterly re-reviews. We publish the verification process, the reviewer signatures, and the on-chain attestation for each recipient."
            />
            <FAQ
              q="Is the on-chain receipt valid for tax deduction?"
              a="In jurisdictions that allow Zakat as a charitable deduction (UK, US, Canada, several EU countries via specific charity wrappers), the Hisba receipt PDA is exportable as a PDF that complies with charity-receipt requirements. Always confirm with your accountant."
            />
            <FAQ
              q="What happens if a recipient is later delisted?"
              a="Past distributions remain valid — your obligation was fulfilled at the moment of payment based on the recipient's good standing then. Future distributions to that recipient are blocked at the protocol level. The delisting reason is published on-chain."
            />
          </Accordion>
        </div>
      </section>

      <section className="mt-20">
        <div className="surface relative overflow-hidden p-10 sm:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[var(--primary-glow)] blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-[var(--gold-soft)] blur-3xl" />
          <div className="relative flex flex-col gap-5">
            <h2 className="font-serif text-4xl leading-[1.05] tracking-tight text-[var(--foreground)] sm:text-5xl">
              Open source. <em className="italic">Open ledger.</em>
              <br /> Built in public.
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-[var(--foreground-muted)]">
              Hisba is open source. The Anchor program, the recipient registry, the Shariah methodology
              — all of it auditable, forkable, improvable.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild>
                <Link href="/calculate">
                  Pay your Zakat <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <a href="#" target="_blank">
                  <Code2 className="h-4 w-4" /> View source
                </a>
              </Button>
              <Button variant="ghost" asChild>
                <a href="#" target="_blank">
                  <BookOpenText className="h-4 w-4" /> Whitepaper
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Pillar({ icon: Icon, title, desc }: { icon: typeof ShieldCheck; title: string; desc: string }) {
  return (
    <div className="surface flex flex-col gap-3 p-5">
      <div className="flex items-center gap-2.5">
        <div className="rounded-md border border-[var(--border-strong)] bg-[var(--background-elev-2)] p-1.5">
          <Icon className="h-3.5 w-3.5 text-[var(--primary)]" />
        </div>
        <p className="font-serif text-base text-[var(--foreground)]">{title}</p>
      </div>
      <p className="text-xs leading-relaxed text-[var(--foreground-muted)]">{desc}</p>
    </div>
  );
}

function ArchCell({
  icon: Icon,
  n,
  title,
  desc,
}: {
  icon: typeof ShieldCheck;
  n: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--background-elev-2)] p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
          §{n}
        </span>
        <Icon className="h-3.5 w-3.5 text-[var(--primary)]" />
      </div>
      <p className="mt-3 font-serif text-base text-[var(--foreground)]">{title}</p>
      <p className="mt-1.5 text-xs leading-relaxed text-[var(--foreground-muted)]">{desc}</p>
    </div>
  );
}

function Bullet({ title, text }: { title: string; text: string }) {
  return (
    <li className="flex items-start gap-3">
      <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]" />
      <p className="text-sm leading-relaxed text-[var(--foreground-muted)]">
        <span className="font-medium text-[var(--foreground)]">{title}</span> {text}
      </p>
    </li>
  );
}

function FAQ({ q, a }: { q: string; a: string }) {
  return (
    <AccordionItem value={q} className="border-0 first:pt-0">
      <AccordionTrigger>{q}</AccordionTrigger>
      <AccordionContent>{a}</AccordionContent>
    </AccordionItem>
  );
}
