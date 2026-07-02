'use client'

import Image from 'next/image'
import { Reveal } from './reveal'

export function Placements() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* trust banner */}
        <div className="mb-24 grid gap-6 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div>
              <p className="text-sm font-semibold tracking-wide text-primary">
                Why Clients Trust Us
              </p>
              <h2 className="mt-3 font-heading text-4xl leading-[1.05] tracking-wide text-foreground md:text-5xl">
                Hospitality Businesses Built For Long-Term Success
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-pretty text-muted-foreground">
              With industry expertise, practical solutions, and a hands-on
              approach, Jaggery helps teams optimize operations, enhance guest
              satisfaction, and grow sustainably.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <Reveal>
            <div>
              <p className="text-sm font-semibold tracking-wide text-primary">
                Our Placements
              </p>
              <h2 className="mt-3 font-heading text-4xl leading-[1.05] tracking-wide text-foreground md:text-5xl">
                Rooted In Northeast India. Driven By Global Hospitality
                Standards.
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-pretty text-muted-foreground">
              With a deep understanding of the hospitality landscape across
              Northeast India, we help businesses navigate local market dynamics
              while implementing internationally recognized operational
              standards.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Reveal y={40}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl ring-1 ring-border md:aspect-auto md:h-full">
              <Image
                src="/images/placement-1.png"
                alt="Boutique hotel lobby"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-5">
            {['placement-2', 'placement-3', 'placement-4', 'placement-1'].map(
              (img, i) => (
                <Reveal key={`${img}-${i}`} delay={i * 0.08} y={40}>
                  <div className="relative aspect-square overflow-hidden rounded-3xl ring-1 ring-border">
                    <Image
                      src={`/images/${img}.png`}
                      alt="Hospitality placement"
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </Reveal>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
