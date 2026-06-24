import bathroom from "@/assets/project-bathroom.jpg";
import kitchen from "@/assets/project-kitchen.jpg";
import heating from "@/assets/project-heating.jpg";
import sink from "@/assets/project-sink.jpg";
import heatpump from "@/assets/heatpump.png.asset.json";

const projects = [
  {
    img: bathroom,
    title: "Badrumsrenovering",
    text: "Totalrenovering av 6 m² badrum med tätskikt, klinker och Säker Vatten-godkänd installation.",
  },
  {
    img: kitchen,
    title: "Vattenanläggning",
    text: "Ny vattenanläggning med hydrofor och filter för villa med egen brunn.",
  },
  {
    img: heating,
    title: "Vedpanneinstallation",
    text: "Komplett installation av vedpanna med ackumulatortank och inkoppling mot befintligt värmesystem.",
  },
  {
    img: sink,
    title: "Service & underhåll",
    text: "Byte av blandare och löpande underhåll i fastighet från tidigt 1900-tal.",
  },
  {
    img: heatpump.url,
    title: "Luft/vatten-värmepump",
    text: "Installation och driftsättning av luft/vatten-värmepump för villa.",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <section className="relative isolate h-[45vh] min-h-[360px] flex items-end overflow-hidden">
        <img src={bathroom} alt="Renoverat badrum" className="absolute inset-0 h-full w-full object-cover" width={1400} height={1000} />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative mx-auto max-w-7xl px-6 pb-14 text-primary-foreground">
          <p className="reveal text-sm uppercase tracking-[0.25em] text-accent">Utvalda projekt</p>
          <h1 className="reveal reveal-delay-1 mt-4 text-5xl md:text-6xl">
            Hantverk i bild.
          </h1>
          <p className="reveal reveal-delay-2 mt-4 max-w-xl text-primary-foreground/85">
            Ett axplock av nyligen avslutade jobb inom VVS, värme och vatten.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 space-y-24">
        {projects.map((p, i) => (
          <article
            key={p.title}
            className={`reveal grid gap-10 md:gap-16 items-center md:grid-cols-2 ${
              i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
            }`}
          >
            <div className="relative">
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                width={1400}
                height={1000}
                className="w-full h-[420px] object-cover rounded-xl shadow-[var(--shadow-elegant)]"
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-accent">
                Projekt {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-3 text-3xl md:text-4xl">{p.title}</h2>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
                {p.text}
              </p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
