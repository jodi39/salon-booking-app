'use client';

import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type Language = 'en' | 'am';
type AppointmentStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
type ArStatus = 'idle' | 'loading' | 'running' | 'no-face' | 'denied' | 'unsupported' | 'error';
export type PageKey = 'home' | 'try-on' | 'services' | 'beauty-match' | 'booking' | 'gallery' | 'offers' | 'dashboard';

type ArPreset = {
  id: string;
  label: string;
  serviceId: string;
  lip: string;
  blush: string;
  liner: number;
  hair: string;
};

type Service = {
  id: string;
  title: string;
  am: string;
  price: number;
  duration: string;
  tags: string[];
  includes: string[];
};

type FaceLandmarkerResult = {
  faceLandmarks?: Array<Array<{ x: number; y: number; z?: number }>>;
};

type FaceLandmarkerInstance = {
  detectForVideo: (video: HTMLVideoElement, timestampMs: number) => FaceLandmarkerResult;
};

const copy = {
  en: {
    nav: ['Home', 'Try-On', 'Services', 'Beauty Match', 'Booking', 'Gallery', 'Offers', 'Dashboard'],
    heroTitle: 'Lomi Beauty Studio',
    heroSubtitle:
      'A premium Addis Ababa beauty concierge where clients try a look live, get matched to the right package, and book with confidence.',
    heroCta: 'Try live camera',
    bookCta: 'Book now',
    open: 'Open today 8:30 AM - 8:00 PM',
    location: 'Bole Medhanialem, near Edna Mall',
    tryOn: 'Live Camera Try-On',
    tryOnText: 'Preview lipstick, blush, liner, and hairstyle frames on your own face before booking.',
    beautyMatch: 'Beauty Match',
    services: 'Signature services',
    booking: 'Reserve in under a minute',
    gallery: 'Transformation gallery',
    offers: 'Offers and loyalty',
    dashboard: 'Owner dashboard',
    dashboardHint: 'A simple view of appointments, customers, revenue, and salon activity.',
    result: 'Recommended for you',
  },
  am: {
    nav: ['Home', 'Try-On', 'አገልግሎቶች', 'Beauty Match', 'ቀጠሮ', 'ጋለሪ', 'ቅናሾች', 'ዳሽቦርድ'],
    heroTitle: 'ሎሚ የውበት ስቱዲዮ',
    heroSubtitle:
      'በአዲስ አበባ ደንበኞች መልካቸውን በቀጥታ ሞክረው፣ ተስማሚ ፓኬጅ አግኝተው፣ በእምነት ቀጠሮ የሚይዙበት ፕሪሚየም የውበት አገልግሎት።',
    heroCta: 'በካሜራ ሞክር',
    bookCta: 'ቀጠሮ ያዝ',
    open: 'ዛሬ 8:30 ጠዋት - 8:00 ማታ ክፍት',
    location: 'ቦሌ መድሃኔዓለም፣ ኤድና ሞል አጠገብ',
    tryOn: 'የቀጥታ ካሜራ Try-On',
    tryOnText: 'ከቀጠሮ በፊት lipstick፣ blush፣ liner እና hairstyle በፊትዎ ላይ ይመልከቱ።',
    beautyMatch: 'Beauty Match',
    services: 'ዋና አገልግሎቶች',
    booking: 'በአንድ ደቂቃ ውስጥ ቀጠሮ ያዝ',
    gallery: 'የውበት ለውጥ ጋለሪ',
    offers: 'ቅናሽ እና ታማኝነት',
    dashboard: 'የባለቤት ዳሽቦርድ',
    dashboardHint: 'የቀጠሮ፣ ደንበኞች፣ ገቢ እና የሳሎን እንቅስቃሴ ቀላል እይታ።',
    result: 'ለእርስዎ የተመከረ',
  },
};

const services: Service[] = [
  {
    id: 'bridal',
    title: 'Bridal Glow Package',
    am: 'የሙሽራ ግሎው ፓኬጅ',
    price: 6800,
    duration: '4 hrs',
    tags: ['wedding', 'luxury', 'makeup', 'bridal'],
    includes: ['Makeup', 'Hair styling', 'Lashes', 'Henna touch'],
  },
  {
    id: 'graduation',
    title: 'Graduation Ready',
    am: 'የምረቃ ዝግጅት',
    price: 3200,
    duration: '2 hrs',
    tags: ['graduation', 'modern', 'hair', 'makeup'],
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
    tags: ['wedding', 'holiday', 'home service', 'bridal'],
    includes: ['2 stylists', 'Group makeup', 'Travel kit'],
  },
];

