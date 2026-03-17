"use client";

import { MapPin, Sparkles, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/countdown";

export default function CumpleanosPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-12 overflow-hidden">
        {/* Subtle decorative element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none">
          <span className="font-serif text-[40vw] font-bold text-primary">
            25
          </span>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center max-w-md mx-auto">
          {/* Pre-title */}
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Te invito a festejar
          </p>

          {/* Title */}
          <h1 className="font-serif text-5xl sm:text-6xl font-semibold text-foreground mb-2 text-balance">
            Mis 25 Años
          </h1>

          {/* Name */}
          <p className="font-serif text-5xl sm:text-6xl italic text-primary mt-4 mb-8">
            Denise
          </p>

          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4 mb-10">
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-red-300 to-transparent" />
            <Sparkles className="w-4 h-4 text-red-500" />
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-red-300 to-transparent" />
          </div>

          {/* Date */}
          <div className="mb-12">
            <p className="text-lg text-muted-foreground mb-1">Sábado</p>
            <p className="font-serif text-2xl sm:text-3xl text-foreground">
              18 de Abril, 2026
            </p>
            <p className="text-lg text-muted-foreground mt-1">21:00</p>
          </div>

          {/* Countdown */}
          <div className="mb-12">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">
              Faltan
            </p>
            <Countdown />
          </div>

          {/* Detalles del evento */}
          <div className="mb-10">
            <h2 className="font-serif text-xl text-foreground mb-4">
              Detalles del evento
            </h2>

            {/* Location Button */}
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 shadow-sm mb-8"
            >
              <a
                href="https://maps.app.goo.gl/F5SanjiQEbX9usoX8"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin className="w-4 h-4 mr-2" />
                Ver ubicación
              </a>
            </Button>
          </div>

          {/* Confirmar asistencia */}
          <div className="flex flex-col gap-3">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full px-8 border-red-300 hover:bg-red-50 hover:border-red-400"
            >
              <a href="#" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4 mr-2" />
                Confirmar asistencia
              </a>
            </Button>
          </div>
        </div>
        <br></br>

        {/* Bottom decoration */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <div className="w-px h-8 bg-gradient-to-b from-red-300/60 to-transparent" />
          <p className="font-sans text-xs text-muted-foreground/50 tracking-widest">
            TE ESPERO
          </p>
        </div>
      </section>
    </main>
  );
}
