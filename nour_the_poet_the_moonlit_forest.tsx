import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  BookOpen,
  Gamepad2,
  FlaskConical,
  Users,
  Sparkles,
  Feather,
  Mail,
  Home,
  Search,
  Filter,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Plus,
  Edit3,
  Trash2,
  Check,
  X,
  ChevronRight,
  ChevronLeft,
  Moon,
  Sun,
  Download,
  ExternalLink,
  Github,
  Globe,
  Database,
  Copy,
  Menu,
  Star,
  AlertCircle,
  CheckCircle2,
  ArrowUp,
  ArrowDown,
  Send,
  Settings,
  FileText,
  Layers,
  Award,
  GraduationCap,
  Briefcase,
  Wrench,
  Heart,
  VolumeX,
  Volume2,
  LayoutDashboard,
  Inbox,
  Code2,
  Compass,
  Maximize2
} from 'lucide-react';

// ============================================================================
// DEFAULT DATA — Preserving Nour's exact identity & zero fabricated works
// ============================================================================
const STORAGE_KEY = 'nour_moonlit_forest_cms_v1';

const DEFAULT_SETTINGS = {
  displayName: 'Nour The Poet',
  arabicName: 'نور ✨',
  tagline: 'A poet named light, with a universe inside.',
  arabicTagline: 'كلمات من قلب الشعر والفن وجمال الحياة.',
  shortDescription: 'an artist, named after light',
  longIntroduction:
    "'Tis I, Nour, a poet named light. 'Tis I, Nour, a poet, indie author, game dev and artist with many names and passions, who has so many realities within.",
  motto: 'NERD OUT! BE ARTISTIC! BE YOU!',
  interests: [
    'Books',
    'Art',
    'Games',
    'Nature',
    'Writing',
    'Poetry',
    'Technology',
    'Everything that inspires curiosity'
  ],
  personalDetails: 'Muslim, Egyptian, 22, ENFP woman.',
  showPersonalDetails: true,
  currentlyExploring: '',
  publicEmail: '',
  cvUrl: '',
  footerText: '© Nour The Poet — A moonlit forest of words, art, games & technology.',
  portalOrder: ['writing', 'games-art', 'tech-projects', 'collaborations', 'socials', 'about', 'contact'],
  portalVisibility: {
    writing: true,
    'games-art': true,
    'tech-projects': true,
    collaborations: true,
    socials: true,
    about: true,
    contact: true
  }
};

const PORTAL_META = {
  writing: {
    id: 'writing',
    route: '/writing',
    title: "The Writer's Nook",
    subtitle: 'World One',
    description: 'Poetry, short stories, essays, indie books & literary reflections.',
    accent: '#F2C9D5',
    icon: Feather
  },
  'games-art': {
    id: 'games-art',
    route: '/games-art',
    title: "Little Worlds I've Made",
    subtitle: 'World Two',
    description: 'Indie games, prototypes, illustrations & visual development.',
    accent: '#C8D8BE',
    icon: Gamepad2
  },
  'tech-projects': {
    id: 'tech-projects',
    route: '/tech-projects',
    title: 'My Little Laboratory',
    subtitle: 'World Three',
    description: 'Software, embedded systems, AI, robotics & creative engineering.',
    accent: '#C8CCD6',
    icon: FlaskConical
  },
  collaborations: {
    id: 'collaborations',
    route: '/collaborations',
    title: 'Things We Built Together',
    subtitle: 'World Four',
    description: 'Shared notebooks, team projects & collaborative creations.',
    accent: '#E8DCC8',
    icon: Users
  },
  socials: {
    id: 'socials',
    route: '/socials',
    title: 'Elsewhere in My Universe',
    subtitle: 'World Five',
    description: 'Postcards, channels, writing platforms & online windows.',
    accent: '#F2C9D5',
    icon: Sparkles
  },
  about: {
    id: 'about',
    route: '/about',
    title: 'The Girl Behind the Pages',
    subtitle: 'World Six',
    description: 'Identity, cottage library, skills, background & CV.',
    accent: '#C8D8BE',
    icon: BookOpen
  },
  contact: {
    id: 'contact',
    route: '/contact',
    title: 'Leave a Little Letter',
    subtitle: 'World Seven',
    description: 'Collaboration inquiries, friendly notes & the lantern-lit mailbox.',
    accent: '#E8DCC8',
    icon: Mail
  }
};

const DEFAULT_DATA = {
  settings: DEFAULT_SETTINGS,
  writing: [],
  gamesArt: [],
  techProjects: [],
  collaborations: [],
  socials: [],
  about: {
    education: [],
    experience: [],
    skills: [],
    achievements: []
  },
  messages: []
};

// Copy-ready Supabase SQL Schema & RLS policies for production deployment
const SUPABASE_SQL_SCHEMA = `-- ============================================================
-- NOUR THE POET — THE MOONLIT FOREST
-- Production Supabase PostgreSQL Schema & Row Level Security
-- ============================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- 1. SITE SETTINGS
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  display_name text not null default 'Nour The Poet',
  arabic_name text not null default 'نور ✨',
  tagline text,
  arabic_tagline text,
  short_description text,
  long_introduction text,
  motto text,
  interests text[] default '{}',
  personal_details text,
  show_personal_details boolean default true,
  currently_exploring text,
  public_email text,
  cv_url text,
  footer_text text,
  portal_order text[] default array['writing','games-art','tech-projects','collaborations','socials','about','contact'],
  portal_visibility jsonb default '{}'::jsonb,
  updated_at timestamptz default now()
);

-- 2. WRITING & POETRY
create table if not exists public.writing_entries (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique,
  summary text,
  body text not null,
  category text check (category in ('Poetry','Short Stories','Essays','Books & Publications')) default 'Poetry',
  language text check (language in ('EN','AR')) default 'EN',
  tags text[] default '{}',
  cover_image text,
  published_date date default current_date,
  status text check (status in ('draft','published')) default 'draft',
  featured boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 3. GAMES & ART
create table if not exists public.games_art_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  project_type text,
  role text,
  tools text[] default '{}',
  images text[] default '{}',
  demo_url text,
  video_url text,
  external_url text,
  tags text[] default '{}',
  dev_status text default 'In Progress',
  status text check (status in ('draft','published')) default 'draft',
  featured boolean default false,
  created_at timestamptz default now()
);

-- 4. TECH PROJECTS
create table if not exists public.tech_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text,
  problem text,
  solution text,
  contribution text,
  stack text[] default '{}',
  github_url text,
  live_url text,
  category text,
  dev_status text default 'Completed',
  status text check (status in ('draft','published')) default 'draft',
  featured boolean default false,
  created_at timestamptz default now()
);

-- 5. COLLABORATIONS
create table if not exists public.collaborations (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  team text,
  description text,
  role text,
  responsibilities text,
  technologies text[] default '{}',
  outcomes text,
  credits text,
  link_url text,
  status text check (status in ('draft','published')) default 'draft',
  featured boolean default false,
  created_at timestamptz default now()
);

-- 6. SOCIAL PROFILES
create table if not exists public.social_profiles (
  id uuid primary key default gen_random_uuid(),
  platform text not null,
  url text not null,
  description text,
  display_order int default 0,
  status text check (status in ('draft','published')) default 'published',
  created_at timestamptz default now()
);

-- 7. CONTACT MESSAGES (Private — Admin Only Read)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  sender_email text not null,
  category text default 'Friendly Note',
  message text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================
alter table public.site_settings enable row level security;
alter table public.writing_entries enable row level security;
alter table public.games_art_projects enable row level security;
alter table public.tech_projects enable row level security;
alter table public.collaborations enable row level security;
alter table public.social_profiles enable row level security;
alter table public.contact_messages enable row level security;

-- Public read policies (ONLY published records)
create policy "Public read settings" on public.site_settings for select using (true);
create policy "Public read published writing" on public.writing_entries for select using (status = 'published');
create policy "Public read published games_art" on public.games_art_projects for select using (status = 'published');
create policy "Public read published tech" on public.tech_projects for select using (status = 'published');
create policy "Public read published collabs" on public.collaborations for select using (status = 'published');
create policy "Public read published socials" on public.social_profiles for select using (status = 'published');

-- Public can submit contact messages, but NEVER read them
create policy "Public insert contact_messages" on public.contact_messages for insert with check (true);

-- Admin full access (replace email with Nour's authenticated admin email)
-- Recommended: use a custom claim or profiles.role = 'admin' check.
create policy "Admin all writing" on public.writing_entries for all using (auth.role() = 'authenticated');
create policy "Admin all games_art" on public.games_art_projects for all using (auth.role() = 'authenticated');
create policy "Admin all tech" on public.tech_projects for all using (auth.role() = 'authenticated');
create policy "Admin all collabs" on public.collaborations for all using (auth.role() = 'authenticated');
create policy "Admin all socials" on public.social_profiles for all using (auth.role() = 'authenticated');
create policy "Admin all settings" on public.site_settings for all using (auth.role() = 'authenticated');
create policy "Admin read contact_messages" on public.contact_messages for select using (auth.role() = 'authenticated');
create policy "Admin update contact_messages" on public.contact_messages for update using (auth.role() = 'authenticated');
create policy "Admin delete contact_messages" on public.contact_messages for delete using (auth.role() = 'authenticated');
`;

