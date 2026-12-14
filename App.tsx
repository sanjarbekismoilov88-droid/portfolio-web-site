import React, { useEffect, useRef, useState } from 'react';
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowDown,
  Phone,
  Send,
  Copy,
  Check,
  Sparkles,
  Layers,
  Cpu,
  Compass,
  PenTool,
  FlaskConical,
  ExternalLink,
} from 'lucide-react';

type Lang = 'en' | 'uz';

interface Project {
  id: string;
  title: string;
  url: string;
  year: string;
  category: { en: string; uz: string };
  summary: { en: string; uz: string };
  role: { en: string; uz: string };
  challenge: { en: string; uz: string };
  solution: { en: string; uz: string };
  outcome: { en: string; uz: string };
  tags: string[];
  accent: string;
  layout: 'wide' | 'tall';
}

const PROJECTS: Project[] = [
  {
    id: 'yurtim',
    title: 'YURTIM.COM',
    url: 'https://yurtim.com',
    year: '2025',
    category: {
      en: 'Digital Platform & UX Architecture',
      uz: 'Raqamli Platforma va UX Arxitektura',
    },
    summary: {
      en: 'A unified national digital portal combining structured information architecture, intuitive navigation, and responsive editorial layouts.',
      uz: 'Tizimli axborot arxitekturasi, qulay navigatsiya va moslashuvchan editorial dizaynni birlashtirgan yagona raqamli portal.',
    },
    role: {
      en: 'Lead UI/UX Designer & Design System Architect',
      uz: 'Bosh UI/UX Dizayner va Dizayn Tizimi Arxitektori',
    },
    challenge: {
      en: 'Organizing dense multi-category regional and public content into an approachable interface without overwhelming first-time visitors.',
      uz: 'Ko‘p tarmoqli va hajmli ma’lumotlarni foydalanuvchini charchatmaydigan, tushunarli va tezkor interfeysga joylashtirish.',
    },
    solution: {
      en: 'Designed a modular Bento-inspired grid, clear typographic hierarchy, and streamlined search-first user flows.',
      uz: 'Modulli Bento setka, aniq tipografik iyerarxiya va qidiruvga yo‘naltirilgan soddalashtirilgan foydalanuvchi oqimlari yaratildi.',
    },
    outcome: {
      en: 'Faster content discovery across mobile and desktop with a scalable component library.',
      uz: 'Mobil va kompyuter qurilmalarida ma’lumotlarni topish tezligi oshdi va kengaytiriladigan komponentlar bazasi qurildi.',
    },
    tags: ['UI/UX Design', 'Information Architecture', 'Design System'],
    accent: '#B8F36B',
    layout: 'wide',
  },
  {
    id: 'reproduktolog',
    title: 'REPRODUKTOLOG.UZ',
    url: 'https://reproduktolog.uz',
    year: '2025',
    category: {
      en: 'Healthcare UX & Patient Experience',
      uz: 'Tibbiy UX va Bemorlar Tajribasi',
    },
    summary: {
      en: 'Trust-centered medical platform designed for reproductive medicine consultations, clear patient education, and frictionless booking.',
      uz: 'Reproduktiv tibbiyot maslahatlari, tushunarli ma’lumotlar va oson qabulga yozilish uchun yaratilgan ishonchli tibbiy platforma.',
    },
    role: {
      en: 'Product Designer & UX Researcher',
      uz: 'Mahsulot Dizayneri va UX Tadqiqotchi',
    },
    challenge: {
      en: 'Sensitive medical topics require calm visual tone, high clarity, and zero friction when booking a specialist consultation.',
      uz: 'Nozik tibbiy mavzular sokin vizual ohang, yuqori aniqlik va shifokor qabuliga hech qanday to‘siqsiz yozilishni talab qiladi.',
    },
    solution: {
      en: 'Created an empathetic editorial interface with structured treatment pathways, clear doctor credentials, and direct appointment triggers.',
      uz: 'Tuzilgan davolash bosqichlari, shifokor tajribasi va tezkor qabulga yozilish tugmalariga ega empatik interfeys ishlab chiqildi.',
    },
    outcome: {
      en: 'Higher patient trust and streamlined mobile consultation inquiries.',
      uz: 'Bemorlar ishonchi oshdi va mobil qurilmalardan murojaatlar jarayoni soddalashdi.',
    },
    tags: ['Healthcare UX', 'Conversion Flow', 'Responsive Web'],
    accent: '#9AE6B4',
    layout: 'tall',
  },
  {
    id: 'dad-urolog',
    title: 'DAD-UROLOG.UZ',
    url: 'https://dad-urolog.uz',
    year: '2024',
    category: {
      en: 'Medical Brand & Web Product',
      uz: 'Tibbiy Brend va Veb-Mahsulot',
    },
    summary: {
      en: 'Modern clinical web presence for specialized urology care, focused on diagnostic clarity, patient privacy, and rapid contact.',
      uz: 'Ixtisoslashgan urologiya klinikasi uchun diagnostik aniqlik, maxfiylik va tezkor aloqaga yo‘naltirilgan zamonaviy veb-mahsulot.',
    },
    role: {
      en: 'UI/UX Designer & Frontend Developer',
      uz: 'UI/UX Dizayner va Frontend Dasturchi',
    },
    challenge: {
      en: 'Replacing outdated clinical templates with an authoritative, modern digital experience that works smoothly on low-bandwidth mobile connections.',
      uz: 'Eskirgan klinik shablonlar o‘rniga mobil internetda ham tez ishlaydigan zamonaviy va ishonchli raqamli tajriba yaratish.',
    },
    solution: {
      en: 'Built a lightweight, high-contrast interface with structured service cards, FAQ clarity, and instant Telegram/phone contact actions.',
      uz: 'Tuzilgan xizmat kartochkalari, aniq savol-javoblar va tezkor Telegram/telefon aloqa tugmalariga ega yengil interfeys qurildi.',
    },
    outcome: {
      en: 'Clean clinical positioning and measurable increase in direct patient bookings.',
      uz: 'Klinikaning zamonaviy pozitsiyasi shakllandi va to‘g‘ridan-to‘g‘ri murojaatlar soni oshdi.',
    },
    tags: ['UI Design', 'Frontend', 'Medical UX'],
    accent: '#B8F36B',
    layout: 'tall',
  },
];

