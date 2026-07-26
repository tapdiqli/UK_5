import type { Metadata } from "next";
import Link from "next/link";
import { BrandStrip } from "@/components/brands/BrandStrip";

export const metadata: Metadata = {
  title: "Blog — Casino Guides & Insights",
  description:
    "Plain-English guides to UK online casinos: wagering requirements, live games, new casino launches and safer gambling tools. 18+.",
};

interface Post {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
}

const posts: Post[] = [
  {
    slug: "wagering-requirements-explained",
    category: "Bonuses",
    date: "2026-07-20",
    readTime: "5 min read",
    title: "Wagering Requirements Explained: What 35x Really Costs You",
    excerpt:
      "The single most important number in any casino offer isn't the bonus amount — it's the multiplier attached to it.",
    body: [
      "A wagering requirement is the total amount you must stake before money earned from a bonus converts to cash. A £100 bonus with a 35x requirement means £3,500 in bets before bonus winnings become available as cash. Framed that way, many headline offers suddenly look far less generous.",
      "The UK market average sits at around 35x. Anything at 30x or below is genuinely competitive, while 40x and above needs an exceptional offer to justify it. A handful of casinos now run no-wagering offers where free spin winnings credit straight to your cash balance — smaller headline numbers, but every pound is really yours.",
      "Two details matter almost as much as the multiplier. First, game weighting: slots usually contribute 100% of each stake towards wagering, but table games often count for 10% or nothing, so blackjack players can find a bonus practically impossible to clear. Second, expiry: a 30-day window is workable for casual players; a 7-day window on a large bonus generally is not.",
      "Our rule of thumb: divide the bonus by 10 and ask whether you'd be happy winning just that amount. Bonuses are entertainment budget extensions, not a way to beat the house — the maths never flips in your favour, and you should never spend more than you planned just to chase a promotion.",
    ],
  },
  {
    slug: "live-casino-guide-uk",
    category: "Games",
    date: "2026-07-12",
    readTime: "4 min read",
    title: "Live Casino Explained: Blackjack, Roulette and Game Shows",
    excerpt:
      "A clear guide to UK live dealer tables — what to look for, how stakes work, and how to keep sessions fun.",
    body: [
      "Live casino games stream real dealers from studios in HD, so every hand of blackjack or spin of the roulette wheel feels closer to a land-based floor. UK-licensed sites must use suppliers that meet Gambling Commission standards for fairness and player protection.",
      "Blackjack and roulette remain the classics. Look for tables with clear stake ranges, UK-friendly hours and easy-to-read rules. Game shows — such as wheel or card formats with bonus rounds — add variety, but always check the contribution to any bonus wagering before you start.",
      "A good live lobby is organised: filters by game type, stake level and language make it easy to find a table that fits how you play. We favour casinos that publish RTP information and keep chat moderation professional.",
      "Treat live play the same as any other game: set a spend limit and a time limit before you join a table. Live sessions can feel immersive, which is exactly when reality checks and short breaks are most useful.",
    ],
  },
  {
    slug: "new-uk-casinos-what-to-check",
    category: "Industry",
    date: "2026-07-01",
    readTime: "4 min read",
    title: "New UK Casinos in 2026: What to Check Before You Sign Up",
    excerpt:
      "New casinos launch in the UK every month. Some are excellent — but a shiny homepage tells you nothing about fairness or support.",
    body: [
      "The first check is non-negotiable: the licence. Every legal UK casino appears on the Gambling Commission's public register, and the licensee name in the site footer should match the register entry. If a casino isn't on the register, it is operating illegally for UK players and you have none of the protections that come with regulation.",
      "Next, look at who is behind the brand. Many 'new' casinos are fresh skins from established operators, which usually means proven support and compliance from day one. A genuinely new company isn't a red flag by itself, but it means the operational track record is unproven — which is exactly what our testing is designed to probe.",
      "New casinos often lead with aggressive welcome offers to build a player base quickly. Apply more scrutiny here, not less: check the wagering requirement, the game weighting and any cap on winnings from bonus funds. A generous-looking launch offer with a low win cap buried in the terms is a pattern we've seen more than once.",
      "Finally, check the safer gambling tools before you play. Spend limits, time-outs and self-exclusion are legal requirements, and how prominently a new casino surfaces them says a lot about its priorities. Any casino that makes these tools hard to find doesn't make our list, however good the rest of the product is.",
    ],
  },
  {
    slug: "safer-gambling-tools-guide",
    category: "Safer Gambling",
    date: "2026-06-18",
    readTime: "6 min read",
    title: "The Safer Gambling Toolkit: Limits, Time-Outs and GAMSTOP",
    excerpt:
      "Every UK-licensed casino must offer a set of player protection tools. Here's what each one does and when to use it.",
    body: [
      "Spend limits are the foundation. You choose a daily, weekly or monthly cap, and the casino cannot accept more once you hit it. Decreases take effect immediately; increases only after a cooling-off period, so a decision made in the heat of a losing session can't quietly raise your ceiling. We recommend setting one before your first session, at a level you'd be comfortable losing entirely.",
      "Reality checks are periodic on-screen reminders showing how long you've been playing and your net win or loss. They exist because time genuinely does distort during play. A 30-minute interval is a sensible default — frequent enough to interrupt autopilot, rare enough not to be irritating.",
      "Time-outs let you freeze your account for anywhere from 24 hours to six weeks. They're designed for the moment you notice gambling creeping beyond entertainment — after a frustrating losing streak, or when you catch yourself playing to fix a bad mood. During a time-out the casino must also stop sending you marketing.",
      "Self-exclusion is the strongest tool. Excluding from a single site blocks that account for at least six months, but GAMSTOP is the more complete option: one free registration blocks you from every UK-licensed online casino and betting site for six months, one year or five years, and it cannot be reversed early.",
      "If any of this feels personally relevant rather than theoretical, talk to someone. The National Gambling Helpline (0808 8020 133) is free, confidential and open 24/7, and GambleAware.org offers self-assessment tools and treatment referrals. Reaching out is not an overreaction — it's the same sensible step as setting a limit, just one size larger.",
    ],
  },
  {
    slug: "rtp-and-house-edge-explained",
    category: "Games",
    date: "2026-06-05",
    readTime: "5 min read",
    title: "RTP and House Edge: What the Percentages Actually Mean",
    excerpt:
      "A 96% RTP slot doesn't give you 96% of your money back each session. Here's how to read the number properly.",
    body: [
      "RTP — return to player — is the percentage of all money staked that a game returns over millions of spins. A 96% RTP means the house keeps £4 of every £100 wagered on average. The key phrase is 'over millions of spins': in any single session your result can be anywhere from a total loss to a jackpot, and RTP tells you nothing about tonight.",
      "What RTP does tell you is the price of the entertainment. A 96.5% slot is cheaper to play over time than a 94% one, in exactly the way a £4 pint is cheaper than a £6 one. Some casinos let you filter games by RTP — transparency we rate highly in our reviews.",
      "Volatility is the other half of the picture. Two slots with identical RTP can feel completely different: a low-volatility game returns small amounts often, while a high-volatility game returns rarely but in bigger chunks. High-volatility games burn through a budget faster and are the ones most likely to tempt players into chasing a big win that feels 'due'. It never is — every spin is independent.",
      "The practical takeaway: no game, whatever its RTP, returns more than it takes in over time. Choose games for enjoyment, use higher RTP as a tiebreaker, and treat every penny staked as spent. Anything that comes back is a bonus, not an expectation.",
    ],
  },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-royal sm:text-4xl">
          The Blog
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Plain-English guides to bonuses, live games, new launches and safer play —
          written by the same team that tests every casino we list. 18+.
        </p>
      </div>

      {/* Partners visible above the fold */}
      <div className="mt-5">
        <BrandStrip />
      </div>

      {/* Post index */}
      <section className="mt-12" aria-label="Article index">
        <div className="grid gap-5 lg:grid-cols-3">
          <Link
            href={`#${featured.slug}`}
            className="group flex flex-col justify-between rounded-3xl bg-gradient-to-br from-royal-deep to-royal p-7 lg:row-span-2"
          >
            <div>
              <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-brand-soft ring-1 ring-white/20">
                {featured.category}
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold text-white group-hover:underline">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-soft">
                {featured.excerpt}
              </p>
            </div>
            <p className="mt-6 text-xs font-semibold text-brand-soft">
              {formatDate(featured.date)} · {featured.readTime} · Read below ↓
            </p>
          </Link>

          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`#${post.slug}`}
              className="group flex flex-col justify-between rounded-3xl border border-brand/15 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg"
            >
              <div>
                <span className="rounded-full bg-brand-faint px-3 py-1 text-[10px] font-black uppercase tracking-widest text-brand">
                  {post.category}
                </span>
                <h2 className="mt-3 font-display text-lg font-bold leading-snug text-royal group-hover:underline">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {post.excerpt}
                </p>
              </div>
              <p className="mt-4 text-xs font-semibold text-gray-400">
                {formatDate(post.date)} · {post.readTime} · Read below ↓
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Full articles */}
      <div className="mx-auto mt-16 max-w-3xl space-y-14">
        {posts.map((post) => (
          <article
            key={post.slug}
            id={post.slug}
            className="scroll-mt-28 border-t border-brand/15 pt-10"
          >
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand">
              {post.category} · {formatDate(post.date)} · {post.readTime}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-royal sm:text-3xl">
              {post.title}
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-gray-700">
              {post.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </div>

      <p className="mx-auto mt-14 max-w-3xl rounded-2xl bg-royal p-5 text-center text-sm text-brand-soft">
        Gambling should always be entertainment. If it stops feeling that way,
        visit our{" "}
        <Link href="/responsible-gaming" className="font-bold text-white underline">
          responsible gaming guide
        </Link>{" "}
        or call the National Gambling Helpline free on{" "}
        <span className="font-bold text-white">0808 8020 133</span>. 18+.
      </p>
    </div>
  );
}