// ============================================================================
// UTILITY HELPERS
// ============================================================================
function getMoonPhaseInfo() {
  const now = new Date();
  const synodic = 29.53058867;
  const knownNewMoon = new Date('2025-01-29T12:36:00Z');
  const diffDays = (now.getTime() - knownNewMoon.getTime()) / (1000 * 60 * 60 * 24);
  const phase = ((diffDays % synodic) + synodic) % synodic;
  if (phase < 1.84566) return { name: 'New Moon', symbol: '🌑' };
  if (phase < 5.53699) return { name: 'Waxing Crescent', symbol: '🌒' };
  if (phase < 9.22831) return { name: 'First Quarter', symbol: '🌓' };
  if (phase < 12.91963) return { name: 'Waxing Gibbous', symbol: '🌔' };
  if (phase < 16.61096) return { name: 'Full Moon', symbol: '🌕' };
  if (phase < 20.30228) return { name: 'Waning Gibbous', symbol: '🌖' };
  if (phase < 23.99361) return { name: 'Last Quarter', symbol: '🌗' };
  if (phase < 27.68493) return { name: 'Waning Crescent', symbol: '🌘' };
  return { name: 'New Moon', symbol: '🌑' };
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DATA;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_DATA,
      ...parsed,
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
      about: { ...DEFAULT_DATA.about, ...(parsed.about || {}) }
    };
  } catch {
    return DEFAULT_DATA;
  }
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

// ============================================================================
// ATMOSPHERIC COMPONENTS: Fireflies, Forest SVG, Botanical Border
// ============================================================================
function Fireflies({ reducedMotion }) {
  const flies = useMemo(
    () =>
      Array.from({ length: 16 }).map((_, i) => ({
        id: i,
        left: `${6 + (i * 19 + (i % 3) * 7) % 88}%`,
        top: `${10 + (i * 23 + (i % 5) * 9) % 78}%`,
        size: 3 + (i % 3),
        delay: `${(i * 0.7) % 6}s`,
        duration: `${7 + (i % 5) * 2}s`
      })),
    []
  );

  if (reducedMotion) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {flies.map((f) => (
        <span
          key={f.id}
          className="firefly-dot absolute rounded-full"
          style={{
            left: f.left,
            top: f.top,
            width: `${f.size}px`,
            height: `${f.size}px`,
            animationDelay: f.delay,
            animationDuration: f.duration
          }}
        />
      ))}
    </div>
  );
}

