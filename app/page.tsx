'use client';

import { FormEvent, useMemo, useState } from 'react';

type Language = 'en' | 'am';
type AppointmentStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

const copy = {
  en: {
    nav: ['Services', 'Beauty Match', 'Gallery', 'Offers', 'Dashboard'],
    heroTitle: 'Lomi Beauty Studio',
    heroSubtitle:
      'A premium Addis Ababa salon demo that helps clients choose a look, reserve a slot, and come back with loyalty rewards.',
    heroCta: 'Start Beauty Match',
    bookCta: 'Book now',
    open: 'Open today 8:30 AM - 8:00 PM',
    location: 'Bole Medhanialem, near Edna Mall',
    beautyMatch: 'Beauty Match',
    services: 'Popular services',
    booking: 'Fast booking',
    gallery: 'Before and after gallery',
    offers: 'Offers and loyalty',
    dashboard: 'Owner dashboard',
    dashboardHint: 'Demo controls for appointment status, revenue, customers, and salon activity.',
    contact: 'Local contact',
    result: 'Your recommended package',
  },
  am: {
    nav: ['አገልግሎቶች', 'Beauty Match', 'ጋለሪ', 'ቅናሾች', 'ዳሽቦርድ'],
    heroTitle: 'ሎሚ የውበት ስቱዲዮ',
    heroSubtitle:
      'በአዲስ አበባ ለሚገኝ ሳሎን የተዘጋጀ ሞባይል ተስማሚ ድህረ ገጽ። ደንበኞች ይመርጣሉ፣ ቀጠሮ ይይዛሉ፣ በቅናሽ ይመለሳሉ።',
    heroCta: 'Beauty Match ጀምር',
    bookCta: 'ቀጠሮ ያዝ',
    open: 'ዛሬ 8:30 ጠዋት - 8:00 ማታ ክፍት',
    location: 'ቦሌ መድሃኔዓለም፣ ኤድና ሞል አጠገብ',
    beautyMatch: 'Beauty Match',
    services: 'ተወዳጅ አገልግሎቶች',
    booking: 'ፈጣን ቀጠሮ',
    gallery: 'በፊት እና በኋላ ጋለሪ',
    offers: 'ቅናሽ እና ታማኝነት',
    dashboard: 'የባለቤት ዳሽቦርድ',
    dashboardHint: 'የቀጠሮ፣ ገቢ፣ ደንበኞች እና የሳሎን እንቅስቃሴ ሞክር መቆጣጠሪያ።',
    contact: 'የአካባቢ መገናኛ',
    result: 'የተመከረልዎ ፓኬጅ',
  },
};

const services = [
  {
    id: 'bridal',
    title: 'Bridal Glow Package',
    am: 'የሙሽራ ግሎው ፓኬጅ',
    price: 6800,
    duration: '4 hrs',
    tags: ['wedding', 'luxury', 'makeup'],
    includes: ['Makeup', 'Hair styling', 'Lashes', 'Henna touch'],
  },
  {
    id: 'graduation',
    title: 'Graduation Ready',
    am: 'የምረቃ ዝግጅት',
    price: 3200,
    duration: '2 hrs',
    tags: ['graduation', 'modern', 'hair'],
    includes: ['Soft glam', 'Hair styling', 'Photo touch-up'],
  },
  {
    id: 'natural',
    title: 'Natural Everyday Refresh',
    am: 'የቀን ተቀን ተፈጥሯዊ እንክብካቤ',
    price: 1800,
    duration: '75 min',
    tags: ['daily look', 'natural', 'skincare'],
    includes: ['Mini facial', 'Brow shaping', 'Hair care'],
  },
  {
    id: 'nails',
    title: 'Nails and Lashes Set',
    am: 'የጥፍር እና የሽፋሽፍት ስብስብ',
    price: 2400,
    duration: '90 min',
    tags: ['date', 'bold', 'nails'],
    includes: ['Gel nails', 'Lashes', 'Hand massage'],
  },
  {
    id: 'home',
    title: 'Home Service Glam Team',
    am: 'የቤት አገልግሎት ግላም ቡድን',
    price: 9000,
    duration: 'Half day',
    tags: ['wedding', 'holiday', 'home service'],
    includes: ['2 stylists', 'Group makeup', 'Travel kit'],
  },
];

const stylists = [
  { name: 'Mimi', specialty: 'Bridal makeup', rating: '4.9', next: '10:30 AM' },
  { name: 'Hana', specialty: 'Hair color and styling', rating: '4.8', next: '12:00 PM' },
  { name: 'Betty', specialty: 'Nails and lashes', rating: '4.9', next: '2:30 PM' },
];