const COPY = {
  en: {
    nav: {
      work: 'Work',
      capabilities: 'Capabilities',
      about: 'About',
      experiments: 'Experiments',
      contact: 'Contact',
      cta: 'Call Me',
    },
    hero: {
      status: 'AVAILABLE FOR SELECT PROJECTS',
      eyebrowPre: 'SANJARBEK® — ',
      eyebrowItalic: 'DESIGN × AI × CREATIVITY',
      headlineLine1: 'I design.',
      headlineLine2: 'I experiment.',
      headlineLine3: 'I build.',
      sub: 'Exploring the intersection of design, technology, and artificial intelligence to create meaningful digital experiences.',
      primaryCta: 'Get in touch',
      secondaryCta: 'Message on Telegram',
      scroll: 'SCROLL TO EXPLORE',
      stats: [
        { num: '2', suffix: '+', label: 'YEARS EXPERIENCE' },
        { num: '15', suffix: '+', label: 'DIGITAL PRODUCTS' },
        { num: '100', suffix: '%', label: 'AI-DRIVEN WORKFLOW' },
      ],
    },
    work: {
      label: '01 / SELECTED WORK',
      heading: 'Selected Digital Products',
      sub: 'Real-world platforms crafted with human-centered UX, clean Swiss structure, and modern frontend execution.',
      viewCase: 'Case Study',
      visitLive: 'Live Site',
      modal: {
        role: 'Role',
        challenge: 'The Challenge',
        solution: 'The Solution',
        outcome: 'Outcome',
        openLive: 'Open Live Website',
        close: 'Close',
      },
    },
    capabilities: {
      label: '02 / CAPABILITIES',
      heading: 'Disciplines & Craft',
      sub: 'Structured thinking paired with rapid AI-augmented execution—from early research to production interfaces.',
      items: [
        {
          num: '01',
          title: 'UI/UX Design',
          desc: 'Crafting clear, intuitive interfaces with strong typographic hierarchy, purposeful spacing, and tactile micro-interactions.',
        },
        {
          num: '02',
          title: 'Product Design',
          desc: 'End-to-end digital product architecture balancing business goals, user needs, and technical feasibility.',
        },
        {
          num: '03',
          title: 'UX Research',
          desc: 'User flows, information architecture, heuristic audits, and usability validation to remove friction early.',
        },
        {
          num: '04',
          title: 'Design Systems',
          desc: 'Scalable Figma token libraries, reusable components, and documentation built for seamless developer handoff.',
        },
        {
          num: '05',
          title: 'AI-powered Design',
          desc: 'Integrating generative AI workflows, rapid prototyping, and intelligent interfaces into modern product pipelines.',
        },
        {
          num: '06',
          title: 'Creative Experiments',
          desc: 'Interactive canvas shaders, kinetic typography, and unconventional web experiences that push visual boundaries.',
        },
      ],
    },
    about: {
      label: '03 / ABOUT',
      heading: 'Designing at the edge of clarity and intelligent systems.',
      p1: 'I am Sanjarbek Ismoilov — a UI/UX designer and creative technologist focused on turning complex problems into calm, high-precision digital products.',
      p2: 'My process combines Swiss editorial discipline, structured information architecture, and modern AI workflows—allowing ideas to move rapidly from research to interactive reality.',
      highlights: [
        { k: 'FOCUS', v: 'UI/UX, Product Systems & AI Interfaces' },
        { k: 'LOCATION', v: 'Tashkent, Uzbekistan (Remote Worldwide)' },
        { k: 'STACK', v: 'Figma, React, TypeScript, Tailwind, Generative AI' },
      ],
    },
    experiments: {
      label: '04 / EXPERIMENTS & LAB',
      heading: 'AI & Creative Technology Lab',
      sub: 'Ongoing explorations in generative visuals, interactive shaders, and next-gen human-AI interfaces.',
      items: [
        {
          code: 'EXP // 01',
          title: 'Cursor Reveal & Biometric HUD',
          desc: 'Real-time HTML5 Canvas radial mask blending dual visual layers with damped vector interpolation.',
          tag: 'Canvas 2D / Motion',
        },
        {
          code: 'EXP // 02',
          title: 'Generative Visual Pipelines',
          desc: 'Consistent identity preservation, stylized art direction, and rapid concept prototyping with generative AI.',
          tag: 'AI Art Direction',
        },
        {
          code: 'EXP // 03',
          title: 'AI-Accelerated No-Code & React Builds',
          desc: 'Bridging Figma design tokens directly into production React architectures using AI-assisted engineering.',
          tag: 'Design Engineering',
        },
      ],
    },
    contact: {
      label: '05 / CONTACT',
      heading: "Have an interesting idea? Let's make it real.",
      sub: 'Available for freelance product design, UI/UX consulting, and experimental web collaborations.',
      callNow: 'Call +998 91 348 05 99',
      tgNow: 'Start a Telegram Chat',
      copyPhone: 'Copy number',
      copied: 'Copied!',
      socialsLabel: 'SOCIALS & PROFILES',
    },
    footer: {
      rights: '© 2026 SANJARBEK®. All rights reserved.',
      built: 'Crafted with Design × AI × Precision.',
    },
  },
  uz: {
    nav: {
      work: 'Loyihalar',
      capabilities: 'Yo‘nalishlar',
      about: 'Men haqimda',
      experiments: 'Eksperimentlar',
      contact: 'Aloqa',
      cta: 'Qo‘ng‘iroq',
    },
    hero: {
      status: 'YANGI LOYIHALAR UCHUN OCHIQ',
      eyebrowPre: 'SANJARBEK® — ',
      eyebrowItalic: 'DIZAYN × AI × KREATIVLIK',
      headlineLine1: 'Dizayn qilaman.',
      headlineLine2: 'Tajriba qilaman.',
      headlineLine3: 'Yarataman.',
      sub: 'Mazmunli raqamli tajribalar yaratish uchun dizayn, texnologiya va sun’iy intellekt kesishmasini o‘rganaman.',
      primaryCta: 'Aloqaga chiqish',
      secondaryCta: 'Telegramdan yozish',
      scroll: 'PASTGA SURING',
      stats: [
        { num: '2', suffix: '+', label: 'YILLIK TAJRIBA' },
        { num: '15', suffix: '+', label: 'RAQAMLI MAHSULOT' },
        { num: '100', suffix: '%', label: 'AI-INTEGRATSIYA' },
      ],
    },
    work: {
      label: '01 / TANLANGAN LOYIHALAR',
      heading: 'Tanlangan Raqamli Mahsulotlar',
      sub: 'Inson omiliga asoslangan UX, aniq tuzilma va zamonaviy frontend asosida yaratilgan real loyihalar.',
      viewCase: 'Case Study',
      visitLive: 'Saytni ko‘rish',
      modal: {
        role: 'Rol',
        challenge: 'Muammo va Vazifa',
        solution: 'Yechim',
        outcome: 'Natija',
        openLive: 'Saytga o‘tish',
        close: 'Yopish',
      },
    },
    capabilities: {
      label: '02 / IMKONIYATLAR',
      heading: 'Yo‘nalishlar va Mahorat',
      sub: 'Tizimli fikrlash va AI-tezkorlik uyg‘unligi — dastlabki tadqiqotdan tayyor mahsulotgacha.',
      items: [
        {
          num: '01',
          title: 'UI/UX Dizayn',
          desc: 'Kuchli tipografik iyerarxiya, aniq masofalar va nozik mikro-interaksiyalarga ega tushunarli interfeyslar.',
        },
        {
          num: '02',
          title: 'Product Dizayn',
          desc: 'Biznes maqsadlari, foydalanuvchi ehtiyojlari va texnik imkoniyatlarni birlashtiruvchi mahsulot arxitekturasi.',
        },
        {
          num: '03',
          title: 'UX Tadqiqot',
          desc: 'Foydalanuvchi oqimlari, axborot arxitekturasi va interfeysdagi to‘siqlarni bartaraf etish tahlili.',
        },
        {
          num: '04',
          title: 'Dizayn Tizimlar',
          desc: 'Dasturchilar bilan tez ishlash uchun moslashuvchan Figma tokenlari va qayta ishlatiluvchi komponentlar bazasi.',
        },
        {
          num: '05',
          title: 'AI-asosidagi Dizayn',
          desc: 'Generativ AI vositalari, tezkor prototiplash va intellektual interfeyslarni ish jarayoniga tatbiq etish.',
        },
        {
          num: '06',
          title: 'Kreativ Eksperimentlar',
          desc: 'Interaktiv Canvas effektlari, kinetik tipografika va vizual chegaralarni kengaytiruvchi veb-tajribalar.',
        },
      ],
    },
    about: {
      label: '03 / MEN HAQIMDA',
      heading: 'Aniqlik va intellektual tizimlar kesishmasida dizayn.',
      p1: 'Men Sanjarbek Ismoilov — murakkab muammolarni sodda, aniq va estetik raqamli mahsulotlarga aylantiruvchi UI/UX dizayner va kreativ texnologman.',
      p2: 'Ish jarayonimda tizimli axborot arxitekturasi, insonga yo‘naltirilgan dizayn va zamonaviy sun’iy intellekt texnologiyalarini birlashtiraman.',
      highlights: [
        { k: 'YO‘NALISH', v: 'UI/UX, Mahsulot Tizimlari va AI Interfeyslar' },
        { k: 'JOYLASHUV', v: 'Toshkent, O‘zbekiston (Global masofaviy ish)' },
        { k: 'TEXNOLOGIYA', v: 'Figma, React, TypeScript, Tailwind, Generative AI' },
      ],
    },
    experiments: {
      label: '04 / EKSPERIMENTLAR LABORATORIYASI',
      heading: 'AI va Kreativ Texnologiyalar',
      sub: 'Generativ vizuallar, interaktiv effektlar va yangi avlod inson-AI interfeyslari bo‘yicha izlanishlar.',
      items: [
        {
          code: 'EXP // 01',
          title: 'Kursor Spotlight va Biometrik HUD',
          desc: 'Ikki vizual qatlamni silliq vektor interpolyatsiyasi orqali birlashtiruvchi HTML5 Canvas effekti.',
          tag: 'Canvas 2D / Motion',
        },
        {
          code: 'EXP // 02',
          title: 'Generativ Vizual Yo‘nalishlar',
          desc: 'Sun’iy intellekt yordamida vizual uslub yaratish, kontsept-art va tezkor prototiplash.',
          tag: 'AI Art Direction',
        },
        {
          code: 'EXP // 03',
          title: 'AI-Tezlashtirilgan React Loyihalar',
          desc: 'Figma dizayn tizimlarini AI muhandisligi orqali to‘g‘ridan-to‘g‘ri ishlaydigan React kodiga o‘tkazish.',
          tag: 'Design Engineering',
        },
      ],
    },
    contact: {
      label: '05 / ALOQA',
      heading: 'Qiziqarli g‘oyangiz bormi? Keling, uni reallikka aylantiramiz.',
      sub: 'Mahsulot dizayni, UI/UX konsalting va kreativ veb-loyihalar bo‘yicha hamkorlikka tayyorman.',
      callNow: 'Qo‘ng‘iroq: +998 91 348 05 99',
      tgNow: 'Telegram orqali yozish',
      copyPhone: 'Nusxalash',
      copied: 'Nusxalandi!',
      socialsLabel: 'IJTIMOIY TARMOQLAR',
    },
    footer: {
      rights: '© 2026 SANJARBEK®. Barcha huquqlar himoyalangan.',
      built: 'Dizayn × AI × Aniqlik asosida yaratildi.',
    },
  },
};

