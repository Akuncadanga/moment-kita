import AdminPage from './AdminPage'
import { useEffect, useState } from 'react'
import './App.css'

const templates = [
  {
    id: 1,
    name: 'Eternal Love',
    category: 'Elegant Wedding',
    price: 'Rp99.000',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
    description: 'Desain elegan dengan nuansa romantis dan klasik.',
  },
  {
    id: 2,
    name: 'Golden Hour',
    category: 'Luxury Wedding',
    price: 'Rp129.000',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85',
    description: 'Tampilan mewah dengan sentuhan warna keemasan.',
  },
  {
    id: 3,
    name: 'The Memories',
    category: 'Minimalist Wedding',
    price: 'Rp79.000',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=85',
    description: 'Sederhana, hangat, dan penuh kenangan.',
  },
]

const KEY = 'moment-kita-invitations'

function getInvitation() {
  const params = new URLSearchParams(window.location.search)
  const id = params.get('invite')

  try {
    const items = JSON.parse(localStorage.getItem(KEY) || '[]')
    return items.find(item => item.id === id) || null
  } catch {
    return null
  }
}

function formatDate(date) {
  if (!date) return ''
  return new Date(`${date}T00:00:00`).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}


function getGuestName() {
  const params = new URLSearchParams(window.location.search)
  return params.get('to') || 'Tamu Undangan'
}

