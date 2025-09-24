import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

/*
Meta Etikleri için;

1-) title:

Açıklama: Web sayfasının başlığıdır. Arama motorları ve tarayıcı sekmeleri için önemli bir unsurdur.
Kullanım: "Cumali YELBİZ - Full Stack Geliştirici Portfolyosu"

2-) description:

Açıklama: Sayfanın içeriği hakkında kısa bir özet sunar. Arama motorları tarafından genellikle arama sonuçlarında gösterilir.
Kullanım: "Cumali YELBİZ'in Full Stack geliştirici olarak projelerini ve becerilerini sergilediği kişisel portfolyo sitesi."

3-) keywords:

Açıklama: Sayfanın içeriğini tanımlayan anahtar kelimelerdir. Arama motorları tarafından kullanılabilir, ancak günümüzde SEO açısından daha az önem taşımaktadır.
Kullanım: ["Cumali YELBİZ", "Full Stack Geliştirici", "Web Geliştirme", "Mobil Uygulama", "Portfolyo"]

4-) authors:

Açıklama: İçeriği oluşturan yazar veya yazarların listesidir.
Kullanım: [{ name: "Cumali YELBİZ" }]

5-) creator:

Açıklama: İçeriği oluşturan kişi veya kuruluşu belirtir.
Kullanım: "Cumali YELBİZ"

6-) publisher:

Açıklama: İçeriğin yayımlayıcısını belirtir.
Kullanım: "Cumali YELBİZ"

7-) formatDetection:

Açıklama: Tarayıcıların telefon numaraları, e-posta adresleri veya adresleri otomatik olarak algılamasını kontrol eden bir ayar grubudur.
Kullanım: E-posta, adres ve telefon numarası algılamasını devre dışı bırakır.

8-) metadataBase:

Açıklama: Sayfanın temel URL'sidir. Diğer bağlantılar ve referanslar için kullanılır.
Kullanım: "https://www.cumaliyelbiz.com.tr"

9-) alternates:

Açıklama: Sayfanın alternatif URL'sini belirtir. Genellikle çok dilli içerikler için kullanılır.
Kullanım: canonical bağlantısı, ana sayfayı işaret eder.

10-) robots:

Açıklama: Arama motorlarına sayfanın nasıl taranması gerektiğini belirtir.
Kullanım: Sayfanın dizine eklenmesine ve bağlantılarının izlenmesine izin verir.

11-) openGraph:

Açıklama: Sosyal medya platformlarında (özellikle Facebook ve LinkedIn) paylaşıldığında sayfanın nasıl görüneceğini tanımlar.
Kullanım: Sayfanın türü, URL'si, başlığı, açıklaması ve görseli gibi bilgileri içerir.

12-) twitter:

Açıklama: Twitter'da paylaşıldığında görünümü belirleyen meta veriler sunar.
Kullanım: Kart türü, başlık, açıklama ve görsel gibi bilgiler içerir.
 */

export const metadata: Metadata = {
  title: "Cumali YELBİZ - Full Stack Geliştirici Portfolyosu",
  description: "Cumali YELBİZ'in Full Stack geliştirici olarak projelerini ve becerilerini sergilediği kişisel portfolyo sitesi.",
  keywords: ["Cumali YELBİZ", "Full Stack Geliştirici", "Web Geliştirme", "Mobil Uygulama", "Portfolyo"],
  authors: [{ name: "Cumali YELBİZ" }],
  creator: "Cumali YELBİZ",
  publisher: "Cumali YELBİZ",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://www.cumaliyelbiz.com.tr"),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://www.cumaliyelbiz.com.tr",
    title: "Cumali YELBİZ - Full Stack Geliştirici Portfolyosu",
    description: "Cumali YELBİZ'in Full Stack geliştirici olarak projelerini ve becerilerini sergilediği kişisel portfolyo sitesi.",
    siteName: "Cumali YELBİZ Portfolio",
    images: [
      {
        url: "https://www.cumaliyelbiz.com.tr/og-image.jpeg",
        width: 1200,
        height: 630,
        alt: "Cumali YELBİZ Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cumali YELBİZ - Full Stack Geliştirici",
    description: "Full Stack geliştirici Cumali YELBİZ'in kişisel portfolyo sitesi.",
    creator: "@cumaliyelbiz",
    images: ["https://www.cumaliyelbiz.com.tr/twitter-image.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <link rel="icon" href="/logo.ico" />
        <script
          id="schema-org-graph"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Cumali YELBİZ",
              "url": "https://www.cumaliyelbiz.com.tr",
              "image": "https://www.cumaliyelbiz.com.tr/cumali-yelbiz.jpg",
              "sameAs": [
                "https://github.com/cumaliyelbiz",
                "https://linkedin.com/in/cumaliyelbiz"
              ],
              "jobTitle": "Full Stack Geliştirici",
              "worksFor": {
                "@type": "Organization",
                "name": "Freelance"
              },
              "description": "Full Stack geliştirici olarak web ve mobil uygulamalar geliştiren Cumali YELBİZ'in kişisel portfolyo sitesi."
            })
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}