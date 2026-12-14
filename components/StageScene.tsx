"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { XRay } from "./XRay";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotionAfterMount } from "@/lib/reduced-motion";

/** Sección editorial «En escena»: foto real a sangre con parallax + loop de video B/N. */
export function StageScene() {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotionAfterMount();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-10%", "10%"]);
  const clip = useTransform(scrollYProgress, [0, 0.35], reduce ? ["inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)"] : ["inset(18% 12% 18% 12%)", "inset(0% 0% 0% 0%)"]);
  const bigX = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["8%", "-18%"]);

  useEffect(() => {
    if (reduce) video.current?.pause();
  }, [reduce]);

  return (
    <section ref={ref} aria-labelledby="escena" className="relative overflow-hidden py-24 md:py-32">
      <div className="container-x">
        <p className="eyebrow flex items-center gap-3"><span className="text-lime">En escena</span><span className="h-px w-8 bg-mute/40" />Divulgación</p>
      </div>

      <XRay id="SCENE-001" align="right">
      <motion.div style={{ clipPath: clip }} className="relative mt-10 h-[88vh] min-h-[600px] w-full overflow-hidden">
        <motion.div style={{ y }} className="absolute -inset-y-[12%] right-0 w-full md:w-[64%]">
          <Image src="/nelson/stage-speaking-bw.webp" alt="Nelson González Rodríguez hablando en un conversatorio, fotografía en blanco y negro" fill sizes="100vw" className="object-cover object-[45%_18%]" />
          <div className="absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-ink to-transparent md:block" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent md:via-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/30" />

        <div className="container-x relative flex h-full flex-col justify-end pb-14">
          <h2 id="escena" className="max-w-3xl font-display text-[clamp(2.6rem,6.6vw,6.4rem)] font-medium leading-[0.9]">
            Los conocimientos se adquieren.<br /><span className="text-lime">También se comparten.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80">
            Columnista de Startup Daily, charlas en la Universidad Mayor y contenidos para empresas como Entel. Divulgar el inbound marketing en Chile cuando casi nadie hablaba de él fue mi primera campaña.
          </p>
          <Link href="/trayectoria#capitulo-03" className="link-u mt-8 w-fit font-mono text-xs uppercase tracking-[0.18em] text-paper/80 hover:text-lime">Capítulo 03 · La revolución del inbound →</Link>
        </div>

        {/* Loop de video real */}
        <figure className="absolute bottom-12 right-[clamp(1.25rem,4vw,3.5rem)] hidden w-[min(14vw,190px)] border border-paper/20 bg-ink md:block">
          <div className="relative aspect-[2/3] overflow-hidden">
            <video ref={video} className="h-full w-full object-cover" autoPlay={!reduce} muted loop playsInline preload="metadata" poster="/nelson/podium-bw-poster.webp" aria-label="Video breve de Nelson en un podio, en blanco y negro, sin audio">
              <source src="/nelson/podium-bw.mp4" type="video/mp4" />
            </video>
            <div className="absolute left-2 top-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-paper">
              <span className="h-1.5 w-1.5 rounded-full bg-lime motion-safe:animate-pulse" /> Rec
            </div>
          </div>
          <figcaption className="border-t border-paper/15 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">Video real · cámara lenta</figcaption>
        </figure>

        <p className="absolute bottom-4 left-[clamp(1.25rem,4vw,3.5rem)] font-mono md:left-auto md:right-[clamp(1.25rem,4vw,3.5rem)] text-[10px] uppercase tracking-[0.18em] text-mute">Fotografía real · sin retoque generativo</p>
      </motion.div>
      </XRay>

      <motion.p aria-hidden style={{ x: bigX }} className="pointer-events-none mt-10 whitespace-nowrap font-display text-[clamp(4rem,14vw,14rem)] font-medium leading-none tracking-[-0.05em] text-paper/[0.06]">
        Pienso como estratega · Creo como emprendedor · Ejecuto con tecnología · Lidero con empatía
      </motion.p>
    </section>
  );
}
