"use client"

import { Button } from "@/components/ui/button"
import { useState } from "react"
import Image from "next/image"

export function LogoMarquee() {
  const [pausedRow, setPausedRow] = useState<string | null>(null)

  const logos = [
    { name: "Visa", content: "VISA", color: "text-white" },
    { name: "Mastercard", content: "MC", color: "text-white" },
    { name: "Apple Pay", content: "🍎", color: "text-white" },
    { name: "Google Pay", content: "G", color: "text-white", bg: "bg-blue-500" },
    { name: "Stripe", content: "S", color: "text-white" },
    { name: "PayPal", content: "PP", color: "text-white", bg: "bg-blue-600" },
    { name: "Revolut", content: "R", color: "text-white", bg: "bg-black" },
    { name: "ING", content: "ING", color: "text-white", bg: "bg-orange-500" },
  ]

  const secondRowLogos = [
    { name: "BCR", content: "BCR", color: "text-white", bg: "bg-yellow-600" },
    { name: "BRD", content: "BRD", color: "text-white", bg: "bg-red-600" },
    { name: "Raiffeisen", content: "R", color: "text-white", bg: "bg-yellow-500" },
    { name: "UniCredit", content: "UC", color: "text-white", bg: "bg-red-500" },
    { name: "CEC Bank", content: "CEC", color: "text-white", bg: "bg-blue-700" },
    { name: "Banca Transilvania", content: "BT", color: "text-white", bg: "bg-orange-600" },
    { name: "Alpha Bank", content: "α", color: "text-white", bg: "bg-blue-800" },
    { name: "Garanti", content: "G", color: "text-white", bg: "bg-green-600" },
  ]

  const LogoCard = ({ logo, rowId }: { logo: any; rowId: string }) => (
    <div
      className="flex-shrink-0 mx-3"
      onMouseEnter={() => setPausedRow(rowId)}
      onMouseLeave={() => setPausedRow(null)}
    >
      <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-2xl bg-white/15 border border-white/20 backdrop-blur-xl flex items-center justify-center">
        {logo.image ? (
          <div className="relative w-16 h-8 sm:w-20 sm:h-10 lg:w-24 lg:h-12">
            <Image
              src={logo.image || "/placeholder.svg"}
              alt={logo.name}
              fill
              className="object-contain opacity-90"
              sizes="(min-width: 1024px) 128px, (min-width: 640px) 112px, 96px"
            />
          </div>
        ) : logo.bg ? (
          <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full ${logo.bg} flex items-center justify-center`}>
            <span className={`text-sm sm:text-lg font-bold ${logo.color}`}>{logo.content}</span>
          </div>
        ) : (
          <span className={`text-lg sm:text-xl lg:text-2xl font-semibold ${logo.color}`}>{logo.content}</span>
        )}
      </div>
    </div>
  )

  return (
    <section className="text-white py-16 sm:py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col items-center justify-between mb-12 sm:flex-row sm:items-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl text-center sm:text-left">
            Integrări cu <span className="text-lime-300">toate</span>
            <br />
            băncile din România
          </h2>
          <Button variant="outline" className="mt-4 sm:mt-0 bg-white/15 border-white/20 text-white hover:bg-white/20">
            Vezi Toate
          </Button>
        </div>

        {/* Logo Marquee */}
        <div className="relative">
          {/* First Row - Scrolling Right */}
          <div className="flex overflow-hidden mb-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div
              className={`flex animate-scroll-right whitespace-nowrap ${pausedRow === "first" ? "animation-play-state-paused" : ""}`}
              style={{
                animationPlayState: pausedRow === "first" ? "paused" : "running",
                width: "max-content",
              }}
            >
              {/* Triple the logos for seamless loop */}
              {[...logos, ...logos, ...logos].map((logo, index) => (
                <LogoCard key={`first-${index}`} logo={logo} rowId="first" />
              ))}
            </div>
          </div>

          {/* Second Row - Scrolling Left */}
          <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div
              className={`flex animate-scroll-left whitespace-nowrap ${pausedRow === "second" ? "animation-play-state-paused" : ""}`}
              style={{
                animationPlayState: pausedRow === "second" ? "paused" : "running",
                width: "max-content",
              }}
            >
              {/* Triple the logos for seamless loop */}
              {[...secondRowLogos, ...secondRowLogos, ...secondRowLogos].map((logo, index) => (
                <LogoCard key={`second-${index}`} logo={logo} rowId="second" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