const gallery = [
  {
    type: 'bridal',
    label: 'Bridal soft glam',
    image:
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80',
  },
  {
    type: 'hair',
    label: 'Protective styling',
    image:
      'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80',
  },
  {
    type: 'nails',
    label: 'Gel nails',
    image:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80',
  },
  {
    type: 'skincare',
    label: 'Glow facial',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
  },
];

const initialAppointments = [
  { name: 'Rahel T.', service: 'Graduation Ready', time: 'Today 12:00 PM', status: 'Confirmed' as AppointmentStatus },
  { name: 'Saron M.', service: 'Bridal Glow Package', time: 'Tomorrow 9:00 AM', status: 'Pending' as AppointmentStatus },
  { name: 'Liya D.', service: 'Nails and Lashes Set', time: 'Fri 3:30 PM', status: 'Pending' as AppointmentStatus },
];

const times = ['Today 10:30 AM', 'Today 12:00 PM', 'Today 2:30 PM', 'Tomorrow 9:00 AM'];

function formatEtb(value: number) {
  return `ETB ${value.toLocaleString('en-US')}`;
}

export default function Home() {
  const [language, setLanguage] = useState<Language>('en');
  const [occasion, setOccasion] = useState('wedding');
  const [style, setStyle] = useState('natural');
  const [budget, setBudget] = useState('5000');
  const [need, setNeed] = useState('makeup');
  const [visit, setVisit] = useState('salon');
  const [galleryFilter, setGalleryFilter] = useState('all');
  const [selectedService, setSelectedService] = useState('bridal');
  const [selectedTime, setSelectedTime] = useState(times[0]);
  const [payment, setPayment] = useState('deposit');
  const [appointments, setAppointments] = useState(initialAppointments);
  const [confirmation, setConfirmation] = useState('');
  const t = copy[language];

  const recommendation = useMemo(() => {
    const maxBudget = Number(budget);
    const scored = services
      .map((service) => {
        let score = 0;
        if (service.tags.includes(occasion)) score += 4;
        if (service.tags.includes(style)) score += 3;
        if (service.tags.includes(need)) score += 2;
        if (visit === 'home' && service.tags.includes('home service')) score += 5;
        if (service.price <= maxBudget) score += 2;
        return { ...service, score };
      })
      .sort((a, b) => b.score - a.score || a.price - b.price);

    return scored[0];
  }, [budget, need, occasion, style, visit]);

  const filteredGallery =
    galleryFilter === 'all' ? gallery : gallery.filter((item) => item.type === galleryFilter);

  function applyRecommendation() {
    setSelectedService(recommendation.id);
    setConfirmation(
      `${recommendation.title} selected. Choose a time and confirm your reservation below.`,
    );
  }

  function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const service = services.find((item) => item.id === selectedService) ?? services[0];
    const name = String(data.get('name') || 'Guest');
    const phone = String(data.get('phone') || '');
    setAppointments((current) => [
      { name, service: service.title, time: selectedTime, status: 'Pending' },
      ...current,
    ]);
    setConfirmation(
      `${name}, your ${service.title} booking is pending for ${selectedTime}. We will confirm by ${phone || 'phone'}.`,
    );
    event.currentTarget.reset();
  }

  function updateStatus(index: number, status: AppointmentStatus) {
    setAppointments((current) =>
      current.map((appointment, appointmentIndex) =>
        appointmentIndex === index ? { ...appointment, status } : appointment,
      ),
    );
  }

  return (
    <main className="min-h-screen bg-[#fbf7f2] text-[#221917]">
      <header className="sticky top-0 z-40 border-b border-[#eaded3] bg-[#fffaf4]/92 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label="Lomi Beauty Studio home">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#703b2f] text-sm font-bold text-white">
              LB
            </span>
            <span>
              <span className="block text-sm font-bold tracking-wide">Lomi Beauty</span>
              <span className="block text-xs text-[#84685d]">Addis Ababa salon demo</span>
            </span>
          </a>
          <nav className="hidden items-center gap-5 text-sm font-medium text-[#5f4b43] lg:flex">
            {t.nav.map((item, index) => (
              <a key={item} href={['#services', '#match', '#gallery', '#offers', '#dashboard'][index]}>
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              className="rounded-full border border-[#d7c3b4] px-3 py-2 text-xs font-bold text-[#4a342d]"
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
            >
              {language === 'en' ? 'አማ' : 'EN'}
            </button>
            <a className="primary-button hidden sm:inline-flex" href="#booking">
              {t.bookCta}
            </a>
          </div>
        </div>
      </header>

      <section id="home" className="hero-section">
        <div className="hero-overlay" />
        <div className="relative mx-auto grid min-h-[calc(100vh-68px)] max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div className="max-w-3xl text-white">
            <div className="mb-5 flex flex-wrap gap-2">
              <span className="hero-chip">{t.open}</span>
              <span className="hero-chip">{t.location}</span>
            </div>
            <h1 className="max-w-2xl text-5xl font-black leading-[0.96] tracking-normal sm:text-7xl">
              {t.heroTitle}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#fff5ea]">{t.heroSubtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="primary-button light" href="#match">
                {t.heroCta}
              </a>
              <a className="secondary-button light" href="#services">
                View prices
              </a>
            </div>
          </div>

          <aside className="glass-panel">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow text-[#f7d7c5]">Next available</p>
                <h2 className="mt-2 text-3xl font-black text-white">Today, 10:30 AM</h2>
              </div>
              <span className="rounded-full bg-[#eec9a1] px-3 py-1 text-xs font-black text-[#2c1d18]">
                15% deposit
              </span>
            </div>
            <div className="mt-6 grid gap-3">
              {stylists.map((stylist) => (
                <div key={stylist.name} className="slot-row">
                  <div>
                    <p className="font-bold text-white">{stylist.name}</p>
                    <p className="text-sm text-[#ead8cd]">{stylist.specialty}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-white">{stylist.next}</p>
                    <p className="text-xs text-[#ead8cd]">{stylist.rating} rating</p>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section id="services" className="content-band">
        <div className="section-heading">
          <p className="eyebrow">Clear ETB pricing</p>
          <h2>{t.services}</h2>
          <p>Packages are designed around weddings, graduation, workdays, holidays, and event visitors.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article key={service.id} className="service-card">
              <div>
                <p className="text-sm font-bold text-[#9d5140]">{language === 'am' ? service.am : service.title}</p>
                <h3>{formatEtb(service.price)}</h3>
                <p className="text-sm text-[#715c54]">{service.duration}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {service.includes.map((item) => (
                  <span key={item} className="mini-pill">
                    {item}
                  </span>
                ))}
              </div>
              <button
                className="secondary-button mt-5 w-full justify-center"
                type="button"
                onClick={() => {
                  setSelectedService(service.id);
                  document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Book this
              </button>
            </article>
          ))}
        </div>
      </section>

      <section id="match" className="content-band warm">
        <div className="section-heading">
          <p className="eyebrow">Signature feature</p>
          <h2>{t.beautyMatch}</h2>
          <p>Customers describe the occasion, budget, and style. The site recommends the best package automatically.</p>
        </div>
        <div className="match-layout">
          <div className="tool-panel">
            <label>
              Occasion
              <select value={occasion} onChange={(event) => setOccasion(event.target.value)}>
                <option value="wedding">Wedding</option>
                <option value="graduation">Graduation</option>
                <option value="daily look">Daily look</option>
                <option value="date">Date or dinner</option>
                <option value="holiday">Holiday</option>
              </select>
            </label>
            <label>
              Preferred style
              <select value={style} onChange={(event) => setStyle(event.target.value)}>
                <option value="natural">Natural</option>
                <option value="modern">Modern</option>
                <option value="bold">Bold</option>
                <option value="luxury">Luxury</option>
              </select>
            </label>
            <label>
              Budget range
              <select value={budget} onChange={(event) => setBudget(event.target.value)}>
                <option value="2500">Up to ETB 2,500</option>
                <option value="5000">Up to ETB 5,000</option>
                <option value="8000">Up to ETB 8,000</option>
                <option value="12000">Group or bridal budget</option>
              </select>
            </label>
            <label>
              Main need
              <select value={need} onChange={(event) => setNeed(event.target.value)}>
                <option value="makeup">Makeup</option>
                <option value="hair">Hair</option>
                <option value="nails">Nails</option>
                <option value="skincare">Skincare</option>
              </select>
            </label>
            <label>
              Location
              <select value={visit} onChange={(event) => setVisit(event.target.value)}>
                <option value="salon">Salon visit</option>
                <option value="home">Home service</option>
              </select>
            </label>
          </div>

          <article className="result-card">
            <p className="eyebrow">{t.result}</p>
            <h3>{language === 'am' ? recommendation.am : recommendation.title}</h3>
            <p className="price-line">
              {formatEtb(recommendation.price)} <span>{recommendation.duration}</span>
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {recommendation.includes.map((item) => (
                <span key={item} className="mini-pill dark">
                  {item}
                </span>
              ))}
            </div>
            <div className="aftercare">
              <p>
                Aftercare: drink water, avoid heavy steam for 12 hours, and keep the look fresh with our
                quick touch-up kit.
              </p>
              <p lang="am">እንክብካቤ፡ ብዙ ውሃ ይጠጡ፣ ለ12 ሰዓት ከከባድ እንፋሎት ይራቁ፣ የቀላል ማስተካከያ ኪት ይጠቀሙ።</p>
            </div>
            <button className="primary-button mt-6 w-full justify-center" type="button" onClick={applyRecommendation}>
              Use this recommendation
            </button>
          </article>
        </div>
      </section>

      <section id="booking" className="content-band">
        <div className="booking-shell">
          <div>
            <p className="eyebrow">No login required</p>
            <h2>{t.booking}</h2>
            <p className="mt-3 text-[#715c54]">
              Customers can reserve in under a minute, pay later, pay a deposit, or ask the salon to confirm by phone.
            </p>
            <div className="contact-grid">
              <a href="tel:+251911000000">Call</a>
              <a href="https://wa.me/251911000000">WhatsApp</a>
              <a href="https://t.me/lomibeauty">Telegram</a>
              <a href="https://maps.google.com/?q=Bole+Medhanialem+Addis+Ababa">Map</a>
            </div>
          </div>
          <form className="booking-form" onSubmit={submitBooking}>
            <label>
              Full name
              <input name="name" placeholder="Your name" required />
            </label>
            <label>
              Phone number
              <input name="phone" placeholder="+251 9..." inputMode="tel" required />
            </label>
            <label>
              Service
              <select value={selectedService} onChange={(event) => setSelectedService(event.target.value)}>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.title} - {formatEtb(service.price)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Time
              <select value={selectedTime} onChange={(event) => setSelectedTime(event.target.value)}>
                {times.map((time) => (
                  <option key={time}>{time}</option>
                ))}
              </select>
            </label>
            <fieldset>
              <legend>Payment choice</legend>
              {['deposit', 'salon', 'phone'].map((option) => (
                <label key={option} className="radio-line">
                  <input
                    checked={payment === option}
                    name="payment"
                    onChange={() => setPayment(option)}
                    type="radio"
                  />
                  {option === 'deposit' ? 'Pay deposit demo' : option === 'salon' ? 'Pay at salon' : 'Confirm by phone'}
                </label>
              ))}
            </fieldset>
            <button className="primary-button justify-center" type="submit">
              Confirm booking
            </button>
            {confirmation ? <p className="confirmation">{confirmation}</p> : null}
          </form>
        </div>
      </section>

      <section id="gallery" className="content-band warm">
        <div className="section-heading">
          <p className="eyebrow">Real-style proof</p>
          <h2>{t.gallery}</h2>
          <p>Filterable inspiration helps customers trust the salon before they book.</p>
        </div>
        <div className="filter-row">
          {['all', 'bridal', 'hair', 'nails', 'skincare'].map((filter) => (
            <button
              key={filter}
              className={galleryFilter === filter ? 'filter active' : 'filter'}
              type="button"
              onClick={() => setGalleryFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="gallery-grid">
          {filteredGallery.map((item) => (
            <figure key={item.label}>
              <div
                aria-label={item.label}
                className="gallery-image"
                role="img"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <figcaption>{item.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="offers" className="content-band">
        <div className="section-heading">
          <p className="eyebrow">Retention engine</p>
          <h2>{t.offers}</h2>
          <p>Built-in reasons to return and share the salon with friends.</p>
        </div>
        <div className="offer-grid">
          {[
            ['Referral Code', 'Give a friend 10% off and earn 150 loyalty points.'],
            ['Birthday Glow', 'Free brow shaping during birthday week.'],
            ['Holiday Queue', 'Join a waitlist for busy Ethiopian holiday weeks.'],
            ['Group Glam', 'Bride, graduation, and family packages with home service.'],
          ].map(([title, body]) => (
            <article key={title} className="offer-card">
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="dashboard" className="content-band dashboard-band">
        <div className="section-heading">
          <p className="eyebrow">Salon owner tools</p>
          <h2>{t.dashboard}</h2>
          <p>{t.dashboardHint}</p>
        </div>
        <div className="metrics-grid">
          <div>
            <span>Today bookings</span>
            <strong>{appointments.length}</strong>
          </div>
          <div>
            <span>Estimated revenue</span>
            <strong>ETB 42,800</strong>
          </div>
          <div>
            <span>Loyalty members</span>
            <strong>318</strong>
          </div>
          <div>
            <span>Top package</span>
            <strong>Graduation</strong>
          </div>
        </div>
        <div className="appointment-list">
          {appointments.map((appointment, index) => (
            <article key={`${appointment.name}-${appointment.time}`} className="appointment-row">
              <div>
                <h3>{appointment.name}</h3>
                <p>
                  {appointment.service} · {appointment.time}
                </p>
              </div>
              <select
                aria-label={`Status for ${appointment.name}`}
                value={appointment.status}
                onChange={(event) => updateStatus(index, event.target.value as AppointmentStatus)}
              >
                <option>Pending</option>
                <option>Confirmed</option>
                <option>Completed</option>
                <option>Cancelled</option>
              </select>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
