import { ArrowRight, Heart, Music, Quote } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ButtonLink } from '@/components/common/Button'

export function Preview() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Peek inside"
            title="What a surprise website"
            highlight="feels like"
            subtitle="A tiny taste of what your person will experience when they open their link."
          />
        </Reveal>

        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-rose-400/30 via-pink-300/30 to-purple-400/30 blur-2xl" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[2rem] bg-ink shadow-lift">
                <div className="bg-gradient-to-br from-rose-500 via-pink-600 to-purple-700 px-6 pb-6 pt-10 text-center">
                  <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-white/15 text-4xl backdrop-blur-sm">
                    💌
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">For My Person</h3>
                  <p className="mt-1 text-sm text-white/80">A little surprise, made with love</p>
                  <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm">
                    <Music className="size-4" />
                    Now playing · Tum Hi Ho
                  </div>
                </div>
                <div className="space-y-3 bg-white p-6">
                  <div className="flex items-start gap-3 rounded-2xl bg-rose-50 p-4">
                    <Quote className="mt-0.5 size-4 shrink-0 text-rose-500" />
                    <p className="text-sm leading-relaxed text-ink/80">
                      “From the first day we met, you made ordinary days feel special…”
                    </p>
                  </div>
                  <div className="flex gap-3">
                    {['bg-gradient-to-br from-rose-200 to-pink-200', 'bg-gradient-to-br from-amber-200 to-orange-200', 'bg-gradient-to-br from-sky-200 to-indigo-200'].map((g, i) => (
                      <div key={i} className={`h-20 flex-1 rounded-2xl ${g} flex items-center justify-center text-2xl`}>
                        {['📸', '🎂', '💑'][i]}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between rounded-2xl border border-rose-100 p-4">
                    <span className="text-sm font-semibold text-ink">A surprise for you awaits…</span>
                    <span className="rounded-full bg-gradient-to-r from-rose-500 to-rose-600 px-4 py-1.5 text-xs font-bold text-white">
                      Open →
                    </span>
                  </div>
                </div>
              </div>
              <div className="absolute -right-4 -top-4 flex size-12 animate-float items-center justify-center rounded-2xl bg-white text-xl shadow-lift">
                🎉
              </div>
              <div className="absolute -bottom-3 -left-4 flex size-12 animate-float items-center justify-center rounded-2xl bg-white text-xl shadow-lift" style={{ animationDelay: '1.2s' }}>
                ❤️
              </div>
            </div>

            <div className="mx-auto max-w-lg lg:mx-0">
              <div className="space-y-5">
                {[
                  { emoji: '📸', title: 'Their photos, beautifully told', text: 'Memories arranged like a story they can scroll through again and again.' },
                  { emoji: '🎵', title: 'Their song, playing in the background', text: 'Music that hits different — because it’s the song that means something to both of you.' },
                  { emoji: '✍️', title: 'Your words, front and centre', text: 'A heartfelt message, quotes and little notes that only you two understand.' },
                  { emoji: '🎊', title: 'Interactive little surprises', text: 'Balloons, hearts, confetti and reveal buttons — small moments that make them smile.' },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 rounded-3xl border border-rose-100 bg-white p-5 shadow-sm">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-100 to-pink-100 text-xl">
                      {item.emoji}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-ink">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink/60">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
                <ButtonLink to="/create" size="lg">
                  Create This For Someone <Heart className="size-4 fill-white" />
                </ButtonLink>
                <ButtonLink to="/#pricing" variant="secondary" size="lg">
                  See Pricing <ArrowRight className="size-4" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}