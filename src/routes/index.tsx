import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bookey — A Bouquet Full of Love for Tanu" },
      {
        name: "description",
        content:
          "Pick a flower from an interactive, colourful bouquet — tulips, roses, sunflowers and more — and send a little love.",
      },
      { property: "og:title", content: "Bookey — A Bouquet Full of Love for Tanu" },
      {
        property: "og:description",
        content: "Choose your favourite flower and watch the love bloom.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Bookey,
});

type Flower = {
  id: string;
  name: string;
  emoji: string;
  meaning: string;
  note: string;
  favourite?: boolean;
};

const FLOWERS: Flower[] = [
  {
    id: "tulip",
    name: "Tulip",
    emoji: "🌷",
    meaning: "Perfect, unconditional love",
    note: "Soft, bright and always your first pick — just like you.",
    favourite: true,
  },
  {
    id: "rose",
    name: "Rose",
    emoji: "🌹",
    meaning: "Deep romance",
    note: "One rose for every time you made me smile today.",
  },
  {
    id: "sunflower",
    name: "Sunflower",
    emoji: "🌻",
    meaning: "Warmth and loyalty",
    note: "You turn towards the light, and I turn towards you.",
  },
  {
    id: "cherry",
    name: "Cherry Blossom",
    emoji: "🌸",
    meaning: "Sweet beginnings",
    note: "Every day with you feels like the very first spring.",
  },
  {
    id: "hibiscus",
    name: "Hibiscus",
    emoji: "🌺",
    meaning: "Delicate beauty",
    note: "Bold, colourful, impossible to look away from.",
  },
  {
    id: "daisy",
    name: "Daisy",
    emoji: "🌼",
    meaning: "Pure joy",
    note: "He loves you, he loves you, he loves you — the petals agree.",
  },
  {
    id: "lotus",
    name: "Lotus",
    emoji: "🪷",
    meaning: "Calm and grace",
    note: "You are my quiet place in every loud day.",
  },
  {
    id: "bouquet",
    name: "Full Bouquet",
    emoji: "💐",
    meaning: "Everything, all at once",
    note: "Because one flower could never be enough for you.",
  },
];

type Heart = { id: number; left: number; delay: number; emoji: string };
const HEART_EMOJIS = ["💖", "💕", "❤️", "💗", "🌷", "✨"];

