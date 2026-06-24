import { Phone, Mail, MapPin, Clock } from "lucide-react";
import van from "@/assets/kontakt-van.jpg";

export default function ContactPage() {
  return (
    <>
      <section className="relative isolate h-[50vh] min-h-[380px] flex items-end overflow-hidden">
        <img src={van} alt="Servicebil från Hedenskog Rör AB utanför hus" className="absolute inset-0 h-full w-full object-cover" width={1600} height={1000} />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative mx-auto max-w-7xl px-6 pb-14 text-primary-foreground">
          <p className="reveal text-sm uppercase tracking-[0.25em] text-accent">Kontakt</p>
          <h1 className="reveal reveal-delay-1 mt-4 text-5xl md:text-6xl">
            Hör av dig — vi kommer ut.
          </h1>
          <p className="reveal reveal-delay-2 mt-4 max-w-xl text-primary-foreground/85">
            Vår servicebil rullar dagligen i Alunda med omnejd.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <div className="reveal space-y-6">
            <h2 className="text-3xl md:text-4xl">Så når du oss</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Vi svarar i regel inom en arbetsdag. Vid akuta läckor — ring
              direkt så kommer vi ut samma dygn.
            </p>

            <ul className="space-y-4 pt-2">
              <ContactRow icon={Phone} label="Anders — VD" value="070-579 65 73" href="tel:+46705796573" />
              <ContactRow icon={Phone} label="Henrik — Arbetsledare" value="070-579 65 39" href="tel:+46705796539" />
              <ContactRow icon={Mail} label="E-post" value="info@hedenskogror.se" href="mailto:info@hedenskogror.se" />
              <ContactRow icon={MapPin} label="Adress" value="Stavby Petterslund 130, 747 94 Alunda" />
              <ContactRow icon={Clock} label="Öppettider" value="Mån–Fre 07–17 · Jour dygnet runt" />
            </ul>
          </div>

          <div className="reveal reveal-delay-1 relative">
            <div className="overflow-hidden rounded-xl border border-border shadow-[var(--shadow-elegant)]">
              <iframe
                title="Karta — Hedenskog Rör AB"
                src="https://www.google.com/maps?q=Hedenskog+R%C3%B6r+AB,+Stavby+Petterslund+130,+747+94+Alunda&output=embed"
                className="w-full h-[480px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Stavby Petterslund 130, 747 94 Alunda
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4 rounded-lg border border-border bg-card px-5 py-4 transition hover:border-accent">
      <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-secondary text-accent">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="text-lg text-foreground">{value}</div>
      </div>
    </div>
  );
  return <li>{href ? <a href={href}>{content}</a> : content}</li>;
}