const arPresets: ArPreset[] = [
  { id: 'natural', label: 'Natural Glow', serviceId: 'natural', lip: '#c95f84', blush: '#f2a3b8', liner: 0.35, hair: 'soft layers' },
  { id: 'soft', label: 'Soft Glam', serviceId: 'graduation', lip: '#b74372', blush: '#e98fae', liner: 0.58, hair: 'loose curls' },
  { id: 'bridal', label: 'Bridal Glam', serviceId: 'bridal', lip: '#a83262', blush: '#f0a9bb', liner: 0.72, hair: 'bridal bun' },
  { id: 'graduation', label: 'Graduation Glam', serviceId: 'graduation', lip: '#d14f8b', blush: '#efa0c3', liner: 0.5, hair: 'sleek straight' },
  { id: 'bold', label: 'Bold Evening', serviceId: 'nails', lip: '#8b1e4f', blush: '#db6f9d', liner: 0.95, hair: 'short chic' },
];

const stylists = [
  { name: 'Mimi', specialty: 'Bridal makeup', rating: '4.9', next: '10:30 AM' },
  { name: 'Hana', specialty: 'Hair color and styling', rating: '4.8', next: '12:00 PM' },
  { name: 'Betty', specialty: 'Nails and lashes', rating: '4.9', next: '2:30 PM' },
];

