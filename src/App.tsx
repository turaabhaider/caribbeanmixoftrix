import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  Menu,
  X,
  MapPin,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  Utensils,
  Calendar,
  HeartHandshake,
  Maximize2,
} from "lucide-react";

function InstagramIcon({
  size = 16,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

// --- TYPES ---
interface CuisineCard {
  id: string;
  title: string;
  tag: string;
  description: string;
  image: string;
}

interface EventService {
  id: string;
  category: string;
  description: string;
  cta: string;
  image: string;
}

interface GalleryItem {
  id: number;
  title: string;
  category: "Caribbean" | "Brunch" | "Events";
  image: string;
}

interface TestimonialItem {
  id: number;
  quote: string;
  name: string;
  eventType: string;
}

// --- DATA (Temporary Stock Placeholders Where Actual Client Media/Reviews Are Pending) ---
const CUISINES: CuisineCard[] = [
  {
    id: "caribbean",
    title: "Caribbean Cuisine",
    tag: "Island Heritage",
    description:
      "Bold flavors, vibrant ingredients, and Caribbean-inspired dishes that make every gathering special.",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "american",
    title: "American Favorites",
    tag: "Table Classics",
    description:
      "Familiar favorites and crowd-pleasing selections made for sharing and celebrating.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "brunch",
    title: "Brunch & More",
    tag: "Morning & Midday",
    description:
      "Make your mornings and special gatherings memorable with delicious brunch-inspired catering.",
    image:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1400&q=80",
  },
];

const EVENT_SERVICES: EventService[] = [
  {
    id: "weddings",
    category: "Weddings",
    description:
      "Add delicious food and thoughtful catering to one of life's most memorable celebrations.",
    cta: "Plan Your Wedding Catering",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "birthdays",
    category: "Birthday Celebrations",
    description:
      "Celebrate another year with flavorful food and a catering experience your guests will love.",
    cta: "Celebrate With Us",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "corporate",
    category: "Corporate Events",
    description:
      "Make your next business gathering more memorable with professional catering.",
    cta: "Plan a Corporate Event",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "private",
    category: "Private Events",
    description:
      "From intimate gatherings to special celebrations, let us help make your occasion exceptional.",
    cta: "Request Event Catering",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80",
  },
];

const SHOWCASE_GALLERY: GalleryItem[] = [
  {
    id: 1,
    title: "Caribbean Platter Presentation (Placeholder)",
    category: "Caribbean",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: 2,
    title: "Artisanal Brunch Table (Placeholder)",
    category: "Brunch",
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Celebration Buffet Styling (Placeholder)",
    category: "Events",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Tropical Sides & Garnish (Placeholder)",
    category: "Caribbean",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    title: "Evening Dining Spread (Placeholder)",
    category: "Events",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80",
  },
];

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    quote:
      "Placeholder Review: Replace with an approved client review once C.M.T. Catering & Events LLC verifies feedback.",
    name: "Client Name Placeholder",
    eventType: "Wedding (Pending Verification)",
  },
  {
    id: 2,
    quote:
      "Placeholder Review: Add real guest quotes highlighting Caribbean flavors, hospitality, and presentation.",
    name: "Client Name Placeholder",
    eventType: "Corporate Event (Pending Verification)",
  },
  {
    id: 3,
    quote:
      "Placeholder Review: Publish verified South Florida celebration feedback here after approval.",
    name: "Client Name Placeholder",
    eventType: "Private Celebration (Pending Verification)",
  },
];

