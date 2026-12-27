import React from "react";
import Image from "next/image";
import {
  Atom,
  Award,
  CheckCircle2,
  Compass,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  MapPin,
  MessageCircle,
  MonitorPlay,
  Quote,
  Sparkles,
  Star,
  Store,
} from "lucide-react";
import heroBg from "@/assets/HeroSectionImage1.png";
import { AsrLogo } from "@/components/AsrLogo";
import { InquiryForm } from "@/components/InquiryForm";
import { Navbar } from "@/components/Navbar";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { reviews } from "@/config/reviews";
import { cn, theme } from "@/config/theme";

const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/wJfzhJWpZpfTasn77";
const WHATSAPP_URL =
  "https://wa.me/918918075974?text=Hello%20Amit%20Sir%2C%20I%20would%20like%20to%20know%20more%20about%20Physics%20classes%20at%20ASR%20Academy.";

const pillars = [
  {
    title: "No Spoon-Feeding",
    description:
      "Like early discovery learning, students derive concepts from fundamental logic instead of memorizing formulas.",
    icon: Lightbulb,
    badgeBg: "bg-[#2B95D6]/12 text-[#2B95D6]",
  },
  {
    title: "Human Mentorship > AI",
    description:
      "AI chatbots print solutions; a friendly human mentor gives counseling, moral support, and exam-time confidence.",
    icon: HeartHandshake,
    badgeBg: "bg-[#9E1F3F]/12 text-[#9E1F3F]",
  },
  {
    title: "Visual & Interactive",
    description:
      "Built on experience creating HTML/JS physics simulations at Byju's so abstract topics click intuitively.",
    icon: Compass,
    badgeBg: "bg-[#0E2F3D]/10 text-[#0E2F3D]",
  },
];

const courses = [
  {
    level: "Class XI – XII",
    title: "Competitive Physics",
    price: "₹1,599",
    exams: ["NEET", "JEE (Main & Adv)", "WBJEE", "IISER", "NISER"],
    description:
      "Deep conceptual mastery, multi-concept problem solving, mock tests, and dedicated doubt resolution.",
    featured: true,
  },
  {
    level: "Class XI – XII",
    title: "Board Mastery",
    price: "₹1,199",
    exams: ["CBSE", "ISC", "WBCHSE"],
    description:
      "Structured derivations, numerical fluency, and clear step-by-step answer writing for top board scores.",
    featured: false,
  },
  {
    level: "Class IX – X",
    title: "Foundation",
    price: "₹799",
    exams: ["CBSE", "ICSE", "WBBSE"],
    description:
      "Early analytical thinking and curiosity-driven science habits before the Class 11 jump.",
    featured: false,
  },
];

const timeline = [
  {
    org: "Hooghly Mohsin College",
    detail: "B.Sc. in Physics — strong academic roots in Chinsurah",
  },
  {
    org: "IIT Bombay",
    detail: "M.Sc. Physics · IIT-JAM AIR 151 · IIT Dhanbad (ISM) AIR 3",
  },
  {
    org: "Byju's & Hero Vired",
    detail: "Curriculum design & interactive HTML/JS physics simulation games",
  },
  {
    org: "HCL Software",
    detail: "Ex. Senior Software Engineer II — structured problem-solving discipline",
  },
  {
    org: "Pentation Analytics",
    detail: "Tech Lead by day, passionate Physics mentor by choice",
  },
];