function PortalIllustration({ id }) {
  const stroke = '#E8DCC8';
  const softPink = '#F2C9D5';
  const sage = '#C8D8BE';
  const silver = '#C8CCD6';

  switch (id) {
    case 'writing':
      // Flower-covered archway
      return (
        <svg viewBox="0 0 120 90" className="w-24 h-20 mx-auto" fill="none" aria-hidden="true">
          <path d="M25 82 V42 C25 18 95 18 95 42 V82" stroke={sage} strokeWidth="3" strokeLinecap="round" />
          <path d="M33 82 V44 C33 25 87 25 87 44 V82" stroke={stroke} strokeWidth="1.5" strokeDasharray="3 4" />
          <circle cx="32" cy="36" r="4" fill={softPink} opacity="0.9" />
          <circle cx="60" cy="20" r="4.5" fill={softPink} opacity="0.95" />
          <circle cx="88" cy="36" r="4" fill={softPink} opacity="0.9" />
          <path d="M46 68 L60 62 L74 68 L74 56 L60 50 L46 56 Z" fill="#F7F2E8" opacity="0.9" />
          <line x1="60" y1="50" x2="60" y2="62" stroke="#819B83" strokeWidth="1.2" />
        </svg>
      );
    case 'games-art':
      // Illuminated book & pixel sparkle clearing
      return (
        <svg viewBox="0 0 120 90" className="w-24 h-20 mx-auto" fill="none" aria-hidden="true">
          <rect x="30" y="34" width="60" height="40" rx="4" fill="#24344F" stroke={sage} strokeWidth="2" />
          <path d="M34 38 H58 V70 H34 Z" fill="#F7F2E8" opacity="0.9" />
          <path d="M62 38 H86 V70 H62 Z" fill="#E8DCC8" opacity="0.9" />
          <rect x="52" y="16" width="6" height="6" fill={softPink} />
          <rect x="64" y="12" width="5" height="5" fill={sage} />
          <rect x="74" y="20" width="4" height="4" fill={silver} />
          <path d="M42 46 H52 M42 52 H50 M68 46 H78 M68 52 H76" stroke="#819B83" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'tech-projects':
      // Observatory dome & subtle circuit lines
      return (
        <svg viewBox="0 0 120 90" className="w-24 h-20 mx-auto" fill="none" aria-hidden="true">
          <path d="M30 78 V52 C30 30 90 30 90 52 V78 Z" fill="#24344F" stroke={silver} strokeWidth="2" />
          <line x1="60" y1="30" x2="60" y2="16" stroke={silver} strokeWidth="1.5" />
          <circle cx="60" cy="14" r="3.5" fill={softPink} />
          <circle cx="60" cy="52" r="10" stroke={sage} strokeWidth="1.5" />
          <circle cx="60" cy="52" r="3" fill={sage} />
          <path d="M18 68 H30 M90 68 H102" stroke={sage} strokeWidth="1.5" />
          <circle cx="16" cy="68" r="2.5" fill={silver} />
          <circle cx="104" cy="68" r="2.5" fill={silver} />
        </svg>
      );
    case 'collaborations':
      // Interconnected branches
      return (
        <svg viewBox="0 0 120 90" className="w-24 h-20 mx-auto" fill="none" aria-hidden="true">
          <path d="M30 76 C30 50 55 50 60 32 C65 50 90 50 90 76" stroke={sage} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="60" cy="28" r="7" fill={softPink} opacity="0.9" />
          <circle cx="30" cy="62" r="5.5" fill={stroke} />
          <circle cx="90" cy="62" r="5.5" fill={stroke} />
          <circle cx="60" cy="54" r="4.5" fill={silver} />
          <path d="M30 62 L60 54 L90 62" stroke={silver} strokeWidth="1.2" strokeDasharray="3 3" />
        </svg>
      );
    case 'socials':
      // Floating postcards
      return (
        <svg viewBox="0 0 120 90" className="w-24 h-20 mx-auto" fill="none" aria-hidden="true">
          <rect x="24" y="34" width="44" height="32" rx="3" transform="rotate(-8 24 34)" fill="#F7F2E8" stroke={sage} strokeWidth="1.5" />
          <rect x="52" y="28" width="44" height="32" rx="3" transform="rotate(6 52 28)" fill="#E8DCC8" stroke={softPink} strokeWidth="1.5" />
          <circle cx="82" cy="40" r="4" fill={softPink} />
          <path d="M36 52 L44 44 L52 50" stroke="#819B83" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="48" cy="20" r="2.5" fill={silver} />
          <circle cx="98" cy="22" r="2" fill={softPink} />
        </svg>
      );
    case 'about':
      // Cottage-library doorway
      return (
        <svg viewBox="0 0 120 90" className="w-24 h-20 mx-auto" fill="none" aria-hidden="true">
          <path d="M22 46 L60 18 L98 46" stroke={sage} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="34" y="46" width="52" height="34" rx="2" fill="#E8DCC8" opacity="0.92" />
          <path d="M49 80 V58 C49 52 71 52 71 58 V80 Z" fill="#819B83" />
          <circle cx="66" cy="68" r="2" fill="#F2C9D5" />
          <circle cx="60" cy="34" r="4" fill="#24344F" stroke="#F7F2E8" strokeWidth="1.5" />
        </svg>
      );
    case 'contact':
    default:
      // Lantern-lit mailbox
      return (
        <svg viewBox="0 0 120 90" className="w-24 h-20 mx-auto" fill="none" aria-hidden="true">
          <line x1="60" y1="54" x2="60" y2="82" stroke={stroke} strokeWidth="3" />
          <path d="M36 54 V38 C36 28 84 28 84 38 V54 Z" fill="#24344F" stroke={sage} strokeWidth="2" />
          <rect x="46" y="42" width="28" height="10" rx="2" fill="#F7F2E8" />
          <path d="M46 42 L60 49 L74 42" stroke="#819B83" strokeWidth="1.2" />
          <circle cx="94" cy="28" r="5" fill={softPink} opacity="0.9" />
          <circle cx="94" cy="28" r="9" stroke={softPink} strokeWidth="1" opacity="0.4" />
        </svg>
      );
  }
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  const [store, setStore] = useState(loadStore);
  const [route, setRoute] = useState('home');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);
  const [readingEntry, setReadingEntry] = useState(null);
  const [toast, setToast] = useState(null);

  const moonPhase = useMemo(() => getMoonPhaseInfo(), []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [store]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  const navigate = (newRoute) => {
    setRoute(newRoute);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const { settings } = store;

  const visiblePortals = useMemo(() => {
    const order = settings.portalOrder || Object.keys(PORTAL_META);
    return order
      .filter((id) => PORTAL_META[id] && settings.portalVisibility?.[id] !== false)
      .map((id) => PORTAL_META[id]);
  }, [settings]);

  return (
    <div
      className={`min-h-screen flex flex-col selection:bg-[#F2C9D5] selection:text-[#18251F] ${
        reducedMotion ? 'reduced-motion' : ''
      }`}
      style={{
        backgroundColor: '#18251F',
        color: '#F7F2E8',
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
      }}
    >
      {/* Google Fonts & Custom Enchanted Forest Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .font-serif-literary {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .font-arabic {
          font-family: 'Amiri', 'Noto Naskh Arabic', serif;
        }
        .parchment-card {
          background-color: #F7F2E8;
          color: #343B38;
          border: 1px solid #E8DCC8;
          box-shadow: 0 12px 32px -12px rgba(0, 0, 0, 0.35);
        }
        .parchment-soft {
          background-color: #E8DCC8;
          color: #343B38;
        }
        .firefly-dot {
          background: radial-gradient(circle, #FFF8E1 0%, #F2C9D5 55%, rgba(242,201,213,0) 100%);
          box-shadow: 0 0 10px 2px rgba(247, 242, 232, 0.65);
          animation: floatFirefly 9s ease-in-out infinite alternate;
        }
        @keyframes floatFirefly {
          0% { transform: translate(0px, 0px) scale(0.8); opacity: 0.25; }
          40% { opacity: 0.9; }
          70% { transform: translate(18px, -24px) scale(1.15); opacity: 0.55; }
          100% { transform: translate(-12px, -38px) scale(0.85); opacity: 0.2; }
        }
        @keyframes gentleGlow {
          0%, 100% { box-shadow: 0 0 18px rgba(200, 216, 190, 0.16); }
          50% { box-shadow: 0 0 28px rgba(242, 201, 213, 0.28); }
        }
        .portal-card {
          transition: transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .portal-card:hover, .portal-card:focus-visible {
          transform: translateY(-4px);
          border-color: #F2C9D5;
          box-shadow: 0 14px 32px -8px rgba(242, 201, 213, 0.22);
        }
        .reduced-motion .firefly-dot,
        .reduced-motion .portal-card {
          animation: none !important;
          transition: none !important;
        }
      `}</style>

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-2xl border text-sm font-medium"
          style={{
            backgroundColor: toast.type === 'error' ? '#4A1F28' : '#24344F',
            borderColor: toast.type === 'error' ? '#F2C9D5' : '#C8D8BE',
            color: '#F7F2E8'
          }}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-[#F2C9D5]" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#C8D8BE]" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* GLOBAL HEADER */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md"
        style={{ backgroundColor: 'rgba(24, 37, 31, 0.88)', borderColor: 'rgba(200, 216, 190, 0.2)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Wordmark */}
          <button
            onClick={() => navigate('home')}
            className="flex items-center gap-2.5 text-left group focus:outline-none focus:ring-2 focus:ring-[#F2C9D5] rounded-lg p-1"
          >
            <Moon className="w-5 h-5 text-[#F2C9D5] group-hover:rotate-12 transition-transform" />
            <span className="font-serif-literary text-xl sm:text-2xl font-semibold tracking-wide text-[#F7F2E8]">
              {settings.displayName}
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            <button
              onClick={() => navigate('home')}
              className={`px-3 py-1.5 rounded-lg text-sm transition ${
                route === 'home'
                  ? 'bg-[#C8D8BE]/20 text-[#C8D8BE] font-medium'
                  : 'text-[#E8DCC8] hover:text-[#F7F2E8] hover:bg-white/5'
              }`}
            >
              Forest
            </button>
            {visiblePortals.map((p) => (
              <button
                key={p.id}
                onClick={() => navigate(p.id)}
                className={`px-3 py-1.5 rounded-lg text-sm transition ${
                  route === p.id
                    ? 'bg-[#C8D8BE]/20 text-[#C8D8BE] font-medium'
                    : 'text-[#E8DCC8] hover:text-[#F7F2E8] hover:bg-white/5'
                }`}
              >
                {p.id === 'writing' && 'Writing'}
                {p.id === 'games-art' && 'Games & Art'}
                {p.id === 'tech-projects' && 'Lab'}
                {p.id === 'collaborations' && 'Collabs'}
                {p.id === 'socials' && 'Socials'}
                {p.id === 'about' && 'About'}
                {p.id === 'contact' && 'Contact'}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setReducedMotion((v) => !v)}
              title={reducedMotion ? 'Enable Forest Animations' : 'Reduce Motion'}
              aria-label={reducedMotion ? 'Enable Forest Animations' : 'Reduce Motion'}
              className="p-2 rounded-lg border border-[#C8D8BE]/25 text-[#C8D8BE] hover:bg-[#C8D8BE]/10 transition"
            >
              {reducedMotion ? <VolumeX className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
            </button>

            <button
              onClick={() => navigate('admin')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border transition ${
                route === 'admin'
                  ? 'bg-[#F2C9D5] text-[#18251F] border-[#F2C9D5] font-medium'
                  : 'border-[#C8D8BE]/30 text-[#F7F2E8] hover:border-[#F2C9D5] hover:text-[#F2C9D5]'
              }`}
            >
              {adminAuthenticated ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">Admin</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Navigation Menu"
              className="lg:hidden p-2 rounded-lg border border-[#C8D8BE]/25 text-[#F7F2E8]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            className="lg:hidden border-t px-4 py-4 space-y-1.5"
            style={{ backgroundColor: '#18251F', borderColor: 'rgba(200, 216, 190, 0.2)' }}
          >
            <button
              onClick={() => navigate('home')}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left text-sm ${
                route === 'home' ? 'bg-[#C8D8BE]/20 text-[#C8D8BE] font-medium' : 'text-[#F7F2E8]'
              }`}
            >
              <Home className="w-4 h-4" /> Enter the Forest (Home)
            </button>
            {visiblePortals.map((p) => {
              const Icon = p.icon;
              return (
                <button
                  key={p.id}
                  onClick={() => navigate(p.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left text-sm ${
                    route === p.id ? 'bg-[#C8D8BE]/20 text-[#C8D8BE] font-medium' : 'text-[#E8DCC8]'
                  }`}
                >
                  <Icon className="w-4 h-4 text-[#F2C9D5]" /> {p.title}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* BREADCRUMB BAR (Inner Worlds) */}
      {route !== 'home' && (
        <div
          className="border-b px-4 sm:px-6 lg:px-8 py-2.5"
          style={{ backgroundColor: 'rgba(36, 52, 79, 0.35)', borderColor: 'rgba(200, 216, 190, 0.14)' }}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between text-xs sm:text-sm text-[#C8CCD6]">
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('home')}
                className="hover:text-[#F2C9D5] transition flex items-center gap-1"
              >
                <Home className="w-3.5 h-3.5" /> The Moonlit Forest
              </button>
              <ChevronRight className="w-3.5 h-3.5 opacity-50" />
              <span className="text-[#F7F2E8] font-medium">
                {route === 'admin' ? 'Admin Dashboard' : PORTAL_META[route]?.title || route}
              </span>
            </div>
            <span className="hidden sm:inline text-[#C8D8BE]/80">
              {moonPhase.symbol} {moonPhase.name}
            </span>
          </div>
        </div>
      )}

      {/* MAIN VIEW ROUTER */}
      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            settings={settings}
            portals={visiblePortals}
            moonPhase={moonPhase}
            reducedMotion={reducedMotion}
            onNavigate={navigate}
          />
        )}

        {route === 'writing' && (
          <WritingWorld
            entries={store.writing.filter((w) => w.status === 'published')}
            onRead={(entry) => setReadingEntry(entry)}
            onGoAdmin={() => navigate('admin')}
          />
        )}

        {route === 'games-art' && (
          <GamesArtWorld
            projects={store.gamesArt.filter((p) => p.status === 'published')}
            onGoAdmin={() => navigate('admin')}
          />
        )}

        {route === 'tech-projects' && (
          <TechLabWorld
            projects={store.techProjects.filter((p) => p.status === 'published')}
            onGoAdmin={() => navigate('admin')}
          />
        )}

        {route === 'collaborations' && (
          <CollaborationsWorld
            items={store.collaborations.filter((c) => c.status === 'published')}
            onGoAdmin={() => navigate('admin')}
          />
        )}

        {route === 'socials' && (
          <SocialsWorld
            socials={store.socials.filter((s) => s.status === 'published')}
            onGoAdmin={() => navigate('admin')}
          />
        )}

        {route === 'about' && (
          <AboutWorld settings={settings} about={store.about} onNavigate={navigate} />
        )}

        {route === 'contact' && (
          <ContactWorld
            settings={settings}
            onSubmitMessage={(msg) => {
              setStore((prev) => ({
                ...prev,
                messages: [{ id: generateId(), ...msg, isRead: false, createdAt: new Date().toISOString() }, ...prev.messages]
              }));
              showToast('Your letter has been gently placed in the mailbox.');
            }}
          />
        )}

        {route === 'admin' && (
          <AdminDashboard
            store={store}
            setStore={setStore}
            authenticated={adminAuthenticated}
            setAuthenticated={setAdminAuthenticated}
            showToast={showToast}
          />
        )}
      </main>

      {/* DISTRACTION-FREE READING MODE MODAL */}
      {readingEntry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#18251F]/90 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reading-title"
        >
          <div className="parchment-card w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 sm:p-10 relative">
            <button
              onClick={() => setReadingEntry(null)}
              aria-label="Close Reading Mode"
              className="sticky top-0 float-right p-2 rounded-full bg-[#E8DCC8] text-[#343B38] hover:bg-[#F2C9D5] transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6" dir={readingEntry.language === 'AR' ? 'rtl' : 'ltr'}>
              <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-[#819B83] font-semibold mb-2">
                <span>{readingEntry.category}</span>
                <span>•</span>
                <span>{readingEntry.language === 'AR' ? 'العربية' : 'English'}</span>
                {readingEntry.publishedDate && (
                  <>
                    <span>•</span>
                    <span>{readingEntry.publishedDate}</span>
                  </>
                )}
              </div>
              <h2
                id="reading-title"
                className={`text-3xl sm:text-4xl font-semibold text-[#18251F] mb-3 ${
                  readingEntry.language === 'AR' ? 'font-arabic leading-relaxed' : 'font-serif-literary'
                }`}
              >
                {readingEntry.title}
              </h2>
              {readingEntry.summary && (
                <p className="italic text-[#343B38]/80 text-base border-l-2 border-[#F2C9D5] pl-3">
                  {readingEntry.summary}
                </p>
              )}
            </div>

            <div className="border-t border-[#E8DCC8] pt-6">
              <div
                dir={readingEntry.language === 'AR' ? 'rtl' : 'ltr'}
                className={`whitespace-pre-wrap text-lg leading-relaxed text-[#343B38] ${
                  readingEntry.language === 'AR'
                    ? 'font-arabic text-xl leading-[2.1]'
                    : readingEntry.category === 'Poetry'
                    ? 'font-serif-literary italic text-xl leading-[1.9]'
                    : 'font-serif-literary text-lg leading-[1.85]'
                }`}
              >
                {readingEntry.body}
              </div>
            </div>

            {readingEntry.tags?.length > 0 && (
              <div className="mt-8 pt-4 border-t border-[#E8DCC8] flex flex-wrap gap-2">
                {readingEntry.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-full text-xs bg-[#E8DCC8] text-[#343B38]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer
        className="border-t py-8 px-4 sm:px-6 lg:px-8 mt-16"
        style={{ backgroundColor: '#121C17', borderColor: 'rgba(200, 216, 190, 0.16)' }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#C8CCD6]">
          <div className="text-center sm:text-left">
            <p className="font-serif-literary text-lg text-[#F7F2E8]">
              {settings.displayName}{' '}
              <span className="font-arabic text-[#F2C9D5] ml-1">{settings.arabicName}</span>
            </p>
            <p className="text-xs text-[#C8D8BE]/80 mt-0.5">{settings.footerText}</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <button onClick={() => navigate('writing')} className="hover:text-[#F2C9D5] transition">
              Writing
            </button>
            <button onClick={() => navigate('about')} className="hover:text-[#F2C9D5] transition">
              About
            </button>
            <button onClick={() => navigate('contact')} className="hover:text-[#F2C9D5] transition">
              Contact
            </button>
            <button onClick={() => navigate('admin')} className="hover:text-[#F2C9D5] transition">
              Admin
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ============================================================================
// HOMEPAGE — THE MOONLIT FOREST ENTRANCE
// ============================================================================
function HomePage({ settings, portals, moonPhase, reducedMotion, onNavigate }) {
  const portalsRef = useRef(null);

  const scrollToPortals = () => {
    portalsRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div>
      {/* HERO */}
      <section
        className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b"
        style={{
          background:
            'radial-gradient(ellipse at 50% 18%, rgba(36, 52, 79, 0.92) 0%, rgba(24, 37, 31, 1) 70%)',
          borderColor: 'rgba(200, 216, 190, 0.16)'
        }}
      >
        <Fireflies reducedMotion={reducedMotion} />

        {/* Subtle Luminous Moon */}
        <div
          className="pointer-events-none absolute top-10 right-[10%] sm:right-[16%] w-24 h-24 sm:w-32 sm:h-32 rounded-full opacity-90"
          aria-hidden="true"
          style={{
            background: 'radial-gradient(circle at 35% 35%, #F7F2E8 0%, #C8CCD6 68%, rgba(200,204,214,0.1) 100%)',
            boxShadow: '0 0 60px 18px rgba(247, 242, 232, 0.18)'
          }}
        />

        {/* Layered SVG Forest Silhouettes */}
        <svg
          className="pointer-events-none absolute bottom-0 left-0 w-full h-36 sm:h-48 opacity-40"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,200 L0,130 L45,95 L80,145 L140,75 L200,150 L260,110 L330,155 L410,90 L480,145 L560,115 L640,160 L720,95 L800,150 L880,105 L960,155 L1040,85 L1120,145 L1200,100 L1280,150 L1360,80 L1440,135 L1440,200 Z"
            fill="#121C17"
          />
          <path
            d="M0,200 L0,160 L90,120 L170,165 L270,125 L360,170 L460,130 L570,175 L690,128 L810,170 L930,135 L1050,172 L1170,125 L1290,168 L1440,130 L1440,200 Z"
            fill="#0D1511"
          />
        </svg>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Moon phase badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C8D8BE]/30 bg-[#18251F]/60 text-xs sm:text-sm text-[#C8D8BE] mb-6 backdrop-blur-sm">
            <span>{moonPhase.symbol}</span>
            <span>{moonPhase.name}</span>
            <span className="opacity-40">•</span>
            <span className="font-arabic text-[#F2C9D5]">{settings.arabicName}</span>
          </div>

          <h1 className="font-serif-literary text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#F7F2E8] leading-tight">
            {settings.displayName}
          </h1>

          <p className="font-serif-literary italic text-2xl sm:text-3xl text-[#F2C9D5] mt-4">
            "{settings.tagline}"
          </p>

          <p
            dir="rtl"
            className="font-arabic text-xl sm:text-2xl text-[#C8D8BE] mt-3 leading-relaxed"
          >
            {settings.arabicTagline}
          </p>

          <p className="max-w-xl mx-auto text-sm sm:text-base text-[#E8DCC8]/90 mt-5 leading-relaxed">
            {settings.shortDescription}
          </p>

          {/* Optional Currently Exploring Banner */}
          {settings.currentlyExploring && (
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#24344F]/70 border border-[#C8CCD6]/25 text-xs sm:text-sm text-[#F7F2E8]">
              <Sparkles className="w-4 h-4 text-[#F2C9D5]" />
              <span className="text-[#C8D8BE] font-medium">Currently exploring:</span>
              <span>{settings.currentlyExploring}</span>
            </div>
          )}

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={scrollToPortals}
              className="px-7 py-3.5 rounded-full font-medium text-[#18251F] bg-[#C8D8BE] hover:bg-[#F2C9D5] transition shadow-lg shadow-[#C8D8BE]/20 flex items-center gap-2"
            >
              <Compass className="w-4 h-4" />
              Enter My Little Universe
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="px-6 py-3.5 rounded-full font-medium text-[#F7F2E8] border border-[#C8D8BE]/40 hover:border-[#F2C9D5] hover:text-[#F2C9D5] transition"
            >
              Meet Nour
            </button>
          </div>
        </div>
      </section>

      {/* SEVEN MAGICAL PORTALS */}
      <section ref={portalsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C8D8BE] font-semibold mb-2">
            Seven Enchanted Pathways
          </p>
          <h2 className="font-serif-literary text-3xl sm:text-4xl font-semibold text-[#F7F2E8]">
            Choose a Portal to Explore
          </h2>
          <p className="text-sm sm:text-base text-[#C8CCD6] mt-2">
            Every glowing doorway leads to a different corner of this moonlit forest.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portals.map((portal) => (
            <button
              key={portal.id}
              onClick={() => onNavigate(portal.id)}
              className="portal-card text-left rounded-2xl p-6 border bg-[#24344F]/35 backdrop-blur-sm flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-[#F2C9D5]"
              style={{ borderColor: 'rgba(200, 216, 190, 0.25)' }}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#C8D8BE] font-semibold">
                    {portal.subtitle}
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#F2C9D5]" />
                </div>

                <div className="py-2 mb-3">
                  <PortalIllustration id={portal.id} />
                </div>

                <h3 className="font-serif-literary text-2xl font-semibold text-[#F7F2E8] mb-2">
                  {portal.title}
                </h3>
                <p className="text-sm text-[#E8DCC8]/85 leading-relaxed">
                  {portal.description}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-white/10 text-xs font-medium text-[#F2C9D5] flex items-center gap-1.5">
                <span>Step through portal</span>
                <Sparkles className="w-3.5 h-3.5" />
              </div>
            </button>
          ))}
        </div>

        {/* Poetic Motto Strip */}
        <div className="mt-16 parchment-card rounded-2xl p-8 text-center max-w-3xl mx-auto">
          <p className="font-serif-literary italic text-lg sm:text-xl text-[#343B38] leading-relaxed">
            "{settings.longIntroduction}"
          </p>
          <p className="mt-4 text-xs sm:text-sm uppercase tracking-[0.2em] font-bold text-[#819B83]">
            {settings.motto}
          </p>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// WORLD ONE — THE WRITER'S NOOK (/writing)
// ============================================================================
function WritingWorld({ entries, onRead, onGoAdmin }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [language, setLanguage] = useState('All');

  const categories = ['All', 'Poetry', 'Short Stories', 'Essays', 'Books & Publications'];

  const filtered = useMemo(() => {
    return entries.filter((item) => {
      const matchesCat = category === 'All' || item.category === category;
      const matchesLang = language === 'All' || item.language === language;
      const q = search.toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        (item.summary || '').toLowerCase().includes(q) ||
        (item.body || '').toLowerCase().includes(q);
      return matchesCat && matchesLang && matchesQuery;
    });
  }, [entries, search, category, language]);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <WorldHeader
        subtitle="World One"
        title="The Writer's Nook"
        description="A cozy moonlit library of poetry, short stories, essays, and indie publications. Line breaks, stanzas, and Arabic RTL rendering are faithfully preserved."
        icon={Feather}
      />

      {/* Search & Filters */}
      <div className="parchment-card rounded-2xl p-4 sm:p-5 mb-8 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#819B83] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search poems, essays, books..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-white/80 border border-[#E8DCC8] text-sm text-[#343B38] focus:outline-none focus:ring-2 focus:ring-[#819B83]"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by category"
            className="px-3 py-2 rounded-lg bg-white/80 border border-[#E8DCC8] text-sm text-[#343B38]"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Filter by language"
            className="px-3 py-2 rounded-lg bg-white/80 border border-[#E8DCC8] text-sm text-[#343B38]"
          >
            <option value="All">All Languages</option>
            <option value="EN">English (LTR)</option>
            <option value="AR">العربية (RTL)</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyWorldState
          icon={Feather}
          title="The shelves are waiting for Nour's words"
          description="No published writings match your filter yet. Add poems, stories, essays, or books from the Admin Dashboard — original formatting and line breaks are preserved automatically."
          actionLabel="Open Admin Dashboard"
          onAction={onGoAdmin}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((entry) => (
            <article
              key={entry.id}
              dir={entry.language === 'AR' ? 'rtl' : 'ltr'}
              className="parchment-card rounded-2xl p-6 flex flex-col justify-between hover:shadow-2xl transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#819B83] font-semibold mb-2">
                  <span>{entry.category}</span>
                  <span>{entry.language === 'AR' ? 'العربية' : 'EN'}</span>
                </div>
                <h3
                  className={`text-2xl font-semibold text-[#18251F] mb-2 ${
                    entry.language === 'AR' ? 'font-arabic' : 'font-serif-literary'
                  }`}
                >
                  {entry.title}
                </h3>
                {entry.summary && (
                  <p className="text-sm text-[#343B38]/80 mb-3 italic">{entry.summary}</p>
                )}
                <p
                  className={`text-sm text-[#343B38]/85 line-clamp-4 whitespace-pre-wrap ${
                    entry.language === 'AR' ? 'font-arabic text-base leading-relaxed' : 'font-serif-literary italic text-base'
                  }`}
                >
                  {entry.body}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#E8DCC8] flex items-center justify-between">
                <span className="text-xs text-[#343B38]/60">{entry.publishedDate || ''}</span>
                <button
                  onClick={() => onRead(entry)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#24344F] hover:text-[#819B83] transition"
                >
                  <Maximize2 className="w-3.5 h-3.5" /> Read
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

// ============================================================================
// WORLD TWO — LITTLE WORLDS I'VE MADE (/games-art)
// ============================================================================
function GamesArtWorld({ projects, onGoAdmin }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <WorldHeader
        subtitle="World Two"
        title="Little Worlds I've Made"
        description="An enchanted clearing for indie games, prototypes, digital & traditional art, character design, and visual development."
        icon={Gamepad2}
      />

      {projects.length === 0 ? (
        <EmptyWorldState
          icon={Gamepad2}
          title="A quiet clearing ready for new worlds"
          description="No games or art projects have been published yet. Use the Admin Dashboard to add indie games, prototypes, illustrations, tools, and demo links."
          actionLabel="Add in Admin"
          onAction={onGoAdmin}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div key={p.id} className="parchment-card rounded-2xl overflow-hidden flex flex-col">
              {p.imageUrl && (
                <img
                  src={p.imageUrl}
                  alt={p.title}
                  className="w-full h-44 object-cover bg-[#E8DCC8]"
                />
              )}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-[#819B83]">{p.projectType || 'Indie Project'}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#E8DCC8] text-[#343B38]">
                      {p.devStatus || 'In Progress'}
                    </span>
                  </div>
                  <h3 className="font-serif-literary text-2xl font-semibold text-[#18251F] mb-2">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#343B38]/85 mb-3">{p.description}</p>
                  {p.role && (
                    <p className="text-xs text-[#343B38]/75 mb-2">
                      <strong>Role:</strong> {p.role}
                    </p>
                  )}
                  {p.tools?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {p.tools.map((t, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md text-xs bg-[#C8D8BE]/45 text-[#18251F]">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                {(p.demoUrl || p.videoUrl) && (
                  <div className="mt-4 pt-3 border-t border-[#E8DCC8] flex flex-wrap gap-3 text-xs font-semibold">
                    {p.demoUrl && (
                      <a
                        href={p.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#24344F] hover:text-[#819B83]"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Demo
                      </a>
                    )}
                    {p.videoUrl && (
                      <a
                        href={p.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#24344F] hover:text-[#819B83]"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Video
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

// ============================================================================
// WORLD THREE — MY LITTLE LABORATORY (/tech-projects)
// ============================================================================
function TechLabWorld({ projects, onGoAdmin }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <WorldHeader
        subtitle="World Three"
        title="My Little Laboratory"
        description="An enchanted forest observatory for software, embedded systems, AI, robotics, and technical experiments."
        icon={FlaskConical}
      />

      {projects.length === 0 ? (
        <EmptyWorldState
          icon={FlaskConical}
          title="The observatory instruments are standing by"
          description="No technical projects are published yet. Add your engineering builds, problem statements, tech stacks, and GitHub links in the Admin Dashboard."
          actionLabel="Add Tech Project"
          onAction={onGoAdmin}
        />
      ) : (
        <div className="space-y-6">
          {projects.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl p-6 border bg-[#24344F]/55 backdrop-blur-sm"
              style={{ borderColor: 'rgba(200, 204, 214, 0.25)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="font-serif-literary text-2xl sm:text-3xl font-semibold text-[#F7F2E8]">
                  {p.title}
                </h3>
                <span className="px-3 py-1 rounded-full text-xs bg-[#C8D8BE]/20 text-[#C8D8BE] border border-[#C8D8BE]/30">
                  {p.devStatus || 'Completed'}
                </span>
              </div>
              <p className="text-sm text-[#E8DCC8] mb-4">{p.summary}</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-[#C8CCD6] mb-4">
                {p.problem && (
                  <div className="p-3 rounded-xl bg-[#18251F]/60 border border-white/10">
                    <p className="font-semibold text-[#F2C9D5] mb-1">Problem / Motivation</p>
                    <p>{p.problem}</p>
                  </div>
                )}
                {p.solution && (
                  <div className="p-3 rounded-xl bg-[#18251F]/60 border border-white/10">
                    <p className="font-semibold text-[#C8D8BE] mb-1">Solution</p>
                    <p>{p.solution}</p>
                  </div>
                )}
                {p.contribution && (
                  <div className="p-3 rounded-xl bg-[#18251F]/60 border border-white/10">
                    <p className="font-semibold text-[#E8DCC8] mb-1">Nour's Contribution</p>
                    <p>{p.contribution}</p>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {p.stack?.map((s, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-md text-xs bg-[#18251F] text-[#C8D8BE] border border-[#C8D8BE]/25">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-xs font-medium">
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#F7F2E8] hover:text-[#F2C9D5]"
                    >
                      <Github className="w-4 h-4" /> GitHub
                    </a>
                  )}
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#C8D8BE] hover:text-[#F2C9D5]"
                    >
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

// ============================================================================
// WORLD FOUR — THINGS WE BUILT TOGETHER (/collaborations)
// ============================================================================
function CollaborationsWorld({ items, onGoAdmin }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <WorldHeader
        subtitle="World Four"
        title="Things We Built Together"
        description="A forest workshop of interconnected branches, shared notebooks, and collaborative projects—clearly honoring Nour's role alongside the team."
        icon={Users}
      />

      {items.length === 0 ? (
        <EmptyWorldState
          icon={Users}
          title="Shared notebooks are waiting to be opened"
          description="No collaborations have been published yet. Add team projects with clear credit and Nour's specific responsibilities in the Admin Dashboard."
          actionLabel="Add Collaboration"
          onAction={onGoAdmin}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((c) => (
            <div key={c.id} className="parchment-card rounded-2xl p-6 space-y-3">
              <h3 className="font-serif-literary text-2xl font-semibold text-[#18251F]">{c.title}</h3>
              {c.team && (
                <p className="text-xs text-[#819B83] font-semibold">Team: {c.team}</p>
              )}
              <p className="text-sm text-[#343B38]/85">{c.description}</p>
              {c.role && (
                <div className="p-3 rounded-xl bg-[#E8DCC8]/60 text-xs text-[#343B38]">
                  <strong>Nour's Role:</strong> {c.role}
                  {c.responsibilities && <p className="mt-1">{c.responsibilities}</p>}
                </div>
              )}
              {c.outcomes && (
                <p className="text-xs text-[#343B38]/80">
                  <strong>Outcomes:</strong> {c.outcomes}
                </p>
              )}
              {c.credits && (
                <p className="text-xs italic text-[#343B38]/70">Credits: {c.credits}</p>
              )}
              {c.linkUrl && (
                <a
                  href={c.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#24344F] hover:text-[#819B83]"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> View Project
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

// ============================================================================
// WORLD FIVE — ELSEWHERE IN MY UNIVERSE (/socials)
// ============================================================================
function SocialsWorld({ socials, onGoAdmin }) {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <WorldHeader
        subtitle="World Five"
        title="Elsewhere in My Universe"
        description="Postcards, writing platforms, art accounts, and glowing windows across the web."
        icon={Sparkles}
      />

      {socials.length === 0 ? (
        <EmptyWorldState
          icon={Globe}
          title="No postcards pinned yet"
          description="Real social media profile URLs can be added through the Admin Dashboard. No handles or follower counts are ever fabricated."
          actionLabel="Add Social Profile"
          onAction={onGoAdmin}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {socials.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="parchment-card rounded-2xl p-6 hover:-translate-y-1 transition block"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-serif-literary text-2xl font-semibold text-[#18251F]">
                  {s.platform}
                </span>
                <ExternalLink className="w-4 h-4 text-[#819B83]" />
              </div>
              {s.description && <p className="text-sm text-[#343B38]/80">{s.description}</p>}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

// ============================================================================
// WORLD SIX — THE GIRL BEHIND THE PAGES (/about)
// ============================================================================
function AboutWorld({ settings, about, onNavigate }) {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <WorldHeader
        subtitle="World Six"
        title="The Girl Behind the Pages"
        description="A quiet cottage library with pressed flowers, an open notebook, and soft moonlight."
        icon={BookOpen}
      />

      <div className="parchment-card rounded-2xl p-6 sm:p-10 space-y-8">
        <div>
          <p className="font-arabic text-2xl text-[#819B83] mb-2" dir="rtl">
            {settings.arabicName} — {settings.arabicTagline}
          </p>
          <p className="font-serif-literary italic text-2xl sm:text-3xl text-[#18251F] leading-relaxed">
            "{settings.longIntroduction}"
          </p>
          <div className="mt-5 inline-block px-4 py-1.5 rounded-full bg-[#E8DCC8] text-xs font-bold uppercase tracking-[0.18em] text-[#24344F]">
            {settings.motto}
          </div>
        </div>

        {/* Interests */}
        <div>
          <h3 className="font-serif-literary text-xl font-semibold text-[#18251F] mb-3 flex items-center gap-2">
            <Heart className="w-4 h-4 text-[#F2C9D5] fill-[#F2C9D5]" /> Interests
          </h3>
          <div className="flex flex-wrap gap-2">
            {settings.interests.map((interest, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-full text-xs sm:text-sm bg-[#C8D8BE]/45 text-[#18251F]"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Toggleable Personal Details */}
        {settings.showPersonalDetails && settings.personalDetails && (
          <div className="p-4 rounded-xl bg-[#E8DCC8]/55 border border-[#E8DCC8] text-sm text-[#343B38]">
            <span className="font-semibold text-[#18251F]">A few personal details: </span>
            {settings.personalDetails}
          </div>
        )}

        {/* Education / Experience / Skills / Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#E8DCC8]">
          <AboutListSection title="Education" icon={GraduationCap} items={about.education} />
          <AboutListSection title="Experience" icon={Briefcase} items={about.experience} />
          <AboutListSection title="Skills & Tools" icon={Wrench} items={about.skills} />
          <AboutListSection title="Achievements" icon={Award} items={about.achievements} />
        </div>

        {/* CV Download Button */}
        <div className="pt-6 border-t border-[#E8DCC8] flex flex-wrap items-center justify-between gap-4">
          {settings.cvUrl ? (
            <a
              href={settings.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#24344F] text-[#F7F2E8] hover:bg-[#18251F] text-sm font-medium transition"
            >
              <Download className="w-4 h-4" /> Download CV
            </a>
          ) : (
            <span className="text-xs italic text-[#343B38]/65">
              CV file not uploaded yet — configure a CV URL in Admin Settings to enable download.
            </span>
          )}
          <button
            onClick={() => onNavigate('contact')}
            className="text-sm font-semibold text-[#819B83] hover:text-[#18251F] transition"
          >
            Leave a little letter →
          </button>
        </div>
      </div>
    </section>
  );
}

function AboutListSection({ title, icon: Icon, items }) {
  return (
    <div>
      <h4 className="font-serif-literary text-lg font-semibold text-[#18251F] flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4 text-[#819B83]" /> {title}
      </h4>
      {!items || items.length === 0 ? (
        <p className="text-xs italic text-[#343B38]/55">Not yet added in Admin.</p>
      ) : (
        <ul className="space-y-1.5 text-sm text-[#343B38]">
          {items.map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-[#819B83] mt-1">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ============================================================================
// WORLD SEVEN — LEAVE A LITTLE LETTER (/contact)
// ============================================================================
function ContactWorld({ settings, onSubmitMessage }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Friendly Note');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (honeypot) return; // Spam trap
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    onSubmitMessage({ name: name.trim(), email: email.trim(), category, message: message.trim() });
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(true);
  };

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <WorldHeader
        subtitle="World Seven"
        title="Leave a Little Letter"
        description="A lantern-lit clearing with a small mailbox. Letters are stored privately and are visible only inside the Admin Dashboard."
        icon={Mail}
      />

      <div className="parchment-card rounded-2xl p-6 sm:p-10">
        {submitted ? (
          <div className="text-center py-8 space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#819B83] mx-auto" />
            <h3 className="font-serif-literary text-2xl font-semibold text-[#18251F]">
              Your letter has arrived safely
            </h3>
            <p className="text-sm text-[#343B38]/80">
              Thank you for writing to Nour. You can send another note anytime.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-2 px-5 py-2 rounded-full bg-[#24344F] text-[#F7F2E8] text-sm font-medium"
            >
              Write Another Letter
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Honeypot spam protection */}
            <input
              type="text"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#343B38] mb-1">Your Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#E8DCC8] text-sm text-[#343B38]"
                  placeholder="How should Nour address you?"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#343B38] mb-1">Your Email *</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#E8DCC8] text-sm text-[#343B38]"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#343B38] mb-1">Inquiry Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#E8DCC8] text-sm text-[#343B38]"
              >
                <option>Friendly Note</option>
                <option>Poetry / Writing Collaboration</option>
                <option>Game Dev / Art Collaboration</option>
                <option>Tech Project Inquiry</option>
                <option>General Question</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#343B38] mb-1">Your Letter *</label>
              <textarea
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#E8DCC8] text-sm text-[#343B38]"
                placeholder="Write your thoughts, ideas, or kind words..."
              />
            </div>

            {error && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              {settings.publicEmail ? (
                <a
                  href={`mailto:${settings.publicEmail}`}
                  className="text-xs text-[#24344F] underline"
                >
                  Or email directly: {settings.publicEmail}
                </a>
              ) : (
                <span className="text-xs text-[#343B38]/60">Stored privately for Nour's inbox.</span>
              )}
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#24344F] text-[#F7F2E8] hover:bg-[#18251F] text-sm font-medium transition"
              >
                <Send className="w-4 h-4" /> Send Letter
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

// ============================================================================
// ADMIN DASHBOARD (/admin) — Full CMS CRUD + Supabase Setup Guide
// ============================================================================
function AdminDashboard({ store, setStore, authenticated, setAuthenticated, showToast }) {
  const [tab, setTab] = useState('overview');
  const [confirmDelete, setConfirmDelete] = useState(null);

  if (!authenticated) {
    return (
      <section className="max-w-md mx-auto px-4 py-20">
        <div className="parchment-card rounded-2xl p-8 text-center space-y-4">
          <Lock className="w-10 h-10 text-[#24344F] mx-auto" />
          <h2 className="font-serif-literary text-3xl font-semibold text-[#18251F]">
            Admin Sanctuary
          </h2>
          <p className="text-sm text-[#343B38]/80 leading-relaxed">
            This demo session unlocks the local CMS dashboard persisted in your browser. In production, connect this gate to <strong>Supabase Auth</strong> with Row Level Security policies (full SQL included inside).
          </p>
          <button
            onClick={() => {
              setAuthenticated(true);
              showToast('Entered Admin CMS (Demo Session).');
            }}
            className="w-full py-3 rounded-full bg-[#24344F] text-[#F7F2E8] hover:bg-[#18251F] font-medium text-sm transition"
          >
            Enter Admin Dashboard (Demo Session)
          </button>
        </div>
      </section>
    );
  }

  const allPublished =
    store.writing.filter((x) => x.status === 'published').length +
    store.gamesArt.filter((x) => x.status === 'published').length +
    store.techProjects.filter((x) => x.status === 'published').length +
    store.collaborations.filter((x) => x.status === 'published').length +
    store.socials.filter((x) => x.status === 'published').length;

  const allDrafts =
    store.writing.filter((x) => x.status === 'draft').length +
    store.gamesArt.filter((x) => x.status === 'draft').length +
    store.techProjects.filter((x) => x.status === 'draft').length +
    store.collaborations.filter((x) => x.status === 'draft').length +
    store.socials.filter((x) => x.status === 'draft').length;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'writing', label: 'Writing', icon: Feather },
    { id: 'gamesArt', label: 'Games & Art', icon: Gamepad2 },
    { id: 'techProjects', label: 'Tech Lab', icon: FlaskConical },
    { id: 'collaborations', label: 'Collabs', icon: Users },
    { id: 'socials', label: 'Socials', icon: Sparkles },
    { id: 'about', label: 'About & CV', icon: BookOpen },
    { id: 'settings', label: 'Site Settings', icon: Settings },
    { id: 'messages', label: `Inbox (${store.messages.length})`, icon: Inbox },
    { id: 'supabase', label: 'Supabase SQL', icon: Database }
  ];

  const handleConfirmDelete = () => {
    if (!confirmDelete) return;
    const { collection, id } = confirmDelete;
    setStore((prev) => ({
      ...prev,
      [collection]: prev[collection].filter((item) => item.id !== id)
    }));
    setConfirmDelete(null);
    showToast('Item deleted.');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8D8BE] font-semibold">
            Content Management System
          </p>
          <h2 className="font-serif-literary text-3xl sm:text-4xl font-semibold text-[#F7F2E8]">
            Admin Dashboard
          </h2>
        </div>
        <button
          onClick={() => setAuthenticated(false)}
          className="px-4 py-2 rounded-lg border border-[#F2C9D5]/40 text-[#F2C9D5] text-xs font-medium hover:bg-[#F2C9D5]/10"
        >
          Lock Admin Session
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${
                tab === t.id
                  ? 'bg-[#C8D8BE] text-[#18251F]'
                  : 'bg-[#24344F]/50 text-[#E8DCC8] hover:bg-[#24344F]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" /> {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT */}
      <div className="parchment-card rounded-2xl p-6">
        {tab === 'overview' && (
          <div className="space-y-6">
            <h3 className="font-serif-literary text-2xl font-semibold text-[#18251F]">
              Live Database Overview
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              <StatCard label="Published" value={allPublished} />
              <StatCard label="Drafts" value={allDrafts} />
              <StatCard label="Writings" value={store.writing.length} />
              <StatCard
                label="Projects"
                value={store.gamesArt.length + store.techProjects.length + store.collaborations.length}
              />
              <StatCard label="Letters" value={store.messages.length} />
            </div>
            <p className="text-xs text-[#343B38]/75">
              All changes made in this dashboard update the public forest immediately and persist in <code>localStorage</code>.
            </p>
          </div>
        )}

        {tab === 'writing' && (
          <AdminWritingManager
            items={store.writing}
            onSave={(item) => {
              setStore((prev) => ({
                ...prev,
                writing: prev.writing.some((w) => w.id === item.id)
                  ? prev.writing.map((w) => (w.id === item.id ? item : w))
                  : [item, ...prev.writing]
              }));
              showToast('Writing saved.');
            }}
            onRequestDelete={(id) => setConfirmDelete({ collection: 'writing', id })}
          />
        )}

        {tab === 'gamesArt' && (
          <AdminSimpleListManager
            title="Games & Art Projects"
            items={store.gamesArt}
            fields={[
              { key: 'title', label: 'Project Title', required: true },
              { key: 'projectType', label: 'Type (Indie Game, Illustration, etc.)' },
              { key: 'devStatus', label: 'Dev Status (In Progress, Released, Prototype)' },
              { key: 'role', label: 'Your Role' },
              { key: 'description', label: 'Description', textarea: true },
              { key: 'imageUrl', label: 'Cover Image URL (optional)' },
              { key: 'demoUrl', label: 'Demo URL (optional)' },
              { key: 'videoUrl', label: 'Video URL (optional)' }
            ]}
            onSave={(item) => {
              setStore((prev) => ({
                ...prev,
                gamesArt: prev.gamesArt.some((x) => x.id === item.id)
                  ? prev.gamesArt.map((x) => (x.id === item.id ? item : x))
                  : [item, ...prev.gamesArt]
              }));
              showToast('Game/Art project saved.');
            }}
            onRequestDelete={(id) => setConfirmDelete({ collection: 'gamesArt', id })}
          />
        )}

        {tab === 'techProjects' && (
          <AdminSimpleListManager
            title="Tech Lab Projects"
            items={store.techProjects}
            fields={[
              { key: 'title', label: 'Project Title', required: true },
              { key: 'devStatus', label: 'Status (Completed, In Progress)' },
              { key: 'summary', label: 'Short Summary', textarea: true },
              { key: 'problem', label: 'Problem / Motivation', textarea: true },
              { key: 'solution', label: 'Solution', textarea: true },
              { key: 'contribution', label: "Nour's Contribution", textarea: true },
              { key: 'githubUrl', label: 'GitHub URL' },
              { key: 'liveUrl', label: 'Live Demo URL' }
            ]}
            onSave={(item) => {
              setStore((prev) => ({
                ...prev,
                techProjects: prev.techProjects.some((x) => x.id === item.id)
                  ? prev.techProjects.map((x) => (x.id === item.id ? item : x))
                  : [item, ...prev.techProjects]
              }));
              showToast('Tech project saved.');
            }}
            onRequestDelete={(id) => setConfirmDelete({ collection: 'techProjects', id })}
          />
        )}

        {tab === 'collaborations' && (
          <AdminSimpleListManager
            title="Collaborations"
            items={store.collaborations}
            fields={[
              { key: 'title', label: 'Project Name', required: true },
              { key: 'team', label: 'Team / Collaborators' },
              { key: 'role', label: "Nour's Role" },
              { key: 'responsibilities', label: 'Specific Responsibilities', textarea: true },
              { key: 'description', label: 'Description', textarea: true },
              { key: 'outcomes', label: 'Outcomes', textarea: true },
              { key: 'credits', label: 'Credits & Acknowledgments' },
              { key: 'linkUrl', label: 'Project Link URL' }
            ]}
            onSave={(item) => {
              setStore((prev) => ({
                ...prev,
                collaborations: prev.collaborations.some((x) => x.id === item.id)
                  ? prev.collaborations.map((x) => (x.id === item.id ? item : x))
                  : [item, ...prev.collaborations]
              }));
              showToast('Collaboration saved.');
            }}
            onRequestDelete={(id) => setConfirmDelete({ collection: 'collaborations', id })}
          />
        )}

        {tab === 'socials' && (
          <AdminSimpleListManager
            title="Social Profiles"
            items={store.socials}
            fields={[
              { key: 'platform', label: 'Platform Name', required: true },
              { key: 'url', label: 'Real Profile URL', required: true },
              { key: 'description', label: 'Short Description' }
            ]}
            onSave={(item) => {
              setStore((prev) => ({
                ...prev,
                socials: prev.socials.some((x) => x.id === item.id)
                  ? prev.socials.map((x) => (x.id === item.id ? item : x))
                  : [item, ...prev.socials]
              }));
              showToast('Social profile saved.');
            }}
            onRequestDelete={(id) => setConfirmDelete({ collection: 'socials', id })}
          />
        )}

        {tab === 'about' && (
          <AdminAboutEditor
            settings={store.settings}
            about={store.about}
            onUpdateSettings={(partial) =>
              setStore((prev) => ({ ...prev, settings: { ...prev.settings, ...partial } }))
            }
            onUpdateAbout={(about) => setStore((prev) => ({ ...prev, about }))}
            showToast={showToast}
          />
        )}

        {tab === 'settings' && (
          <AdminSettingsEditor
            settings={store.settings}
            onUpdate={(partial) => {
              setStore((prev) => ({ ...prev, settings: { ...prev.settings, ...partial } }));
              showToast('Site settings updated.');
            }}
          />
        )}

        {tab === 'messages' && (
          <div className="space-y-4">
            <h3 className="font-serif-literary text-2xl font-semibold text-[#18251F]">
              Private Mailbox ({store.messages.length})
            </h3>
            {store.messages.length === 0 ? (
              <p className="text-sm italic text-[#343B38]/65">No letters received yet.</p>
            ) : (
              <div className="space-y-3">
                {store.messages.map((m) => (
                  <div key={m.id} className="p-4 rounded-xl bg-white border border-[#E8DCC8] space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-sm text-[#18251F]">
                        {m.name} ({m.email})
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2 py-0.5 rounded-full bg-[#E8DCC8] text-[#343B38]">
                          {m.category}
                        </span>
                        <button
                          onClick={() => setConfirmDelete({ collection: 'messages', id: m.id })}
                          className="text-red-700 hover:bg-red-50 p-1 rounded"
                          aria-label="Delete message"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-[#343B38] whitespace-pre-wrap">{m.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'supabase' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-serif-literary text-2xl font-semibold text-[#18251F]">
                  Production Supabase Setup (SQL & RLS)
                </h3>
                <p className="text-xs text-[#343B38]/80">
                  Run this migration in your Supabase SQL Editor to create all tables and Row Level Security policies.
                </p>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(SUPABASE_SQL_SCHEMA);
                  showToast('SQL schema copied to clipboard.');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#24344F] text-[#F7F2E8] text-xs font-medium"
              >
                <Copy className="w-3.5 h-3.5" /> Copy SQL
              </button>
            </div>
            <pre className="p-4 rounded-xl bg-[#18251F] text-[#C8D8BE] text-xs overflow-x-auto max-h-96">
              {SUPABASE_SQL_SCHEMA}
            </pre>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18251F]/80 backdrop-blur-sm">
          <div className="parchment-card rounded-2xl p-6 max-w-sm w-full text-center space-y-4">
            <AlertCircle className="w-8 h-8 text-red-700 mx-auto" />
            <h4 className="font-serif-literary text-2xl font-semibold text-[#18251F]">
              Delete this item?
            </h4>
            <p className="text-xs text-[#343B38]/80">This action cannot be undone.</p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 rounded-lg bg-[#E8DCC8] text-[#343B38] text-xs font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-lg bg-red-700 text-white text-xs font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ============================================================================
// ADMIN SUB-MANAGERS
// ============================================================================
function AdminWritingManager({ items, onSave, onRequestDelete }) {
  const [editing, setEditing] = useState(null);

  const blank = {
    id: generateId(),
    title: '',
    summary: '',
    body: '',
    category: 'Poetry',
    language: 'EN',
    publishedDate: new Date().toISOString().slice(0, 10),
    status: 'published',
    tags: []
  };

  if (editing) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif-literary text-2xl font-semibold text-[#18251F]">
            {items.some((x) => x.id === editing.id) ? 'Edit Writing' : 'New Writing'}
          </h3>
          <button onClick={() => setEditing(null)} className="text-xs text-[#343B38] underline">
            Cancel
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="Title *"
            value={editing.title}
            onChange={(e) => setEditing({ ...editing, title: e.target.value })}
            className="sm:col-span-2 px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
          />
          <select
            value={editing.language}
            onChange={(e) => setEditing({ ...editing, language: e.target.value })}
            className="px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
          >
            <option value="EN">English (LTR)</option>
            <option value="AR">العربية (RTL)</option>
          </select>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <select
            value={editing.category}
            onChange={(e) => setEditing({ ...editing, category: e.target.value })}
            className="px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
          >
            <option>Poetry</option>
            <option>Short Stories</option>
            <option>Essays</option>
            <option>Books & Publications</option>
          </select>
          <select
            value={editing.status}
            onChange={(e) => setEditing({ ...editing, status: e.target.value })}
            className="px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
          >
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
          <input
            type="date"
            value={editing.publishedDate}
            onChange={(e) => setEditing({ ...editing, publishedDate: e.target.value })}
            className="px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
          />
        </div>
        <input
          type="text"
          placeholder="Short summary (optional)"
          value={editing.summary}
          onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
          className="w-full px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
        />
        <textarea
          rows={8}
          dir={editing.language === 'AR' ? 'rtl' : 'ltr'}
          placeholder="Write here... Line breaks & stanzas are preserved exactly."
          value={editing.body}
          onChange={(e) => setEditing({ ...editing, body: e.target.value })}
          className={`w-full px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm ${
            editing.language === 'AR' ? 'font-arabic text-base' : ''
          }`}
        />
        <button
          onClick={() => {
            if (!editing.title.trim() || !editing.body.trim()) return;
            onSave(editing);
            setEditing(null);
          }}
          className="px-5 py-2.5 rounded-lg bg-[#24344F] text-[#F7F2E8] text-sm font-medium"
        >
          Save Writing
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-serif-literary text-2xl font-semibold text-[#18251F]">
          Writing & Poetry ({items.length})
        </h3>
        <button
          onClick={() => setEditing(blank)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#24344F] text-[#F7F2E8] text-xs font-medium"
        >
          <Plus className="w-3.5 h-3.5" /> New Entry
        </button>
      </div>
      {items.length === 0 ? (
        <p className="text-sm italic text-[#343B38]/65">No writings yet. Click "New Entry" to begin.</p>
      ) : (
        <div className="space-y-2">
          {items.map((w) => (
            <div key={w.id} className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-white border border-[#E8DCC8]">
              <div>
                <p className="font-semibold text-sm text-[#18251F]">{w.title}</p>
                <p className="text-xs text-[#343B38]/70">
                  {w.category} • {w.language} •{' '}
                  <span className={w.status === 'published' ? 'text-green-700 font-semibold' : 'text-amber-700'}>
                    {w.status}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setEditing(w)}
                  className="p-1.5 rounded bg-[#E8DCC8] text-[#343B38]"
                  aria-label="Edit"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onRequestDelete(w.id)}
                  className="p-1.5 rounded bg-red-50 text-red-700"
                  aria-label="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AdminSimpleListManager({ title, items, fields, onSave, onRequestDelete }) {
  const [editing, setEditing] = useState(null);

  const createBlank = () => {
    const obj = { id: generateId(), status: 'published' };
    fields.forEach((f) => (obj[f.key] = ''));
    return obj;
  };

  if (editing) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-serif-literary text-2xl font-semibold text-[#18251F]">{title}</h3>
          <button onClick={() => setEditing(null)} className="text-xs underline">
            Cancel
          </button>
        </div>
        {fields.map((f) =>
          f.textarea ? (
            <textarea
              key={f.key}
              rows={3}
              placeholder={f.label}
              value={editing[f.key] || ''}
              onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
            />
          ) : (
            <input
              key={f.key}
              type="text"
              placeholder={f.label}
              value={editing[f.key] || ''}
              onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
            />
          )
        )}
        <select
          value={editing.status}
          onChange={(e) => setEditing({ ...editing, status: e.target.value })}
          className="px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
        >
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
        <div className="pt-2">
          <button
            onClick={() => {
              onSave(editing);
              setEditing(null);
            }}
            className="px-5 py-2 rounded-lg bg-[#24344F] text-[#F7F2E8] text-sm font-medium"
          >
            Save
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-serif-literary text-2xl font-semibold text-[#18251F]">
          {title} ({items.length})
        </h3>
        <button
          onClick={() => setEditing(createBlank())}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#24344F] text-[#F7F2E8] text-xs font-medium"
        >
          <Plus className="w-3.5 h-3.5" /> Add New
        </button>
      </div>
      {items.length === 0 ? (
        <p className="text-sm italic text-[#343B38]/65">No entries yet.</p>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#E8DCC8]">
              <div>
                <p className="font-semibold text-sm text-[#18251F]">{item.title || item.platform}</p>
                <p className="text-xs text-[#343B38]/70">{item.status}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setEditing(item)}
                  className="p-1.5 rounded bg-[#E8DCC8] text-[#343B38]"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onRequestDelete(item.id)}
                  className="p-1.5 rounded bg-red-50 text-red-700"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AdminAboutEditor({ settings, about, onUpdateSettings, onUpdateAbout, showToast }) {
  const [eduText, setEduText] = useState((about.education || []).join('\n'));
  const [expText, setExpText] = useState((about.experience || []).join('\n'));
  const [skillsText, setSkillsText] = useState((about.skills || []).join('\n'));
  const [achText, setAchText] = useState((about.achievements || []).join('\n'));

  const splitLines = (s) =>
    s
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

  return (
    <div className="space-y-5">
      <h3 className="font-serif-literary text-2xl font-semibold text-[#18251F]">About Me & CV</h3>
      <label className="flex items-center gap-2.5 text-sm text-[#343B38]">
        <input
          type="checkbox"
          checked={settings.showPersonalDetails}
          onChange={(e) => onUpdateSettings({ showPersonalDetails: e.target.checked })}
        />
        <span>Show personal details publicly ({settings.personalDetails})</span>
      </label>

      <div>
        <label className="block text-xs font-semibold mb-1">CV Download URL (optional)</label>
        <input
          type="text"
          value={settings.cvUrl}
          onChange={(e) => onUpdateSettings({ cvUrl: e.target.value })}
          placeholder="https://... or Supabase Storage public URL"
          className="w-full px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1">Education (one per line)</label>
          <textarea
            rows={4}
            value={eduText}
            onChange={(e) => setEduText(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Experience (one per line)</label>
          <textarea
            rows={4}
            value={expText}
            onChange={(e) => setExpText(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Skills & Tools (one per line)</label>
          <textarea
            rows={4}
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Achievements (one per line)</label>
          <textarea
            rows={4}
            value={achText}
            onChange={(e) => setAchText(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
          />
        </div>
      </div>

      <button
        onClick={() => {
          onUpdateAbout({
            education: splitLines(eduText),
            experience: splitLines(expText),
            skills: splitLines(skillsText),
            achievements: splitLines(achText)
          });
          showToast('About Me sections saved.');
        }}
        className="px-5 py-2.5 rounded-lg bg-[#24344F] text-[#F7F2E8] text-sm font-medium"
      >
        Save About Sections
      </button>
    </div>
  );
}

function AdminSettingsEditor({ settings, onUpdate }) {
  const [form, setForm] = useState(settings);

  return (
    <div className="space-y-4">
      <h3 className="font-serif-literary text-2xl font-semibold text-[#18251F]">
        Site Settings & Portals
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1">Display Name</label>
          <input
            type="text"
            value={form.displayName}
            onChange={(e) => setForm({ ...form, displayName: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Arabic Name</label>
          <input
            type="text"
            dir="rtl"
            value={form.arabicName}
            onChange={(e) => setForm({ ...form, arabicName: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm font-arabic"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold mb-1">Tagline</label>
        <input
          type="text"
          value={form.tagline}
          onChange={(e) => setForm({ ...form, tagline: e.target.value })}
          className="w-full px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold mb-1">Arabic Tagline</label>
        <input
          type="text"
          dir="rtl"
          value={form.arabicTagline}
          onChange={(e) => setForm({ ...form, arabicTagline: e.target.value })}
          className="w-full px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm font-arabic"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold mb-1">
          "Currently Exploring" Banner (leave empty to hide)
        </label>
        <input
          type="text"
          value={form.currentlyExploring}
          onChange={(e) => setForm({ ...form, currentlyExploring: e.target.value })}
          placeholder="e.g. A new moonlit poem collection..."
          className="w-full px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold mb-1">Public Contact Email (optional)</label>
        <input
          type="email"
          value={form.publicEmail}
          onChange={(e) => setForm({ ...form, publicEmail: e.target.value })}
          className="w-full px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold mb-1">Footer Text</label>
        <input
          type="text"
          value={form.footerText}
          onChange={(e) => setForm({ ...form, footerText: e.target.value })}
          className="w-full px-3 py-2 rounded-lg bg-white border border-[#E8DCC8] text-sm"
        />
      </div>
      <button
        onClick={() => onUpdate(form)}
        className="px-5 py-2.5 rounded-lg bg-[#24344F] text-[#F7F2E8] text-sm font-medium"
      >
        Save Site Settings
      </button>
    </div>
  );
}

// ============================================================================
// SHARED UI HELPERS
// ============================================================================
function WorldHeader({ subtitle, title, description, icon: Icon }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#24344F]/70 border border-[#C8D8BE]/25 text-xs uppercase tracking-[0.2em] text-[#C8D8BE] mb-3">
        <Icon className="w-3.5 h-3.5 text-[#F2C9D5]" />
        <span>{subtitle}</span>
      </div>
      <h1 className="font-serif-literary text-4xl sm:text-5xl font-semibold text-[#F7F2E8]">
        {title}
      </h1>
      <p className="text-sm sm:text-base text-[#E8DCC8]/85 mt-3 leading-relaxed">{description}</p>
    </div>
  );
}

function EmptyWorldState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <div className="parchment-card rounded-2xl p-10 text-center max-w-xl mx-auto space-y-3">
      <Icon className="w-10 h-10 text-[#819B83] mx-auto" />
      <h3 className="font-serif-literary text-2xl font-semibold text-[#18251F]">{title}</h3>
      <p className="text-sm text-[#343B38]/80 leading-relaxed">{description}</p>
      {onAction && (
        <button
          onClick={onAction}
          className="mt-2 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#24344F] text-[#F7F2E8] hover:bg-[#18251F] text-xs font-medium transition"
        >
          <Plus className="w-3.5 h-3.5" /> {actionLabel}
        </button>
      )}
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="p-4 rounded-xl bg-white border border-[#E8DCC8] text-center">
      <p className="font-serif-literary text-3xl font-semibold text-[#24344F]">{value}</p>
      <p className="text-xs text-[#819B83] font-semibold uppercase tracking-wider mt-1">{label}</p>
    </div>
  );
}