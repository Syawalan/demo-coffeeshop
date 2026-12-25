'use client'

import { useState } from 'react'

// GANTI DI SINI. Nomor format 628xxx; jika kosong, WhatsApp meminta pilih kontak.
const WA_NUMBER = '6281374136465'
const INSTAGRAM = 'https://www.instagram.com/'
const MAPS = 'https://www.google.com/maps/search/?api=1&query=Bangkinang+Kota+Kampar'
const wa = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
const img = (id: string, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

const products = [
  ['Kopi', 'Senja Latte', 'Espresso, susu, dan karamel khas kami.', '28.000', '1570968915860-54d5c301fa9f'],
  ['Kopi', 'Kopi Aren', 'Espresso ganda, susu segar, gula aren.', '25.000', '1572442388796-11668a67e53d'],
  ['Kopi', 'Sea Salt Mocha', 'Cokelat, espresso, dan sentuhan garam laut.', '30.000', '1509042239860-f550ce710b93'],
  ['Non-Kopi', 'Cokelat Senja', 'Cokelat pekat dengan susu hangat.', '27.000', '1512568400610-62da28bc8a13'],
  ['Pastry', 'Butter Croissant', 'Renyah, gurih mentega, dipanggang tiap pagi.', '22.000', '1555507036-ab1f4038808a'],
]
const links = [['Cerita', 'cerita'], ['Menu', 'menu'], ['Lokasi', 'lokasi'], ['FAQ', 'faq']]
const faqs = [
  ['Bisa reservasi tempat?', 'Bisa. Kirim tanggal, jam, dan jumlah orang lewat WhatsApp.'],
  ['Ada menu selain kopi?', 'Ada minuman cokelat dan pastry.'],
  ['Jam bukanya kapan?', 'Senin–Jumat 08.00–22.00, Sabtu–Minggu 08.00–23.00.'],
]

export default function Page() {
  const [open, setOpen] = useState(false)
  const [cat, setCat] = useState('Semua')
  const shown = products.filter((p) => cat === 'Semua' || p[0] === cat)

  return (
    <main id="home">
      <nav className="nav">
        <a href="#home" className="logo">Kopi Senja</a>
        <button className="toggle" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Tutup' : 'Menu'}</button>
        <div className={open ? 'links open' : 'links'}>
          {links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
        </div>
        <a className="btn" href={wa('Halo Kopi Senja, saya mau pesan.')} target="_blank" rel="noreferrer">Pesan</a>
      </nav>

      <header className="hero">
        <div>
          <h1>Ngopi pelan,<br /><span>hari jadi ringan</span></h1>
          <p>Kopi racikan, camilan hangat, dan sudut nyaman untuk ngobrol di Bangkinang.</p>
          <a className="btn" href="#menu">Lihat menu</a>
          <a className="btn ghost" href="#lokasi">Cari lokasi</a>
        </div>
        <figure>
          <img src={img('1514432324607-a09d9b4aefdd', 1000)} alt="Secangkir kopi di meja kayu" />
          <figcaption>Kopi Aren<b>25rb</b></figcaption>
        </figure>
      </header>

      <div className="ribbon" aria-hidden="true">Diseduh segar ● Biji pilihan ● Rasa lokal ● Tempat nyaman ● Diseduh segar ● Biji pilihan</div>

      <section id="cerita" className="panel">
        <h2>Lebih dari kopi,<br />ini jeda harianmu</h2>
        <img src={img('1495474472287-4d71bcdd2085')} alt="Kopi yang sedang disajikan" />
        <p>Kopi Senja lahir dari ide sederhana: tempat di mana kopi enak dan obrolan baik bisa bertemu.</p>
      </section>

      <section id="menu" className="wrap">
        <h2>Teman setiap hari</h2>
        <div className="tabs">
          {['Semua', 'Kopi', 'Non-Kopi', 'Pastry'].map((c) => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <div className="grid">
          {shown.map(([, name, desc, price, id]) => (
            <article key={name}>
              <img src={img(id)} alt={name} />
              <h3>{name}</h3>
              <p>{desc}</p>
              <div className="row"><strong>Rp {price}</strong><a href={wa(`Halo, saya mau pesan ${name}.`)} target="_blank" rel="noreferrer">Pesan +</a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap gallery">
        <h2>Momen di Kopi Senja</h2>
        <div>
          {['1445116572660-236099ec97a0', '1501339847302-ac426a4a7cbb', '1511081692775-05d0f180a065'].map((id) => <img key={id} src={img(id)} alt="Suasana coffee shop" />)}
        </div>
      </section>

      <section id="lokasi" className="panel visit">
        <h2>Mampir, yuk</h2>
        <p>Pusat Kota Bangkinang, Kampar, Riau (alamat contoh)</p>
        <p>Senin–Jumat 08.00–22.00<br />Sabtu–Minggu 08.00–23.00</p>
        <a className="btn light" href={MAPS} target="_blank" rel="noreferrer">Buka peta</a>
        <a className="btn light" href={wa('Halo, saya mau reservasi meja.')} target="_blank" rel="noreferrer">Reservasi via WhatsApp</a>
      </section>

      <section id="faq" className="wrap faq">
        <h2>Sering ditanyakan</h2>
        {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>

      <footer>
        <div className="big">Kopi Senja</div>
        <a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram</a>
        <a href={wa('Halo Kopi Senja!')} target="_blank" rel="noreferrer">WhatsApp</a>
        <small>Website konsep (demo) oleh Syawalan Finanda, © 2026</small>
      </footer>
    </main>
  )
}