const highlights = [
  "Personalized Guidance",
  "Extensive Problem Solving",
  "Conceptual Clarity Focus",
  "Regular Mock Tests",
  "Special Doubt Resolution",
  "Friendly Moral Support",
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section with Background Image, Dark Overlay & Backdrop Blur */}
        <section className="relative overflow-hidden bg-[#09202A] text-white">
          <Image
            src={heroBg}
            alt="Physics laboratory apparatus with analog voltmeter, oscilloscope, and circuit breadboard"
            fill
            priority
            placeholder="blur"
            className="object-cover object-center"
          />

          {/* Darkening gradient overlay + backdrop blur for crisp text legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#09202A]/90 via-[#0E2F3D]/80 to-[#09202A]/70 backdrop-blur-[6px]"
          />

          <div
            className={cn(
              theme.layout.container,
              "relative z-10 grid items-center gap-10 py-14 md:py-20 lg:grid-cols-12"
            )}
          >
            <div className="min-w-0 lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#09202A]/50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#7CC4F0] backdrop-blur-md">
                <Atom className="h-3.5 w-3.5" />
                Physics Mentorship · Haripal &amp; Live Online
              </p>

              <h1 className={cn(theme.typography.h1, "mt-5 drop-shadow-sm")}>
                Physics Beyond AI:{" "}
                <span className="text-[#54B4EE]">
                  Build Real Problem-Solving Power.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-100 drop-shadow-sm sm:text-lg">
                Guided mentorship for NEET, JEE (Main &amp; Advanced), WBJEE,
                IISER, NISER, and Class 9–12 boards. No spoon-feeding—just
                fundamental logic, visual clarity, and genuine human care.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <span className={theme.badges.heroGlass}>
                  <GraduationCap className="h-3.5 w-3.5 text-[#7CC4F0]" />
                  IIT Bombay M.Sc. Physics ·{" "}
                  <span className="whitespace-nowrap font-semibold">
                    IIT-JAM AIR 151
                  </span>
                </span>
                <span className={theme.badges.heroGlass}>
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  5.0 Google Rating
                </span>
                <span className={theme.badges.heroCrimson}>
                  Starting ₹799 / month
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#inquiry"
                  className={cn(theme.buttons.base, theme.buttons.primary)}
                >
                  Book Free Demo
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(theme.buttons.base, theme.buttons.whatsapp)}
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp +91 8918075974
                </a>
              </div>
            </div>

            {/* Right Column: Glassmorphic Material Card */}
            <div className="min-w-0 lg:col-span-5">
              <div className={theme.surfaces.heroGlassCard}>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0E2F3D] shadow-sm">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    5.0 ★ Google Rated
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#7CC4F0]">
                    Online &amp; Offline
                  </span>
                </div>

                <h2 className="font-display mt-5 text-lg font-bold text-white">
                  What Every Student Receives
                </h2>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-slate-100"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#54B4EE]" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-2xl bg-white p-4 text-[#0E2F3D] shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0E2F3D] font-display text-sm font-bold text-white">
                      AR
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#0E2F3D]">
                        Taught directly by Amit Rakshit
                      </p>
                      <p className="text-xs text-slate-600">
                        M.Sc. Physics, IIT Bombay ·{" "}
                        <span className="whitespace-nowrap font-semibold text-[#9E1F3F]">
                          IIT-JAM AIR 151
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The ASR Edge */}
        <section
          id="why-asr"
          className={cn(theme.surfaces.cream, theme.layout.section)}
        >
          <div className={theme.layout.container}>
            <div className="max-w-2xl">
              <p className={cn(theme.typography.eyebrow, "text-[#2B95D6]")}>
                The ASR Edge
              </p>
              <h2 className={cn(theme.typography.h2, "text-[#0E2F3D]")}>
                AI Can Give Solutions. A Mentor Builds the Thinker.
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.title}
                    className={cn(theme.surfaces.card, "p-6")}
                  >
                    <div
                      className={cn(
                        "inline-flex h-11 w-11 items-center justify-center rounded-xl",
                        pillar.badgeBg
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display mt-4 text-lg font-bold text-[#0E2F3D]">
                      {pillar.title}
                    </h3>
                    <p className={cn(theme.typography.body, "mt-2")}>
                      {pillar.description}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* Scientist Quote Strip */}
            <figure className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#2B95D6]/20 bg-white px-6 py-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3.5">
                <Quote className="mt-0.5 h-6 w-6 shrink-0 text-[#2B95D6]" />
                <blockquote className="font-display text-base font-semibold italic text-[#0E2F3D] sm:text-lg">
                  &ldquo;Education is not the learning of facts, but the
                  training of the mind to think.&rdquo;
                </blockquote>
              </div>
              <figcaption className="shrink-0 text-xs font-bold uppercase tracking-wider text-[#9E1F3F]">
                — Albert Einstein
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Courses & Fee */}
        <section
          id="courses"
          className={cn(theme.surfaces.white, theme.layout.section)}
        >
          <div className={theme.layout.container}>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className={cn(theme.typography.eyebrow, "text-[#2B95D6]")}>
                  Courses &amp; Fee
                </p>
                <h2 className={cn(theme.typography.h2, "text-[#0E2F3D]")}>
                  Transparent monthly fees. Three focused paths.
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className={theme.badges.navy}>₹799 – ₹1,599 / month</span>
                <span className={theme.badges.blueSoft}>Live Online</span>
                <span className={theme.badges.crimsonSoft}>
                  Offline · Haripal
                </span>
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {courses.map((course) => (
                <article
                  key={course.title}
                  className={cn(
                    "flex flex-col justify-between p-6",
                    course.featured
                      ? theme.surfaces.cardFeatured
                      : theme.surfaces.card
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#9E1F3F]">
                        {course.level}
                      </span>
                      {course.featured && (
                        <span className="rounded-full bg-[#2B95D6] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                          Most Popular
                        </span>
                      )}
                    </div>
                    <h3 className={cn(theme.typography.h3, "mt-2")}>
                      {course.title}
                    </h3>
                    <p className="mt-3 flex items-baseline gap-1">
                      <span className="font-display text-3xl font-extrabold text-[#0E2F3D]">
                        {course.price}
                      </span>
                      <span className="text-sm text-slate-500">/ month</span>
                    </p>
                    <p className={cn(theme.typography.body, "mt-3")}>
                      {course.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {course.exams.map((exam) => (
                        <span
                          key={exam}
                          className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-[#0E2F3D]"
                        >
                          {exam}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href="#inquiry"
                    className={cn(
                      theme.buttons.base,
                      "mt-6 w-full",
                      course.featured
                        ? theme.buttons.primarySm
                        : theme.buttons.outlineNavy
                    )}
                  >
                    Book Free Demo
                  </a>
                </article>
              ))}
            </div>

            {/* Online & Offline Format Strip */}
            <div className="mt-8 grid gap-4 rounded-2xl border border-slate-200 bg-[#F8F7F4] p-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2B95D6]/15 text-[#2B95D6]">
                  <MonitorPlay className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#0E2F3D]">
                    Live Online Classes
                  </h4>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    Interactive 2-way problem solving, digital whiteboard, and
                    doubt resolution from anywhere in India.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#9E1F3F]/12 text-[#9E1F3F]">
                  <Store className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#0E2F3D]">
                    Offline in Haripal, Hooghly
                  </h4>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    Same mentor, same curriculum—with face-to-face guidance at
                    Chandinagar, Haripal.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-4 text-center text-xs font-medium text-slate-500">
              <Sparkles className="mr-1 inline h-3.5 w-3.5 text-[#2B95D6]" />
              Currently specializing in Physics—expanding soon to Chemistry and
              Biology under ASR Academy.
            </p>
          </div>
        </section>

        {/* Your Mentor */}
        <section
          id="mentor"
          className={cn(theme.surfaces.dark, theme.layout.section)}
        >
          <div
            className={cn(
              theme.layout.container,
              "grid items-center gap-10 lg:grid-cols-12"
            )}
          >
            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-white/10 to-white/5 p-7 shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#2B95D6] font-display text-2xl font-extrabold text-white shadow-md">
                    AR
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Amit Rakshit
                    </h3>
                    <p className="text-sm text-[#7CC4F0]">
                      Founder &amp; Physics Mentor
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm text-slate-200">
                  <div className="flex items-center gap-2.5">
                    <Award className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>M.Sc. Physics, IIT Bombay</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Award className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>IIT-JAM AIR 151 · IIT Dhanbad (ISM) AIR 3</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Star className="h-4 w-4 shrink-0 fill-amber-400 text-amber-400" />
                    <span>2+ Years Home Tutoring · 5.0★ Google Rated</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <p className={cn(theme.typography.eyebrow, "text-[#7CC4F0]")}>
                Your Mentor
              </p>
              <h2 className={cn(theme.typography.h2, "text-white")}>
                From Hooghly to IIT Bombay, and back to teach.
              </h2>

              <ol className="mt-6 space-y-4 border-l border-white/20 pl-5">
                {timeline.map((step) => (
                  <li key={step.org} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#2B95D6]"
                    />
                    <p className="font-display text-sm font-bold text-white">
                      {step.org}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-300">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "NEET",
                  "JEE Main & Adv",
                  "WBJEE",
                  "IISER · NISER",
                  "Class XI–XII",
                  "Class IX–X",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-medium text-slate-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Google Reviews & Location */}
        <section
          id="reviews"
          className={cn(theme.surfaces.cream, theme.layout.section)}
        >
          <div
            className={cn(theme.layout.container, "grid gap-6 md:grid-cols-2")}
          >
            {/* Reviews Card */}
            <div
              className={cn(
                theme.surfaces.card,
                "flex min-w-0 flex-col justify-between p-6 sm:p-8"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p
                      className={cn(theme.typography.eyebrow, "text-[#2B95D6]")}
                    >
                      Google Reviews
                    </p>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-display text-4xl font-extrabold text-[#0E2F3D]">
                        5.0
                      </span>
                      <span className="text-sm font-medium text-slate-500">
                        / 5 (8–9 verified reviews)
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-amber-400" />
                    ))}
                  </div>
                </div>

                <ReviewCarousel items={reviews} />
              </div>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  theme.buttons.base,
                  theme.buttons.outlineNavy,
                  "mt-6 w-fit"
                )}
              >
                See our Google reviews
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            {/* Find Us Card */}
            <div
              className={cn(
                theme.surfaces.card,
                "flex min-w-0 flex-col justify-between p-6 sm:p-8"
              )}
            >
              <div>
                <p className={cn(theme.typography.eyebrow, "text-[#9E1F3F]")}>
                  Find Us
                </p>
                <h3 className="font-display mt-2 text-2xl font-extrabold text-[#0E2F3D]">
                  Offline Centre &amp; Live Online
                </h3>

                <div className="mt-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9E1F3F]" />
                    <div>
                      <p className="text-sm font-bold text-[#0E2F3D]">
                        Haripal Centre (Offline)
                      </p>
                      <p className="mt-0.5 text-sm text-slate-600">
                        Chandinagar, Haripal, Hooghly, 712405
                        <br />
                        (College Maath, behind Haripal Rural Hospital)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MonitorPlay className="mt-0.5 h-5 w-5 shrink-0 text-[#2B95D6]" />
                    <div>
                      <p className="text-sm font-bold text-[#0E2F3D]">
                        Live Online Batches
                      </p>
                      <p className="mt-0.5 text-sm text-slate-600">
                        Available for students across India with identical
                        mentorship and doubt support.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  theme.buttons.base,
                  theme.buttons.dark,
                  "mt-6 w-fit"
                )}
              >
                Get directions on Google Maps
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Parent Inquiry Section */}
        <section
          id="inquiry"
          className={cn(theme.surfaces.white, theme.layout.section)}
        >
          <div
            className={cn(
              theme.layout.container,
              "grid items-center gap-10 lg:grid-cols-12"
            )}
          >
            <div className="min-w-0 lg:col-span-5">
              <p className={cn(theme.typography.eyebrow, "text-[#2B95D6]")}>
                Parent Inquiry
              </p>
              <h2 className={cn(theme.typography.h2, "text-[#0E2F3D]")}>
                Start with a free demo class.
              </h2>
              <p className={cn(theme.typography.body, "mt-3")}>
                Talk directly with Amit Rakshit to understand your child&apos;s
                current level and how concept-first Physics mentorship can help.
              </p>

              <ul className="mt-6 space-y-3 text-sm font-medium text-[#0E2F3D]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2B95D6]" />
                  Free demo class, no upfront payment needed
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2B95D6]" />
                  Transparent monthly fees: ₹799 – ₹1,599 / month
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2B95D6]" />
                  Live Online across India or Offline in Haripal
                </li>
              </ul>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <InquiryForm />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={cn(theme.surfaces.footer, "py-8")}>
        <div
          className={cn(
            theme.layout.container,
            "flex flex-col justify-between gap-6 sm:flex-row sm:items-center"
          )}
        >
          <div>
            <AsrLogo variant="dark" showSubtitle size="sm" />
            <p className="mt-2 text-xs text-slate-400">
              Chandinagar, Haripal, Hooghly, 712405 (College Maath, behind
              Haripal Rural Hospital)
            </p>
          </div>

          <div className="flex flex-col gap-1.5 text-xs sm:items-end">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:text-[#54B4EE]"
            >
              WhatsApp / Call: +91 8918075974
            </a>
            <div className="flex flex-wrap gap-4 text-slate-400">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Google Maps
              </a>
              <span>Mock Papers (Coming Soon)</span>
              <span>Blog (Coming Soon)</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
