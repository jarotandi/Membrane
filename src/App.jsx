import React, { useMemo, useState } from "react";

const WHATSAPP_NUMBER = "6282143863146";
const CONTACT_NAME = "Nizar";
const WHATSAPP_MESSAGE =
  "Hallo Nizar, Saya ingin konsultasi terkait konsep atap membran, Mohon info paket dan prosesnya";
const WA_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const ASSET_BASE = "/assets/membrane/projects";
const COVERAGE_IMAGE = "/assets/membrane/coverage-nizar.png";
const COMPRO_FILE = `${ASSET_BASE}/compro-glamping-Bali-2024.pdf`;

const heroImage = {
  src: `${ASSET_BASE}/hero-riverfront-membrane.jpg`,
  alt: "Atap membran untuk resort outdoor di tepi sungai",
};

const painPoints = [
  ["Area outdoor panas", "Ruang terbuka sulit dipakai lama jika tidak punya peneduh yang nyaman."],
  ["Kapasitas tidak maksimal", "Drop-off, area makan, parkir, pool deck, dan terrace sering kosong saat panas atau hujan."],
  ["Tampilan kurang kuat", "Bangunan komersial perlu elemen visual yang mudah dikenali dan terasa premium."],
  ["Butuh proses jelas", "Pemilik proyek perlu arahan dari konsep, struktur, fabrikasi, sampai instalasi."],
];

const solutions = [
  ["Desain ikonik", "Bentuk lengkung dan tarikan membran memberi karakter arsitektur yang ringan dan modern.", "01"],
  ["Teduh dan fungsional", "Area outdoor lebih nyaman untuk makan, menunggu, bersantai, parkir, atau aktivitas komersial.", "02"],
  ["Bentang luas", "Tensile membrane cocok untuk ruang lapang dengan kebutuhan minim kolom dan tampilan bersih.", "03"],
  ["Design and build", "Satu alur kerja untuk konsultasi, desain, rangka baja, fabrikasi, dan pemasangan di lokasi.", "04"],
];

const services = [
  ["01", "Konsultasi Awal", "Diskusi kebutuhan fungsi, foto atau video lokasi, ukuran perkiraan, kota proyek, dan target tampilan."],
  ["02", "Survey dan Konsep", "Cek kondisi site, titik kolom, arah matahari, aliran air, bentuk membran, dan struktur pendukung."],
  ["03", "Penawaran Paket", "Arahan konsep, spesifikasi pekerjaan, budget range, dan tahapan proses yang realistis."],
  ["04", "Fabrikasi dan Instalasi", "Pengerjaan struktur, panel membran, sistem tensioning, pemasangan, finishing, dan serah terima."],
];

const applications = [
  "Cafe dan restoran outdoor",
  "Resort, villa, dan glamping",
  "Pool deck dan lounge area",
  "Carport dan drop-off lobby",
  "Area parkir komersial",
  "Rooftop, courtyard, dan terrace",
  "Fasilitas publik dan event space",
  "Sekolah, kampus, dan sport area",
];

const projects = [
  ["Riverfront Membrane Resort", "Hospitality / Nature Resort", `${ASSET_BASE}/hero-riverfront-membrane.jpg`],
  ["Resort Cluster Canopy", "Resort / Glamping Development", `${ASSET_BASE}/project-resort-grid.jpg`],
  ["Eco Resort Tensile Roof", "Eco Tourism / Mountain Resort", `${ASSET_BASE}/project-eco-resort.jpg`],
  ["Hillside Resort Canopy", "Landscape / Destination Stay", `${ASSET_BASE}/project-hillside-resort.jpg`],
  ["View Deck Membrane", "Deck / Viewpoint / Lounge", `${ASSET_BASE}/project-view-deck.jpg`],
  ["Dome Interior Membrane", "Interior Tensile / Premium Stay", `${ASSET_BASE}/project-dome-interior.jpg`],
  ["Luxury Tent Canopy", "Guest Experience / Hospitality", `${ASSET_BASE}/project-luxury-tent.jpg`],
  ["Poolside Tensile Tent", "Pool Deck / Resort Lounge", `${ASSET_BASE}/project-poolside-tent.jpg`],
];

const packages = [
  ["Survey dan Estimasi Awal", "Untuk pemilik lokasi yang ingin tahu kemungkinan desain dan kisaran biaya.", ["Review foto/video lokasi", "Arahan ukuran dan fungsi", "Rekomendasi konsep", "Budget range awal"]],
  ["Design and Build Membrane", "Paket lengkap dari gambar konsep sampai pemasangan.", ["Desain bentuk", "Struktur pendukung", "Fabrikasi", "Instalasi dan finishing"]],
  ["Commercial Outdoor Upgrade", "Untuk bisnis yang ingin menambah area teduh dan menaikkan nilai visual tempat.", ["Cafe/restoran", "Pool deck", "Drop-off", "Area parkir"]],
];

