import { useState } from "react";
import { Mail, MessageCircle, Copy, Check, MapPin } from "lucide-react";
import { site } from "../data/site";
import { SectionHeading } from "../components/SectionHeading";
import { GlassCard } from "../components/GlassCard";
import { MagneticButton } from "../components/MagneticButton";
import { Reveal } from "../components/Reveal";
import { useToast } from "../components/Toast";

/**
 * Chapter 6 — Contact.
 * The spectrum has re-converged into a single white beam — it lands
 * here, on the contact glass panel. Two magnetic actions: email
 * (with copy-to-clipboard) and WhatsApp.
 */
export function Contact() {
  const toast = useToast();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      toast("Email address copied to clipboard");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      toast("Copy failed — the address is shown below");
    }
  };

  return (
    <section id="contact" aria-label="Contact" className="relative px-6 py-32 sm:py-40">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          index="06"
          kicker="Connect"
          align="center"
          title={
            <>
              Let&apos;s build something <span className="text-spectral">extraordinary.</span>
            </>
          }
          description="A website, a CRM platform, a 3D experience or an AI product — tell me what you're building and we'll shape the spectrum around it."
        />

        <Reveal delay={0.15} y={44}>
          <GlassCard className="mt-14 p-8 sm:p-10">
            <div className="flex flex-col items-center gap-5">
              <p className="font-mono flex items-center gap-2 text-[11px] tracking-[0.3em] text-mist uppercase">
                <MapPin className="h-3.5 w-3.5 text-cyan-glow" aria-hidden />
                {site.availability}
              </p>

              <div className="flex flex-col items-center gap-4 sm:flex-row">
                {/* Email — copy + mailto */}
                <MagneticButton
                  href={`mailto:${site.email}`}
                  ariaLabel={`Email ${site.email}`}
                  className="glass spectral-border rounded-full px-7 py-4 text-sm font-semibold text-pearl transition-colors hover:bg-white/10"
                >
                  <Mail className="mr-2.5 h-4 w-4 text-cyan-glow" aria-hidden />
                  {site.email}
                </MagneticButton>

                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address to clipboard"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-4 text-sm font-medium text-mist transition-colors hover:border-cyan-glow/50 hover:text-pearl"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden />
                  )}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              {/* WhatsApp */}
              <MagneticButton
                href={site.whatsappUrl}
                external
                ariaLabel={`Chat on WhatsApp at ${site.phoneDisplay}`}
                className="rounded-full px-7 py-4 text-sm font-semibold text-ink-0 transition-transform"
                strength={0.3}
              >
                <span className="flex items-center rounded-full bg-gradient-to-r from-cyan-glow via-ultraviolet to-magenta px-7 py-4 shadow-[0_12px_40px_rgba(139,92,246,0.4)]">
                  <MessageCircle className="mr-2.5 h-4 w-4" aria-hidden />
                  WhatsApp · {site.phoneDisplay}
                </span>
              </MagneticButton>

              <p className="mt-2 text-center text-xs leading-relaxed text-mist/80">
                Email opens your mail client · WhatsApp opens a chat with a pre-filled greeting ·
                Both work worldwide, across time zones.
              </p>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
