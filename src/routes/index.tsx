import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Wrench, Clock } from "lucide-react";
import hero from "@/assets/hero-plumber.jpg";
import teamPhoto from "@/assets/team-photo.png.asset.json";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[88vh] flex items-end overflow-hidden">
        <img
          src={hero}
          alt="Rörmokare arbetar under handfat"
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-32 text-primary-foreground">
          <p className="reveal text-sm uppercase tracking-[0.25em] text-accent">
            Auktoriserad VVS sedan 1970
          </p>
          <h1 className="reveal reveal-delay-1 mt-4 max-w-3xl text-5xl md:text-7xl leading-[1.05]">
            Rörmokare som löser problemet — utan att lämna spår.
          </h1>
          <p className="reveal reveal-delay-2 mt-6 max-w-xl text-lg text-primary-foreground/85">
            Från läckande kranar till kompletta badrumsrenoveringar. Vi gör jobbet
            rätt första gången, med transparent prissättning.
          </p>
          <div className="reveal reveal-delay-3 mt-10 flex flex-wrap gap-3">
            <Link
              to="/kontakt"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-medium text-accent-foreground transition hover:bg-accent/90"
            >
              Begär offert <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/projekt"
              className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3 font-medium backdrop-blur-sm transition hover:bg-primary-foreground/20"
            >
              Se våra projekt
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
          {[
            { k: "50+", v: "års erfarenhet" },
            { k: "2 400", v: "avslutade projekt" },
            { k: "10+", v: "samarbetspartners" },
            { k: "5,0", v: "snitt på Reco" },
          ].map((s) => (
            <div key={s.v} className="reveal bg-background px-6 py-10 text-center">
              <div className="font-display text-4xl text-primary">{s.k}</div>
              <div className="mt-2 text-sm text-muted-foreground">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="max-w-2xl">
          <p className="reveal text-sm uppercase tracking-[0.25em] text-accent">Tjänster</p>
          <h2 className="reveal reveal-delay-1 mt-3 text-4xl md:text-5xl">
            VVS, värmepumpar och vedpannor — på samma ställe.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Wrench,
              title: "VVS & badrum",
              text: "Installationer, badrumsrenoveringar och Säker Vatten-godkänt arbete.",
            },
            {
              icon: ShieldCheck,
              title: "Värme & vedpannor",
              text: "Värmepumpar, vedpanneinstallationer och kompletta värmecentraler.",
            },
            {
              icon: Clock,
              title: "Service & delvis jour",
              text: "Service, underhåll, lagerförsäljning och delvis jourverksamhet vid driftstopp.",
            },
          ].map((s, i) => (
            <article
              key={s.title}
              className={`reveal reveal-delay-${i} rounded-xl border border-border bg-card p-8 transition hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]`}
            >
              <s.icon className="h-7 w-7 text-accent" />
              <h3 className="mt-6 text-2xl">{s.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-secondary/50">
        <div className="mx-auto max-w-7xl px-6 py-28 grid gap-14 md:grid-cols-2 items-center">
          <div className="reveal relative">
            <img
              src={teamPhoto.url}
              alt="Hedenskog Rör-teamet"
              loading="lazy"
              className="rounded-xl shadow-[var(--shadow-elegant)] object-cover w-full h-[480px]"
            />
          </div>
          <div className="reveal reveal-delay-1">
            <p className="text-sm uppercase tracking-[0.25em] text-accent">Vårt team</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              Riktiga hantverkare. Inga genvägar.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Vi är ett team av certifierade VVS-montörer som tror på hantverk
              man kan ta på. Vi har jobbat på det här företaget ända sedan 1970.
            </p>
            <Link
              to="/om-oss"
              className="mt-8 inline-flex items-center gap-2 text-accent hover:gap-3 transition-all"
            >
              Läs mer om oss <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
