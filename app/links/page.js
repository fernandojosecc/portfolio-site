import Image from "next/image";
import Link from "next/link";
import CustomCursor from "@/components/CustomCursor";

const description = "Apps, travel & whatever I'm into this week.";

export const metadata = {
  title: "Fernie — links",
  description,
  openGraph: { title: "Fernie 👋", description, url: "/links" },
};

// The link-in-bio page for TikTok and Instagram. Links show in this order.
const links = [
  { icon: "📚", label: "Sketchshelf", note: "App Store", href: "https://apps.apple.com/us/app/sketchshelf/id6838025633" },
  { icon: "🍅", label: "Pomopal", note: "App Store", href: "https://apps.apple.com/us/app/pomopal-pomodoro-pet-timer/id6830915125" },
  { icon: "💻", label: "My portfolio", href: "/" },
  { icon: "📸", label: "Instagram", href: "https://www.instagram.com/hifernie_/" },
  { icon: "🎵", label: "TikTok", href: "https://www.tiktok.com/@hifernie" },
];

export default function Links() {
  return (
    <>
      <CustomCursor />
      <main className="links-wrap">
        <span className="hero-photo rise">
          <Image src="/fernando.jpg" alt="Fernie" width={72} height={72} priority />
        </span>
        <h1 className="links-title rise" style={{ "--d": 1 }}>Fernie 👋</h1>
        <p className="links-lead rise" style={{ "--d": 2 }}>apps, travel &amp; whatever I&apos;m into this week</p>

        <ul className="links-list">
          {links.map((l, i) => (
            <li key={l.href} className="rise" style={{ "--d": i + 3 }}>
              <Link href={l.href} className="links-item lux-card">
                <span aria-hidden="true">{l.icon}</span>
                <span className="links-label">{l.label}</span>
                {l.note && <span className="links-note">{l.note}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