const faqs = [
  ["Apakah bisa estimasi dari foto lokasi dulu?", "Bisa. Kirim foto atau video lokasi, ukuran perkiraan, kota proyek, dan fungsi area. Tim akan bantu arahkan konsep dan estimasi awal sebelum survey detail."],
  ["Apakah atap membran cocok untuk cafe dan resort?", "Cocok. Atap membran kuat secara visual untuk hospitality karena membuat outdoor space lebih teduh, fotogenik, dan punya karakter arsitektur yang berbeda."],
  ["Apa yang paling mempengaruhi harga?", "Ukuran area, bentuk membran, tinggi struktur, jenis material, struktur baja, akses lokasi, kondisi pondasi, dan tingkat kesulitan instalasi."],
  ["Apakah layanan hanya area tertentu?", "Layanan dapat menjangkau proyek di berbagai wilayah Indonesia. Informasikan kota proyek agar Nizar bisa mengecek kebutuhan survey dan prosesnya."],
];

function AssetImage({ src, alt, className = "", loading = "lazy" }) {
  return <img src={src} alt={alt} loading={loading} className={`h-full w-full object-cover ${className}`} />;
}

function SectionLabel({ children, dark = false }) {
  return (
    <span
      className={`mb-4 inline-flex rounded-full px-4 py-2 text-sm font-semibold ring-1 ${
        dark ? "bg-white/10 text-emerald-200 ring-white/15" : "bg-emerald-50 text-emerald-700 ring-emerald-100"
      }`}
    >
      {children}
    </span>
  );
}

