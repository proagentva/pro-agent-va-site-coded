import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import SectionLabel from "../SectionLabel";
import ScrollReveal from "../ScrollReveal";
import SplitReveal from "../SplitReveal";
import CalendlyEmbed from "../CalendlyEmbed";
import MagneticButton from "../MagneticButton";
import { wrap, btnOrange } from "../ui";
import { trackConversion } from "@/lib/analytics";

const businessTypes = ["Agent/Broker", "Investor", "Wholesaler", "Other"];

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", business_type: "", message: "" });
  const [status, setStatus] = useState("idle");

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          cc: "hello@proagentva.com",
          subject: `New Lead: ${form.name} (${form.business_type})`,
          from_name: "Pro Agent VA Services — Website",
          name: form.name,
          email: form.email,
          phone: form.phone || "—",
          business_type: form.business_type,
          message: form.message || "—",
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Submission failed");
      setStatus("success");
      trackConversion("contact_form_submitted");
      setForm({ name: "", email: "", phone: "", business_type: "", message: "" });
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(60% 50% at 80% 20%, rgba(255,106,0,0.10), transparent 70%)" }}
      />
      <div className={`${wrap} relative`}>
        <ScrollReveal>
          <SectionLabel>Contact</SectionLabel>
        </ScrollReveal>
        <SplitReveal
          as="h2"
          className="mt-6 max-w-4xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
          lines={[[{ t: "Book Your " }, { t: "Discovery Call", o: true }]]}
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <ScrollReveal>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#0e0e0e] p-10 sm:p-12">
              <div>
                <p className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                  A focused 30 minutes to map your growth.
                </p>
                <p className="mt-5 text-base leading-relaxed text-[#A0A0A0]">
                  Pick a time that works for you. We'll walk through your market, current pipeline, and the
                  right mix of cold calling, data, marketing, and automation for your business.
                </p>
              </div>
              <figure className="mt-10 rounded-2xl border-l-2 border-[#FF6A00] bg-white/[0.03] p-6">
                <blockquote className="font-heading text-lg font-medium leading-snug text-white">
                  “Speed finds leads. Strategy finds deals. Consistency builds businesses.”
                </blockquote>
                <figcaption className="mt-3 text-sm text-[#A0A0A0]">— Pro Agent VA Services</figcaption>
              </figure>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <CalendlyEmbed />
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.1}>
          <div className="mt-10 rounded-3xl border border-white/10 bg-[#121212] p-8 sm:p-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="font-heading text-2xl font-semibold text-white">Prefer to write? Send us a message.</h3>
              <p className="text-sm text-[#A0A0A0]">We'll reply within one business day.</p>
            </div>

            {status === "success" ? (
              <div className="mt-8 flex items-center gap-4 rounded-2xl border border-[#FF6A00]/30 bg-[#FF6A00]/10 p-6">
                <CheckCircle2 className="h-8 w-8 shrink-0 text-[#FF6A00]" />
                <div>
                  <p className="font-heading text-lg font-semibold text-white">Message received.</p>
                  <p className="text-sm text-[#A0A0A0]">Thanks for reaching out — our team will be in touch shortly.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#A0A0A0]">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Your full name"
                    className="border-white/10 bg-[#0e0e0e] text-white placeholder:text-[#6b6b6b]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#A0A0A0]">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    autoComplete="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@business.com"
                    className="border-white/10 bg-[#0e0e0e] text-white placeholder:text-[#6b6b6b]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-[#A0A0A0]">Phone</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="Optional"
                    className="border-white/10 bg-[#0e0e0e] text-white placeholder:text-[#6b6b6b]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="business_type" className="text-[#A0A0A0]">Business Type</Label>
                  <Select name="business_type" value={form.business_type} onValueChange={(v) => update("business_type", v)}>
                    <SelectTrigger
                      id="business_type"
                      className="border-white/10 bg-[#0e0e0e] text-white data-[placeholder]:text-[#6b6b6b]"
                    >
                      <SelectValue placeholder="Select one" />
                    </SelectTrigger>
                    <SelectContent className="border-white/10 bg-[#0e0e0e] text-white">
                      {businessTypes.map((b) => (
                        <SelectItem key={b} value={b} className="focus:bg-[#FF6A00]/15 focus:text-white">
                          {b}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="message" className="text-[#A0A0A0]">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    placeholder="Tell us about your goals..."
                    className="border-white/10 bg-[#0e0e0e] text-white placeholder:text-[#6b6b6b]"
                  />
                </div>
                {status === "error" && (
                  <p className="text-sm text-[#FF6A00] sm:col-span-2">
                    Something went wrong. Please try again or email us directly.
                  </p>
                )}
                <div className="sm:col-span-2">
                  <MagneticButton type="submit" className={`${btnOrange} w-full sm:w-auto`}>
                    {status === "loading" ? "Sending..." : "Send Message"}
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}