const HERO_PORTRAIT = '/hero.jpg';

const ARC_SPECS = [
  { r: 330, startDeg: -92, endDeg: 16, dotDeg: -46 },
  { r: 395, startDeg: -56, endDeg: 60, dotDeg: 2 },
  { r: 460, startDeg: -14, endDeg: 72, dotDeg: 44 },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>('work');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const gridPatternRef = useRef<SVGPatternElement | null>(null);
  const revealLayerRef = useRef<HTMLDivElement | null>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const t = COPY[lang];

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const canvas = document.createElement('canvas');
    maskCanvasRef.current = canvas;
    const ctx = canvas.getContext('2d');

    const resizeCanvas = () => {
      const rect = heroEl.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const targetMouse = { x: -999, y: -999 };
    const smoothMouse = { x: -999, y: -999 };
    const normTarget = { x: 0.5, y: 0.5 };
    const normSmooth = { x: 0.5, y: 0.5 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = heroEl.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;
      targetMouse.x = relX;
      targetMouse.y = relY;
      normTarget.x = Math.min(1, Math.max(0, relX / Math.max(1, rect.width)));
      normTarget.y = Math.min(1, Math.max(0, relY / Math.max(1, rect.height)));
    };

    const handleMouseLeave = () => {
      targetMouse.x = -999;
      targetMouse.y = -999;
      normTarget.x = 0.5;
      normTarget.y = 0.5;
    };

    heroEl.addEventListener('mousemove', handleMouseMove);
    heroEl.addEventListener('mouseleave', handleMouseLeave);

    let rafId = 0;
    const renderLoop = () => {
      normSmooth.x += (normTarget.x - normSmooth.x) * 0.06;
      normSmooth.y += (normTarget.y - normSmooth.y) * 0.06;

      if (gridPatternRef.current) {
        const offsetX = (normSmooth.x - 0.5) * 16;
        const offsetY = (normSmooth.y - 0.5) * 16;
        gridPatternRef.current.setAttribute('x', offsetX.toFixed(2));
        gridPatternRef.current.setAttribute('y', offsetY.toFixed(2));
      }

      if (targetMouse.x === -999 && smoothMouse.x < -500) {
        smoothMouse.x = -999;
        smoothMouse.y = -999;
      } else {
        if (smoothMouse.x < -500 && targetMouse.x !== -999) {
          smoothMouse.x = targetMouse.x;
          smoothMouse.y = targetMouse.y;
        } else {
          smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.1;
          smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.1;
        }
      }

      if (ctx && revealLayerRef.current) {
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        if (smoothMouse.x > -400 && smoothMouse.y > -400) {
          const radius = 260;
          const grad = ctx.createRadialGradient(
            smoothMouse.x,
            smoothMouse.y,
            0,
            smoothMouse.x,
            smoothMouse.y,
            radius
          );
          grad.addColorStop(0, 'rgba(0,0,0,1)');
          grad.addColorStop(0.4, 'rgba(0,0,0,1)');
          grad.addColorStop(0.6, 'rgba(0,0,0,0.75)');
          grad.addColorStop(0.75, 'rgba(0,0,0,0.4)');
          grad.addColorStop(0.88, 'rgba(0,0,0,0.12)');
          grad.addColorStop(1, 'rgba(0,0,0,0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(smoothMouse.x, smoothMouse.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        const dataUrl = canvas.toDataURL();
        revealLayerRef.current.style.maskImage = `url(${dataUrl})`;
        revealLayerRef.current.style.webkitMaskImage = `url(${dataUrl})`;
        revealLayerRef.current.style.maskSize = '100% 100%';
        revealLayerRef.current.style.webkitMaskSize = '100% 100%';
      }

      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      heroEl.removeEventListener('mousemove', handleMouseMove);
      heroEl.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText('+998913480599');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const navItems = [
    { id: 'work', label: t.nav.work },
    { id: 'capabilities', label: t.nav.capabilities },
    { id: 'about', label: t.nav.about },
    { id: 'experiments', label: t.nav.experiments },
    { id: 'contact', label: t.nav.contact },
  ];

  const socialLinks = [
    {
      name: 'Telegram',
      handle: '@detri_max',
      href: 'https://t.me/detri_max',
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
      ),
    },
    {
      name: 'Behance',
      handle: 'IsmoilovSanjarbek',
      href: 'https://www.behance.net/IsmoilovSanjarbek',
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      handle: 'sanjarbek-ismoilov',
      href: 'https://www.linkedin.com/in/sanjarbek-ismoilov-8a4833314/',
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      handle: '@web__dizayner',
      href: 'https://instagram.com/web__dizayner',
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      ),
    },
  ];

  const arcCenter = { x: -110, y: 300 };

  return (
    <div className="min-h-screen bg-[#101010] text-[#F2F0EA] tracking-[-0.015em]">
      {/* Fixed Navbar (z-50) */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between md:justify-center p-4 sm:p-5">
        {/* Desktop centered pill */}
        <div className="nav-drop hidden md:flex items-center gap-1 bg-black/65 backdrop-blur-md border border-white/10 rounded-full pl-3.5 pr-2 py-2 shadow-2xl">
          <a
            href="#top"
            className="flex items-center gap-2.5 pr-3 text-[#F2F0EA] hover:text-[#B8F36B] transition-colors"
            aria-label="SANJARBEK Home"
          >
            <svg width="20" height="20" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
              <path d="M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 96 95 L 63.5 128 L 64 128 L 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 64 L 64 0 L 192 0 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z" />
            </svg>
            <span className="font-display font-bold text-xs tracking-[0.14em]">SANJARBEK®</span>
          </a>

          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveNav(item.id)}
                className={`text-xs font-mono px-3 py-1.5 rounded-full transition-colors ${
                  isActive
                    ? 'text-[#F2F0EA] bg-white/10'
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          {/* Language Switcher */}
          <div
            className="flex items-center bg-white/5 border border-white/10 rounded-full p-0.5 ml-1"
            role="group"
            aria-label="Language Switcher"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded-full text-[11px] font-mono transition-colors ${
                lang === 'en'
                  ? 'bg-[#B8F36B] text-[#101010] font-semibold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('uz')}
              className={`px-2 py-1 rounded-full text-[11px] font-mono transition-colors ${
                lang === 'uz'
                  ? 'bg-[#B8F36B] text-[#101010] font-semibold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              UZ
            </button>
          </div>

          <a
            href="tel:+998913480599"
            className="bg-[#B8F36B] text-[#101010] text-xs font-mono font-semibold px-4 py-1.5 rounded-full hover:bg-[#c8fa85] transition-colors ml-1"
          >
            {t.nav.cta}
          </a>
        </div>

        {/* Mobile pills */}
        <div className="nav-drop flex md:hidden items-center justify-between w-full">
          <a
            href="#top"
            className="bg-black/65 backdrop-blur-md border border-white/10 rounded-full px-3.5 py-2 flex items-center gap-2 text-[#F2F0EA]"
          >
            <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
              <path d="M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 96 95 L 63.5 128 L 64 128 L 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 64 L 64 0 L 192 0 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z" />
            </svg>
            <span className="font-display font-bold text-xs tracking-[0.12em]">SANJARBEK®</span>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'uz' : 'en')}
              className="bg-black/65 backdrop-blur-md border border-white/10 rounded-full px-3 py-2 text-xs font-mono text-[#B8F36B]"
            >
              {lang.toUpperCase()}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="bg-black/65 backdrop-blur-md border border-white/10 rounded-full p-2.5 text-[#F2F0EA]"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-0 z-40 bg-[#141414]/95 backdrop-blur-xl border-b border-white/10 pt-20 pb-6 px-5 shadow-2xl md:hidden">
          <div className="flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => {
                  setActiveNav(item.id);
                  setMobileOpen(false);
                }}
                className="py-3.5 border-b border-white/10 text-base font-display text-[#F2F0EA] hover:text-[#B8F36B]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:+998913480599"
              onClick={() => setMobileOpen(false)}
              className="mt-5 w-full text-center bg-[#B8F36B] text-[#101010] font-mono font-semibold py-3 rounded-full"
            >
              {t.nav.cta} — +998 91 348 05 99
            </a>
          </div>
        </div>
      )}

      {/* HERO SECTION (100dvh, Cyberpunk Spotlight + Telemetry Arcs) */}
      <header
        id="top"
        ref={heroRef}
        className="relative h-[100dvh] min-h-[680px] w-full overflow-hidden bg-[#0a0a0a] border-b border-white/10"
      >
        {/* Layer 1: Parallax 48px Grid Background (z-0) */}
        <svg
          className="absolute inset-0 w-full h-full z-0 pointer-events-none"
          style={{ opacity: 0.14 }}
          aria-hidden="true"
        >
          <defs>
            <pattern
              ref={gridPatternRef}
              id="cyber-grid"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="#B8F36B"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cyber-grid)" />
        </svg>

        {/* Layer 2: Base Portrait Image with Ken Burns (z-10) */}
        <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
          <img
            src={HERO_PORTRAIT}
            alt="Sanjarbek Ismoilov"
            className="ken-burns w-full h-full object-cover object-top filter contrast-[1.08] brightness-[0.82]"
          />
          {/* Subtle cyberpunk red/amber & dark editorial vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 52% 35%, rgba(184, 243, 107, 0.08) 0%, rgba(16, 16, 16, 0.52) 55%, rgba(10, 10, 10, 0.94) 100%)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/35 to-black/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101010]/85 via-transparent to-[#101010]/70" />
        </div>

        {/* Layer 3: Cursor Spotlight Reveal Layer (z-30) */}
        <div
          ref={revealLayerRef}
          className="absolute inset-0 z-30 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <img
            src={HERO_PORTRAIT}
            alt=""
            className="w-full h-full object-cover object-top scale-[1.01] filter contrast-[1.32] saturate-[1.35] brightness-[1.05]"
            style={{
              filter: 'contrast(1.3) brightness(1.05) drop-shadow(0 0 24px rgba(184,243,107,0.35))',
            }}
          />
          {/* Cybernetic HUD tint revealed inside spotlight */}
          <div
            className="absolute inset-0 mix-blend-screen"
            style={{
              background:
                'radial-gradient(circle at 50% 35%, rgba(184, 243, 107, 0.32), rgba(16, 185, 129, 0.14) 55%, transparent 80%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(184,243,107,0.18) 0px, rgba(184,243,107,0.18) 1px, transparent 1px, transparent 4px)',
            }}
          />
        </div>

        {/* Availability Status Pill (top-left on desktop below navbar) */}
        <div className="hero-rise hidden sm:flex items-center gap-2.5 absolute top-24 left-8 md:left-12 z-40 bg-black/55 backdrop-blur-md border border-white/10 rounded-full px-3.5 py-1.5" style={{ animationDelay: '0.1s' }}>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B8F36B] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B8F36B]" />
          </span>
          <span className="font-mono text-[11px] tracking-[0.12em] text-[#F2F0EA]/90">
            {t.hero.status}
          </span>
        </div>

        {/* Layer 4: Concentric Fading Circular Arcs & Telemetry Stats (z-40, hidden below sm) */}
        <div className="hidden sm:block absolute inset-y-0 right-0 z-40 pointer-events-none select-none">
          <svg
            viewBox="0 0 430 700"
            preserveAspectRatio="xMaxYMid meet"
            className="h-full w-auto"
            aria-hidden="true"
          >
            <defs>
              {ARC_SPECS.map((arc, i) => {
                const start = polarToCartesian(arcCenter.x, arcCenter.y, arc.r, arc.startDeg);
                const end = polarToCartesian(arcCenter.x, arcCenter.y, arc.r, arc.endDeg);
                return (
                  <linearGradient
                    key={`grad-${i}`}
                    id={`arc-grad-${i}`}
                    gradientUnits="userSpaceOnUse"
                    x1={start.x}
                    y1={start.y}
                    x2={end.x}
                    y2={end.y}
                  >
                    <stop offset="0%" stopColor="#F2F0EA" stopOpacity="0" />
                    <stop offset="22%" stopColor="#B8F36B" stopOpacity="0.55" />
                    <stop offset="55%" stopColor="#F2F0EA" stopOpacity="0.5" />
                    <stop offset="85%" stopColor="#F2F0EA" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#F2F0EA" stopOpacity="0" />
                  </linearGradient>
                );
              })}
            </defs>

            {ARC_SPECS.map((arc, i) => {
              const start = polarToCartesian(arcCenter.x, arcCenter.y, arc.r, arc.startDeg);
              const end = polarToCartesian(arcCenter.x, arcCenter.y, arc.r, arc.endDeg);
              const dot = polarToCartesian(arcCenter.x, arcCenter.y, arc.r, arc.dotDeg);
              const deltaRad = ((arc.endDeg - arc.startDeg) * Math.PI) / 180;
              const arcLength = Math.round(arc.r * deltaRad);
              const lineDelay = 0.4 + i * 0.22;
              const markDelay = lineDelay + 0.9;
              const stat = t.hero.stats[i];

              return (
                <g key={`arc-group-${i}`}>
                  <path
                    d={`M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${arc.r} ${arc.r} 0 0 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`}
                    fill="none"
                    stroke={`url(#arc-grad-${i})`}
                    strokeWidth="1.2"
                    className="arc-line"
                    style={
                      {
                        '--len': `${arcLength}px`,
                        '--delay': `${lineDelay}s`,
                      } as React.CSSProperties
                    }
                  />

                  <circle
                    cx={dot.x}
                    cy={dot.y}
                    r="8"
                    fill="none"
                    stroke="#B8F36B"
                    strokeWidth="1.2"
                    className="arc-ring"
                    style={{ '--delay': `${markDelay + 0.3}s` } as React.CSSProperties}
                  />

                  <circle
                    cx={dot.x}
                    cy={dot.y}
                    r="3.6"
                    fill="#B8F36B"
                    className="arc-dot"
                    style={{ '--delay': `${markDelay}s` } as React.CSSProperties}
                  />

                  <text
                    x={dot.x + 16}
                    y={dot.y + 5}
                    fill="#F2F0EA"
                    fontSize="30"
                    fontWeight="600"
                    fontFamily="'Space Grotesk', sans-serif"
                    letterSpacing="-1px"
                    className="arc-text"
                    style={{ '--delay': `${markDelay + 0.15}s` } as React.CSSProperties}
                  >
                    {stat.num}
                    <tspan
                      fill="#B8F36B"
                      fontSize="18"
                      dy="-10"
                      letterSpacing="-0.5px"
                    >
                      {stat.suffix}
                    </tspan>
                  </text>

                  <text
                    x={dot.x + 17}
                    y={dot.y + 22}
                    fill="#F2F0EA"
                    fillOpacity="0.78"
                    fontSize="8.5"
                    fontWeight="600"
                    fontFamily="'IBM Plex Mono', monospace"
                    letterSpacing="2px"
                    className="arc-text"
                    style={{ '--delay': `${markDelay + 0.3}s` } as React.CSSProperties}
                  >
                    {stat.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Layer 5: Hero Editorial Content & Direct CTAs (z-50) */}
        <div className="relative z-40 h-full max-w-7xl mx-auto px-5 sm:px-8 md:px-12 flex flex-col justify-end pb-12 sm:pb-16 md:pb-20">
          <div className="max-w-xl">
            <p
              className="hero-rise font-mono text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#F2F0EA]/90 mb-3"
              style={{ animationDelay: '0.15s' }}
            >
              {t.hero.eyebrowPre}
              <span className="italic text-[#B8F36B]">{t.hero.eyebrowItalic}</span>
            </p>

            <h1
              className="hero-rise font-display font-bold text-4xl sm:text-6xl md:text-7xl leading-[1.02] tracking-[-0.04em] text-[#F2F0EA] mb-4"
              style={{ animationDelay: '0.3s' }}
            >
              {t.hero.headlineLine1}
              <br />
              {t.hero.headlineLine2}
              <br />
              <span className="text-[#B8F36B]">{t.hero.headlineLine3}</span>
            </h1>

            <p
              className="hero-rise text-sm sm:text-base text-[#F2F0EA]/80 leading-relaxed max-w-md mb-7"
              style={{ animationDelay: '0.5s' }}
            >
              {t.hero.sub}
            </p>

            {/* Primary (Direct Phone Call) & Secondary (Direct Telegram Message) */}
            <div
              className="hero-rise flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: '0.7s' }}
            >
              <a
                href="tel:+998913480599"
                className="group relative overflow-hidden inline-flex items-center gap-2.5 bg-[#B8F36B] text-[#101010] font-mono text-xs sm:text-sm font-semibold px-6 sm:px-7 py-3.5 rounded-full shadow-lg shadow-black/40 transition-transform duration-200 hover:scale-[1.04] active:scale-95"
              >
                <Phone size={16} />
                <span>{t.hero.primaryCta}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                />
              </a>

              <a
                href="https://t.me/detri_max"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-black/65 hover:bg-white/10 backdrop-blur-md text-[#F2F0EA] border border-white/20 hover:border-[#B8F36B]/60 font-mono text-xs sm:text-sm font-medium px-6 py-3.5 rounded-full transition-all duration-200"
              >
                <Send size={15} className="text-[#B8F36B]" />
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Scroll Indicator */}
          <a
            href="#work"
            className="hidden md:inline-flex items-center gap-2 self-end font-mono text-[11px] tracking-[0.16em] text-[#F2F0EA]/60 hover:text-[#B8F36B] transition-colors mt-4"
          >
            <span>{t.hero.scroll}</span>
            <ArrowDown size={14} className="animate-bounce" />
          </a>
        </div>
      </header>

      {/* 01 / SELECTED WORK */}
      <section id="work" className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto border-b border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#B8F36B] mb-3">
              {t.work.label}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em]">
              {t.work.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-400 max-w-md leading-relaxed">
            {t.work.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-7">
          {PROJECTS.map((project, idx) => {
            const colSpan = idx === 0 ? 'md:col-span-12' : 'md:col-span-6';
            return (
              <article
                key={project.id}
                className={`${colSpan} group bg-[#191919] border border-white/10 hover:border-[#B8F36B]/50 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col`}
              >
                {/* Editorial Visual Preview */}
                <div
                  onClick={() => setSelectedProject(project)}
                  className="relative cursor-pointer overflow-hidden bg-[#121212] border-b border-white/10 p-6 sm:p-10 min-h-[240px] sm:min-h-[300px] flex flex-col justify-between"
                >
                  <div
                    className="absolute inset-0 opacity-20 group-hover:opacity-35 transition-opacity duration-500"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle at 80% 20%, rgba(184,243,107,0.35), transparent 55%), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
                      backgroundSize: '100% 100%, 32px 32px, 32px 32px',
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-mono text-xs px-3 py-1 rounded-full bg-black/60 border border-white/10 text-[#B8F36B]">
                      {project.year}
                    </span>
                    <span className="font-mono text-xs text-neutral-400 group-hover:text-[#F2F0EA] transition-colors flex items-center gap-1">
                      {project.url.replace('https://', '')}
                      <ArrowUpRight size={14} />
                    </span>
                  </div>

                  {/* Browser Frame Mockup */}
                  <div className="relative z-10 mt-8 bg-[#101010] border border-white/15 rounded-xl p-4 sm:p-6 shadow-2xl transform group-hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex items-center gap-1.5 mb-4 pb-3 border-b border-white/10">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#B8F36B]/70" />
                      <span className="ml-2 font-mono text-[11px] text-neutral-500">
                        {project.url}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-widest text-[#B8F36B] mb-1">
                          {project.category[lang]}
                        </p>
                        <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F2F0EA]">
                          {project.title}
                        </h3>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[11px] px-2.5 py-1 rounded bg-white/5 text-neutral-300 border border-white/10"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F2F0EA]">
                        {project.title}
                      </h3>
                      <span className="font-mono text-xs text-neutral-400">
                        {project.category[lang]}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-400 leading-relaxed">
                      {project.summary[lang]}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#B8F36B] hover:underline"
                    >
                      <span>{t.work.viewCase}</span>
                      <ArrowUpRight size={15} />
                    </button>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-300 hover:text-white transition-colors"
                    >
                      <span>{t.work.visitLive}</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 02 / CAPABILITIES */}
      <section
        id="capabilities"
        className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto border-b border-white/10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#B8F36B] mb-3">
              {t.capabilities.label}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em]">
              {t.capabilities.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-400 max-w-md leading-relaxed">
            {t.capabilities.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.capabilities.items.map((cap, idx) => {
            const icons = [PenTool, Layers, Compass, Cpu, Sparkles, FlaskConical];
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={cap.num}
                className="bg-[#191919] border border-white/10 hover:border-[#B8F36B]/40 rounded-2xl p-7 transition-colors flex flex-col justify-between gap-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-neutral-500">{cap.num}</span>
                  <div className="w-9 h-9 rounded-lg bg-[#101010] border border-white/10 flex items-center justify-center text-[#B8F36B]">
                    <Icon size={17} />
                  </div>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-xl text-[#F2F0EA] mb-2.5">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">{cap.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 03 / ABOUT */}
      <section
        id="about"
        className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto border-b border-white/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.16em] text-[#B8F36B] mb-3">
              {t.about.label}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] leading-tight">
              {t.about.heading}
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-lg text-[#F2F0EA]/90 leading-relaxed">
              {t.about.p1}
            </p>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              {t.about.p2}
            </p>

            <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {t.about.highlights.map((item) => (
                <div key={item.k} className="bg-[#191919] border border-white/10 rounded-xl p-4">
                  <p className="font-mono text-[11px] tracking-widest text-[#B8F36B] mb-1.5">
                    {item.k}
                  </p>
                  <p className="text-xs sm:text-sm text-[#F2F0EA] font-medium">{item.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 / EXPERIMENTS */}
      <section
        id="experiments"
        className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto border-b border-white/10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#B8F36B] mb-3">
              {t.experiments.label}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em]">
              {t.experiments.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-400 max-w-md leading-relaxed">
            {t.experiments.sub}
          </p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {t.experiments.items.map((exp) => (
            <div
              key={exp.code}
              className="py-7 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#191919]/60 px-4 rounded-xl transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
                <span className="font-mono text-xs text-[#B8F36B] shrink-0">{exp.code}</span>
                <div>
                  <h3 className="font-display font-semibold text-lg sm:text-xl text-[#F2F0EA]">
                    {exp.title}
                  </h3>
                  <p className="text-sm text-neutral-400 mt-1">{exp.desc}</p>
                </div>
              </div>
              <span className="self-start md:self-center font-mono text-xs px-3 py-1 rounded-full bg-[#191919] border border-white/10 text-neutral-300 shrink-0">
                {exp.tag}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 05 / CONTACT */}
      <section id="contact" className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto">
        <div className="bg-[#191919] border border-white/10 rounded-3xl p-8 sm:p-14">
          <p className="font-mono text-xs tracking-[0.16em] text-[#B8F36B] mb-4">
            {t.contact.label}
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-5xl md:text-6xl tracking-[-0.03em] max-w-3xl leading-[1.08] mb-5">
            {t.contact.heading}
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 max-w-xl leading-relaxed mb-9">
            {t.contact.sub}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 mb-12">
            <a
              href="tel:+998913480599"
              className="inline-flex items-center gap-2.5 bg-[#B8F36B] text-[#101010] font-mono text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full hover:bg-[#c8fa85] transition-colors"
            >
              <Phone size={16} />
              <span>{t.contact.callNow}</span>
            </a>

            <a
              href="https://t.me/detri_max"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#101010] text-[#F2F0EA] border border-white/15 hover:border-[#B8F36B]/60 font-mono text-xs sm:text-sm px-6 py-3.5 rounded-full transition-colors"
            >
              <Send size={15} className="text-[#B8F36B]" />
              <span>{t.contact.tgNow}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyPhone}
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-neutral-300 border border-white/10 font-mono text-xs px-4 py-3.5 rounded-full transition-colors"
            >
              {copiedPhone ? <Check size={14} className="text-[#B8F36B]" /> : <Copy size={14} />}
              <span>{copiedPhone ? t.contact.copied : t.contact.copyPhone}</span>
            </button>
          </div>

          <div className="pt-8 border-t border-white/10">
            <p className="font-mono text-[11px] tracking-[0.16em] text-neutral-400 mb-5">
              {t.contact.socialsLabel}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between bg-[#101010] border border-white/10 hover:border-[#B8F36B]/60 rounded-2xl p-4 transition-all"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#191919] border border-white/10 group-hover:border-[#B8F36B]/50 group-hover:text-[#B8F36B] flex items-center justify-center text-[#F2F0EA] transition-colors">
                      {social.icon}
                    </div>
                    <div>
                      <p className="font-display font-semibold text-sm text-[#F2F0EA]">
                        {social.name}
                      </p>
                      <p className="font-mono text-xs text-neutral-400">{social.handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-neutral-500 group-hover:text-[#B8F36B] transition-colors"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-neutral-500">
        <p>{t.footer.rights}</p>
        <p>{t.footer.built}</p>
      </footer>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#191919] border border-white/15 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-9 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <p className="font-mono text-xs text-[#B8F36B] mb-1">
                  {selectedProject.year} — {selectedProject.category[lang]}
                </p>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F2F0EA]">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={t.work.modal.close}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-neutral-300"
              >
                <X size={18} />
              </button>
            </div>

            <div className="py-6 space-y-5 text-sm">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                  {t.work.modal.role}
                </p>
                <p className="text-[#F2F0EA] font-medium">{selectedProject.role[lang]}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                  {t.work.modal.challenge}
                </p>
                <p className="text-neutral-300 leading-relaxed">
                  {selectedProject.challenge[lang]}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                  {t.work.modal.solution}
                </p>
                <p className="text-neutral-300 leading-relaxed">
                  {selectedProject.solution[lang]}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                  {t.work.modal.outcome}
                </p>
                <p className="text-[#B8F36B] leading-relaxed">
                  {selectedProject.outcome[lang]}
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-4">
              <a
                href={selectedProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#B8F36B] text-[#101010] font-mono text-xs font-semibold px-5 py-3 rounded-full hover:bg-[#c8fa85] transition-colors"
              >
                <span>{t.work.modal.openLive}</span>
                <ExternalLink size={14} />
              </a>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="font-mono text-xs text-neutral-400 hover:text-white"
              >
                {t.work.modal.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