const gallery = [
  { type: 'bridal', label: 'Bridal soft glam', image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80' },
  { type: 'hair', label: 'Protective styling', image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80' },
  { type: 'nails', label: 'Gel nails', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80' },
  { type: 'skincare', label: 'Glow facial', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80' },
];

const initialAppointments = [
  { name: 'Rahel T.', service: 'Graduation Ready', time: 'Today 12:00 PM', status: 'Confirmed' as AppointmentStatus },
  { name: 'Saron M.', service: 'Bridal Glow Package', time: 'Tomorrow 9:00 AM', status: 'Pending' as AppointmentStatus },
  { name: 'Liya D.', service: 'Nails and Lashes Set', time: 'Fri 3:30 PM', status: 'Pending' as AppointmentStatus },
];

const times = ['Today 10:30 AM', 'Today 12:00 PM', 'Today 2:30 PM', 'Tomorrow 9:00 AM'];
const navPages: PageKey[] = ['home', 'try-on', 'services', 'beauty-match', 'booking', 'gallery', 'offers', 'dashboard'];
const routeByPage: Record<PageKey, string> = {
  home: '/',
  'try-on': '/try-on',
  services: '/services',
  'beauty-match': '/beauty-match',
  booking: '/booking',
  gallery: '/gallery',
  offers: '/offers',
  dashboard: '/dashboard',
};
const globalSalonFeatures = [
  ['Live try-on', 'Customers preview lipstick, blush, liner, and hairstyle direction before they reserve.'],
  ['Beauty Match', 'A guided quiz turns occasion, budget, time, and style into a recommended package.'],
  ['Instant booking', 'Clients choose service, stylist, slot, and confirmation path without creating an account.'],
  ['Memberships', 'Monthly refresh perks, birthday offers, and loyalty points keep customers coming back.'],
  ['Gift cards', 'Sell beauty moments for bridal parties, holidays, graduations, and birthdays.'],
  ['Events and groups', 'Home-service requests support weddings, graduations, holidays, and family glam days.'],
  ['Local trust', 'Landmark directions, WhatsApp, Telegram, phone, and ETB pricing fit Addis Ababa behavior.'],
  ['Owner growth view', 'Appointments, revenue, loyalty, and package demand help the salon act quickly.'],
];
const ownerInsights = [
  ['Conversion path', 'AR try-on -> Beauty Match -> Booking'],
  ['Gift sales', 'ETB 18,600 this week'],
  ['Upcoming groups', '3 bridal/event requests'],
  ['Referral lift', '42 customers invited friends'],
];
const lookCodeNumbers: Record<string, string> = {
  natural: '21',
  soft: '34',
  bridal: '48',
  graduation: '55',
  bold: '67',
};
const lipRing = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146];
const leftEye = [33, 246, 161, 160, 159, 158, 157, 173, 133];
const rightEye = [263, 466, 388, 387, 386, 385, 384, 398, 362];

function formatEtb(value: number) {
  return `ETB ${value.toLocaleString('en-US')}`;
}

function hexToRgba(hex: string, alpha: number) {
  const value = hex.replace('#', '');
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function point(landmarks: Array<{ x: number; y: number }>, index: number, width: number, height: number) {
  return {
    x: landmarks[index].x * width,
    y: landmarks[index].y * height,
  };
}

function getInitialService() {
  if (typeof window === 'undefined') return 'bridal';
  const params = new URLSearchParams(window.location.search);
  const savedService = params.get('service') ?? window.localStorage.getItem('lomiSelectedService');
  return savedService && services.some((service) => service.id === savedService) ? savedService : 'bridal';
}

function getInitialLookCode() {
  if (typeof window === 'undefined') return 'LOMI-NATURAL-01';
  const params = new URLSearchParams(window.location.search);
  return params.get('look') ?? window.localStorage.getItem('lomiLookCode') ?? 'LOMI-NATURAL-01';
}

export default function SalonApp({ page = 'home' }: { page?: PageKey }) {
  const router = useRouter();
  const [language, setLanguage] = useState<Language>('en');
  const [occasion, setOccasion] = useState('wedding');
  const [style, setStyle] = useState('natural');
  const [budget, setBudget] = useState('5000');
  const [need, setNeed] = useState('makeup');
  const [visit, setVisit] = useState('salon');
  const [galleryFilter, setGalleryFilter] = useState('all');
  const [selectedService, setSelectedService] = useState(getInitialService);
  const [selectedTime, setSelectedTime] = useState(times[0]);
  const [payment, setPayment] = useState('deposit');
  const [appointments, setAppointments] = useState(initialAppointments);
  const [confirmation, setConfirmation] = useState('');
  const [arStatus, setArStatus] = useState<ArStatus>('idle');
  const [arMessage, setArMessage] = useState('Camera is off. Start when you are ready.');
  const [activePresetId, setActivePresetId] = useState(arPresets[0].id);
  const [lipColor, setLipColor] = useState(arPresets[0].lip);
  const [blushColor, setBlushColor] = useState(arPresets[0].blush);
  const [linerLevel, setLinerLevel] = useState(arPresets[0].liner);
  const [hairStyle, setHairStyle] = useState(arPresets[0].hair);
  const [overlayStrength, setOverlayStrength] = useState(72);
  const [lookCode, setLookCode] = useState(getInitialLookCode);
  const [faceCount, setFaceCount] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const landmarkerRef = useRef<FaceLandmarkerInstance | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationRef = useRef<number | null>(null);
  const t = copy[language];

  const activePreset = arPresets.find((preset) => preset.id === activePresetId) ?? arPresets[0];

  const recommendation = useMemo(() => {
    const maxBudget = Number(budget);
    return services
      .map((service) => {
        let score = 0;
        if (service.id === activePreset.serviceId) score += 5;
        if (service.tags.includes(occasion)) score += 4;
        if (service.tags.includes(style)) score += 3;
        if (service.tags.includes(need)) score += 2;
        if (visit === 'home' && service.tags.includes('home service')) score += 5;
        if (service.price <= maxBudget) score += 2;
        return { ...service, score };
      })
      .sort((a, b) => b.score - a.score || a.price - b.price)[0];
  }, [activePreset.serviceId, budget, need, occasion, style, visit]);

  const filteredGallery =
    galleryFilter === 'all' ? gallery : gallery.filter((item) => item.type === galleryFilter);

  useEffect(() => {
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  function choosePreset(preset: ArPreset) {
    setActivePresetId(preset.id);
    setLipColor(preset.lip);
    setBlushColor(preset.blush);
    setLinerLevel(preset.liner);
    setHairStyle(preset.hair);
    setSelectedService(preset.serviceId);
    setLookCode(`LOMI-${preset.id.toUpperCase()}-${lookCodeNumbers[preset.id]}`);
  }

  async function startTryOn() {
    if (!navigator.mediaDevices?.getUserMedia) {
      setArStatus('unsupported');
      setArMessage('This browser does not support secure camera access. Try mobile Chrome, Edge, or Safari on HTTPS.');
      return;
    }

    try {
      setArStatus('loading');
      setArMessage('Preparing private live try-on. Your camera stays on this device.');

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 720 },
        },
      });

      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) return;
      video.srcObject = stream;
      await video.play();

      const { FaceLandmarker, FilesetResolver } = await import('@mediapipe/tasks-vision');
      const vision = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm',
      );
      landmarkerRef.current = await FaceLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/latest/face_landmarker.task',
          delegate: 'GPU',
        },
        numFaces: 1,
        runningMode: 'VIDEO',
      });

      setArStatus('running');
      setArMessage('Tracking your face live. Try a preset or adjust the look.');
      renderTryOn(0);
    } catch (error) {
      const message = error instanceof DOMException && error.name === 'NotAllowedError'
        ? 'Camera permission was denied. Allow camera access in the browser to use live try-on.'
        : 'The camera try-on could not start. Please refresh or try another browser.';
      setArStatus(error instanceof DOMException && error.name === 'NotAllowedError' ? 'denied' : 'error');
      setArMessage(message);
    }
  }

  function stopTryOn() {
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    animationRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (canvas && context) context.clearRect(0, 0, canvas.width, canvas.height);
    setArStatus('idle');
    setFaceCount(0);
    setArMessage('Camera is off. Start when you are ready.');
  }

  function renderTryOn(timestampMs: number) {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const landmarker = landmarkerRef.current;

    if (!video || !canvas || !landmarker || video.readyState < 2) {
      animationRef.current = requestAnimationFrame(renderTryOn);
      return;
    }

    const width = video.videoWidth || 640;
    const height = video.videoHeight || 720;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const context = canvas.getContext('2d');
    if (!context) return;
    context.clearRect(0, 0, width, height);

    const result = landmarker.detectForVideo(video, timestampMs);
    const landmarks = result.faceLandmarks?.[0] as Array<{ x: number; y: number }> | undefined;

    if (!landmarks) {
      setFaceCount(0);
      setArStatus('no-face');
      setArMessage('No face detected. Face the camera with good light.');
      animationRef.current = requestAnimationFrame(renderTryOn);
      return;
    }

    setFaceCount(1);
    setArStatus('running');
    drawBeautyOverlay(context, landmarks, width, height);
    animationRef.current = requestAnimationFrame(renderTryOn);
  }

  function drawBeautyOverlay(
    context: CanvasRenderingContext2D,
    landmarks: Array<{ x: number; y: number }>,
    width: number,
    height: number,
  ) {
    const strength = overlayStrength / 100;
    context.save();
    context.globalCompositeOperation = 'source-over';

    const leftCheek = point(landmarks, 205, width, height);
    const rightCheek = point(landmarks, 425, width, height);
    const forehead = point(landmarks, 10, width, height);
    const chin = point(landmarks, 152, width, height);
    const leftJaw = point(landmarks, 234, width, height);
    const rightJaw = point(landmarks, 454, width, height);
    const faceWidth = Math.max(120, rightJaw.x - leftJaw.x);
    const faceHeight = Math.max(180, chin.y - forehead.y);

    context.fillStyle = hexToRgba(blushColor, 0.26 * strength);
    [leftCheek, rightCheek].forEach((cheek) => {
      const gradient = context.createRadialGradient(cheek.x, cheek.y, 4, cheek.x, cheek.y, faceWidth * 0.18);
      gradient.addColorStop(0, hexToRgba(blushColor, 0.35 * strength));
      gradient.addColorStop(1, hexToRgba(blushColor, 0));
      context.fillStyle = gradient;
      context.beginPath();
      context.ellipse(cheek.x, cheek.y, faceWidth * 0.2, faceWidth * 0.12, -0.18, 0, Math.PI * 2);
      context.fill();
    });

    context.fillStyle = hexToRgba(lipColor, 0.45 * strength);
    context.beginPath();
    lipRing.forEach((index, ringIndex) => {
      const lipPoint = point(landmarks, index, width, height);
      if (ringIndex === 0) context.moveTo(lipPoint.x, lipPoint.y);
      else context.lineTo(lipPoint.x, lipPoint.y);
    });
    context.closePath();
    context.fill();

    context.strokeStyle = hexToRgba('#28131e', Math.min(0.9, linerLevel) * strength);
    context.lineWidth = Math.max(2, faceWidth * 0.012);
    context.lineCap = 'round';
    [leftEye, rightEye].forEach((eye) => {
      context.beginPath();
      eye.forEach((index, eyeIndex) => {
        const eyePoint = point(landmarks, index, width, height);
        if (eyeIndex === 0) context.moveTo(eyePoint.x, eyePoint.y);
        else context.lineTo(eyePoint.x, eyePoint.y);
      });
      context.stroke();
    });

    context.strokeStyle = hexToRgba('#3a1728', 0.45 * strength);
    context.fillStyle = hexToRgba('#3a1728', 0.16 * strength);
    context.lineWidth = Math.max(12, faceWidth * 0.07);
    context.lineCap = 'round';
    context.beginPath();
    if (hairStyle === 'bridal bun') {
      context.ellipse((leftJaw.x + rightJaw.x) / 2, forehead.y - faceHeight * 0.12, faceWidth * 0.58, faceHeight * 0.3, 0, Math.PI, Math.PI * 2);
      context.stroke();
      context.beginPath();
      context.arc((leftJaw.x + rightJaw.x) / 2, forehead.y - faceHeight * 0.28, faceWidth * 0.17, 0, Math.PI * 2);
      context.fill();
    } else if (hairStyle === 'short chic') {
      context.ellipse((leftJaw.x + rightJaw.x) / 2, forehead.y + faceHeight * 0.08, faceWidth * 0.62, faceHeight * 0.42, 0, Math.PI * 1.04, Math.PI * 1.96);
      context.stroke();
    } else {
      context.moveTo(leftJaw.x - faceWidth * 0.12, forehead.y + faceHeight * 0.08);
      context.bezierCurveTo(leftJaw.x - faceWidth * 0.3, forehead.y + faceHeight * 0.45, leftJaw.x - faceWidth * 0.1, chin.y, leftJaw.x + faceWidth * 0.06, chin.y + faceHeight * 0.05);
      context.moveTo(rightJaw.x + faceWidth * 0.12, forehead.y + faceHeight * 0.08);
      context.bezierCurveTo(rightJaw.x + faceWidth * 0.3, forehead.y + faceHeight * 0.45, rightJaw.x + faceWidth * 0.1, chin.y, rightJaw.x - faceWidth * 0.06, chin.y + faceHeight * 0.05);
      context.stroke();
    }
    context.restore();
  }

  function bookCurrentLook() {
    setSelectedService(activePreset.serviceId);
    window.localStorage.setItem('lomiSelectedService', activePreset.serviceId);
    window.localStorage.setItem('lomiLookCode', lookCode);
    setConfirmation(`${activePreset.label} saved as ${lookCode}. Finish booking below and show this code at the salon.`);
    router.push(`${routeByPage.booking}?service=${activePreset.serviceId}&look=${lookCode}`);
  }

  function applyRecommendation() {
    setSelectedService(recommendation.id);
    window.localStorage.setItem('lomiSelectedService', recommendation.id);
    window.localStorage.setItem('lomiLookCode', lookCode);
    setConfirmation(`${recommendation.title} selected. Choose a time and confirm below.`);
    router.push(`${routeByPage.booking}?service=${recommendation.id}&look=${lookCode}`);
  }

  function openBooking(serviceId: string) {
    setSelectedService(serviceId);
    window.localStorage.setItem('lomiSelectedService', serviceId);
    window.localStorage.setItem('lomiLookCode', lookCode);
    router.push(`${routeByPage.booking}?service=${serviceId}&look=${lookCode}`);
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
      `${name}, your ${service.title} booking is pending for ${selectedTime}. Look code: ${lookCode}. We will confirm by ${phone || 'phone'}.`,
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
    <main className="site-shell">
      <header className="topbar">
        <Link href="/" className="brand" aria-label="Lomi Beauty Studio home">
          <span className="brand-mark">LB</span>
          <span>
            <strong>Lomi Beauty</strong>
            <small>Addis Ababa salon demo</small>
          </span>
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          {t.nav.map((item, index) => (
            <Link key={item} className={page === navPages[index] ? 'active' : undefined} href={routeByPage[navPages[index]]}>
              {item}
            </Link>
          ))}
        </nav>
        <div className="topbar-actions">
          <button className="language-toggle" type="button" onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}>
            {language === 'en' ? 'አማ' : 'EN'}
          </button>
          <Link className="primary-button" href="/booking">
            {t.bookCta}
          </Link>
        </div>
      </header>

      {page === 'home' ? <section id="home" className="hero-section">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span>{t.open}</span>
              <span>{t.location}</span>
            </div>
            <p className="eyebrow">Live beauty booking</p>
            <h1>{t.heroTitle}</h1>
            <p className="hero-subtitle">{t.heroSubtitle}</p>
            <div className="hero-actions">
              <Link className="primary-button gold" href="/try-on">
                {t.heroCta}
              </Link>
              <Link className="secondary-button ghost" href="/services">
                View prices
              </Link>
            </div>
            <div className="trust-row">
              <span>Private camera try-on</span>
              <span>Same-day slots</span>
              <span>Look code booking</span>
              <span>Gift cards and loyalty</span>
            </div>
          </div>

          <aside className="booking-preview">
            <div className="preview-head">
              <div>
                <p className="eyebrow">Next available</p>
                <h2>Today, 10:30 AM</h2>
              </div>
              <span>15% deposit</span>
            </div>
            {stylists.map((stylist) => (
              <div key={stylist.name} className="slot-row">
                <div>
                  <strong>{stylist.name}</strong>
                  <small>{stylist.specialty}</small>
                </div>
                <div>
                  <strong>{stylist.next}</strong>
                  <small>{stylist.rating} rating</small>
                </div>
              </div>
            ))}
          </aside>
        </div>
      </section> : null}

      {page === 'home' ? <section className="content-band inspiration-band">
        <div className="section-heading split-heading compact-heading">
          <div>
            <p className="eyebrow">International salon standards</p>
            <h2>Premium, simple, and built to convert</h2>
          </div>
          <p>
            The demo now follows the strongest salon patterns: fast booking, polished service menus,
            memberships, giftable offers, proof photos, local contact paths, and guided consultation before reservation.
          </p>
        </div>
        <div className="feature-grid">
          {globalSalonFeatures.map(([title, body]) => (
            <article key={title} className="feature-card">
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section> : null}

      {page === 'try-on' ? <section id="try-on" className="content-band ar-band page-band">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Camera-powered confidence</p>
            <h2>{t.tryOn}</h2>
            <p>{t.tryOnText}</p>
          </div>
          <div className="privacy-card">
            <strong>Private by design</strong>
            <span>No image upload. Camera frames stay on the customer device.</span>
          </div>
        </div>

        <div className="ar-studio">
          <div className="camera-stage">
            <video ref={videoRef} className="camera-feed" playsInline muted aria-label="Live camera preview" />
            <canvas ref={canvasRef} className="camera-overlay" aria-hidden="true" />
            <div className={`camera-state state-${arStatus}`}>
              <strong>{arStatus === 'running' ? 'Live tracking' : arStatus === 'loading' ? 'Loading AR' : arStatus === 'no-face' ? 'Find your face' : 'Camera try-on'}</strong>
              <span>{arMessage}</span>
            </div>
          </div>

          <div className="ar-controls">
            <div className="look-code">
              <span>Selected look</span>
              <strong>{activePreset.label}</strong>
              <code>{lookCode}</code>
            </div>

            <div className="preset-grid">
              {arPresets.map((preset) => (
                <button
                  key={preset.id}
                  className={preset.id === activePresetId ? 'preset-card active' : 'preset-card'}
                  type="button"
                  onClick={() => choosePreset(preset)}
                >
                  <span style={{ backgroundColor: preset.lip }} />
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="ar-button-row">
              <button className="primary-button full" type="button" onClick={startTryOn} disabled={arStatus === 'loading'}>
                {arStatus === 'running' || arStatus === 'no-face' ? 'Restart camera' : 'Start Camera Try-On'}
              </button>
              <button className="secondary-button full" type="button" onClick={stopTryOn}>
                Stop camera
              </button>
            </div>

            <div className="control-grid">
              <label>Lip color<input type="color" value={lipColor} onChange={(event) => setLipColor(event.target.value)} /></label>
              <label>Blush tone<input type="color" value={blushColor} onChange={(event) => setBlushColor(event.target.value)} /></label>
              <label>Hair style<select value={hairStyle} onChange={(event) => setHairStyle(event.target.value)}><option>soft layers</option><option>loose curls</option><option>bridal bun</option><option>sleek straight</option><option>short chic</option></select></label>
              <label>Overlay strength<input type="range" min="25" max="100" value={overlayStrength} onChange={(event) => setOverlayStrength(Number(event.target.value))} /></label>
              <label>Eyeliner intensity<input type="range" min="0" max="1" step="0.05" value={linerLevel} onChange={(event) => setLinerLevel(Number(event.target.value))} /></label>
            </div>

            <div className="ar-result">
              <p>{faceCount ? 'Face detected. This look is ready to book.' : 'Start camera and face good light for live tracking.'}</p>
              <button className="primary-button gold full" type="button" onClick={bookCurrentLook}>
                Book this look
              </button>
            </div>
          </div>
        </div>
      </section> : null}

      {page === 'services' ? <section id="services" className="content-band page-band">
        <div className="section-heading">
          <p className="eyebrow">Clear ETB pricing</p>
          <h2>{t.services}</h2>
          <p>Packages designed around weddings, graduation, workdays, holidays, and group event visitors.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article key={service.id} className="service-card">
              <p className="service-name">{language === 'am' ? service.am : service.title}</p>
              <h3>{formatEtb(service.price)}</h3>
              <p className="muted">{service.duration}</p>
              <div className="pill-row">
                {service.includes.map((item) => (
                  <span key={item} className="mini-pill">
                    {item}
                  </span>
                ))}
              </div>
              <button className="secondary-button" type="button" onClick={() => openBooking(service.id)}>
                Book this
              </button>
            </article>
          ))}
        </div>
      </section> : null}

      {page === 'beauty-match' ? <section id="match" className="content-band tinted page-band">
        <div className="section-heading">
          <p className="eyebrow">Smart recommendation</p>
          <h2>{t.beautyMatch}</h2>
          <p>Beauty Match combines occasion, budget, need, and the live AR look to recommend the best package.</p>
        </div>
        <div className="match-layout">
          <div className="tool-panel">
            <label>Occasion<select value={occasion} onChange={(event) => setOccasion(event.target.value)}><option value="wedding">Wedding</option><option value="graduation">Graduation</option><option value="daily look">Daily look</option><option value="date">Date or dinner</option><option value="holiday">Holiday</option></select></label>
            <label>Preferred style<select value={style} onChange={(event) => setStyle(event.target.value)}><option value="natural">Natural</option><option value="modern">Modern</option><option value="bold">Bold</option><option value="luxury">Luxury</option></select></label>
            <label>Budget range<select value={budget} onChange={(event) => setBudget(event.target.value)}><option value="2500">Up to ETB 2,500</option><option value="5000">Up to ETB 5,000</option><option value="8000">Up to ETB 8,000</option><option value="12000">Group or bridal budget</option></select></label>
            <label>Main need<select value={need} onChange={(event) => setNeed(event.target.value)}><option value="makeup">Makeup</option><option value="hair">Hair</option><option value="nails">Nails</option><option value="skincare">Skincare</option></select></label>
            <label>Location<select value={visit} onChange={(event) => setVisit(event.target.value)}><option value="salon">Salon visit</option><option value="home">Home service</option></select></label>
          </div>

          <article className="result-card">
            <p className="eyebrow">{t.result}</p>
            <h3>{language === 'am' ? recommendation.am : recommendation.title}</h3>
            <p className="price-line">{formatEtb(recommendation.price)} <span>{recommendation.duration}</span></p>
            <div className="pill-row">
              {recommendation.includes.map((item) => (
                <span key={item} className="mini-pill dark">
                  {item}
                </span>
              ))}
            </div>
            <div className="aftercare">
              <p>Aftercare: avoid heavy steam for 12 hours and keep the look fresh with our quick touch-up kit.</p>
              <p lang="am">እንክብካቤ፡ ለ12 ሰዓት ከከባድ እንፋሎት ይራቁ፣ የቀላል ማስተካከያ ኪት ይጠቀሙ።</p>
            </div>
            <button className="primary-button gold full" type="button" onClick={applyRecommendation}>
              Use this recommendation
            </button>
          </article>
        </div>
      </section> : null}

      {page === 'booking' ? <section id="booking" className="content-band page-band">
        <div className="booking-shell">
          <div>
            <p className="eyebrow">No login required</p>
            <h2>{t.booking}</h2>
            <p className="muted wide">Customers can reserve fast, pay later, pay a deposit, or ask the salon to confirm by phone.</p>
            <div className="contact-grid">
              <a href="tel:+251911000000">Call</a>
              <a href="https://wa.me/251911000000">WhatsApp</a>
              <a href="https://t.me/lomibeauty">Telegram</a>
              <a href="https://maps.google.com/?q=Bole+Medhanialem+Addis+Ababa">Map</a>
            </div>
          </div>
          <form className="booking-form" onSubmit={submitBooking}>
            <label>Full name<input name="name" placeholder="Your name" required /></label>
            <label>Phone number<input name="phone" placeholder="+251 9..." inputMode="tel" required /></label>
            <label>Look code<input name="lookCode" value={lookCode} readOnly /></label>
            <label>Service<select value={selectedService} onChange={(event) => setSelectedService(event.target.value)}>{services.map((service) => (<option key={service.id} value={service.id}>{service.title} - {formatEtb(service.price)}</option>))}</select></label>
            <label>Time<select value={selectedTime} onChange={(event) => setSelectedTime(event.target.value)}>{times.map((time) => (<option key={time}>{time}</option>))}</select></label>
            <fieldset>
              <legend>Payment choice</legend>
              {['deposit', 'salon', 'phone'].map((option) => (
                <label key={option} className="radio-line">
                  <input checked={payment === option} name="payment" onChange={() => setPayment(option)} type="radio" />
                  {option === 'deposit' ? 'Pay deposit demo' : option === 'salon' ? 'Pay at salon' : 'Confirm by phone'}
                </label>
              ))}
            </fieldset>
            <button className="primary-button full" type="submit">Confirm booking</button>
            {confirmation ? <p className="confirmation">{confirmation}</p> : null}
          </form>
        </div>
      </section> : null}

      {page === 'gallery' ? <section id="gallery" className="content-band dark-section page-band">
        <div className="section-heading">
          <p className="eyebrow">Real-style proof</p>
          <h2>{t.gallery}</h2>
          <p>Filterable inspiration helps customers trust the salon before they book.</p>
        </div>
        <div className="filter-row">
          {['all', 'bridal', 'hair', 'nails', 'skincare'].map((filter) => (
            <button key={filter} className={galleryFilter === filter ? 'filter active' : 'filter'} type="button" onClick={() => setGalleryFilter(filter)}>
              {filter}
            </button>
          ))}
        </div>
        <div className="gallery-grid">
          {filteredGallery.map((item) => (
            <figure key={item.label}>
              <div aria-label={item.label} className="gallery-image" role="img" style={{ backgroundImage: `url(${item.image})` }} />
              <figcaption>{item.label}</figcaption>
            </figure>
          ))}
        </div>
      </section> : null}

      {page === 'offers' ? <section id="offers" className="content-band page-band">
        <div className="section-heading">
          <p className="eyebrow">Retention engine</p>
          <h2>{t.offers}</h2>
          <p>Built-in reasons to return and share the salon with friends.</p>
        </div>
        <div className="offer-grid">
          {[
            ['Glow Membership', 'Monthly blowout, brow touch, and priority booking for loyal clients.'],
            ['Gift Card Studio', 'Sell digital gifts for birthdays, holidays, graduations, and bridal parties.'],
            ['Referral Code', 'Give a friend 10% off and earn 150 loyalty points.'],
            ['Birthday Glow', 'Free brow shaping during birthday week.'],
            ['Holiday Queue', 'Join a waitlist for busy Ethiopian holiday weeks.'],
            ['Group Glam', 'Bride, graduation, and family packages with home service.'],
            ['Event Beauty Desk', 'Collect wedding, photoshoot, and graduation group requests in one place.'],
            ['Aftercare Reminder', 'Send Amharic and English care tips after makeup, nails, hair, or skincare.'],
          ].map(([title, body]) => (
            <article key={title} className="offer-card"><h3>{title}</h3><p>{body}</p></article>
          ))}
        </div>
      </section> : null}

      {page === 'dashboard' ? <section id="dashboard" className="content-band dashboard-band page-band">
        <div className="section-heading">
          <p className="eyebrow">Salon owner tools</p>
          <h2>{t.dashboard}</h2>
          <p>{t.dashboardHint}</p>
        </div>
        <div className="metrics-grid">
          <div><span>Today bookings</span><strong>{appointments.length}</strong></div>
          <div><span>Estimated revenue</span><strong>ETB 42,800</strong></div>
          <div><span>Loyalty members</span><strong>318</strong></div>
          <div><span>Top package</span><strong>Graduation</strong></div>
        </div>
        <div className="insight-grid">
          {ownerInsights.map(([title, body]) => (
            <article key={title} className="insight-card">
              <span>{title}</span>
              <strong>{body}</strong>
            </article>
          ))}
        </div>
        <div className="appointment-list">
          {appointments.map((appointment, index) => (
            <article key={`${appointment.name}-${appointment.time}`} className="appointment-row">
              <div><h3>{appointment.name}</h3><p>{appointment.service} · {appointment.time}</p></div>
              <select aria-label={`Status for ${appointment.name}`} value={appointment.status} onChange={(event) => updateStatus(index, event.target.value as AppointmentStatus)}>
                <option>Pending</option><option>Confirmed</option><option>Completed</option><option>Cancelled</option>
              </select>
            </article>
          ))}
        </div>
      </section> : null}
    </main>
  );
}