const IG_FEED = [
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80",
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // Quote Form State
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    eventType: "Wedding",
    eventDate: "",
    location: "",
    guestCount: "",
    cuisinePreference: "Caribbean & American Mix",
    details: "",
  });
  const [submitState, setSubmitState] = useState<
    "idle" | "loading" | "error" | "success"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const jumpToQuote = (eventTypeValue?: string, note?: string) => {
    setForm((prev) => ({
      ...prev,
      eventType: eventTypeValue || prev.eventType,
      details: note ? `${prev.details ? prev.details + " " : ""}${note}` : prev.details,
    }));
    document.getElementById("quote-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim()) {
      setSubmitState("error");
      setErrorMessage("Please complete your name, email address, and phone number.");
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!emailOk) {
      setSubmitState("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!form.eventDate) {
      setSubmitState("error");
      setErrorMessage("Please select your preferred event date.");
      return;
    }

    setSubmitState("loading");
    setErrorMessage("");

    // Replace with your real backend / Formspree / webhook endpoint before going live.
    const endpoint = import.meta.env.VITE_QUOTE_ENDPOINT as string | undefined;

    if (!endpoint) {
      setSubmitState("error");
      setErrorMessage(
        "Quote delivery endpoint is not configured yet (set VITE_QUOTE_ENDPOINT). Reach out via @caribbeanmixoftrix on Instagram in the meantime."
      );
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Submission failed");
      setSubmitState("success");
    } catch {
      setSubmitState("error");
      setErrorMessage(
        "Could not send your quote request right now. Please try again or DM @caribbeanmixoftrix."
      );
    }
  };

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Catering Services", href: "#services" },
    { label: "Our Food", href: "#cuisine" },
    { label: "Events", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-[#F8F3E9] text-[#25251F] font-body">
      {/* ================= 3. NAVIGATION ================= */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#123D32]/95 backdrop-blur-md border-b border-[#C5A15D]/25 py-3.5 shadow-lg"
            : "bg-gradient-to-b from-[#123D32]/80 to-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
          <a href="#home" className="flex flex-col leading-none">
            <span className="font-heading text-lg md:text-xl font-bold tracking-wide text-[#FFFDF7]">
              C.M.T. <span className="text-[#C5A15D]">Catering &amp; Events</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#F8F3E9]/75 mt-1">
              South Florida LLC
            </span>
          </a>

          <nav className="hidden xl:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs uppercase tracking-[0.16em] text-[#FFFDF7]/90 hover:text-[#E68A45] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden xl:block">
            <a
              href="#quote-form"
              className="inline-flex items-center gap-2 bg-[#E68A45] text-[#FFFDF7] px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#d47936] transition-colors"
            >
              Request a Quote
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden text-[#FFFDF7] p-2"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden bg-[#123D32] border-t border-[#C5A15D]/25 overflow-hidden"
            >
              <div className="px-6 py-7 flex flex-col gap-4">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm uppercase tracking-[0.18em] text-[#FFFDF7]/90 hover:text-[#E68A45]"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#quote-form"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 text-center bg-[#E68A45] text-[#FFFDF7] py-3 rounded-sm text-xs font-semibold uppercase tracking-[0.18em]"
                >
                  Request a Quote
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ================= 4. HERO SECTION ================= */}
      <section
        id="home"
        className="relative min-h-screen flex items-center bg-[#123D32] overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=2000&q=85"
            alt="Vibrant Caribbean and catering spread"
            className="w-full h-full object-cover opacity-45 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#123D32] via-[#123D32]/85 to-[#123D32]/45" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-xs uppercase tracking-[0.3em] text-[#C5A15D] font-medium mb-5"
            >
              SOUTH FLORIDA | CARIBBEAN &amp; AMERICAN CATERING
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-heading text-4xl sm:text-6xl lg:text-7xl font-semibold text-[#FFFDF7] leading-[1.06] mb-6"
            >
              Bringing Flavor to Every Celebration.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg text-[#F8F3E9]/85 max-w-2xl leading-relaxed mb-9"
            >
              From intimate gatherings to unforgettable celebrations, experience
              the perfect blend of Caribbean flavor, American favorites, and
              exceptional catering.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-9"
            >
              <a
                href="#quote-form"
                className="bg-[#E68A45] text-[#FFFDF7] px-8 py-4 rounded-sm text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#d47936] transition-colors text-center"
              >
                Request a Catering Quote
              </a>
              <a
                href="#services"
                className="border border-[#C5A15D] text-[#FFFDF7] px-8 py-4 rounded-sm text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C5A15D] hover:text-[#123D32] transition-colors text-center"
              >
                Explore Our Catering
              </a>
            </motion.div>

            <p className="text-xs italic font-heading tracking-wide text-[#C5A15D]">
              Great Food. Beautiful Moments. Unforgettable Events.
            </p>
          </div>
        </div>

        <motion.a
          href="#about"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.28em] text-[#FFFDF7]/70 hover:text-[#C5A15D]"
        >
          Scroll to Explore
        </motion.a>
      </section>

      {/* ================= 5. ABOUT SECTION ================= */}
      <section id="about" className="py-24 md:py-32 bg-[#F8F3E9]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1400&q=80"
              alt="Elegant catering presentation"
              className="w-full h-[520px] object-cover rounded-sm shadow-xl"
            />
            <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#FFFDF7] border border-[#C5A15D]/40 p-6 max-w-xs shadow-md">
              <p className="font-heading italic text-[#123D32] text-lg">
                &ldquo;Where Caribbean Flavor Meets Unforgettable Moments.&rdquo;
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="text-xs uppercase tracking-[0.28em] text-[#E68A45] font-semibold mb-3">
              A Taste of Something Special
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#123D32] leading-tight mb-6">
              More Than Catering. An Experience Worth Celebrating.
            </h2>
            <p className="text-[#25251F]/85 leading-relaxed mb-5">
              At C.M.T. Catering &amp; Events, we bring people together through
              delicious food and memorable experiences. Inspired by Caribbean
              flavors and American favorites, we create catering experiences for
              celebrations big and small.
            </p>
            <p className="font-heading italic text-lg text-[#1B4B3B] mb-8">
              Every occasion deserves something special.
            </p>
            <a
              href="#quote-form"
              className="inline-flex items-center gap-2 bg-[#123D32] text-[#FFFDF7] px-7 py-3.5 rounded-sm text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#1B4B3B] transition-colors"
            >
              Get to Know Us <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ================= 6. OUR CUISINE SECTION ================= */}
      <section id="cuisine" className="py-24 md:py-32 bg-[#FFFDF7] border-y border-[#C5A15D]/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C5A15D] font-semibold mb-3">
              Our Cuisine
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#123D32] mb-4">
              Flavors That Bring People Together.
            </h2>
            <p className="text-[#25251F]/80">
              Discover a delicious blend of Caribbean favorites, American
              classics, and brunch-inspired creations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CUISINES.map((card) => (
              <div
                key={card.id}
                className="group bg-[#F8F3E9] border border-[#C5A15D]/25 rounded-sm overflow-hidden flex flex-col shadow-sm hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#E68A45] font-semibold mb-2">
                    {card.tag}
                  </span>
                  <h3 className="font-heading text-2xl font-semibold text-[#123D32] mb-3">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#25251F]/80 leading-relaxed mb-7 flex-grow">
                    {card.description}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      jumpToQuote(undefined, `Interested in ${card.title}.`)
                    }
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#123D32] hover:text-[#E68A45] transition-colors"
                  >
                    Explore More <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 7. CATERING SERVICES ================= */}
      <section id="services" className="py-24 md:py-32 bg-[#F8F3E9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C5A15D] font-semibold mb-3">
              Catering Services
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#123D32]">
              Whatever the Occasion, We Bring the Flavor.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {EVENT_SERVICES.map((service) => (
              <div
                key={service.id}
                className="group bg-[#FFFDF7] border border-[#C5A15D]/25 rounded-sm overflow-hidden flex flex-col shadow-sm"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.category}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#C5A15D] font-semibold mb-2">
                    {service.category}
                  </span>
                  <p className="text-sm text-[#25251F]/80 leading-relaxed mb-6 flex-grow">
                    {service.description}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      jumpToQuote(
                        service.category === "Birthday Celebrations"
                          ? "Birthday"
                          : service.category === "Corporate Events"
                          ? "Corporate"
                          : service.category === "Private Events"
                          ? "Private Event"
                          : "Wedding"
                      )
                    }
                    className="self-start inline-flex items-center gap-2 bg-[#123D32] text-[#FFFDF7] px-5 py-3 rounded-sm text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#E68A45] transition-colors"
                  >
                    {service.cta} <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 8. SIGNATURE FOOD SHOWCASE ================= */}
      <section id="gallery" className="py-24 md:py-32 bg-[#FFFDF7] border-t border-[#C5A15D]/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#C5A15D] font-semibold mb-3">
                Signature Showcase
              </p>
              <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#123D32]">
                Made to Be Shared. Remembered for the Flavor.
              </h2>
            </div>
            <p className="text-xs text-[#25251F]/65">
              *Temporary stock placeholders shown until official C.M.T. event photos are added.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {SHOWCASE_GALLERY.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightbox(item)}
                className={`group relative overflow-hidden rounded-sm text-left bg-[#123D32] ${
                  idx === 0 ? "md:col-span-7 h-96" : idx === 1 ? "md:col-span-5 h-96" : "md:col-span-4 h-72"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#123D32]/85 via-transparent to-transparent opacity-90 flex items-end justify-between p-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#C5A15D]">
                      {item.category}
                    </p>
                    <p className="text-sm text-[#FFFDF7] font-medium mt-1">
                      {item.title}
                    </p>
                  </div>
                  <Maximize2 size={18} className="text-[#E68A45] shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-[#123D32]/90 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="ml-auto mb-3 text-[#FFFDF7] hover:text-[#E68A45] flex items-center gap-2 text-xs uppercase tracking-[0.2em]"
              >
                Close <X size={20} />
              </button>
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="w-full max-h-[78vh] object-contain rounded-sm border border-[#C5A15D]/40"
              />
              <p className="text-sm text-[#F8F3E9]/85 mt-3">{lightbox.title}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= 9. WHY CHOOSE C.M.T. ================= */}
      <section className="py-24 md:py-32 bg-[#123D32] text-[#FFFDF7]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C5A15D] font-semibold mb-3">
              Why Choose C.M.T.
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-semibold">
              Your Occasion Deserves Something Extraordinary.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                num: "01",
                title: "Flavorful Variety",
                desc: "Caribbean, American, brunch, and more to bring variety to your table.",
                Icon: Utensils,
              },
              {
                num: "02",
                title: "Every Occasion Matters",
                desc: "Thoughtful catering for weddings, birthdays, corporate gatherings, and private celebrations.",
                Icon: Calendar,
              },
              {
                num: "03",
                title: "Memorable Experiences",
                desc: "Food and presentation that help make special moments even more meaningful.",
                Icon: Sparkles,
              },
              {
                num: "04",
                title: "Personalized Catering",
                desc: "Tell us about your event and let us help you explore the right catering experience.",
                Icon: HeartHandshake,
              },
            ].map(({ num, title, desc, Icon }) => (
              <div
                key={num}
                className="bg-[#1B4B3B] border border-[#C5A15D]/30 p-8 rounded-sm"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-heading text-2xl text-[#C5A15D]">{num}</span>
                  <Icon size={20} className="text-[#C5A15D]" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3">{title}</h3>
                <p className="text-sm text-[#F8F3E9]/80 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 10. HOW IT WORKS ================= */}
      <section className="py-24 bg-[#F8F3E9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C5A15D] font-semibold mb-3">
              Simple Booking
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#123D32]">
              How It Works.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                step: "01",
                title: "Tell Us About Your Event",
                desc: "Share your event date, location, guest count, and catering needs.",
              },
              {
                step: "02",
                title: "Receive Your Catering Quote",
                desc: "Our team can review your request and discuss the details.",
              },
              {
                step: "03",
                title: "Get Ready to Celebrate",
                desc: "Move one step closer to an event filled with great food and memorable moments.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-[#FFFDF7] border border-[#C5A15D]/25 p-9 rounded-sm"
              >
                <span className="font-heading text-4xl text-[#C5A15D] block mb-4">
                  {item.step}
                </span>
                <h3 className="font-heading text-xl font-semibold text-[#123D32] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#25251F]/80 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="#quote-form"
              className="inline-flex bg-[#E68A45] text-[#FFFDF7] px-8 py-4 rounded-sm text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#d47936] transition-colors"
            >
              Start Your Catering Inquiry
            </a>
          </div>
        </div>
      </section>

      {/* ================= 11. TESTIMONIALS ================= */}
      <section className="py-24 bg-[#FFFDF7] border-y border-[#C5A15D]/20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[#C5A15D] font-semibold mb-3">
            Testimonials
          </p>
          <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#123D32] mb-10">
            Celebrations Worth Talking About.
          </h2>

          <div className="bg-[#F8F3E9] border border-[#C5A15D]/35 p-10 sm:p-14 rounded-sm">
            <p className="font-heading italic text-xl sm:text-2xl text-[#123D32] leading-relaxed mb-7">
              &ldquo;{TESTIMONIALS[testimonialIdx].quote}&rdquo;
            </p>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1B4B3B]">
              {TESTIMONIALS[testimonialIdx].name}
            </p>
            <p className="text-xs text-[#25251F]/70 mt-1">
              {TESTIMONIALS[testimonialIdx].eventType}
            </p>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                type="button"
                onClick={() =>
                  setTestimonialIdx((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1))
                }
                aria-label="Previous testimonial"
                className="p-2.5 border border-[#123D32]/30 text-[#123D32] hover:border-[#E68A45] hover:text-[#E68A45]"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() =>
                  setTestimonialIdx((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1))
                }
                aria-label="Next testimonial"
                className="p-2.5 border border-[#123D32]/30 text-[#123D32] hover:border-[#E68A45] hover:text-[#E68A45]"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 12. INSTAGRAM GALLERY ================= */}
      <section className="py-24 bg-[#F8F3E9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#E68A45] font-semibold mb-2">
                @caribbeanmixoftrix
              </p>
              <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#123D32] mb-2">
                A Little Taste of What We Do.
              </h2>
              <p className="text-sm text-[#25251F]/80">
                Follow along for delicious creations, beautiful celebrations, and
                a closer look at C.M.T. Catering &amp; Events.
              </p>
            </div>
            <a
              href="https://www.instagram.com/caribbeanmixoftrix/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#123D32] text-[#FFFDF7] px-6 py-3.5 rounded-sm text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#1B4B3B]"
            >
              <InstagramIcon size={16} /> Follow Us on Instagram
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {IG_FEED.map((img, i) => (
              <a
                key={i}
                href="https://www.instagram.com/caribbeanmixoftrix/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-sm bg-[#123D32]"
              >
                <img
                  src={img}
                  alt={`C.M.T. Instagram preview ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#123D32]/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <InstagramIcon size={24} className="text-[#FFFDF7]" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 13. CATERING QUOTE FORM ================= */}
      <section id="quote-form" className="py-24 md:py-32 bg-[#FFFDF7] border-t border-[#C5A15D]/25">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.28em] text-[#E68A45] font-semibold mb-3">
              Catering Inquiry
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#123D32] leading-tight mb-4">
              Let&apos;s Make Your Event Delicious.
            </h2>
            <p className="text-sm sm:text-base text-[#25251F]/80 leading-relaxed mb-8">
              Tell us a little about your celebration, and let&apos;s start
              planning your catering experience.
            </p>
            <img
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80"
              alt="Catering event table setting"
              className="w-full h-80 object-cover rounded-sm shadow-md"
            />
          </div>

          <form
            onSubmit={handleQuoteSubmit}
            noValidate
            className="lg:col-span-7 bg-[#F8F3E9] border border-[#C5A15D]/35 p-8 sm:p-10 rounded-sm space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs uppercase tracking-[0.16em] text-[#123D32] font-semibold mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full bg-[#FFFDF7] border border-[#C5A15D]/40 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-[#123D32]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.16em] text-[#123D32] font-semibold mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-[#FFFDF7] border border-[#C5A15D]/40 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-[#123D32]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs uppercase tracking-[0.16em] text-[#123D32] font-semibold mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-[#FFFDF7] border border-[#C5A15D]/40 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-[#123D32]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.16em] text-[#123D32] font-semibold mb-2">
                  Event Type
                </label>
                <select
                  value={form.eventType}
                  onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                  className="w-full bg-[#FFFDF7] border border-[#C5A15D]/40 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-[#123D32]"
                >
                  <option value="Wedding">Wedding</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Corporate">Corporate</option>
                  <option value="Private Event">Private Event</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label className="block text-xs uppercase tracking-[0.16em] text-[#123D32] font-semibold mb-2">
                  Event Date *
                </label>
                <input
                  type="date"
                  required
                  value={form.eventDate}
                  onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                  className="w-full bg-[#FFFDF7] border border-[#C5A15D]/40 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-[#123D32]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.16em] text-[#123D32] font-semibold mb-2">
                  Event Location / City
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="South Florida"
                  className="w-full bg-[#FFFDF7] border border-[#C5A15D]/40 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-[#123D32]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.16em] text-[#123D32] font-semibold mb-2">
                  Estimated Guest Count
                </label>
                <input
                  type="number"
                  min="1"
                  value={form.guestCount}
                  onChange={(e) => setForm({ ...form, guestCount: e.target.value })}
                  placeholder="50"
                  className="w-full bg-[#FFFDF7] border border-[#C5A15D]/40 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-[#123D32]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#123D32] font-semibold mb-2">
                Catering Style / Cuisine Preferences
              </label>
              <input
                type="text"
                value={form.cuisinePreference}
                onChange={(e) =>
                  setForm({ ...form, cuisinePreference: e.target.value })
                }
                placeholder="Caribbean, American, Brunch & More"
                className="w-full bg-[#FFFDF7] border border-[#C5A15D]/40 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-[#123D32]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#123D32] font-semibold mb-2">
                Additional Details
              </label>
              <textarea
                rows={4}
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
                placeholder="Share venue details, timing, dietary notes, or setup requests..."
                className="w-full bg-[#FFFDF7] border border-[#C5A15D]/40 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-[#123D32]"
              />
            </div>

            {submitState === "error" && (
              <div className="flex items-start gap-2 text-red-700 bg-red-50 border border-red-200 p-3.5 rounded-sm text-xs">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            {submitState === "success" && (
              <div className="flex items-start gap-2 text-[#123D32] bg-[#123D32]/10 border border-[#123D32]/30 p-3.5 rounded-sm text-xs">
                <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                <span>
                  Your catering quote inquiry was submitted to our configured endpoint.
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitState === "loading"}
              className="w-full bg-[#E68A45] text-[#FFFDF7] py-4 rounded-sm text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#d47936] disabled:opacity-60 flex items-center justify-center gap-2 transition-colors"
            >
              {submitState === "loading" && <Loader2 size={16} className="animate-spin" />}
              Request My Catering Quote
            </button>
          </form>
        </div>
      </section>

      {/* ================= 14. CONTACT SECTION ================= */}
      <section id="contact" className="py-20 bg-[#F8F3E9] border-t border-[#C5A15D]/25">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[#C5A15D] font-semibold mb-3">
            Connect With Us
          </p>
          <h2 className="font-heading text-3xl sm:text-5xl font-semibold text-[#123D32] mb-6">
            Let&apos;s Talk About Your Next Celebration.
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-[#25251F]/85 mb-8">
            <span className="font-semibold text-[#123D32]">
              C.M.T. Catering &amp; Events LLC
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-[#E68A45]" /> South Florida, USA
            </span>
            <a
              href="https://www.instagram.com/caribbeanmixoftrix/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#123D32] hover:text-[#E68A45] font-medium"
            >
              <InstagramIcon size={15} /> @caribbeanmixoftrix
            </a>
          </div>
          <a
            href="#quote-form"
            className="inline-flex bg-[#123D32] text-[#FFFDF7] px-8 py-4 rounded-sm text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#1B4B3B] transition-colors"
          >
            Request a Catering Quote
          </a>
        </div>
      </section>

      {/* ================= 15. FOOTER ================= */}
      <footer className="bg-[#123D32] text-[#FFFDF7] pt-20 pb-10 border-t border-[#C5A15D]/30">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          <div>
            <p className="font-heading text-xl font-semibold mb-2">
              C.M.T. Catering &amp; Events
            </p>
            <p className="font-heading italic text-sm text-[#C5A15D] mb-4">
              Good Food. Great Company. Beautiful Memories.
            </p>
            <p className="text-sm text-[#F8F3E9]/75 leading-relaxed">
              Caribbean, American, and brunch catering across South Florida, USA.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#C5A15D] font-semibold mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F3E9]/80">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-[#E68A45]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#C5A15D] font-semibold mb-4">
              Catering Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F3E9]/80">
              {EVENT_SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-[#E68A45]">
                    {s.category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#C5A15D] font-semibold mb-4">
              South Florida
            </h3>
            <p className="text-sm text-[#F8F3E9]/80 mb-3">South Florida, USA</p>
            <a
              href="https://www.instagram.com/caribbeanmixoftrix/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#C5A15D] hover:underline"
            >
              <InstagramIcon size={16} /> @caribbeanmixoftrix
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-[#C5A15D]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F3E9]/70">
          <p>&copy; 2026 C.M.T. Catering &amp; Events LLC. All Rights Reserved.</p>
          <p className="font-heading italic text-[#C5A15D]">
            Good Food. Great Company. Beautiful Memories.
          </p>
        </div>
      </footer>
    </div>
  );
}