function Bookey() {
  const [selected, setSelected] = useState<Flower | null>(null);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [hearts, setHearts] = useState<Heart[]>([]);

  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  const burst = useCallback(() => {
    const batch: Heart[] = Array.from({ length: 14 }, (_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100,
      delay: Math.random() * 0.8,
      emoji: HEART_EMOJIS[i % HEART_EMOJIS.length]!,
    }));
    setHearts((h) => [...h, ...batch]);
  }, []);

  useEffect(() => {
    if (hearts.length === 0) return;
    const t = setTimeout(() => setHearts([]), 3400);
    return () => clearTimeout(t);
  }, [hearts]);

  const choose = (flower: Flower) => {
    setSelected(flower);
    setCounts((c) => ({ ...c, [flower.id]: (c[flower.id] ?? 0) + 1 }));
    burst();
  };

  const removeOne = (id: string) => {
    setCounts((c) => {
      const next = { ...c };
      const value = (next[id] ?? 0) - 1;
      if (value <= 0) delete next[id];
      else next[id] = value;
      return next;
    });
  };


  return (
    <main className="relative min-h-screen overflow-hidden px-4 pb-24 pt-8 sm:px-8">
      {/* floating hearts layer */}
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
        {hearts.map((h) => (
          <span
            key={h.id}
            className="animate-heart-rise absolute bottom-24 text-3xl"
            style={{ left: `${h.left}%`, animationDelay: `${h.delay}s` }}
          >
            {h.emoji}
          </span>
        ))}
      </div>

      {/* highlighted banner */}
      <div className="mx-auto max-w-5xl">
        <div className="bg-banner shadow-soft relative overflow-hidden rounded-3xl border-4 border-card px-6 py-6 text-center">
          <span className="absolute left-4 top-3 text-2xl animate-wiggle">🌷</span>
          <span className="absolute right-4 bottom-3 text-2xl animate-wiggle">💖</span>
          <p className="text-xs uppercase tracking-[0.35em] text-primary-foreground/80">
            Special delivery
          </p>
          <h1 className="text-script mt-1 text-4xl leading-tight text-primary-foreground drop-shadow-md sm:text-6xl">
            Happy Girlfriend Day Tanu
          </h1>
        </div>
      </div>

      <section className="mx-auto mt-12 max-w-5xl text-center">
        <span className="inline-block rounded-full bg-secondary px-4 py-1 text-sm font-semibold text-secondary-foreground">
          Bookey · the bouquet builder
        </span>
        <h2 className="mt-4 text-3xl font-extrabold text-foreground sm:text-5xl">
          Pick a flower, and I'll tell you a secret 🌈
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-muted-foreground">
          Tap any bloom below. Each one carries a little message — and yes, the tulips
          already know they're the favourite.
        </p>
      </section>

      {/* flower grid */}
      <section className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {FLOWERS.map((flower, i) => {
          const isSelected = selected?.id === flower.id;
          const count = counts[flower.id] ?? 0;
          return (

            <button
              key={flower.id}
              type="button"
              onClick={() => choose(flower)}
              style={{ animationDelay: `${i * 70}ms` }}
              className={`animate-pop-in group relative flex flex-col items-center rounded-3xl border-2 bg-card px-4 py-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-glow focus:outline-none focus-visible:ring-4 focus-visible:ring-ring/40 ${
                isSelected
                  ? "border-primary shadow-glow"
                  : "border-border shadow-soft"
              }`}
            >
              {flower.favourite && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary-foreground shadow-soft">
                  ★ Your Favourite
                </span>
              )}
              {count > 0 && (
                <span className="absolute right-3 top-3 flex h-7 min-w-7 items-center justify-center rounded-full bg-accent px-2 text-xs font-bold text-accent-foreground shadow-soft">
                  ×{count}
                </span>
              )}

              <span className="animate-float-soft text-6xl transition-transform duration-300 group-hover:scale-125">
                {flower.emoji}
              </span>
              <span className="mt-4 text-lg font-bold text-foreground">{flower.name}</span>
              <span className="mt-1 text-xs text-muted-foreground">{flower.meaning}</span>
            </button>
          );
        })}
      </section>

      {/* love message */}
      <section className="mx-auto mt-12 max-w-3xl">
        {selected ? (
          <div
            key={selected.id}
            className="animate-pop-in bg-love shadow-soft rounded-[2rem] border-4 border-card p-8 text-center"
          >
            <div className="text-7xl">{selected.emoji}</div>
            <p className="text-script mt-4 text-5xl text-primary sm:text-6xl">I love you</p>
            <p className="mt-3 text-lg font-semibold text-petal-foreground">
              You chose the {selected.name}. {selected.note}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={burst}
                className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-soft transition-transform hover:scale-105"
              >
                Send more love 💞
              </button>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full border-2 border-primary/40 bg-card px-6 py-3 text-sm font-bold text-primary transition-transform hover:scale-105"
              >
                Pick another
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-[2rem] border-2 border-dashed border-border bg-card/70 p-10 text-center">
            <p className="text-lg font-semibold text-muted-foreground">
              Your bouquet is empty… choose a flower above 🌷
            </p>
          </div>
        )}
      </section>

      {/* collected bouquet */}
      <section className="mx-auto mt-10 max-w-3xl rounded-3xl bg-card/80 p-6 shadow-soft">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-muted-foreground">
            Your bouquet
          </h3>
          <span className="rounded-full bg-primary px-4 py-1 text-sm font-bold text-primary-foreground shadow-soft">
            {total} {total === 1 ? "flower" : "flowers"} added
          </span>
          {total > 0 && (
            <button
              type="button"
              onClick={() => setCounts({})}
              className="rounded-full border-2 border-border px-4 py-1 text-xs font-bold text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Clear
            </button>
          )}
        </div>

        {/* bouquet picture */}
        <BouquetArt counts={counts} total={total} />



        <div className="mt-5 flex min-h-16 flex-wrap items-center justify-center gap-2">
          {total === 0 ? (
            <span className="text-base text-muted-foreground">Nothing picked yet 🌿</span>
          ) : (
            Object.entries(counts).map(([id, count]) => {
              const flower = FLOWERS.find((f) => f.id === id);
              if (!flower) return null;
              return (
                <div
                  key={id}
                  className="animate-pop-in flex items-center gap-2 rounded-full border-2 border-border bg-card px-3 py-2 shadow-soft"
                >
                  <span className="text-3xl">{flower.emoji}</span>
                  <span className="text-sm font-bold text-foreground">
                    {flower.name} ×{count}
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove one ${flower.name}`}
                    onClick={() => removeOne(id)}
                    className="ml-1 h-6 w-6 rounded-full bg-secondary text-sm font-bold text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    −
                  </button>
                </div>
              );
            })
          )}
        </div>

        {total > 0 && (
          <p className="mt-5 text-center text-sm font-semibold text-muted-foreground">
            That's {total} {total === 1 ? "stem" : "stems"} of love wrapped up for you 💐
          </p>
        )}
      </section>


      <footer className="mx-auto mt-14 max-w-3xl text-center text-sm text-muted-foreground">
        Made with 💗 for Tanu — every flower here is yours.
      </footer>
    </main>
  );
}

function BouquetArt({
  counts,
  total,
}: {
  counts: Record<string, number>;
  total: number;
}) {
  const stems = Object.entries(counts).flatMap(([id, count]) =>
    Array.from({ length: count }, (_, i) => ({
      key: `${id}-${i}`,
      emoji: FLOWERS.find((f) => f.id === id)?.emoji ?? "🌷",
    })),
  );
  const shown = stems.slice(0, 15);

  // soft printed-paper pattern like a florist wrap
  const paper: React.CSSProperties = {
    backgroundColor: "oklch(0.97 0.02 30)",
    backgroundImage:
      "repeating-linear-gradient(78deg, color-mix(in oklab, var(--primary) 22%, transparent) 0 2px, transparent 2px 9px), repeating-linear-gradient(-12deg, color-mix(in oklab, var(--primary) 12%, transparent) 0 1px, transparent 1px 14px)",
  };

  return (
    <div className="relative mt-6 overflow-hidden rounded-[2rem] bg-love p-6 pb-0 text-center shadow-soft">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-petal-foreground/80">
        Your bouquet picture
      </p>

      <div className="relative mx-auto mt-4 h-80 w-full max-w-md">
        {shown.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <span className="text-base font-semibold text-petal-foreground/70">
              Add flowers to see your bouquet grow 🌿
            </span>
          </div>
        ) : (
          <>
            {/* fanned tissue paper behind the flowers */}
            <div className="absolute bottom-24 left-1/2 z-0 h-32 w-64 -translate-x-1/2">
              {[-42, -22, 0, 22, 42].map((deg, i) => (
                <div
                  key={deg}
                  className="absolute bottom-0 left-1/2 h-32 w-28 origin-bottom rounded-t-[3rem] shadow-soft"
                  style={{
                    ...paper,
                    transform: `translateX(-50%) rotate(${deg}deg)`,
                    clipPath:
                      "polygon(50% 0%, 100% 16%, 88% 100%, 12% 100%, 0% 18%)",
                    opacity: 0.95 - Math.abs(deg) / 260,
                    zIndex: 5 - i,
                  }}
                />
              ))}
            </div>

            {/* flowers nested inside the wrap */}
            {shown.map((stem, i) => {
              const t = shown.length === 1 ? 0.5 : i / (shown.length - 1);
              const x = (t - 0.5) * 108;
              const y = -Math.cos((t - 0.5) * Math.PI) * 30 + (i % 3) * 12;
              const angle = (t - 0.5) * 26;
              return (
                <div
                  key={stem.key}
                  className="absolute bottom-36 left-1/2 origin-bottom"
                  style={{
                    transform: `translateX(${x}px) rotate(${angle}deg)`,
                    zIndex: 40 + (i % 4),
                  }}
                >
                  <div
                    className="animate-pop-in origin-bottom"
                    style={{ animationDelay: `${i * 45}ms` }}
                  >
                    <div style={{ transform: `translateY(${y}px)` }}>
                      <span className="block text-4xl drop-shadow-sm">{stem.emoji}</span>
                      <span className="mx-auto block h-10 w-1 rounded-full bg-leaf" />
                    </div>
                  </div>
                </div>
              );
            })}

            {/* wrapped paper cone */}
            <div
              className="absolute bottom-0 left-1/2 z-20 h-40 w-48 -translate-x-1/2 rounded-b-2xl shadow-soft"
              style={{
                ...paper,
                clipPath: "polygon(4% 0%, 96% 0%, 80% 100%, 20% 100%)",
              }}
            />

            {/* white satin ribbon */}
            <div className="absolute bottom-24 left-1/2 z-30 -translate-x-1/2">
              <div className="h-2.5 w-40 rounded-full bg-card shadow-soft" />
              <div className="relative mx-auto -mt-1 h-6 w-16">
                <span className="absolute left-0 top-0 h-6 w-7 -rotate-12 rounded-full bg-card shadow-soft" />
                <span className="absolute right-0 top-0 h-6 w-7 rotate-12 rounded-full bg-card shadow-soft" />
                <span className="absolute left-1/2 top-1 h-3 w-3 -translate-x-1/2 rounded-full bg-card" />
              </div>
              <div className="mx-auto mt-0 flex w-16 justify-between">
                <span className="h-10 w-2 -rotate-6 rounded-full bg-card/95" />
                <span className="h-12 w-2 rotate-6 rounded-full bg-card/95" />
              </div>
            </div>
          </>
        )}
      </div>

      {total > 0 && (
        <p className="pb-5 text-sm font-bold text-petal-foreground">
          {total} {total === 1 ? "flower" : "flowers"} in your bouquet
          {stems.length > shown.length ? ` (showing ${shown.length})` : ""}
        </p>
      )}
      {total === 0 && <div className="pb-5" />}
    </div>
  );
}