function Countdown({ dateISO }) {
  const [timeLeft, setTimeLeft] = useState({})

  useEffect(() => {
    const calculate = () => {
      const difference = new Date(dateISO).getTime() - Date.now()

      if (difference <= 0) {
        setTimeLeft(null)
        return
      }

      setTimeLeft({
        hari: Math.floor(difference / (1000 * 60 * 60 * 24)),
        jam: Math.floor((difference / (1000 * 60 * 60)) % 24),
        menit: Math.floor((difference / (1000 * 60)) % 60),
        detik: Math.floor((difference / 1000) % 60),
      })
    }

    calculate()
    const timer = setInterval(calculate, 1000)

    return () => clearInterval(timer)
  }, [])

  if (timeLeft === null) return <p className="countdown-finished">Acara sedang berlangsung atau telah selesai.</p>

  return (
    <div className="countdown">
      {Object.entries(timeLeft).map(([label, value]) => (
        <div className="countdown-item" key={label}>
          <strong>{String(value ?? 0).padStart(2, '0')}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}

function InvitationPage() {
  const invitation = getInvitation()
  const [opened, setOpened] = useState(false)
  const [rsvp, setRsvp] = useState('')
  const [guestCount, setGuestCount] = useState('1')
  const [guestMessage, setGuestMessage] = useState('')

  if (!invitation) {
    return <h2 style={{textAlign:'center', padding:50}}>Undangan tidak ditemukan.</h2>
  }

  const dateFormatted = formatDate(invitation.date)
  const guestName = getGuestName()

  const sendRSVP = (e) => {
    e.preventDefault()

    const message = `Assalamu'alaikum, saya ingin mengirim konfirmasi kehadiran.

Nama: ${guestName}
Konfirmasi: ${rsvp}
Jumlah tamu: ${guestCount}
Ucapan: ${guestMessage || '-'}

Terima kasih.`

    window.open(
      `https://wa.me/6285296875149?text=${encodeURIComponent(message)}`,
      '_blank'
    )
  }

  if (!opened) {
    return (
      <main className="invitation-cover">
        <div className="cover-shade"></div>
        <div className="cover-content">
          <p className="cover-label">THE WEDDING OF</p>
          <h1>{invitation.groom} <span>&</span> {invitation.bride}</h1>
          <div className="cover-line"></div>
          <p className="cover-date">{dateFormatted}.</p>

          <div className="guest-box">
            <span>Kepada Yth.</span>
            <strong>{guestName}</strong>
          </div>

          <button className="gold-button" onClick={() => setOpened(true)}>
            Buka Undangan <span>↓</span>
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="invitation-page">
      <section className="invite-hero">
        <div className="invite-hero-overlay"></div>
        <div className="invite-hero-content">
          <p className="cover-label">THE WEDDING OF</p>
          <h1>{invitation.groom} <span>&</span> {invitation.bride}</h1>
          <p>{dateFormatted}.</p>
          <div className="cover-line"></div>
          <span className="guest-greeting">Kepada Yth. {guestName}</span>
        </div>
      </section>

      <section className="invite-section">
        <p className="invite-kicker">ASSALAMU'ALAIKUM WARAHMATULLAHI WABARAKATUH</p>
        <h2>Dengan memohon rahmat dan ridha Allah SWT</h2>
        <p className="invite-paragraph">
          Dengan penuh rasa syukur, kami bermaksud mengundang
          Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu
          pada pernikahan kami.
        </p>

        <div className="bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
      </section>

      <section className="couple-section">
        <p className="invite-kicker">THE BRIDE & GROOM</p>
        <h2>Kedua Mempelai</h2>

        <div className="couple-grid">
          <div className="couple-card">
            <div className="couple-photo groom-photo"></div>
            <h3>{invitation.groom}</h3>
            <p>Putra dari</p>
            <span>{invitation.groomParents}</span>
          </div>

          <div className="couple-and">&</div>

          <div className="couple-card">
            <div className="couple-photo bride-photo"></div>
            <h3>{invitation.bride}</h3>
            <p>Putri dari</p>
            <span>{invitation.brideParents}</span>
          </div>
        </div>
      </section>

      <section className="countdown-section">
        <p className="invite-kicker">SAVE THE DATE</p>
        <h2>Menuju Hari Bahagia</h2>
        <Countdown dateISO={invitation.dateISO} />
        <p className="countdown-date">{dateFormatted}.</p>
      </section>

      <section className="event-section">
        <p className="invite-kicker">WEDDING CEREMONY</p>
        <h2>Rangkaian Acara</h2>

        <div className="event-card">
          <h3>Akad Nikah</h3>
          <p className="event-date">{dateFormatted}.</p>
          <p>{invitation.akadTime}</p>
        </div>

        <div className="event-card">
          <h3>Resepsi</h3>
          <p className="event-date">{dateFormatted}.</p>
          <p>{invitation.receptionTime}</p>
        </div>

        <div className="location-card">
          <span className="location-icon">⌖</span>
          <h3>{invitation.venue}</h3>
          <p>{invitation.address}</p>
          <a href={invitation.maps} target="_blank" rel="noreferrer" className="gold-button">
            Buka Google Maps ↗
          </a>
        </div>
      </section>

      <section className="rsvp-section">
        <p className="invite-kicker">KONFIRMASI KEHADIRAN</p>
        <h2>RSVP & Ucapan</h2>
        <p className="invite-paragraph">
          Merupakan suatu kehormatan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir.
        </p>

        <form className="rsvp-form" onSubmit={sendRSVP}>
          <label>Nama tamu</label>
          <input value={guestName} readOnly />

          <label>Konfirmasi kehadiran</label>
          <select value={rsvp} onChange={(e) => setRsvp(e.target.value)} required>
            <option value="">Pilih konfirmasi</option>
            <option value="Hadir">Insya Allah hadir</option>
            <option value="Tidak hadir">Mohon maaf, tidak dapat hadir</option>
          </select>

          <label>Jumlah tamu</label>
          <select value={guestCount} onChange={(e) => setGuestCount(e.target.value)}>
            <option value="1">1 orang</option>
            <option value="2">2 orang</option>
            <option value="3">3 orang</option>
            <option value="4">4 orang</option>
          </select>

          <label>Ucapan dan doa</label>
          <textarea
            value={guestMessage}
            onChange={(e) => setGuestMessage(e.target.value)}
            placeholder="Tuliskan ucapan dan doa..."
            rows="4"
          />

          <button className="gold-button" type="submit">
            Kirim Konfirmasi via WhatsApp ↗
          </button>
        </form>
      </section>

      <section className="closing invite-closing">
        <p className="section-label">THANK YOU</p>
        <h2>
          Merupakan kebahagiaan bagi kami
          <br />
          <em>atas doa dan kehadiran Anda.</em>
        </h2>
        <p>Wassalamu'alaikum Warahmatullahi Wabarakatuh</p>
        <h3>{invitation.groom} & {invitation.bride}</h3>
      </section>

      <footer className="invite-footer">
        <strong>MOMENT KITA.</strong>
        <span>Digital Invitation</span>
      </footer>
    </main>
  )
}

function CatalogPage() {
  const [selected, setSelected] = useState(null)

  const sendOrder = (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)

    const message = `Halo MOMENT KITA, saya ingin memesan undangan digital.

Template: ${selected.name}
Nama mempelai: ${form.get('nama')}
Tanggal acara: ${form.get('tanggal')}
Lokasi acara: ${form.get('lokasi')}
Nomor WhatsApp: ${form.get('wa')}

Mohon informasi selanjutnya. Terima kasih.`

    window.open(
      `https://wa.me/6285296875149?text=${encodeURIComponent(message)}`,
      '_blank'
    )
  }

  const openInvitation = () => {
    window.location.href = `${window.location.pathname}?invite=1&to=Tamu+Undangan`
  }

  return (
    <div className="website">
      <nav className="navbar">
        <a href="#" className="brand">MOMENT<span>KITA.</span></a>
        <div className="nav-links">
          <a href="#beranda">Beranda</a>
          <a href="#tentang">Tentang</a>
          <a href="#katalog">Katalog</a>
        </div>
        <a href="#katalog" className="nav-button">Pilih Undangan</a>
      </nav>

      <section className="hero" id="beranda">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <p className="eyebrow">YOUR SPECIAL MOMENT STARTS HERE</p>
          <h1>Setiap Momen,<br /><em>Punya Cerita.</em></h1>
          <p className="hero-description">
            Abadikan hari istimewa dalam undangan digital yang
            elegan, personal, dan penuh makna.
          </p>
          <a href="#katalog" className="gold-button">Temukan Undanganmu ↗</a>
        </div>
        <div className="hero-bottom">
          <span>DIGITAL INVITATION</span>
          <span>EST. 2026</span>
        </div>
      </section>

      <section className="intro" id="tentang">
        <p className="section-label">THE ART OF INVITATION</p>
        <h2>Lebih dari sekadar undangan,<br />ini adalah <em>awal sebuah cerita.</em></h2>
        <p className="intro-description">
          MOMENT KITA menghadirkan undangan digital dengan desain
          istimewa untuk momen yang tak terlupakan.
        </p>
        <div className="intro-line"></div>
      </section>

      <section className="catalog" id="katalog">
        <div className="catalog-heading">
          <div>
            <p className="section-label">OUR COLLECTION</p>
            <h2>Koleksi Undangan</h2>
          </div>
          <p className="catalog-subtitle">Temukan desain yang paling menggambarkan cerita cintamu.</p>
        </div>

        <div className="template-grid">
          {templates.map((item) => (
            <article className="template-card" key={item.id}>
              <div className="template-image">
                <img src={item.image} alt={item.name} />
                <span className="image-tag">WEDDING COLLECTION</span>
              </div>
              <div className="template-info">
                <div>
                  <p className="template-category">{item.category}</p>
                  <h3>{item.name}</h3>
                </div>
                <p className="template-price">{item.price}</p>
              </div>
              <p className="template-description">{item.description}</p>
              <button className="outline-button" onClick={() => setSelected(item)}>
                Lihat Demo ↗
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="closing">
        <p className="section-label">MAKE IT MEMORABLE</p>
        <h2>Ceritakan momenmu.<br /><em>Biar kami yang mengabadikannya.</em></h2>
        <a href="#katalog" className="gold-button">Mulai Sekarang ↗</a>
      </section>

      <footer className="footer">
        <a href="#" className="brand">MOMENT<span>KITA.</span></a>
        <p>Every moment deserves to be remembered.</p>
        <small>© 2026 MOMENT KITA. All rights reserved.</small>
      </footer>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>×</button>
            <div className="modal-image"><img src={selected.image} alt={selected.name} /></div>
            <div className="modal-content">
              <p className="section-label">TEMPLATE PREVIEW</p>
              <h2>{selected.name}</h2>
              <p className="modal-description">{selected.description}</p>
              <div className="demo-invitation">
                <p className="demo-small">THE WEDDING OF</p>
                <h3>Aditya <span>&</span> Anindya</h3>
                <p>20 December 2026</p>
                <div className="demo-divider"></div>
                <p className="demo-quote">"Two souls, one beautiful journey."</p>
              </div>
              <button className="gold-button full-button" onClick={openInvitation}>
                Lihat Contoh Undangan Lengkap ↗
              </button>
              <div className="modal-price">
                <span>Harga template</span>
                <strong>{selected.price}</strong>
              </div>
              <form className="order-form" onSubmit={sendOrder}>
                <h3>Pesan Undangan</h3>
                <p>Isi detail acara untuk memulai pemesanan.</p>
                <label>Nama kedua mempelai</label>
                <input name="nama" placeholder="Contoh: Aditya & Anindya" required />
                <label>Tanggal acara</label>
                <input name="tanggal" type="date" required />
                <label>Lokasi acara</label>
                <input name="lokasi" placeholder="Nama gedung atau alamat acara" required />
                <label>Nomor WhatsApp kamu</label>
                <input name="wa" type="tel" placeholder="Contoh: 08123456789" required />
                <button type="submit" className="gold-button order-submit">
                  Kirim Pesanan via WhatsApp ↗
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function App() {
  const params = new URLSearchParams(window.location.search)

  if (params.get('admin') === '1') {
    return <AdminPage />
  }

  if (params.has('invite')) {
    return <InvitationPage />
  }

  return <CatalogPage />
}

export default App
