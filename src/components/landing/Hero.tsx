import { ArrowRight, Heart, Play, Sparkles } from 'lucide-react'
import { ButtonLink } from '@/components/common/Button'

const floatingEmojis = [
  { emoji: '🎂', className: 'left-[6%] top-[22%]', delay: '0s' },
  { emoji: '💍', className: 'right-[8%] top-[18%]', delay: '0.8s' },
  { emoji: '🎓', className: 'left-[12%] bottom-[18%]', delay: '1.4s' },
  { emoji: '💌', className: 'right-[14%] bottom-[26%]', delay: '0.4s' },
  { emoji: '🎉', className: 'left-[45%] top-[8%]', delay: '1s' },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-br from-rose-200/70 via-pink-100/50 to-amber-100/60 blur-3xl" />
        <div className="absolute -bottom-40 -left-24 size-96 rounded-full bg-purple-100/60 blur-3xl" />
        <div className="absolute -bottom-32 -right-20 size-80 rounded-full bg-rose-100/70 blur-3xl" />
        {floatingEmojis.map((f) => (
          <span
            key={f.emoji}
            className={`absolute hidden select-none text-4xl opacity-60 sm:block ${f.className}`}
            style={{ animation: `float 6s ease-in-out ${f.delay} infinite` }}
          >
            {f.emoji}
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8 lg:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-bold uppercase tracking-widest text-rose-600 shadow-sm sm:text-sm">
            <Sparkles className="size-4" />
            Personalized digital gifts · Made with love
          </div>

          <h1 className="animate-fade-up mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-7xl" style={{ animationDelay: '80ms' }}>
            Make Their Special Day{' '}
            <span className="text-gradient">
              Unforgettable
              <Heart className="ml-2 inline-block size-8 fill-rose-500 text-rose-500 sm:size-10" style={{ animation: 'heart-beat 1.6s ease-in-out infinite' }} />
            </span>
          </h1>

          <p className="animate-fade-up mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink/60 sm:text-xl" style={{ animationDelay: '160ms' }}>
            Create a personalized surprise website filled with memories, messages, music and magic.
          </p>

          <div className="animate-fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ animationDelay: '240ms' }}>
            <ButtonLink to="/create" size="lg" className="w-full sm:w-auto">
              Create a Surprise
              <ArrowRight className="size-5" />
            </ButtonLink>
            <ButtonLink to="/#surprises" size="lg" variant="secondary" className="w-full sm:w-auto">
              <Play className="size-4" />
              Explore Surprises
            </ButtonLink>
          </div>

          <div className="animate-fade-up mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-ink/50" style={{ animationDelay: '320ms' }}>
            <span className="flex items-center gap-1.5">
              <Heart className="size-4 fill-rose-500 text-rose-500" /> 500+ surprises delivered
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="size-4 text-amber-500" /> Starts at ₹299
            </span>
            <span className="flex items-center gap-1.5">
              <Heart className="size-4 fill-rose-500 text-rose-500" /> Delivered in 48 hrs
            </span>
          </div>
        </div>

        {/* Hero mock preview */}
        <div className="animate-fade-up mx-auto mt-16 max-w-4xl" style={{ animationDelay: '400ms' }}>
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-rose-500/25 via-pink-400/20 to-purple-500/25 blur-xl" aria-hidden="true" />
            <div className="glass relative overflow-hidden rounded-[1.75rem] p-3 shadow-lift sm:p-4">
              <div className="overflow-hidden rounded-3xl bg-white">
                <div className="flex items-center justify-between border-b border-rose-50 px-5 py-3">
                  <div className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-rose-300" />
                    <span className="size-2.5 rounded-full bg-amber-300" />
                    <span className="size-2.5 rounded-full bg-emerald-300" />
                  </div>
                  <span className="text-xs font-semibold text-ink/40">memora.in/s/priya-25</span>
                  <Heart className="size-4 fill-rose-500 text-rose-500" />
                </div>
                <div className="relative bg-gradient-to-br from-rose-500 via-pink-500 to-purple-600 px-6 py-10 text-center sm:py-14">
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, #fff 1.5px, transparent 1.5px), radial-gradient(circle at 80% 70%, #fff 1.5px, transparent 1.5px)', backgroundSize: '40px 40px' }} aria-hidden="true" />
                  <p className="text-4xl">🎂</p>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">Happy Birthday, Priya!</h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-white/85">
                    A little website made with so much love, just for you…
                  </p>
                  <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-5 py-2 text-sm font-semibold text-white backdrop-blur-sm">
                    <Play className="size-4 fill-white" />
                    Press play to begin
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}