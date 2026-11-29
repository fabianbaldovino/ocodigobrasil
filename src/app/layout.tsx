import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL } from '@/lib/site';
import { Inter, Playfair_Display, Newsreader, Instrument_Sans } from 'next/font/google';
import ActiveLink from '@/components/ActiveLink';
import Footer from '@/components/Footer';
import Analytics from '@/components/Analytics';
import ThemeToggle from '@/components/ThemeToggle';
import MenuCelular from '@/components/MenuCelular';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  style: ['normal'],
  display: 'swap',
  variable: '--font-playfair',
});

// Identidade: Instrument Sans (títulos, marca e botões), Inter (texto) e Newsreader (itálico de ênfase e artigos)
const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  display: 'swap',
  variable: '--font-newsreader',
});

const instrument = Instrument_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'O Código Brasil: manifesto sobre como o brasileiro compra', template: '%s | O Código Brasil' },
  description: 'O marketing no Brasil esqueceu do brasileiro. Nós consumimos por pertencimento, não por lógica. Leia o manifesto sobre a reação primária do consumidor.',
  openGraph: {
    type: 'website', locale: 'pt_BR', url: SITE_URL,
    siteName: 'O Código Brasil',
    title: 'O Código Brasil: manifesto sobre como o brasileiro compra',
    description: 'O marketing no Brasil esqueceu do brasileiro. Nós consumimos por pertencimento, não por lógica. Leia o manifesto sobre a reação primária do consumidor.',
    images: [{ url: '/capa_manifesto_o_codigo_brasil_fabian_baldovino.png', width: 1200, height: 630, alt: 'Capa do manifesto O Código Brasil, de Fabian Baldovino' }],
  },
  twitter: { 
    card: 'summary_large_image', 
    title: 'O Código Brasil: manifesto sobre como o brasileiro compra', 
    description: 'O marketing no Brasil esqueceu do brasileiro. Nós consumimos por pertencimento, não por lógica. Leia o manifesto sobre a reação primária do consumidor.',
    images: ['/capa_manifesto_o_codigo_brasil_fabian_baldovino.png'] 
  },
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" data-theme="light" className={`${inter.variable} ${playfair.variable} ${newsreader.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('ocodigo_theme');if(t==='dark'){document.documentElement.setAttribute('data-theme','dark');}else{document.documentElement.setAttribute('data-theme','light');}}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <a href="#conteudo-principal" className="skip-link">Pular para o conteúdo</a>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="header-logo" aria-label="O Código Brasil, página inicial">
              <span className="logo-main">O Código</span>{' '}
              <span className="logo-accent">Brasil</span>
            </Link>
            <nav aria-label="Navegação principal" className="header-nav">
              <Link href="/#metodo" className="header-nav__link">Método</Link>
              <Link href="/#consultoria" className="header-nav__link">Consultoria</Link>
              <Link href="/#manifesto" className="header-nav__link">Manifesto</Link>
              <ActiveLink href="/conteudo" className="header-nav__link">Artigos</ActiveLink>
              <MenuCelular />
              <Link href="/#consultoria" className="header-nav__cta">
                Conversar<span className="header-nav__cta-extra">com Fabian</span>
              </Link>
              <span className="header-nav__tema"><ThemeToggle /></span>
            </nav>
          </div>
        </header>
        
        <div id="conteudo-principal">
          {children}
        </div>
        
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
