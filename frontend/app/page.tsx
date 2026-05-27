"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
// Heroicons replaced with inline SVG components for better performance

// Heart Icon Component
const HeartIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

// Chat Icon Component
const ChatBubbleBottomCenterIcon = ({
  className = "h-6 w-6",
}: {
  className?: string;
}) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M2 12c0-4.418 3.582-8 8-8s8 3.582 8 8c0 1.848-.627 3.55-1.68 4.91L22 20l-3.32-3.09C17.373 15.55 16.848 12 10 12c-4.418 0-8-3.582-8-8z" />
  </svg>
);

// Calendar Icon Component
const CalendarDaysIcon = ({
  className = "h-6 w-6",
}: {
  className?: string;
}) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
  </svg>
);

// Book Icon Component
const BookOpenIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
  </svg>
);

// Users Icon Component
const UsersIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
  </svg>
);

// Chart Bar Icon Component
const ChartBarIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
  </svg>
);

// Phone Icon Component
const PhoneIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
  </svg>
);

// Envelope Icon Component
const EnvelopeIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
    <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
  </svg>
);

// Map Pin Icon Component
const MapPinIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path
      fillRule="evenodd"
      d="M11.54 22.351l.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.844-1.69 3.187-3.675 3.187-5.747 0-2.008-1.649-4.017-4.197-4.017-1.667 0-3.197.83-4.197 2.033-1-1.203-2.53-2.033-4.197-2.033-2.548 0-4.197 2.009-4.197 4.017 0 2.072 1.343 4.057 3.187 5.747a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
      clipRule="evenodd"
    />
  </svg>
);

// Star Icon Component
const StarIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path
      fillRule="evenodd"
      d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.007Z"
      clipRule="evenodd"
    />
  </svg>
);

// Bars Icon Component
const Bars3Icon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path
      fillRule="evenodd"
      d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z"
      clipRule="evenodd"
    />
  </svg>
);

// X Mark Icon Component
const XMarkIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path
      fillRule="evenodd"
      d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z"
      clipRule="evenodd"
    />
  </svg>
);

// Magnifying Glass Icon Component
const MagnifyingGlassIcon = ({
  className = "h-6 w-6",
}: {
  className?: string;
}) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path
      fillRule="evenodd"
      d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z"
      clipRule="evenodd"
    />
  </svg>
);

// Sparkles Icon Component
const SparklesIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path
      fillRule="evenodd"
      d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"
      clipRule="evenodd"
    />
  </svg>
);

// Academic Cap Icon Component
const AcademicCapIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M4.26 10.147a60.436 60.436 0 0 0-.491 6.347A48.627 48.627 0 0 1 12 20.904a48.627 48.627 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.57 50.57 0 0 1 15.482 0m-15.482 0A48.627 48.627 0 0 1 12 3.75a48.627 48.627 0 0 1 8.232 6.397M4.26 10.147a48.627 48.627 0 0 1 7.74-6.397M12 3.75a48.627 48.627 0 0 1 8.232 6.397m-8.232 0a48.627 48.627 0 0 1 7.74 6.397m-7.74 0V6.75a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 .75.75v3.75m-7.74 0h7.74m-7.74 0a48.627 48.627 0 0 1 7.74 6.397" />
  </svg>
);

// Shield Check Icon Component
const ShieldCheckIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path
      fillRule="evenodd"
      d="M12.516 2.17a.75.75 0 0 0-1.032 0 11.209 11.209 0 0 1-7.877 3.08.75.75 0 0 0-.722.515A12.74 12.74 0 0 0 2.25 9.75c0 5.814 3.462 10.935 8.613 12.524a.75.75 0 0 0 .274 0C16.538 20.685 20 15.564 20 9.75a12.74 12.74 0 0 0-.633-4.035.75.75 0 0 0-.722-.515 11.209 11.209 0 0 1-7.877-3.08ZM15.75 9.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Zm-8.25.75a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H8.25a.75.75 0 0 1-.75-.75v-.008Z"
      clipRule="evenodd"
    />
  </svg>
);

