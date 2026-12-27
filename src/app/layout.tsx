import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
    subsets: ["latin"],
    variable: "--font-jakarta",
    display: "swap",
});

export const metadata: Metadata = {
    metadataBase: new URL("https://academy.rakshits.in"),
    alternates: {
        canonical: "/",
    },
    title: {
        default:
            "ASR Academy | Physics Mentorship by IIT Alumnus — NEET, JEE, WBJEE & Class 9–12",
        template: "%s | ASR Academy",
    },
    description:
        "Concept-first Physics tuition in Haripal, Hooghly & Live Online by Amit Rakshit (M.Sc. Physics, IIT Bombay | IIT-JAM AIR 151). No spoon-feeding—build real problem-solving power for NEET, JEE, WBJEE, IISER, NISER & Boards. 5.0★ Google Rated.",
    keywords: [
        "ASR Academy",
        "Best physics tuition",
        "Amit Sir's physics classes",
        "Physics tuition Haripal",
        "Physics classes Hooghly",
        "NEET Physics coaching",
        "JEE Physics mentor",
        "WBJEE Physics classes",
        "IISER NISER Physics",
        "Class 11 12 Physics tuition",
        "Class 9 10 Science foundation",
        "Amit Rakshit IIT Bombay",
        "Online Physics tutor India",
    ],
    authors: [{ name: "Amit Rakshit" }],
    creator: "ASR Academy",
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://academy.rakshits.in",
        siteName: "ASR Academy",
        title: "ASR Academy | Physics Beyond AI — Build Real Problem-Solving Power",
        description:
            "Guided Physics mentorship for NEET, JEE, WBJEE, IISER, NISER & Class 9–12 Boards. Live Online & Offline in Haripal, Hooghly. Fees starting ₹799/month.",
    },
    twitter: {
        card: "summary_large_image",
        title: "ASR Academy | Physics Mentorship by IIT Bombay Alumnus",
        description:
            "No spoon-feeding, no rote memorization. Concept-first Physics mentorship for NEET, JEE & Boards. 5.0★ Google Rated.",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "ASR Academy",
    description:
        "Concept-first Physics mentorship for NEET, JEE (Main & Advanced), WBJEE, IISER, NISER, and Class 9–12 Boards by Amit Rakshit (M.Sc. Physics, IIT Bombay).",
    url: "https://asracademy.in",
    telephone: "+918918075974",
    address: {
        "@type": "PostalAddress",
        streetAddress:
            "College Maath, behind Haripal Rural Hospital, Chandinagar",
        addressLocality: "Haripal, Hooghly",
        addressRegion: "WB",
        postalCode: "712405",
        addressCountry: "IN",
    },
    hasMap: "https://maps.app.goo.gl/wJfzhJWpZpfTasn77",
    founder: {
        "@type": "Person",
        name: "Amit Rakshit",
        alumniOf: [
            { "@type": "CollegeOrUniversity", name: "IIT Bombay" },
            { "@type": "CollegeOrUniversity", name: "Hooghly Mohsin College" },
        ],
        jobTitle: "Founder & Physics Mentor",
    },
    aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: "9",
        bestRating: "5",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
            <body className="min-h-screen bg-white text-[#0E2F3D] antialiased">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
                {children}
            </body>
        </html>
    );
}
