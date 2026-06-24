import teamPhoto from "@/assets/omoss-hero-ai.jpg";
import detail from "@/assets/omoss-detail.jpg";

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate h-[50vh] min-h-[380px] flex items-end overflow-hidden">
        <img
          src={teamPhoto}
          alt="Teamet på Hedenskog Rör AB"
          className="absolute inset-0 h-full w-full object-cover object-top"
          width={1600}
          height={1100}
          loading="eager"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative mx-auto max-w-7xl px-6 pb-14 text-primary-foreground">
          <p className="reveal text-sm uppercase tracking-[0.25em] text-accent">Om oss</p>
          <h1 className="reveal reveal-delay-1 mt-3 max-w-3xl text-4xl md:text-5xl">
            Ett familjeföretag byggt på förtroende.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24 space-y-10 text-lg leading-relaxed text-foreground/85">
        <p className="reveal">
          Hedenskog Rör AB har funnits ända sedan 1970. Idén är enkel: ett
          mindre bolag där varje kund får prata direkt med den som utför
          jobbet — och där kvaliteten aldrig kompromissas bort.
        </p>
        <p className="reveal reveal-delay-1">
          Idag arbetar vi med allt från enstaka kranbyten till
          totalentreprenader. Vi är auktoriserade enligt Säker Vatten, har
          behörighet inom våtrum och är fullt försäkrade.
        </p>

        <div className="reveal reveal-delay-2 relative my-12">
          <img
            src={detail}
            alt="Närbild på rörarbete"
            loading="lazy"
            width={1920}
            height={1280}
            className="rounded-xl w-full h-[420px] object-cover shadow-[var(--shadow-elegant)]"
          />
        </div>

        <h2 className="reveal text-3xl md:text-4xl !leading-tight pt-4">
          Vad vi tror på
        </h2>
        <p className="reveal reveal-delay-1">
          Hantverk är inte bara teknik — det är respekt för kundens hem. Vi
          städar efter oss varje dag, vi kommer på utsatt tid och vi förklarar
          alltid vad vi gör innan vi lyfter en mejsel. Det är inte glamoröst,
          men det är så förtroende byggs.
        </p>

        <ul className="reveal reveal-delay-2 grid gap-4 md:grid-cols-2 pt-4">
          {[
            "Auktoriserad Säker Vatten-installatör",
            "Våtrumscertifierade enligt BBV",
            "F-skatt och fullständigt försäkrade",
            "Garanti på allt utfört arbete",
          ].map((p) => (
            <li
              key={p}
              className="rounded-lg border border-border bg-card px-5 py-4 text-base"
            >
              {p}
            </li>
          ))}
        </ul>

        <h2 className="reveal text-3xl md:text-4xl !leading-tight pt-12">
          Våra samarbetspartners
        </h2>
        <p className="reveal reveal-delay-1">
          Vi arbetar med ledande svenska tillverkare av VVS-produkter, värme och badrumsinredning.
        </p>
        <ul className="reveal reveal-delay-2 grid gap-3 grid-cols-2 md:grid-cols-3 pt-2 not-prose">
          {[
            { name: "Mora Armatur", url: "https://www.moraarmatur.se/" },
            { name: "NIBE", url: "https://www.nibe.se/" },
            { name: "IFÖ", url: "https://www.ifo.se/" },
            { name: "IDO", url: "https://www.ido.se/" },
            { name: "Värmebaronen", url: "https://www.varmebaronen.se/" },
            { name: "LK Systems", url: "https://www.lksystems.se/" },
            { name: "Metro Therm", url: "https://www.metrotherm.se/" },
            { name: "Gustavsberg", url: "https://www.gustavsberg.se/" },
            { name: "Oras", url: "https://www.oras.se/" },
            { name: "BAXI", url: "https://www.baxi.se/" },
          ].map((p) => (
            <li key={p.name}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full items-center justify-center rounded-lg border border-border bg-card px-5 py-6 text-center text-base font-medium transition hover:border-accent hover:text-accent"
              >
                {p.name}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
