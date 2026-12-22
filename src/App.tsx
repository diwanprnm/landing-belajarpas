import { useEffect, useState } from 'react'

const QUIZ_URL = 'https://belajarpas.theones.site'

const ICON = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  check: 'M5 12l5 5 9-10',
  clock: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  sparkles: 'M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3ZM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z',
  shield: 'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Zm-2.5 9l2 2 3.5-4',
  visual: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M9 9.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1Z',
  auditori: 'M12 4a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V7a3 3 0 0 0-3-3ZM5 11a7 7 0 0 0 14 0M12 18v3',
  kinestetik: 'M13 3L4 14h6l-1 7 9-11h-6l1-7Z',
}

function Icon({ d, className = 'w-5 h-5' }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5 text-ink">
      <span className="w-8 h-8 rounded-[10px] bg-primary text-white font-extrabold text-lg flex items-center justify-center" aria-hidden="true">
        B
      </span>
      <span className="text-base font-extrabold tracking-tight">BelajarPas</span>
    </a>
  )
}

function Tile({ d, className = '' }: { d: string; className?: string }) {
  return (
    <span className={`w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0 ${className}`}>
      <Icon d={d} className="w-[22px] h-[22px]" />
    </span>
  )
}

const focus =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2'

function Cta({ className = '' }: { className?: string }) {
  return (
    <a
      href={QUIZ_URL}
      className={`min-h-12 rounded-full bg-primary hover:bg-primary-hover text-white font-semibold inline-flex items-center justify-center gap-1.5 px-7 transition-colors shadow-[0_10px_24px_-12px_rgba(79,70,229,0.8)] ${focus} focus-visible:ring-primary ${className}`}
    >
      Mulai Kuis Gratis
      <Icon d={ICON.arrow} className="w-4 h-4" />
    </a>
  )
}