function CTAButton({ children, href = WA_LINK, variant = "dark" }) {
  const style =
    variant === "light"
      ? "bg-white text-slate-950 shadow-lg shadow-black/20"
      : "bg-slate-950 text-white shadow-lg shadow-slate-900/20";

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-xl ${style}`}
    >
      {children}
      <span aria-hidden="true">-&gt;</span>
    </a>
  );
}

function FAQItem({ item, open, onClick }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <button type="button" onClick={onClick} className="flex w-full items-center justify-between gap-4 text-left">
        <span className="font-semibold text-slate-950">{item[0]}</span>
        <span className={`font-black text-emerald-700 transition ${open ? "rotate-180" : ""}`}>v</span>
      </button>
      {open && <p className="mt-3 text-sm leading-7 text-slate-600">{item[1]}</p>}
    </div>
  );
}

function runSmokeTests() {
  console.assert(WA_LINK.includes(WHATSAPP_NUMBER), "Nomor WhatsApp harus mengarah ke Nizar.");
  console.assert(decodeURIComponent(WA_LINK).includes(WHATSAPP_MESSAGE), "Pesan WhatsApp harus sesuai brief.");
  console.assert(projects.length === 8, "Portfolio harus berisi 8 referensi proyek.");
  console.assert(COVERAGE_IMAGE.includes("coverage-nizar.png"), "Section coverage harus memakai file coverage Nizar.");
  console.assert(COMPRO_FILE.includes("compro-glamping-Bali-2024.pdf"), "Section compro harus memakai PDF company profile.");
}

if (typeof window !== "undefined") {
  runSmokeTests();
}

export default function MembraneSalesLandingPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section id="top" className="relative isolate overflow-hidden bg-slate-950">
        <div className="absolute inset-0 -z-10">
          <AssetImage src={heroImage.src} alt={heroImage.alt} loading="eager" className="opacity-35" />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#020617_0%,rgba(15,23,42,.92)_48%,rgba(6,78,59,.86)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-50 to-transparent" />
        </div>

        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 lg:px-8">
          <a href="#top" className="text-white">
            <div className="text-sm font-black tracking-[0.22em]">MEMBRANE CONTRACTOR</div>
            <div className="text-xs text-white/60">Atap Membran | Tensile Canopy | Design and Build</div>
          </a>
          <div className="hidden items-center gap-6 text-sm text-white/80 md:flex">
            <a href="#solusi" className="hover:text-white">Solusi</a>
            <a href="#compro" className="hover:text-white">Compro</a>
            <a href="#coverage" className="hover:text-white">Coverage</a>
            <a href="#portfolio" className="hover:text-white">Portfolio</a>
            <a href="#proses" className="hover:text-white">Proses</a>
          </div>
          <a href={WA_LINK} className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg md:inline-flex">
            Konsultasi Nizar
          </a>
        </nav>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-28 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-36 lg:pt-20">
          <div>
            <SectionLabel dark>Kontraktor Atap Membran Profesional</SectionLabel>
            <h1 className="max-w-4xl text-5xl font-black tracking-tight text-white md:text-7xl">
              Konsep Atap Membran untuk Outdoor Space yang Teduh dan Bernilai Jual.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              Konsultasikan konsep, paket, dan proses pekerjaan atap membran untuk cafe, resort, villa, glamping, carport, pool deck, area parkir, dan ruang outdoor komersial.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <CTAButton variant="light">Pesan Konsultasi WhatsApp</CTAButton>
              <CTAButton href="#portfolio">Lihat Referensi Proyek</CTAButton>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 text-white">
              {["Design and Build", "Coverage Indonesia", "Estimasi Terarah"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/15 bg-white/10 p-4 text-center backdrop-blur">
                  <div className="mb-2 text-sm font-black text-emerald-300">OK</div>
                  <div className="text-sm font-semibold">{item}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur">
            <div className="relative h-[560px] overflow-hidden rounded-[1.5rem] bg-white">
              <AssetImage src={heroImage.src} alt={heroImage.alt} loading="eager" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-3xl bg-white/92 p-6 shadow-xl backdrop-blur">
                <p className="text-sm font-bold text-emerald-700">Tensile Membrane Outdoor Solution</p>
                <h3 className="mt-2 text-2xl font-black text-slate-950">Peneduh yang juga menjadi elemen desain utama.</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">Cocok untuk bisnis yang ingin area outdoor lebih nyaman, fotogenik, dan mudah dikenali.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Masalah yang Diselesaikan</SectionLabel>
          <h2 className="text-4xl font-black tracking-tight md:text-5xl">Outdoor space yang bagus seharusnya menghasilkan fungsi dan nilai jual.</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Atap membran membantu mengubah area kosong menjadi ruang komersial yang nyaman, menarik, dan siap dipakai.
          </p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {painPoints.map(([title, text]) => (
            <div key={title} className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200">
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 font-black text-amber-700">!</div>
              <h3 className="text-xl font-black">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="solusi" className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
          <div>
            <SectionLabel>Solusi</SectionLabel>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Atap membran memberi fungsi, karakter, dan pengalaman ruang.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Tensile membrane banyak dipakai untuk canopy terbuka, hospitality, outdoor dining, entrance, pool deck, sport area, dan ruang publik karena ringan, fleksibel bentuk, serta kuat secara visual.
            </p>
            <div className="mt-8">
              <CTAButton>Minta Rekomendasi Konsep</CTAButton>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {solutions.map(([title, text, number]) => (
              <div key={title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-sm font-black text-emerald-700">{number}</div>
                <h3 className="text-xl font-black">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="compro" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <SectionLabel>Company Profile PDF</SectionLabel>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Compro Glamping Bali 2024 sebagai referensi lengkap.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Dokumen company profile ditampilkan langsung agar calon klien bisa melihat materi lengkap, referensi konsep, dan konteks layanan sebelum konsultasi paket.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CTAButton href={COMPRO_FILE}>Buka Compro</CTAButton>
            <CTAButton>Diskusi Isi Compro</CTAButton>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
          <iframe
            src={`${COMPRO_FILE}#view=FitH`}
            title="Company profile Glamping Bali 2024"
            className="h-[520px] w-full bg-slate-100 md:h-[760px]"
          />
        </div>
      </section>

      <section id="coverage" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <SectionLabel>Our Coverage</SectionLabel>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Layanan proyek tersedia untuk kebutuhan di berbagai wilayah Indonesia.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Sesuai materi coverage Nizar, calon klien dapat mengirim kota proyek sejak awal agar proses survey, paket, dan tahapan pekerjaan bisa diarahkan dengan tepat.
            </p>
            <div className="mt-8">
              <CTAButton>Konsultasi Area Proyek</CTAButton>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
            <img src={COVERAGE_IMAGE} alt="Coverage layanan Nizar seluruh Indonesia" loading="lazy" className="h-auto w-full" />
          </div>
        </div>
      </section>

      <section id="aplikasi" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <SectionLabel>Aplikasi Proyek</SectionLabel>
              <h2 className="text-4xl font-black tracking-tight md:text-5xl">Cocok untuk kebutuhan bisnis dan properti outdoor.</h2>
            </div>
            <CTAButton>Diskusi Kebutuhan Proyek</CTAButton>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {applications.map((item) => (
              <div key={item} className="rounded-2xl bg-slate-50 p-5 shadow-sm ring-1 ring-slate-200">
                <div className="mb-3 text-sm font-black text-emerald-700">OK</div>
                <p className="font-bold text-slate-800">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className="overflow-hidden bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <SectionLabel dark>Referensi Proyek</SectionLabel>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Visual proyek untuk memperjelas arah konsep atap membran.</h2>
            <p className="mt-5 text-lg leading-8 text-white/70">
              Gambar dikurasi agar calon klien cepat memahami bentuk, skala, dan pengalaman ruang yang bisa dibangun.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map(([title, category, image], index) => (
              <article key={title} className="overflow-hidden rounded-[2rem] bg-white/10 ring-1 ring-white/15 transition hover:-translate-y-1 hover:shadow-2xl">
                <div className="relative h-[350px] bg-slate-900">
                  <AssetImage src={image} alt={title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/10 to-transparent" />
                  <div className="absolute left-6 top-6 rounded-full bg-white/15 px-4 py-2 text-xs font-bold text-white backdrop-blur">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-7">
                    <p className="text-sm font-bold text-emerald-200">{category}</p>
                    <h3 className="mt-2 text-3xl font-black">{title}</h3>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="proses" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Proses Kerja</SectionLabel>
          <h2 className="text-4xl font-black tracking-tight md:text-5xl">Alur kerja jelas dari konsultasi sampai terpasang.</h2>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-4">
          {services.map(([step, title, text]) => (
            <div key={title} className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200">
              <div className="text-sm font-black text-emerald-700">{step}</div>
              <h3 className="mt-4 text-2xl font-black">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <SectionLabel>Paket Penawaran</SectionLabel>
              <h2 className="text-4xl font-black tracking-tight md:text-5xl">Pilih pintu masuk yang paling sesuai dengan tahap proyek.</h2>
            </div>
            <CTAButton>Minta Info Paket</CTAButton>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {packages.map(([title, subtitle, items]) => (
              <div key={title} className="flex min-h-[320px] flex-col rounded-3xl border border-slate-200 bg-slate-50 p-7">
                <h3 className="text-2xl font-black">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{subtitle}</p>
                <div className="mt-6 space-y-3">
                  {items.map((item) => (
                    <div key={item} className="flex items-start gap-3 text-sm text-slate-700">
                      <span className="mt-0.5 font-black text-emerald-600">OK</span>
                      {item}
                    </div>
                  ))}
                </div>
                <a href={WA_LINK} className="mt-auto pt-8 text-sm font-bold text-emerald-700">Konsultasi Sekarang -&gt;</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div>
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="text-4xl font-black tracking-tight md:text-5xl">Pertanyaan umum sebelum membuat atap membran.</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Calon klien bisa mulai dari konsultasi konsep, paket, dan proses sebelum survey detail.
          </p>
        </div>
        <div className="space-y-4">
          {faqs.map((item, index) => (
            <FAQItem key={item[0]} item={item} open={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? -1 : index)} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl md:p-14">
          <div className="absolute inset-0 opacity-25">
            <AssetImage src={projects[1][2]} alt="Proyek atap membran" />
          </div>
          <div className="absolute inset-0 bg-slate-950/78" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="max-w-3xl text-4xl font-black tracking-tight md:text-5xl">Kirim foto lokasi, Nizar bantu arahkan konsep atap membran yang paling cocok.</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
                Sertakan ukuran perkiraan, fungsi area, kota proyek, dan target tampilan untuk mendapatkan arahan paket dan proses.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <CTAButton variant="light">Konsultasi Sekarang</CTAButton>
              <a href="tel:+6282143863146" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10">
                Telp Nizar | 0821 4386 3146
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-5 py-10 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 text-sm text-slate-500 md:flex-row md:items-center">
          <div>
            <div className="font-black tracking-[0.2em] text-slate-950">MEMBRANE CONTRACTOR</div>
            <div className="mt-1">Atap Membran | Tensile Canopy | Design and Build</div>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href="#solusi" className="hover:text-slate-950">Solusi</a>
            <a href="#compro" className="hover:text-slate-950">Compro</a>
            <a href="#coverage" className="hover:text-slate-950">Coverage</a>
            <a href="#portfolio" className="hover:text-slate-950">Portfolio</a>
            <a href="#proses" className="hover:text-slate-950">Proses</a>
          </div>
          <div>Copyright {year} Membrane Contractor. All rights reserved.</div>
        </div>
      </footer>
    </main>
  );
}