// Particle Effect Component
const ParticleEffect: React.FC<{ count?: number }> = ({ count = 20 }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = useMemo(() => {
    if (!mounted) return [];
    return Array.from({ length: count }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
      duration: Math.random() * 3 + 2,
      size: Math.random() * 6 + 4,
      hue: Math.floor(Math.random() * 30) + 265,
    }));
  }, [count, mounted]);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full opacity-50"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: `hsl(${p.hue} 70% 70%)`,
            boxShadow: `0 0 ${p.size * 1.5}px hsl(${p.hue} 80% 70% / 0.8)`,
          }}
          initial={{ y: 0, x: 0, opacity: 0.4 }}
          animate={{
            y: [-30, 20, -10],
            x: [10, -10, 0],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// Typing Text Component
const TypingText: React.FC<{ text: string; speed?: number }> = ({
  text,
  speed = 60,
}) => {
  const [display, setDisplay] = useState("");
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      setDisplay((prev) => prev + text[i]);
      i += 1;
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return (
    <span aria-live="polite" className="text-accent-600">
      {display}
      <span className="animate-pulse">|</span>
    </span>
  );
};

// Confetti Hearts Component
const ConfettiHearts: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;
  const pieces = 24;
  const items = Array.from({ length: pieces }, () => ({
    x:
      Math.random() * (typeof window !== "undefined" ? window.innerWidth : 800),
    d: Math.random() * 1.5 + 1.2,
    rot: Math.random() > 0.5 ? 360 : -360,
    delay: Math.random() * 0.6,
    hue: Math.floor(Math.random() * 40) + 320,
  }));

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50">
      {items.map((it, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{ x: it.x, y: -20, rotate: 0, opacity: 0.9 }}
          animate={{
            y: (typeof window !== "undefined" ? window.innerHeight : 800) + 20,
            rotate: it.rot,
            opacity: [0.9, 0.9, 0.8, 0.6],
          }}
          transition={{
            duration: it.d + Math.random(),
            ease: "easeOut",
            delay: it.delay,
          }}
        >
          <svg
            className="h-5 w-5"
            style={{
              color: `hsl(${it.hue} 80% 60%)`,
              filter: "drop-shadow(0 2px 6px hsl(330 80% 50% / .25))",
            }}
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

// Accordion Component
const AccordionItem: React.FC<{ question: string; answer: string }> = ({
  question,
  answer,
}) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
      <button
        className="flex w-full items-center justify-between px-4 py-4 text-left hover:bg-gray-50 transition-colors"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="text-lg font-semibold text-gray-900 drop-shadow-sm">
          {question}
        </span>
        <svg
          className={`h-5 w-5 text-gray-600 transition-transform ${open ? "rotate-180" : ""}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden
        >
          <path
            fillRule="evenodd"
            d="M10 3a1 1 0 01.832.445l5 7a1 1 0 01-.832 1.555H5a1 1 0 01-.832-1.555l5-7A1 1 0 0110 3z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="px-4"
      >
        <div className="pb-4 text-gray-700 font-medium drop-shadow-sm">
          {answer}
        </div>
      </motion.div>
    </div>
  );
};

export default function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showStickyButton, setShowStickyButton] = useState(false);
  const howRef = useRef<HTMLDivElement>(null);
  const inViewHow = useInView(howRef, { margin: "-20% 0px -20% 0px" });
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.85]);

  // Show header when scrolling past hero section
  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      const scrollTop = window.scrollY;

      setHeaderVisible(scrollTop > heroHeight * 0.8);

      // Show sticky button when scrolled past hero banner
      setShowStickyButton(scrollTop > heroHeight);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (inViewHow) {
      setConfetti(true);
      const t = setTimeout(() => setConfetti(false), 2600);
      return () => clearTimeout(t);
    }
  }, [inViewHow]);

  // Scroll functions for mental health problems slider
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const cardWidth = 320; // w-80 = 320px
      const gap = 24; // gap-6 = 24px
      const scrollAmount = cardWidth + gap;
      scrollContainerRef.current.scrollBy({
        left: -scrollAmount,
        behavior: "smooth",
      });
      setCurrentSlide(Math.max(0, currentSlide - 1));
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const cardWidth = 320; // w-80 = 320px
      const gap = 24; // gap-6 = 24px
      const scrollAmount = cardWidth + gap;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
      setCurrentSlide(Math.min(7, currentSlide + 1));
    }
  };

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/#services", label: "Services" },
    { href: "/#about", label: "About" },
    { href: "/#contact", label: "Contact" },
    { href: "/#faq", label: "FAQ" },
  ];

  const services = [
    {
      icon: ChatBubbleBottomCenterIcon,
      title: "AI-Guided First-Aid Support",
      description:
        "Interactive chat for coping strategies and professional referrals",
      tip: "Breathe in... out! 🌱",
      color: "from-teal-500 to-blue-500",
    },
    {
      icon: CalendarDaysIcon,
      title: "Confidential Booking System",
      description: "Appointments with on-campus counselors or helplines",
      tip: "Your privacy is our priority! 🔒",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: BookOpenIcon,
      title: "Psychoeducational Resources",
      description:
        "Videos, relaxation audio, and wellness guides in Hindi, Urdu, English",
      tip: "Knowledge is healing power! 📚",
      color: "from-green-500 to-teal-500",
    },
    {
      icon: UsersIcon,
      title: "Peer Support Platform",
      description:
        "Moderated peer-to-peer forum with trained student volunteers",
      tip: "You are not alone! 🤝",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: ChartBarIcon,
      title: "Admin Dashboard",
      description: "Anonymous analytics to spot trends and plan interventions",
      tip: "Data-driven care! 📊",
      color: "from-indigo-500 to-purple-500",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Reach Out",
      description: "Start a chat or book a confidential appointment",
      icon: ChatBubbleBottomCenterIcon,
    },
    {
      number: "02",
      title: "Get Matched",
      description: "Connect with resources, counselors, or peer groups",
      icon: UsersIcon,
    },
    {
      number: "03",
      title: "Begin Healing",
      description: "Access personalized support to start your journey",
      icon: HeartIcon,
    },
  ];

  const testimonials = [
    {
      name: "Aisha, Srinagar",
      text: "MindCure helped me manage anxiety during exams. The chat felt like a friend always there.",
      rating: 5,
      university: "University of Kashmir",
    },
    {
      name: "Rohit, Jammu",
      text: "Peer support made me feel heard. I realized I wasn't alone and found real coping tools.",
      rating: 5,
      university: "Jammu University",
    },
    {
      name: "Fatima, NIT Srinagar",
      text: "Booking counseling was easy and private. Urdu resources helped me feel understood.",
      rating: 5,
      university: "NIT Srinagar",
    },
    {
      name: "Kiran, SMVDU",
      text: "The wellness guides and breathing audios changed my daily routine in the best way.",
      rating: 5,
      university: "SMVDU",
    },
  ];

  return (
    <div className="font-inter min-h-screen w-full bg-[#f0fdfa] relative">
      {/* Mint Fresh Breeze Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
            linear-gradient(45deg, 
              rgba(240,253,250,0.3) 0%, 
              rgba(204,251,241,0.2) 30%, 
              rgba(153,246,228,0.15) 60%, 
              rgba(94,234,212,0.1) 100%
            ),
            radial-gradient(circle at 40% 30%, rgba(255,255,255,0.3) 0%, transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(167,243,208,0.2) 0%, transparent 50%),
            radial-gradient(circle at 20% 80%, rgba(209,250,229,0.25) 0%, transparent 45%)
          `,
        }}
      />
      <ConfettiHearts active={confetti} />

      {/* Navigation */}
      <motion.nav
        className="fixed inset-x-0 top-0 z-50 border-b border-gray-200/60 glass-effect"
        initial={{ y: -100 }}
        animate={{ y: headerVisible ? 0 : -100 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="/"
            className="group flex items-center space-x-3"
            aria-label="Go to home"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-primary-600 to-accent-600 shadow-sm">
              <HeartIcon className="h-6 w-6 text-white transition-transform duration-300 group-hover:scale-110" />
            </div>
            <span className="gradient-text text-2xl font-bold font-poppins">
              Elevare
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-gray-700 transition-colors hover:text-accent-600 font-medium"
              >
                {n.label}
              </a>
            ))}
            <div className="relative">
              <input
                aria-label="Search resources"
                placeholder="Search resources..."
                className="w-56 rounded-full border border-gray-300 pl-4 pr-10 py-2 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-accent-500"
              />
              <MagnifyingGlassIcon
                aria-hidden
                className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              />
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((s) => !s)}
            className="rounded p-2 outline-none ring-accent-500/70 hover:bg-gray-100 focus:ring-2 md:hidden"
          >
            {mobileOpen ? (
              <XMarkIcon className="h-6 w-6 text-gray-700" />
            ) : (
              <Bars3Icon className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile panel */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-4 mb-3 rounded-lg border border-gray-200 bg-white/95 p-4 md:hidden"
          >
            <div className="grid gap-2">
              {navItems.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded px-3 py-2 text-gray-700 hover:bg-gray-50 font-medium"
                >
                  {n.label}
                </a>
              ))}
              <div className="relative mt-2">
                <input
                  aria-label="Search resources"
                  placeholder="Search resources..."
                  className="w-full rounded-full border border-gray-300 pl-4 pr-10 py-2 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-accent-500"
                />
                <MagnifyingGlassIcon
                  aria-hidden
                  className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                />
              </div>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative overflow-hidden pt-16"
        style={{
          backgroundImage: "url(/elevare_hero.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "100vh",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />

        <div className="relative mx-auto grid min-h-[90vh] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <ParticleEffect />

          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <h1 className="mb-6 font-poppins text-4xl font-bold md:text-6xl">
              <span className="gradient-text drop-shadow-lg">
                Mental Health Matters
              </span>
              <br />
              <span className="text-white italic text-shadow-lg drop-shadow-xl">
                for Jammu & Kashmir Students
              </span>
            </h1>
            <p className="mb-8 text-xl leading-relaxed text-white drop-shadow-md font-medium">
              Stigma-free, empowering support through AI-guided help,
              confidential counseling, resources in regional languages, peer
              communities, and institution-ready insights.
            </p>

            <div className="mb-8 flex flex-col gap-4 sm:flex-row">
              <motion.a
                href="/auth"
                aria-label="Get support now"
                className="btn-primary"
                whileTap={{ scale: 0.98 }}
              >
                Get Support Now
              </motion.a>
              <motion.a
                href="#about"
                aria-label="Learn more about how it works"
                className="btn-secondary"
                whileTap={{ scale: 0.98 }}
              >
                Learn More
              </motion.a>
            </div>

            {/* Playful chat preview */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="max-w-md rounded-xl border border-white/20 bg-white/90 p-4 shadow-lg backdrop-blur"
            >
              <div className="mb-2 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-accent-500 to-primary-500">
                  <ChatBubbleBottomCenterIcon className="h-4 w-4 text-white" />
                </div>
                <span className="font-semibold text-gray-800">AI Support</span>
                <SparklesIcon className="h-4 w-4 text-yellow-500" />
              </div>
              <p className="text-gray-700">
                <TypingText text="How can I help today?" />
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-white/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <h2 className="font-poppins text-4xl font-bold text-gray-900 md:text-5xl drop-shadow-md">
              Your{" "}
              <span className="text-accent-600 drop-shadow-lg">Wellness</span>{" "}
              Toolkit
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-gray-600">
              A complete digital psychological intervention system tailored for
              students in Jammu & Kashmir.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg card-hover"
              >
                <div className="relative z-10">
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r ${s.color} shadow-sm transition-transform group-hover:scale-110`}
                  >
                    <s.icon className="h-6 w-6 text-white drop-shadow" />
                  </div>
                  <h3 className="font-poppins text-xl font-bold text-gray-900">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-gray-600">{s.description}</p>
                </div>

                {/* Playful tooltip */}
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  whileHover={{ opacity: 1, y: 0, scale: 1 }}
                  className="absolute right-4 top-4 rounded-full bg-accent-600 px-3 py-1 text-sm font-medium text-white shadow-sm"
                >
                  {s.tip}
                </motion.div>

                {/* Corner glow */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent-100 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-80" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="about"
        className="bg-gradient-to-br from-purple-50 to-teal-50 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <h2 className="font-poppins text-4xl font-bold text-gray-900 md:text-5xl drop-shadow-md">
              How It <span className="text-teal-600 drop-shadow-lg">Works</span>
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-gray-600">
              Take simple steps toward support and growth.
            </p>
          </motion.div>

          <div className="relative max-w-6xl mx-auto">
            {/* Central connecting line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-teal-500 via-accent-500 to-teal-500 transform -translate-x-1/2"></div>

            <div className="space-y-16">
              {[
                {
                  number: "01",
                  title: "Give a Test",
                  description:
                    "Complete our comprehensive mental health assessment to understand your current state",
                  icon: BookOpenIcon,
                },
                {
                  number: "02",
                  title: "Talk to AI",
                  description:
                    "Engage with our AI-powered support system for immediate guidance and coping strategies",
                  icon: ChatBubbleBottomCenterIcon,
                },
                {
                  number: "03",
                  title: "Connect to Mentor",
                  description:
                    "Get matched with trained counselors and peer mentors for personalized support",
                  icon: UsersIcon,
                },
                {
                  number: "04",
                  title: "Get Better",
                  description:
                    "Access ongoing resources and track your progress on your wellness journey",
                  icon: HeartIcon,
                },
              ].map((step, idx) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15, duration: 0.6 }}
                  className={`relative flex items-center gap-8 ${
                    idx % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  {/* Content Card */}
                  <div className={`flex-1 ${idx % 2 === 0 ? "pr-8" : "pl-8"}`}>
                    <div className="p-8 rounded-2xl border border-gray-200 bg-white shadow-lg transition-all hover:shadow-xl hover:scale-105">
                      <div className="flex items-center gap-4 mb-4">
                        <step.icon className="h-8 w-8 text-accent-600 drop-shadow" />
                        <h3 className="font-poppins text-2xl font-bold text-gray-900">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-gray-600 text-lg leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Central Circle */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-accent-500 text-white shadow-lg border-4 border-white">
                      <span className="font-poppins text-xl font-bold">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="flex-1"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Elevare */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <h2 className="font-poppins text-4xl font-bold text-gray-900 md:text-5xl drop-shadow-md">
              Why Choose{" "}
              <span className="text-accent-600 drop-shadow-lg">Elevare</span>
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-gray-600">
              Discover what makes us the trusted choice for mental health
              support in Jammu & Kashmir.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: ShieldCheckIcon,
                title: "Trusted & Secure",
                description:
                  "Your privacy and data security are our top priorities with industry-leading encryption and confidentiality protocols.",
                color: "from-green-500 to-teal-500",
              },
              {
                icon: AcademicCapIcon,
                title: "Expert Guidance",
                description:
                  "Access to qualified mental health professionals and AI-powered support systems designed specifically for students.",
                color: "from-blue-500 to-purple-500",
              },
              {
                icon: HeartIcon,
                title: "Student-Focused",
                description:
                  "Tailored solutions addressing the unique challenges faced by college students in Jammu & Kashmir.",
                color: "from-pink-500 to-red-500",
              },
              {
                icon: UsersIcon,
                title: "Community Support",
                description:
                  "Connect with peer mentors and fellow students who understand your journey and can provide meaningful support.",
                color: "from-orange-500 to-yellow-500",
              },
              {
                icon: ChartBarIcon,
                title: "Proven Results",
                description:
                  "Evidence-based interventions with measurable outcomes and continuous improvement based on student feedback.",
                color: "from-indigo-500 to-purple-500",
              },
              {
                icon: SparklesIcon,
                title: "Innovation First",
                description:
                  "Cutting-edge technology and innovative approaches to mental health support, always evolving with your needs.",
                color: "from-teal-500 to-cyan-500",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg card-hover"
              >
                <div className="relative z-10">
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r ${feature.color} shadow-sm transition-transform group-hover:scale-110`}
                  >
                    <feature.icon className="h-6 w-6 text-white drop-shadow" />
                  </div>
                  <h3 className="font-poppins text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Corner glow */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent-100 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-80" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Mental Health Problems */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <h2 className="font-poppins text-4xl font-bold text-gray-900 md:text-5xl drop-shadow-md">
              Common Mental Health{" "}
              <span className="text-accent-600 drop-shadow-lg">Problems</span>
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-gray-600">
              Understanding the challenges faced by students across Jammu &
              Kashmir.
            </p>
          </motion.div>

          <div className="relative">
            {/* Dot indicators */}
            <div className="flex justify-center mb-6 space-x-2">
              {Array.from({ length: 8 }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (scrollContainerRef.current) {
                      const cardWidth = 320;
                      const gap = 24;
                      const scrollAmount = (cardWidth + gap) * index;
                      scrollContainerRef.current.scrollTo({
                        left: scrollAmount,
                        behavior: "smooth",
                      });
                      setCurrentSlide(index);
                    }
                  }}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentSlide === index
                      ? "bg-accent-600 scale-125"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Navigation container with buttons outside cards area */}
            <div className="flex items-center gap-4">
              {/* Left navigation button */}
              <motion.button
                onClick={scrollLeft}
                disabled={currentSlide === 0}
                className={`flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-all ${
                  currentSlide === 0
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-white text-gray-700 hover:bg-gray-50 hover:scale-110 cursor-pointer border border-gray-200"
                }`}
                whileTap={{ scale: 0.95 }}
                aria-label="Previous mental health problems"
              >
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </motion.button>

              {/* Scrollable container */}
              <div
                ref={scrollContainerRef}
                className="flex-1 overflow-x-auto scrollbar-hide pb-4"
              >
                <div className="flex gap-6 min-w-max px-2">
                  {[
                    {
                      icon: "👥",
                      title: "Social Anxiety",
                      statistic: "15 Million",
                      subtitle: "affected globally",
                      description: "Fear of social situations and being judged",
                      additionalInfo: "Often begins in teenage years",
                      symptoms: [
                        "Avoiding social events",
                        "Fear of speaking",
                        "Physical symptoms",
                        "Isolation",
                      ],
                      color: "green",
                      buttonColor: "bg-green-500 hover:bg-green-600",
                    },
                    {
                      icon: "⚡",
                      title: "PTSD",
                      statistic: "70% Risk",
                      subtitle: "affected globally",
                      description:
                        "Response to traumatic experiences or events",
                      additionalInfo:
                        "High in conflict-affected regions like J&K",
                      symptoms: [
                        "Flashbacks",
                        "Nightmares",
                        "Hypervigilance",
                        "Avoidance",
                      ],
                      color: "purple",
                      buttonColor: "bg-purple-500 hover:bg-purple-600",
                    },
                    {
                      icon: "🍽️",
                      title: "Eating Disorders",
                      statistic: "14 Million",
                      subtitle: "affected globally",
                      description:
                        "Unhealthy relationships with food and body image",
                      additionalInfo: "3 million are children & adolescents",
                      symptoms: [
                        "Food restriction",
                        "Body image issues",
                        "Mood changes",
                        "Social withdrawal",
                      ],
                      color: "pink",
                      buttonColor: "bg-pink-500 hover:bg-pink-600",
                    },
                    {
                      icon: "😰",
                      title: "General Anxiety",
                      statistic: "284 Million",
                      subtitle: "affected globally",
                      description:
                        "Excessive worry and fear that interferes with daily life",
                      additionalInfo: "Most common mental health disorder",
                      symptoms: [
                        "Restlessness",
                        "Difficulty concentrating",
                        "Sleep problems",
                        "Physical tension",
                      ],
                      color: "blue",
                      buttonColor: "bg-blue-500 hover:bg-blue-600",
                    },
                    {
                      icon: "😔",
                      title: "Depression",
                      statistic: "280 Million",
                      subtitle: "affected globally",
                      description:
                        "Persistent sadness and loss of interest in activities",
                      additionalInfo: "Leading cause of disability worldwide",
                      symptoms: [
                        "Low mood",
                        "Fatigue",
                        "Changes in appetite",
                        "Feelings of worthlessness",
                      ],
                      color: "indigo",
                      buttonColor: "bg-indigo-500 hover:bg-indigo-600",
                    },
                    {
                      icon: "🧠",
                      title: "ADHD",
                      statistic: "366 Million",
                      subtitle: "affected globally",
                      description:
                        "Difficulty with attention, hyperactivity, and impulsivity",
                      additionalInfo: "Often diagnosed in childhood",
                      symptoms: [
                        "Inattention",
                        "Hyperactivity",
                        "Impulsivity",
                        "Academic struggles",
                      ],
                      color: "orange",
                      buttonColor: "bg-orange-500 hover:bg-orange-600",
                    },
                    {
                      icon: "😴",
                      title: "Sleep Disorders",
                      statistic: "50-70 Million",
                      subtitle: "affected globally",
                      description:
                        "Problems with sleep quality, timing, or duration",
                      additionalInfo:
                        "Affects academic performance significantly",
                      symptoms: [
                        "Insomnia",
                        "Sleep apnea",
                        "Restless sleep",
                        "Daytime fatigue",
                      ],
                      color: "teal",
                      buttonColor: "bg-teal-500 hover:bg-teal-600",
                    },
                    {
                      icon: "💔",
                      title: "Relationship Issues",
                      statistic: "60%",
                      subtitle: "of students affected",
                      description:
                        "Challenges in romantic, family, or peer relationships",
                      additionalInfo: "Common during college transition",
                      symptoms: [
                        "Communication problems",
                        "Trust issues",
                        "Conflict",
                        "Emotional distance",
                      ],
                      color: "red",
                      buttonColor: "bg-red-500 hover:bg-red-600",
                    },
                  ].map((problem, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex-shrink-0 w-80 bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group cursor-pointer flex flex-col"
                    >
                      {/* Content area that grows to fill space */}
                      <div className="flex-grow">
                        {/* Icon with gradient background */}
                        <div className="flex justify-center mb-4">
                          <div
                            className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl text-white ${
                              problem.color === "green"
                                ? "bg-gradient-to-br from-green-400 to-green-600"
                                : problem.color === "purple"
                                  ? "bg-gradient-to-br from-purple-400 to-purple-600"
                                  : problem.color === "pink"
                                    ? "bg-gradient-to-br from-pink-400 to-pink-600"
                                    : problem.color === "blue"
                                      ? "bg-gradient-to-br from-blue-400 to-blue-600"
                                      : problem.color === "indigo"
                                        ? "bg-gradient-to-br from-indigo-400 to-indigo-600"
                                        : problem.color === "orange"
                                          ? "bg-gradient-to-br from-orange-400 to-orange-600"
                                          : problem.color === "teal"
                                            ? "bg-gradient-to-br from-teal-400 to-teal-600"
                                            : "bg-gradient-to-br from-red-400 to-red-600"
                            }`}
                          >
                            {problem.icon}
                          </div>
                        </div>

                        {/* Statistic */}
                        <div className="text-center mb-3">
                          <div
                            className={`text-2xl font-bold ${
                              problem.color === "green"
                                ? "text-green-600"
                                : problem.color === "purple"
                                  ? "text-purple-600"
                                  : problem.color === "pink"
                                    ? "text-pink-600"
                                    : problem.color === "blue"
                                      ? "text-blue-600"
                                      : problem.color === "indigo"
                                        ? "text-indigo-600"
                                        : problem.color === "orange"
                                          ? "text-orange-600"
                                          : problem.color === "teal"
                                            ? "text-teal-600"
                                            : "text-red-600"
                            }`}
                          >
                            {problem.statistic}
                          </div>
                          <div className="text-sm text-gray-500">
                            {problem.subtitle}
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-bold text-gray-900 text-center mb-3">
                          {problem.title}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-600 text-sm mb-4 leading-relaxed text-center">
                          {problem.description}
                        </p>

                        {/* Additional Info */}
                        <div className="bg-gray-50 rounded-lg p-3 mb-4">
                          <p className="text-xs text-gray-600 text-center">
                            {problem.additionalInfo}
                          </p>
                        </div>

                        {/* Symptoms */}
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold text-gray-700 mb-2">
                            Common Symptoms:
                          </h4>
                          <div className="grid grid-cols-2 gap-2">
                            {problem.symptoms.map((symptom, idx) => (
                              <div
                                key={idx}
                                className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded text-center"
                              >
                                {symptom}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* CTA Button - always at bottom */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-full ${problem.buttonColor} text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 text-sm shadow-md hover:shadow-lg mt-auto`}
                      >
                        Learn More & Get Help
                      </motion.button>

                      {/* Corner glow effect */}
                      <div
                        className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-80 ${
                          problem.color === "green"
                            ? "bg-green-100"
                            : problem.color === "purple"
                              ? "bg-purple-100"
                              : problem.color === "pink"
                                ? "bg-pink-100"
                                : problem.color === "blue"
                                  ? "bg-blue-100"
                                  : problem.color === "indigo"
                                    ? "bg-indigo-100"
                                    : problem.color === "orange"
                                      ? "bg-orange-100"
                                      : problem.color === "teal"
                                        ? "bg-teal-100"
                                        : "bg-red-100"
                        }`}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right navigation button */}
              <motion.button
                onClick={scrollRight}
                disabled={currentSlide === 7}
                className={`flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-all ${
                  currentSlide === 7
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-white text-gray-700 hover:bg-gray-50 hover:scale-110 cursor-pointer border border-gray-200"
                }`}
                whileTap={{ scale: 0.95 }}
                aria-label="Next mental health problems"
              >
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </motion.button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8 border border-gray-200 shadow-lg">
              <h3 className="font-poppins text-2xl font-bold text-gray-900 mb-4">
                You're Not Alone
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto mb-6">
                These challenges are common among students, and seeking help is
                a sign of strength. Elevare provides comprehensive support to
                help you navigate these difficulties and build resilience for a
                healthier, happier college experience.
              </p>

              {/* Emergency SOS Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full max-w-md mx-auto bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 flex items-center justify-center gap-3 text-lg border-2 border-red-500 hover:border-red-600"
                onClick={() => {
                  // Emergency contact functionality
                  window.open("tel:1800-599-0019", "_self");
                }}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
                <span className="font-poppins font-bold">EMERGENCY SOS</span>
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </motion.button>

              <p className="text-sm text-gray-500 mt-3 text-center">
                Click for immediate crisis support • Available 24/7
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <h2 className="font-poppins text-4xl font-bold text-gray-900 md:text-5xl drop-shadow-md">
              Student{" "}
              <span className="text-accent-600 drop-shadow-lg">Stories</span>
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-gray-600">
              Real experiences from campuses across Jammu & Kashmir.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t, i) => (
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-xl border border-gray-200 bg-gradient-to-br from-purple-50 to-teal-50 p-6 shadow-sm transition-transform hover:scale-[1.02]"
              >
                <div className="mb-3 flex items-center gap-1">
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <StarIcon key={s} className="h-5 w-5 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="italic text-gray-700">
                  "{t.text}"
                </blockquote>
                <figcaption className="mt-4 border-t border-gray-200 pt-3">
                  <div className="text-sm font-medium text-gray-800">
                    {t.name}
                  </div>
                  <div className="text-xs text-gray-500">{t.university}</div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="bg-gradient-to-br from-blue-50 to-purple-50 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <h2 className="font-poppins text-4xl font-bold text-gray-900 md:text-5xl drop-shadow-md">
              Get in <span className="text-teal-600 drop-shadow-lg">Touch</span>
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-gray-700 font-medium drop-shadow-sm">
              We're here to help on your wellness journey.
            </p>
          </motion.div>

          <div className="grid gap-10 lg:grid-cols-2">
            {/* Left: contact info */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-7"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-accent-500 shadow-lg">
                  <PhoneIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 drop-shadow-sm">
                    Crisis Hotline
                  </h3>
                  <p className="text-gray-700 font-medium drop-shadow-sm">
                    Available 24/7: +91-xxx-xxx-xxxx
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-accent-500 shadow-lg">
                  <EnvelopeIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 drop-shadow-sm">
                    Email Support
                  </h3>
                  <p className="text-gray-700 font-medium drop-shadow-sm">
                    support@elevare.org
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-accent-500 shadow-lg">
                  <MapPinIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 drop-shadow-sm">
                    Serving
                  </h3>
                  <p className="text-gray-700 font-medium drop-shadow-sm">
                    Colleges across Jammu & Kashmir
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right: form */}
            <motion.form
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-xl border border-gray-200 bg-white/95 backdrop-blur-sm p-8 shadow-xl"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Contact form"
            >
              <div className="mb-6">
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-gray-800 drop-shadow-sm"
                >
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-gray-300 bg-white/90 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-accent-500 shadow-sm"
                />
              </div>
              <div className="mb-6">
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-gray-800 drop-shadow-sm"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-gray-300 bg-white/90 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-accent-500 shadow-sm"
                />
              </div>
              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-gray-800 drop-shadow-sm"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell us how we can help..."
                  className="w-full resize-y rounded-lg border border-gray-300 bg-white/90 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-accent-500 shadow-sm"
                />
              </div>
              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                className="w-full rounded-lg bg-gradient-to-r from-teal-500 to-teal-600 px-8 py-4 font-semibold text-white shadow-md transition-all hover:scale-[1.01] hover:shadow-lg"
                aria-label="Send message"
              >
                Send Message
              </motion.button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white/95 py-20 backdrop-blur-sm">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 text-center font-poppins text-4xl font-bold text-gray-900 md:text-5xl drop-shadow-md"
          >
            Frequently Asked{" "}
            <span className="text-accent-600 drop-shadow-lg">Questions</span>
          </motion.h2>

          <div className="space-y-4">
            {[
              {
                q: "Is my information kept confidential?",
                a: "Absolutely. We follow strict privacy protocols. All information is encrypted and secure. Your privacy is our top priority.",
              },
              {
                q: "How do I access resources in my language?",
                a: "We support Hindi, Urdu, and English across the platform. Choose your language in settings or during first-time setup.",
              },
              {
                q: "What if I need immediate crisis support?",
                a: "Our AI detects crisis signals and connects you to emergency resources and trained professionals right away.",
              },
              {
                q: "Are these services free for students?",
                a: "Yes, the core mental health support is free for students in Jammu & Kashmir. Some optional premium content may carry minimal fees.",
              },
            ].map((item, i) => (
              <AccordionItem key={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Get Started Button */}
      {showStickyButton && (
        <motion.button
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ duration: 0.3 }}
          whileHover={{ scale: 1.05, x: -5 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-teal-500 to-accent-600 hover:from-teal-600 hover:to-accent-700 text-white font-bold py-4 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3 group"
          onClick={() => {
            // Navigate to authentication page
            window.location.href = "/auth";
          }}
        >
          <svg
            className="w-5 h-5 transition-transform group-hover:rotate-12"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
          <span className="hidden sm:inline">Get Started</span>
          <span className="sm:hidden">Start</span>

          {/* Pulse effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-500 to-accent-600 opacity-75 animate-ping"></div>

          {/* Glow effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-500 to-accent-600 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300"></div>
        </motion.button>
      )}

      {/* Footer */}
      <footer className="bg-gray-900/95 py-14 text-white backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-primary-600 to-accent-600 shadow-lg">
                  <HeartIcon className="h-6 w-6 text-white drop-shadow-sm" />
                </div>
                <span className="font-poppins text-2xl font-bold drop-shadow-md">
                  Elevare
                </span>
              </div>
              <p className="mb-6 text-gray-300 drop-shadow-sm font-medium">
                Elevating mental wellness for students across Jammu & Kashmir.
              </p>
              <div className="flex gap-4">
                <a
                  aria-label="Twitter"
                  className="text-gray-400 transition-colors hover:text-white"
                  href="#"
                >
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 4.6c-.9.4-1.8.7-2.8.8 1-.6 1.8-1.6 2.2-2.7-1 .6-2.1 1-3.2 1.2C19.2 3 18 2.4 16.6 2.4c-2.7 0-4.8 2.2-4.8 4.8 0 .4 0 .7.1 1C7.8 8 4.1 6 1.7 3.1c-.4.6-.6 1.4-.6 2.2 0 1.5.8 2.9 2 3.7-.7 0-1.3-.2-1.9-.5v.1c0 2.1 1.5 3.9 3.5 4.3-.4.1-.9.2-1.4.2-.3 0-.6 0-.8-.1.6 1.8 2.3 3.1 4.4 3.2-1.6 1.2-3.7 1.9-5.9 1.9h-.7C2.1 19.8 4.6 20.6 7.2 20.6c8.7 0 13.5-7.2 13.5-13.5v-.6c1-.7 1.8-1.6 2.3-2.6z" />
                  </svg>
                </a>
                <a
                  aria-label="Facebook"
                  className="text-gray-400 transition-colors hover:text-white"
                  href="#"
                >
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22 12.07C22 6.48 17.52 2 11.93 2 6.35 2 1.87 6.48 1.87 12.07c0 4.99 3.66 9.13 8.44 9.93v-7.02h-2.54v-2.91h2.54V9.41c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.24.19 2.24.19v2.46h-1.26c-1.24 0-1.61.77-1.61 1.56v1.87h2.74l-.44 2.91h-2.3V22c4.78-.8 8.44-4.94 8.44-9.93z" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold drop-shadow-sm">
                Services
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <a
                    className="transition-colors hover:text-white drop-shadow-sm font-medium"
                    href="/#services"
                  >
                    AI Support
                  </a>
                </li>
                <li>
                  <a
                    className="transition-colors hover:text-white drop-shadow-sm font-medium"
                    href="/#services"
                  >
                    Counseling
                  </a>
                </li>
                <li>
                  <a
                    className="transition-colors hover:text-white drop-shadow-sm font-medium"
                    href="/#services"
                  >
                    Resources
                  </a>
                </li>
                <li>
                  <a
                    className="transition-colors hover:text-white drop-shadow-sm font-medium"
                    href="/#services"
                  >
                    Peer Support
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold drop-shadow-sm">
                Resources
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <a
                    className="transition-colors hover:text-white drop-shadow-sm font-medium"
                    href="#faq"
                  >
                    Crisis Help
                  </a>
                </li>
                <li>
                  <a
                    className="transition-colors hover:text-white drop-shadow-sm font-medium"
                    href="/#services"
                  >
                    Wellness Guides
                  </a>
                </li>
                <li>
                  <a
                    className="transition-colors hover:text-white drop-shadow-sm font-medium"
                    href="/#services"
                  >
                    Audio Content
                  </a>
                </li>
                <li>
                  <a
                    className="transition-colors hover:text-white drop-shadow-sm font-medium"
                    href="/#services"
                  >
                    Videos
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold drop-shadow-sm">
                Support
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <a
                    className="transition-colors hover:text-white drop-shadow-sm font-medium"
                    href="#contact"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    className="transition-colors hover:text-white drop-shadow-sm font-medium"
                    href="#"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    className="transition-colors hover:text-white drop-shadow-sm font-medium"
                    href="#"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    className="transition-colors hover:text-white drop-shadow-sm font-medium"
                    href="#faq"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-300 drop-shadow-sm font-medium">
            © 2025 Elevare — SIH ID: 25092. Empowering mental wellness across
            Jammu & Kashmir.
          </div>
        </div>
      </footer>
    </div>
  );
}
