import { ArrowUpRight, Plus } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { keepHyphens, SectionLabel } from "@/components/ui";
import { WHATSAPP_NUMBER_DISPLAY, whatsappUrl } from "@/lib/contact";
import { FAQ } from "@/lib/content";

export function Faq() {
  return (
    <section id="faq" className="anchor shell grid gap-12 py-20 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 xl:grid-cols-[0.8fr_1.2fr] xl:gap-20">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <SectionLabel n="05">Questions</SectionLabel>
        <h2 className="display-lg mt-7 font-bold lg:text-[2.75rem] xl:text-[4.25rem]">Vos questions, nos réponses</h2>

        <a
          href={whatsappUrl("Bonjour Yérima Na'ari, j'ai une question : ")}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-9 flex max-w-sm items-center gap-4 max-[359px]:gap-3 rounded-3xl border border-line bg-white p-4 pr-5 transition-shadow hover:shadow-[0_24px_40px_-26px_rgb(20_35_58/0.5)]"
        >
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#25D366] text-white max-[359px]:h-11 max-[359px]:w-11">
            <WhatsAppIcon className="h-7 w-7" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm text-muted">Une autre question&nbsp;?</span>
            <span className="mt-1 block whitespace-nowrap font-display text-base font-bold min-[360px]:text-lg">{WHATSAPP_NUMBER_DISPLAY}</span>
          </span>
          <ArrowUpRight className="ml-auto h-5 w-5 shrink-0 text-orange max-[359px]:hidden transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
        </a>
      </div>

      <div className="border-t-2 border-ink">
        {FAQ.map((f, i) => (
          <details
            key={f.q}
            name="faq"
            open={i === 0}
            className="group border-b border-line [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex cursor-pointer list-none items-center gap-3 py-6 sm:gap-6">
              <span className="font-display text-sm font-bold text-orange">0{i + 1}</span>
              <span className="min-w-0 break-words font-display text-[1.05rem] font-semibold leading-snug sm:text-2xl">{keepHyphens(f.q)}</span>
              <span className="ml-auto grid h-10 w-10 shrink-0 sm:h-11 sm:w-11 place-items-center rounded-full border border-line bg-white transition-all duration-300 group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-white">
                <Plus className="h-5 w-5" />
              </span>
            </summary>
            <p className="max-w-xl pb-7 pl-9 pr-4 leading-relaxed text-muted sm:pl-11">{keepHyphens(f.a)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
