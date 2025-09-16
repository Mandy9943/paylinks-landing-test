"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

type Feature = { text: string; muted?: boolean }

const ACCENT = "#C6FF3A"

function FeatureItem({ text, muted = false }: Feature) {
  return (
    <li className="flex items-start gap-2">
      <CheckCircle2 className="mt-0.5 h-4 w-4" style={{ color: ACCENT }} />
      <span className={`text-sm ${muted ? "text-neutral-400" : "text-white"}`}>{text}</span>
    </li>
  )
}

export function Pricing() {
  return (
    <section id="pricing" className="text-white" itemScope itemType="https://schema.org/PriceSpecification">
      <div className="container mx-auto px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-4 inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-lime-400/20 text-lime-300 border border-lime-400/30">
            Preț Simplu și Transparent
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl" itemProp="name">
            Un Singur Plan. Simplu și Transparent.
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-neutral-300" itemProp="description">
            Fără abonamente lunare, fără taxe de setup, fără costuri ascunse.
          </p>
          <div className="mt-6">
            <Button
              asChild
              className="rounded-full px-5 text-neutral-900 hover:brightness-95"
              style={{ backgroundColor: "#f2f2f2" }}
            >
              <Link href="#start" target="_blank">
                Începe Gratuit în 30 de Secunde
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Card
            className="relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_16px_50px_rgba(0,0,0,0.4)] transition-all duration-300 max-w-md w-full"
            itemScope
            itemType="https://schema.org/Offer"
          >
            <CardHeader className="relative space-y-3 pb-4 text-center">
              <div className="text-sm font-semibold text-white" itemProp="name">
                PayLinks
              </div>
              <div className="flex items-end justify-center gap-2 text-white">
                <div className="text-5xl font-bold tracking-tight" itemProp="price">
                  5%
                </div>
                <span className="pb-2 text-lg text-white/80">per tranzacție reușită</span>
                <meta itemProp="priceCurrency" content="RON" />
              </div>
              <div className="flex justify-center">
                <Button
                  asChild
                  className="rounded-full px-8 py-3 text-base font-medium text-black shadow transition-[box-shadow,transform,filter] active:translate-y-[1px]"
                  style={{ backgroundColor: ACCENT }}
                >
                  <Link href="#start">Creează Primul Link Gratuit</Link>
                </Button>
              </div>
            </CardHeader>

            <CardContent className="relative pt-0">
              <ul className="grid gap-3" itemProp="description">
                {[
                  "Fără costuri de setup sau abonamente lunare",
                  "Acceptă plăți cu cardul, Apple Pay, Google Pay",
                  "Banii ajung instant în contul tău",
                  "Dashboard în timp real pentru toate plățile",
                  "Securitate de nivel bancar (SSL 256-bit)",
                  "Conformitate PCI DSS Level 1",
                  "Activare instantanee, fără verificări",
                  "Suport dedicat pentru antreprenori români",
                ].map((f, i) => (
                  <FeatureItem key={i} text={f} />
                ))}
              </ul>
            </CardContent>
            <CardFooter />
          </Card>
        </div>

        {/* 3-step process section */}
        <div className="mt-20">
          <h3 className="text-center text-3xl font-bold text-white mb-12">De la Zero la primul RON în 3 Pași Simpli</h3>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div
                className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full"
                style={{ backgroundColor: ACCENT, color: "black" }}
              >
                <span className="text-xl font-bold">1</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Creezi Contul</h4>
              <p className="text-sm text-white/80">
                Te înregistrezi cu email-ul și activezi contul instant, fără documente sau verificări.
              </p>
            </div>
            <div className="text-center">
              <div
                className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full"
                style={{ backgroundColor: ACCENT, color: "black" }}
              >
                <span className="text-xl font-bold">2</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Generezi Link-ul</h4>
              <p className="text-sm text-white/80">
                Introduci suma, descrierea și generezi link-ul de plată personalizat în câteva secunde.
              </p>
            </div>
            <div className="text-center">
              <div
                className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full"
                style={{ backgroundColor: ACCENT, color: "black" }}
              >
                <span className="text-xl font-bold">3</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Distribuie & Încasezi</h4>
              <p className="text-sm text-white/80">
                Copiezi link-ul generat și îl trimiți oriunde: social media, email, WhatsApp. Banii ajung instant în
                contul tău.
              </p>
            </div>
          </div>
        </div>

        {/* Final CTA section */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Ești Gata să Încasezi mai Inteligent?</h3>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Alătură-te comunității de români care folosesc PayLinks pentru a-și simplifica procesul de plată și a crește
            rata de conversie.
          </p>
          <Button
            asChild
            className="rounded-full px-8 py-4 text-lg font-medium text-black shadow-lg transition-[box-shadow,transform,filter] active:translate-y-[1px]"
            style={{ backgroundColor: ACCENT }}
          >
            <Link href="#start">Începe Gratuit în 30 de Secunde</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
