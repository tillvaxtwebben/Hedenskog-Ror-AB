import { Link } from "react-router-dom";
import { Flame, Droplets, Wrench, Wind } from "lucide-react";
import hero from "@/assets/tjanster-hero.jpg";
import luftvarme from "@/assets/service-luftvarme.jpg";
import vedpanna from "@/assets/service-vedpanna.jpg";
import badrum from "@/assets/service-badrum.jpg";
import vatten from "@/assets/service-vatten.jpg";
import vvs from "@/assets/service-vvs.jpg";
import varmepump from "@/assets/service-varmepump.jpg";
import entreprenad from "@/assets/service-entreprenad.jpg";
import service from "@/assets/service-service.jpg";
import lager from "@/assets/service-lager.jpg";
import jour from "@/assets/service-jour.jpg";

const services = [
  { icon: Wrench, title: "VVS-installationer", text: "Nyinstallation och ombyggnad av vatten, värme och avlopp.", img: vvs },
  { icon: Flame, title: "Värmepumpsanläggningar", text: "Bergvärme, jordvärme och luft/vatten — projektering till driftsättning.", img: varmepump },
  { icon: Flame, title: "Vedpanneinstallationer", text: "Installation och inkoppling av vedpannor med ackumulatortank.", img: vedpanna },
  { icon: Droplets, title: "Vattenanläggningar", text: "Egen brunn, hydrofor, filter och vattenrening för villa och fastighet.", img: vatten },
  { icon: Wrench, title: "Badrumsrenoveringar", text: "Helhetsåtagande med våtrumscertifiering och Säker Vatten.", img: badrum },
  { icon: Wrench, title: "Större och mindre entreprenader", text: "Från enstaka kranbyte till totalentreprenad för fastighetsägare.", img: entreprenad },
  { icon: Wrench, title: "Service och underhåll", text: "Planerat och avhjälpande underhåll av VVS-system och värmekällor.", img: service },
  { icon: Droplets, title: "Lagerförsäljning", text: "Försäljning av rördelar, blandare och tillbehör direkt från vårt lager.", img: lager },
  { icon: Flame, title: "Delvis jourverksamhet", text: "Hjälp vid akuta läckor och driftstopp — kontakta oss för aktuell jour.", img: jour },
  { icon: Wind, title: "Luftvärmepumpar", text: "Försäljning, installation och service av luft/luft-värmepumpar.", img: luftvarme },
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative isolate h-[42vh] min-h-[320px] flex items-end overflow-hidden">
        <img src={hero} alt="Rörverkstad med kopparrör och verktyg" className="absolute inset-0 h-full w-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative mx-auto max-w-7xl px-6 pb-10 text-primary-foreground">
          <p className="reveal text-sm uppercase tracking-[0.25em] text-accent">Tjänster</p>
          <h1 className="reveal reveal-delay-1 mt-3 max-w-3xl text-4xl md:text-5xl">
            Det vi gör — sedan 1970.
          </h1>
          <p className="reveal reveal-delay-2 mt-4 max-w-2xl text-base text-primary-foreground/85">
            Allt inom VVS, värme och vatten för privatpersoner, lantbruk och företag i Alunda med omnejd.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article
              key={s.title}
              className={`reveal reveal-delay-${i % 4} overflow-hidden rounded-xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]`}
            >
              {s.img && (
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="h-52 w-full object-cover"
                />
              )}
              <div className="p-8">
                <s.icon className="h-7 w-7 text-accent" />
                <h2 className="mt-6 text-2xl">{s.title}</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">{s.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/kontakt"
            className="inline-flex items-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
          >
            Begär offert
          </Link>
        </div>
      </section>
    </>
  );
}
