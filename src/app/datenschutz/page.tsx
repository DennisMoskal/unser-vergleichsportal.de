"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Lock, EyeOff, TrendingUp, Menu, X } from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link"
import Head from "next/head"

// SmartFinanzLogo-Komponente
const SmartFinanzLogo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <Link href="/" aria-label="Zurück zur Startseite">
      <div className={`flex flex-col items-start ${className}`}>
        <div className="flex items-center space-x-1">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
            <circle cx="16" cy="16" r="15" fill="#16a34a" stroke="#15803d" strokeWidth="1"/>
            <text x="16" y="22" textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize="20" fill="white" fontWeight="900">S</text>
          </svg>
          <span className="font-bold">martFinanz</span>
        </div>
        <span className="text-sm mt-1">Unser-Vergleichsportal.de</span>
      </div>
    </Link>
  )
}

// Wiederverwendbare Header-Komponente
const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState("versicherungen")

  const scrollToSection = (sectionId: string) => {
    setActiveCategory(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  useEffect(() => {
    const hash = window.location.hash.substring(1)
    if (hash && ["versicherungen", "banking", "tierversicherungen", "trading"].includes(hash)) {
      scrollToSection(hash)
    }
  }, [])

  return (
    <>
      <header className="bg-white shadow-sm relative border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <SmartFinanzLogo className="text-xl" />
          </div>
          <button
            className="sm:hidden flex items-center justify-center"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menü öffnen/schließen"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobiles Menü */}
        {mobileMenuOpen && (
          <div className="sm:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t z-50">
            <nav className="px-6 py-4 space-y-6" aria-label="Mobiles Menü">
              <div>
                <h2 className="font-semibold text-2xl mb-3 text-left ml-2">Finanzprodukte</h2>
                <ul className="flex flex-col gap-2 text-base">
                  {[
                    { key: 'banking', label: 'Banking', url: '/banking', isInternal: true },
                    { key: 'haustierversicherung', label: 'Haustierversicherung', url: '/tierversicherungen', isInternal: true },
                    { key: 'trading', label: 'Trading', url: '/trading', isInternal: true },
                    { key: 'versicherungen', label: 'Versicherungen', url: '/versicherungen', isInternal: true },
                  ].map(({ key, label, url, isInternal }) => (
                    <li key={key}>
                      <Link
                        href={url}
                        className="inline-block px-3 py-1 font-medium transition-all duration-300 ease-in-out text-base rounded-lg hover:bg-green-600 hover:text-white hover:scale-105 hover:shadow-lg hover:bg-gradient-to-b hover:from-green-600 hover:to-green-700"
                        onClick={() => {
                          setMobileMenuOpen(false)
                          setActiveCategory(key)
                        }}
                        aria-label={`Zu ${label} navigieren`}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-semibold text-2xl mb-3 text-left ml-2">Weitere Produkte</h2>
                <div className="grid grid-cols-2 gap-2">
                  <ul className="flex flex-col gap-2 text-base">
                    {[
                      { key: 'dsl', label: 'DSL', url: 'https://www.c24n.de/ducwCtq', isInternal: false },
                      { key: 'gas', label: 'Gas', url: 'https://www.c24n.de/Uxudvkj', isInternal: false },
                      { key: 'handytarif', label: 'Handytarif', url: 'https://www.c24n.de/5R17qbN', isInternal: false },
                      { key: 'kreditkarte', label: 'Kreditkarte', url: 'https://www.c24n.de/RYXPGyh', isInternal: false },
                    ].map(({ key, label, url, isInternal }) => (
                      <li key={key}>
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block px-3 py-1 font-medium transition-all duration-300 ease-in-out text-base rounded-lg hover:bg-green-600 hover:text-white hover:scale-105 hover:shadow-lg hover:bg-gradient-to-b hover:from-green-600 hover:to-green-700"
                          onClick={() => {
                            setMobileMenuOpen(false)
                            setActiveCategory(key)
                          }}
                          aria-label={`${label} vergleichen (externer Link)`}
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <ul className="flex flex-col gap-2 text-base">
                    {[
                      { key: 'mietwagen', label: 'Mietwagen', url: 'https://www.c24n.de/FZ9nd0R', isInternal: false },
                      { key: 'oekostrom', label: 'Ökostrom', url: 'https://www.c24n.de/zxy0WKh', isInternal: false },
                      { key: 'reise', label: 'Reise', url: 'https://www.c24n.de/EieKR0E', isInternal: false },
                      { key: 'strom', label: 'Strom', url: 'https://www.c24n.de/RYXPGyh', isInternal: false },
                    ].map(({ key, label, url, isInternal }) => (
                      <li key={key}>
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block px-3 py-1 font-medium transition-all duration-300 ease-in-out text-base rounded-lg hover:bg-green-600 hover:text-white hover:scale-105 hover:shadow-lg hover:bg-gradient-to-b hover:from-green-600 hover:to-green-700"
                          onClick={() => {
                            setMobileMenuOpen(false)
                            setActiveCategory(key)
                          }}
                          aria-label={`${label} vergleichen (externer Link)`}
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div>
                <h2 className="font-semibold text-2xl mb-3 text-left ml-2">Unternehmen</h2>
                <ul className="flex flex-col gap-2 text-base">
                  {[
                    { key: 'karriere', label: 'Karriere', url: '/karriere', isInternal: true },
                    { key: 'kontakt', label: 'Kontakt', url: '/kontakt', isInternal: true },
                    { key: 'partnerprogramm', label: 'Partnerprogramm', url: '/partnerprogramme', isInternal: true },
                    { key: 'ueber-uns', label: 'Über uns', url: '/ueber-uns', isInternal: true },
                  ].map(({ key, label, url, isInternal }) => (
                    <li key={key}>
                      <Link
                        href={url}
                        className="inline-block px-3 py-1 font-medium transition-all duration-300 ease-in-out text-base rounded-lg hover:bg-green-600 hover:text-white hover:scale-105 hover:shadow-lg hover:bg-gradient-to-b hover:from-green-600 hover:to-green-700"
                        onClick={() => {
                          setMobileMenuOpen(false)
                          setActiveCategory(key)
                        }}
                        aria-label={`Zu ${label} navigieren`}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-semibold text-2xl mb-3 text-left ml-2">Rechtliches</h2>
                <ul className="flex flex-col gap-2 text-base">
                  {[
                    { key: 'agb', label: 'AGB', url: '/agb', isInternal: true },
                    { key: 'cookie-richtlinie', label: 'Cookie-Richtlinie', url: '/cookie-richtlinie', isInternal: true },
                    { key: 'datenschutz', label: 'Datenschutz', url: '/datenschutz', isInternal: true },
                    { key: 'impressum', label: 'Impressum', url: '/impressum', isInternal: true },
                  ].map(({ key, label, url, isInternal }) => (
                    <li key={key}>
                      <Link
                        href={url}
                        className="inline-block px-3 py-1 font-medium transition-all duration-300 ease-in-out text-base rounded-lg hover:bg-green-600 hover:text-white hover:scale-105 hover:shadow-lg hover:bg-gradient-to-b hover:from-green-600 hover:to-green-700"
                        onClick={() => {
                          setMobileMenuOpen(false)
                          setActiveCategory(key)
                        }}
                        aria-label={`Zu ${label} navigieren`}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-center mt-4">
                <Button
                  className="w-auto bg-green-600 text-white font-medium text-base px-4 py-2 transition-all duration-300 ease-in-out rounded-lg hover:bg-green-700 hover:scale-105 hover:shadow-lg hover:bg-gradient-to-b hover:from-green-600 hover:to-green-700"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Startseite
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Kategorie-Navigation */}
      <section className="bg-white py-4 border-b" id="versicherungen">
        <div className="container mx-auto px-4">
          <ul className="flex flex-wrap justify-center gap-2 sm:gap-4 text-base">
            {[
              { key: 'banking', label: 'Banking', url: '/banking', isInternal: true },
              { key: 'haustierversicherung', label: 'Haustierversicherung', url: '/tierversicherungen', isInternal: true },
              { key: 'trading', label: 'Trading', url: '/trading', isInternal: true },
              { key: 'versicherungen', label: 'Versicherung', url: '/versicherungen', isInternal: true },
              { key: '1dsl', label: 'DSL', url: 'https://www.c24n.de/ducwCtq', isInternal: false },
              { key: 'gas', label: 'Gas', url: 'https://www.c24n.de/Uxudvkj', isInternal: false },
              { key: 'handytarif', label: 'Handytarif', url: 'https://www.c24n.de/5R17qbN', isInternal: false },
              { key: 'kreditkarte', label: 'Kreditkarte', url: 'https://www.c24n.de/RYXPGyh', isInternal: false },
              { key: 'mietwagen', label: 'Mietwagen', url: 'https://www.c24n.de/FZ9nd0R', isInternal: false },
              { key: 'oekostrom', label: 'Ökostrom', url: 'https://www.c24n.de/zxy0WKh', isInternal: false },
              { key: 'reise', label: 'Reise', url: 'https://www.c24n.de/EieKR0E', isInternal: false },
              { key: 'strom', label: 'Strom', url: 'https://www.c24n.de/RYXPGyh', isInternal: false },
            ].map(({ key, label, url, isInternal }) => (
              <li key={key}>
                {isInternal ? (
                  <Link
                    href={url}
                    className="block px-3 py-2 font-medium transition-all duration-300 ease-in-out text-base rounded-lg hover:bg-green-600 hover:text-white hover:scale-105 hover:shadow-lg hover:bg-gradient-to-b hover:from-green-600 hover:to-green-700"
                    onClick={() => setActiveCategory(key)}
                    aria-label={`Zu ${label} navigieren`}
                  >
                    {label}
                  </Link>
                ) : (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-3 py-2 font-medium transition-all duration-300 ease-in-out text-base rounded-lg hover:bg-green-600 hover:text-white hover:scale-105 hover:shadow-lg hover:bg-gradient-to-b hover:from-green-600 hover:to-green-700"
                    onClick={() => setActiveCategory(key)}
                    aria-label={`${label} vergleichen (externer Link)`}
                  >
                    {label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default function DatenschutzPage() {
  return (
    <>
      <Head>
        <title>Datenschutz bei SmartFinanz unser-vergleichsportal.de</title>
        <meta
          name="description"
          content="Bei SmartFinanz unser-vergleichsportal.de nehmen wir den Schutz Ihrer persönlichen Daten ernst. Hier erfahren Sie, wie wir Ihre Daten verarbeiten und schützen."
        />
        <meta
          name="keywords"
          content="Datenschutz, SmartFinanz unser-vergleichsportal.de, Datenschutzerklärung, Datenverarbeitung, Privatsphäre"
        />
        <link rel="canonical" href="https://unser-vergleichsportal.de/datenschutz" />
        <meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Datenschutz bei SmartFinanz unser-vergleichsportal.de Dezember 2026" />
        <meta
          property="og:description"
          content="Bei SmartFinanz unser-vergleichsportal.de nehmen wir den Schutz Ihrer persönlichen Daten ernst. Hier erfahren Sie, wie wir Ihre Daten verarbeiten und schützen."
        />
        <meta property="og:url" content="https://unser-vergleichsportal.de/datenschutz" />
        <meta property="og:site_name" content="Unser-Vergleichsportal.de" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Datenschutz bei SmartFinanz unser-vergleichsportal.de | Ihre Privatsphäre" />
        <meta
          name="twitter:description"
          content="Bei SmartFinanz unser-vergleichsportal.de nehmen wir den Schutz Ihrer persönlichen Daten ernst. Hier erfahren Sie, wie wir Ihre Daten verarbeiten und schützen."
        />
        <meta name="format-detection" content="telephone=no" />
      </Head>
      <main>
        <div className="min-h-screen bg-white">
          {/* Schema Markup for SEO */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "WebPage",
                name: "Datenschutz bei SmartFinanz unser-vergleichsportal.de Dezember 2026",
                description:
                  "Bei SmartFinanz unser-vergleichsportal.de nehmen wir den Schutz Ihrer persönlichen Daten ernst. Hier erfahren Sie, wie wir Ihre Daten verarbeiten und schützen.",
                url: "https://unser-vergleichsportal.de/datenschutz",
                keywords: [
                  "Datenschutz",
                  "SmartFinanz unser-vergleichsportal.de",
                  "Datenschutzerklärung",
                  "Datenverarbeitung",
                  "Privatsphäre"
                ]
              })
            }}
          />

          <Header />

          {/* Hauptinhalt */}
          <section className="py-12 sm:py-16 px-4 bg-gray-50">
            <div className="container mx-auto max-w-4xl">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900 text-center">Datenschutz</h2>
              <p className="text-lg sm:text-xl text-gray-600 mb-8 text-center">
                Bei SmartFinanz unser-vergleichsportal.de nehmen wir den Schutz Ihrer persönlichen Daten ernst. Hier erfahren Sie, wie wir Ihre Daten verarbeiten und schützen.
              </p>

              <Card className="bg-white border-2 hover:border-green-200 transition-shadow hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl sm:text-3xl font-bold">1. Verantwortlicher</CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600 space-y-4">
                  <p>
                    Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:
                  </p>
                  <p>
                    <strong>Dennis Moskal (SmartFinanz)</strong><br />
                    Westpreußenstraße 26<br />
                    53119 Bonn<br />
                    Deutschland<br />
                    Telefon: <a href="tel:015209226100" className="text-green-600 hover:underline">01520 9226100</a><br />
                    E-Mail: <a href="mailto:info@unser-vergleichsportal.de" className="text-green-600 hover:underline">info@unser-vergleichsportal.de</a>
                  </p>
                  <p>
                    Diese Datenschutzerklärung informiert Sie über die Erhebung, Verwendung und Speicherung Ihrer personenbezogenen Daten.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border-2 hover:border-green-200 transition-shadow hover:shadow-lg mt-8">
                <CardHeader>
                  <CardTitle className="text-2xl sm:text-3xl font-bold">2. Erhebung und Verwendung von Daten</CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600 space-y-4">
                  <p>
                    Wir erheben personenbezogene Daten nur, wenn Sie diese freiwillig angeben, z. B. bei der Nutzung unseres Vergleichs-Tools oder bei der Kontaktaufnahme.
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Erfasste Daten:</strong> Name, E-Mail-Adresse, Telefonnummer, finanzielle Daten (bei Anfragen)</li>
                    <li><strong>Zweck:</strong> Bereitstellung unserer Dienstleistungen, Kundensupport</li>
                    <li><strong>Speicherdauer:</strong> Daten werden nur so lange gespeichert, wie es für den Zweck notwendig ist oder gesetzlich vorgeschrieben.</li>
                  </ul>
                  <p>
                    <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung) bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse).
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border-2 hover:border-green-200 transition-shadow hover:shadow-lg mt-8">
                <CardHeader>
                  <CardTitle className="text-2xl sm:text-3xl font-bold">3. Ihre Rechte</CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600 space-y-4">
                  <p>
                    Sie haben folgende Rechte bezüglich Ihrer Daten:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Recht auf Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
                    <li>Recht auf Berichtigung oder Löschung Ihrer Daten (Art. 16, 17 DSGVO)</li>
                    <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
                    <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
                    <li><strong>Recht auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO):</strong> Sie können der Verarbeitung Ihrer Daten jederzeit widersprechen, sofern diese auf einem berechtigten Interesse beruht.</li>
                    <li><strong>Beschwerderecht bei einer Aufsichtsbehörde (Art. 77 DSGVO):</strong> Sie haben das Recht, sich bei der zuständigen Aufsichtsbehörde zu beschweren.</li>
                  </ul>
                  <p>
                    <strong>Zuständige Aufsichtsbehörde:</strong><br />
                    Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW)<br />
                    Kavalleriestraße 2-4, 40213 Düsseldorf<br />
                    <a href="https://www.ldi.nrw.de" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline">www.ldi.nrw.de</a>
                  </p>
                  <p>
                    Kontaktieren Sie uns unter <a href="mailto:info@unser-vergleichsportal.de" className="text-green-600 hover:underline">info@unser-vergleichsportal.de</a>, um Ihre Rechte auszuüben.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border-2 hover:border-green-200 transition-shadow hover:shadow-lg mt-8">
                <CardHeader>
                  <CardTitle className="text-2xl sm:text-3xl font-bold">4. Cookies und Tracking</CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600 space-y-4">
                  <p>
                    Wir verwenden Cookies, um unsere Website zu verbessern und die Nutzererfahrung zu optimieren. Sie können die Verwendung von Cookies in Ihren Browsereinstellungen deaktivieren.
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Typen von Cookies:</strong> Technisch notwendige Cookies, Analyse- und Statistik-Cookies, Marketing- und Partner-Tracking-Cookies</li>
                    <li><strong>Einwilligung:</strong> Sie können der Nutzung zustimmen oder ablehnen (Cookie-Banner).</li>
                    <li><strong>Rechtsgrundlage:</strong> § 25 TDDDG (Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz) sowie Art. 6 Abs. 1 lit. a DSGVO für nicht-essentielle Cookies.</li>
                  </ul>
                  <p>
                    Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen, indem Sie die Cookie-Einstellungen auf unserer Website oder in Ihrem Browser anpassen.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border-2 hover:border-green-200 transition-shadow hover:shadow-lg mt-8">
                <CardHeader>
                  <CardTitle className="text-2xl sm:text-3xl font-bold">5. Partnerprogramme und externe Links</CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600 space-y-4">
                  <p>
                    Auf unserer Website sind Links zu externen Partnerportalen eingebunden (z. B. CHECK24, Verivox, Tarifcheck, XTB, Vodafone, Awin). Wenn Sie auf einen solchen Link klicken, werden Sie auf die Website des jeweiligen Anbieters weitergeleitet.
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Datenübertragung bei Klick:</strong> Beim Klick auf einen Partner-Link werden Ihre IP-Adresse und die Referrer-URL (die Seite, von der Sie kommen) an den jeweiligen Anbieter übertragen.</li>
                    <li><strong>Zählpixel:</strong> Einige Partner setzen Zählpixel oder Cookies, um den Erfolg von Vermittlungen zu messen (Affiliate-Tracking).</li>
                    <li><strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Erfolgsmessung) bzw. Art. 6 Abs. 1 lit. a DSGVO (Einwilligung, soweit erforderlich).</li>
                  </ul>
                  <p>
                    Diese Drittanbieter unterliegen ihren eigenen Datenschutzrichtlinien. Wir empfehlen, diese zu lesen, um mehr über deren Datenverarbeitung zu erfahren.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border-2 hover:border-green-200 transition-shadow hover:shadow-lg mt-8">
                <CardHeader>
                  <CardTitle className="text-2xl sm:text-3xl font-bold">6. Datensicherheit</CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600 space-y-4">
                  <p>
                    Wir sichern Ihre Daten durch moderne Verschlüsselungstechnologien (z. B. SSL/TLS) und regelmäßige Sicherheitsüberprüfungen.
                  </p>
                  <div className="flex items-center justify-center space-x-4">
                    <Lock className="h-6 w-6 text-green-600" />
                    <EyeOff className="h-6 w-6 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <p className="text-sm text-gray-500 mt-8 text-center">
                Stand der Datenschutzerklärung: Dezember 2026
              </p>
            </div>
          </section>

          {/* Call to Action */}
          <section className="py-12 sm:py-16 bg-green-600 text-white">
            <div className="container mx-auto max-w-4xl text-center">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">Datenschutz</h2>
              <p className="text-lg sm:text-xl mb-8 text-green-100">
                Bei SmartFinanz unser-vergleichsportal.de nehmen wir den Schutz Ihrer persönlichen Daten ernst. Hier erfahren Sie, wie wir Ihre Daten verarbeiten und schützen.
              </p>
              <Link href="/kontakt" aria-label="Kontakt aufnehmen">
                <Button className="bg-white text-green-600 hover:bg-gray-100">
                  Kontakt aufnehmen
                </Button>
              </Link>
            </div>
          </section>

          <footer className="bg-gray-900 text-white py-8 sm:py-12">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-5">
                <div className="col-span-2 md:col-span-1">
                  <div className="flex flex-col items-start mb-4">
                    <SmartFinanzLogo className="text-xl" />
                  </div>
                </div>
                
                <div>
                  <span className="font-semibold mb-3 text-xl">Finanzprodukte</span>
                  <ul className="space-y-2 text-base text-gray-400">
                    <li>
                      <Link 
                        href="/banking" 
                        className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                        aria-label="Banking"
                      >
                        Banking
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/tierversicherungen" 
                        className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                        aria-label="Haustierversicherung"
                      >
                        Haustierversicherung
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/trading" 
                        className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                        aria-label="Trading"
                      >
                        Trading
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/versicherungen" 
                        className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                        aria-label="Versicherungen"
                      >
                        Versicherungen
                      </Link>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <span className="font-semibold mb-3 text-xl">Weitere Produkte</span>
                  <div className="grid grid-cols-2 gap-4">
                    <ul className="space-y-2 text-base text-gray-400">
                      <li>
                        <a 
                          href="https://www.c24n.de/ducwCtq" 
                          target="_blank" 
                          rel="noopener noreferrer nofollow" 
                          className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                          aria-label="DSL Vergleich (externer Link)"
                        >
                          DSL
                        </a>
                      </li>
                      <li>
                        <a 
                          href="https://www.c24n.de/Uxudvkj" 
                          target="_blank" 
                          rel="noopener noreferrer nofollow" 
                          className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                          aria-label="Gasvergleich (externer Link)"
                        >
                          Gas
                        </a>
                      </li>
                      <li>
                        <a 
                          href="https://www.c24n.de/5R17qbN" 
                          target="_blank" 
                          rel="noopener noreferrer nofollow" 
                          className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                          aria-label="Handytarif vergleichen (externer Link)"
                        >
                          Handytarif
                        </a>
                      </li>
                      <li>
                        <a 
                          href="https://www.c24n.de/RYXPGyh" 
                          target="_blank" 
                          rel="noopener noreferrer nofollow" 
                          className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                          aria-label="Kreditkarten vergleichen (externer Link)"
                        >
                          Kreditkarte
                        </a>
                      </li>
                    </ul>
                    <ul className="space-y-2 text-base text-gray-400">
                      <li>
                        <a 
                          href="https://www.c24n.de/FZ9nd0R" 
                          target="_blank" 
                          rel="noopener noreferrer nofollow" 
                          className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                          aria-label="Mietwagen vergleichen (externer Link)"
                        >
                          Mietwagen
                        </a>
                      </li>
                      <li>
                        <a 
                          href="https://www.c24n.de/zxy0WKh" 
                          target="_blank" 
                          rel="noopener noreferrer nofollow" 
                          className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                          aria-label="Ökostrom vergleichen (externer Link)"
                        >
                          Ökostrom
                        </a>
                      </li>
                      <li>
                        <a 
                          href="https://www.c24n.de/EieKR0E" 
                          target="_blank" 
                          rel="noopener noreferrer nofollow" 
                          className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                          aria-label="Reise vergleichen (externer Link)"
                        >
                          Reise
                        </a>
                      </li>
                      <li>
                        <a 
                          href="https://www.c24n.de/RYXPGyh" 
                          target="_blank" 
                          rel="noopener noreferrer nofollow" 
                          className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                          aria-label="Stromvergleich (externer Link)"
                        >
                          Strom
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                
                <div>
                  <span className="font-semibold mb-3 text-xl">Unternehmen</span>
                  <ul className="space-y-2 text-base text-gray-400">
                    <li>
                      <Link 
                        href="/karriere" 
                        rel="nofollow"
                        className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                        aria-label="Karriere"
                      >
                        Karriere
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/kontakt" 
                        className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                        aria-label="Kontakt"
                      >
                        Kontakt
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/partnerprogramme" 
                        rel="nofollow"
                        className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                        aria-label="Partnerprogramm"
                      >
                        Partnerprogramm
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/ueber-uns" 
                        className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                        aria-label="Über uns"
                      >
                        Über uns
                      </Link>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <span className="font-semibold mb-3 text-xl">Rechtliches</span>
                  <ul className="space-y-2 text-base text-gray-400">
                    <li>
                      <Link 
                        href="/agb" 
                        rel="nofollow"
                        className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                        aria-label="AGB"
                      >
                        AGB
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/cookie-richtlinie" 
                        rel="nofollow"
                        className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                        aria-label="Cookie-Richtlinie"
                      >
                        Cookie-Richtlinie
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/datenschutz" 
                        rel="nofollow"
                        className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                        aria-label="Datenschutz"
                      >
                        Datenschutz
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/impressum" 
                        rel="nofollow"
                        className="hover:text-white transition-all duration-300 ease-in-out hover:scale-105 rounded-lg hover:bg-gradient-to-b hover:from-gray-800 hover:to-gray-900 hover:shadow-sm" 
                        aria-label="Impressum"
                      >
                        Impressum
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="border-t border-gray-800 mt-8 pt-6 text-center">
                <p className="text-base text-gray-400 mb-4">
                  © 2026 SmartFinanz. Alle Rechte vorbehalten. | Finanzvergleich für Versicherungen, Banking, DSL, Strom, Gas & mehr
                </p>
                <Link href="/" aria-label="Zurück zur Startseite">
                  <Button 
                    className="bg-green-600 text-white font-medium text-base transition-all duration-300 ease-in-out rounded-lg hover:bg-green-700 hover:scale-105 hover:shadow-lg hover:bg-gradient-to-b hover:from-green-600 hover:to-green-700"
                  >
                    Startseite
                  </Button>
                </Link>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </>
  )
}