function HeroPreview() {
  const options = [
    { d: ICON.visual, label: 'Menulis berwarna dan membuat peta konsep' },
    { d: ICON.auditori, label: 'Mengulang dengan suara atau membuat jingle', selected: true },
    { d: ICON.kinestetik, label: 'Menghafal sambil berjalan atau latihan soal' },
  ]
  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      <div className="absolute -top-4 -left-4 sm:-left-8 rounded-2xl bg-white border border-line shadow-[0_18px_40px_-20px_rgba(79,70,229,0.45)] px-4 py-3 flex items-center gap-2.5">
        <Tile d={ICON.sparkles} className="w-8 h-8 rounded-lg" />
        <div>
          <p className="text-xs font-bold leading-tight">3 gaya belajar</p>
          <p className="text-[11px] text-muted">Visual · Auditori · Kinestetik</p>
        </div>
      </div>
      <div className="absolute -bottom-5 -right-2 sm:-right-6 rounded-2xl bg-white border border-line shadow-[0_18px_40px_-20px_rgba(79,70,229,0.45)] px-4 py-3 flex items-center gap-2.5">
        <Tile d={ICON.clock} className="w-8 h-8 rounded-lg" />
        <div>
          <p className="text-xs font-bold leading-tight">± 2 menit</p>
          <p className="text-[11px] text-muted">8 soal, satu per layar</p>
        </div>
      </div>
      <div className="rounded-[28px] border border-line bg-white p-5 sm:p-6 shadow-[0_30px_70px_-30px_rgba(79,70,229,0.5)]">
        <div className="flex items-center justify-between text-xs font-medium text-muted">
          <span>Soal 3 dari 8</span>
          <span className="text-primary font-bold">38%</span>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-track">
          <div className="h-full w-[38%] rounded-full bg-primary" />
        </div>
        <p className="mt-5 text-lg font-extrabold leading-snug">Saat menghafal rumus, kamu lebih suka...</p>
        <div className="mt-4 space-y-2.5">
          {options.map((o) => (
            <div
              key={o.label}
              className={`flex items-center gap-3 rounded-2xl px-3.5 py-3 border ${
                o.selected ? 'border-primary bg-primary-soft' : 'border-line'
              }`}
            >
              <Tile d={o.d} className="w-8 h-8 rounded-lg" />
              <span className="flex-1 text-[13px] font-medium leading-snug">{o.label}</span>
              <span
                aria-hidden="true"
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  o.selected ? 'border-primary bg-primary text-white' : 'border-slate-300'
                }`}
              >
                {o.selected && <Icon d={ICON.check} className="w-3 h-3" />}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-2xl bg-primary-soft px-4 py-3 flex items-center gap-2.5">
          <Tile d={ICON.shield} className="w-8 h-8 rounded-lg bg-white" />
          <p className="text-[12px] text-muted leading-snug">
            Tanpa login, tanpa data disimpan. Hasil langsung muncul di akhir kuis.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [toTop, setToTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setToTop(window.scrollY > 480)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div id="top" className="min-h-dvh">
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-white focus:text-sm focus:font-semibold"
      >
        Lewati ke konten
      </a>
      <header className="sticky top-0 z-20 border-b border-line/80 bg-surface/85 backdrop-blur">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Logo />
          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-8 text-sm font-semibold text-muted">
            <a href="#masalah" className="hover:text-primary transition-colors">Masalah</a>
            <a href="#manfaat" className="hover:text-primary transition-colors">Manfaat</a>
            <a href="#cara-kerja" className="hover:text-primary transition-colors">Cara Kerja</a>
          </nav>
          <a
            href={QUIZ_URL}
            className={`min-h-10 rounded-full bg-primary hover:bg-primary-hover text-white font-semibold inline-flex items-center justify-center gap-1.5 px-5 text-sm transition-colors ${focus} focus-visible:ring-primary`}
          >
            Mulai Kuis
            <Icon d={ICON.arrow} className="w-4 h-4" />
          </a>
        </div>
      </header>

      <main id="konten">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 pb-20 sm:pt-20 sm:pb-28 grid lg:grid-cols-[1.05fr_0.95fr] gap-16 lg:gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-tint text-primary-ink text-xs font-bold tracking-wide px-4 py-1.5">
              KUIS GAYA BELAJAR · GRATIS
            </span>
            <h1 className="mt-5 text-[34px] sm:text-5xl lg:text-[56px] font-extrabold leading-[1.08] tracking-tight">
              Belajar lebih efisien setelah tahu <span className="text-primary">cara belajarmu</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-muted leading-relaxed max-w-xl">
              Jawab 8 soal singkat dalam ±2 menit. Ketahui apakah kamu lebih mudah paham lewat Visual, Auditori, atau Kinestetik, lalu dapatkan 3 tips belajar yang cocok.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <Cta className="w-full sm:w-auto" />
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-muted">
                {['Tanpa login', 'Tanpa data disimpan', 'Langsung lihat hasil'].map((t) => (
                  <li key={t} className="inline-flex items-center gap-1.5">
                    <Icon d={ICON.check} className="w-4 h-4 text-primary" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <HeroPreview />
        </section>

        {/* Highlight band */}
        <section className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="rounded-[28px] bg-primary text-white px-6 sm:px-10 py-8 sm:py-10 grid sm:grid-cols-3 gap-8">
            {[
              [ICON.clock, '8 soal, satu per layar', 'Selesai dalam ±2 menit tanpa terasa panjang.'],
              [ICON.sparkles, '3 gaya belajar', 'Visual, Auditori, dan Kinestetik dengan skor rinci.'],
              [ICON.shield, 'Privasi aman', 'Tanpa login. Nama dan email hanya dummy, tidak disimpan.'],
            ].map(([d, title, desc]) => (
              <div key={title} className="flex gap-4">
                <span className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                  <Icon d={d} className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-sm text-indigo-100 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Masalah */}
        <section id="masalah" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28 scroll-mt-20">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-primary-tint text-primary-ink text-xs font-bold tracking-wide px-4 py-1.5">MASALAH</span>
            <h2 className="mt-4 text-[26px] sm:text-4xl font-extrabold leading-tight tracking-tight">Belajar lama, tapi materi tetap cepat lupa?</h2>
            <p className="mt-3 text-muted leading-relaxed">Bukan karena kamu kurang usaha. Sering kali metodenya yang belum cocok dengan cara kerjamu.</p>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            {[
              'Semua orang belajar dengan cara yang sama, padahal cara paham tiap orang berbeda.',
              'Catatan menumpuk, tapi bingung metode mana yang benar-benar cocok untukmu.',
              'Metode teman berhasil untuknya, tapi saat kamu pakai terasa tidak ngefek.',
              'Tidak punya arahan praktis setelah tahu kamu "harus lebih rajin belajar".',
            ].map((text, i) => (
              <div key={text} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                <span className="w-8 h-8 rounded-full bg-primary-soft text-primary font-extrabold text-sm flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <p className="text-[15px] leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[15px] font-semibold text-ink">
            BelajarPas membantu kamu mengenali cara belajar sendiri, bukan menambah materi.
          </p>
        </section>

        {/* Manfaat */}
        <section id="manfaat" className="mx-auto max-w-6xl px-5 sm:px-8 pb-20 sm:pb-28 scroll-mt-20">
          <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-12 lg:gap-16 items-start">
            <div>
              <div className="max-w-2xl">
                <span className="inline-block rounded-full bg-primary-tint text-primary-ink text-xs font-bold tracking-wide px-4 py-1.5">MANFAAT</span>
                <h2 className="mt-4 text-[26px] sm:text-4xl font-extrabold leading-tight tracking-tight">Yang kamu dapat setelah menyelesaikan kuis</h2>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  ['8', 'soal singkat'],
                  ['±2', 'menit selesai'],
                  ['3', 'gaya belajar'],
                ].map(([n, label]) => (
                  <div key={label} className="rounded-2xl border border-line bg-white px-4 py-5">
                    <p className="text-2xl sm:text-3xl font-extrabold text-primary">{n}</p>
                    <p className="mt-1 text-xs sm:text-sm text-muted">{label}</p>
                  </div>
                ))}
              </div>
            </div>
            <ul className="space-y-4">
              {[
                [ICON.sparkles, 'Tahu gaya dominan', 'Ketahui apakah kamu Visual, Auditori, atau Kinestetik.'],
                [ICON.visual, 'Lihat rinciannya', 'Skor ketiga gaya dari total 8 soal, jadi kelihatan gaya mana yang paling kuat.'],
                [ICON.kinestetik, 'Dapat 3 tips singkat', 'Saran praktis yang langsung bisa dipakai untuk gaya dominanmu.'],
                [ICON.shield, 'Tanpa ribet', 'Tanpa daftar akun, tanpa email sungguhan, tanpa menunggu.'],
                [ICON.clock, 'Cepat', 'Cukup ±2 menit di HP, kapan pun kamu mau.'],
              ].map(([d, title, desc]) => (
                <li key={title} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                  <Tile d={d} />
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-1 text-sm text-muted leading-relaxed">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Cara kerja */}
        <section id="cara-kerja" className="mx-auto max-w-6xl px-5 sm:px-8 pb-20 sm:pb-28 scroll-mt-20">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-primary-tint text-primary-ink text-xs font-bold tracking-wide px-4 py-1.5">CARA KERJA</span>
            <h2 className="mt-4 text-[26px] sm:text-4xl font-extrabold leading-tight tracking-tight">Tiga langkah, selesai</h2>
          </div>
          <ol className="mt-10 grid md:grid-cols-3 gap-4">
            {[
              ['1', 'Mulai kuis', 'Tekan tombol, langsung masuk soal pertama.'],
              ['2', 'Jawab 8 soal', 'Satu soal per layar, 3 pilihan, bisa kembali ke soal sebelumnya.'],
              ['3', 'Lihat hasil', 'Isi nama panggilan dan email (tidak disimpan), lalu lihat gaya dominan, rincian skor, dan tips.'],
            ].map(([n, title, desc]) => (
              <li key={n} className="rounded-2xl border border-line bg-white p-6">
                <span className="w-10 h-10 rounded-full bg-primary text-white font-extrabold flex items-center justify-center">
                  {n}
                </span>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-5 sm:px-8 pb-16">
          <div className="rounded-[28px] bg-primary text-white px-6 sm:px-12 py-10 sm:py-14 flex flex-col sm:flex-row sm:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight">
                Siap tahu cara belajarmu?
              </h2>
              <p className="mt-3 text-indigo-100 leading-relaxed">
                Jawab 8 soal singkat dan dapatkan gaya dominan, rincian skor, serta tips belajar yang cocok. Gratis, tanpa login.
              </p>
            </div>
            <a
              href={QUIZ_URL}
              className={`min-h-12 rounded-full bg-white hover:bg-primary-soft text-primary-ink font-bold inline-flex items-center justify-center gap-1.5 px-7 transition-colors shrink-0 ${focus} focus-visible:ring-white focus-visible:ring-offset-primary`}
            >
              Coba Kuis Sekarang
              <Icon d={ICON.arrow} className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
          <Logo />
          <p>Kuis gaya belajar untuk siswa SMA dan mahasiswa. Gratis, tanpa login.</p>
        </div>
      </footer>

      {toTop && (
        <a
          href="#top"
          aria-label="Kembali ke atas"
          className={`fixed bottom-5 right-5 z-30 w-11 h-11 rounded-full bg-white border border-line shadow-[0_10px_24px_-12px_rgba(79,70,229,0.6)] text-primary flex items-center justify-center hover:bg-primary-soft transition-colors ${focus} focus-visible:ring-primary`}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 15l6-6 6 6" />
          </svg>
        </a>
      )}
    </div>
  )
}
