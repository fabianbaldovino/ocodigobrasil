'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';

const SECOES = [
  { href: '/#metodo', nome: 'Método' },
  { href: '/#consultoria', nome: 'Consultoria' },
  { href: '/#manifesto', nome: 'Manifesto' },
  { href: '/conteudo/', nome: 'Artigos' },
];

/**
 * Menu do celular (até 820px): um <details> nativo, então abre e fecha mesmo sem JavaScript.
 * O script só fecha o painel ao escolher um link, ao tocar fora, com Esc e ao trocar de página.
 */
export default function MenuCelular() {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    ref.current?.removeAttribute('open');
  }, [pathname]);

  useEffect(() => {
    const fechar = () => ref.current?.removeAttribute('open');
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !ref.current?.open) return;
      fechar();
      ref.current.querySelector('summary')?.focus();
    };
    const aoClicar = (e: MouseEvent) => {
      if (ref.current?.open && !ref.current.contains(e.target as Node)) fechar();
    };
    document.addEventListener('keydown', aoTeclar);
    document.addEventListener('click', aoClicar);
    return () => {
      document.removeEventListener('keydown', aoTeclar);
      document.removeEventListener('click', aoClicar);
    };
  }, []);

  const ativo = (href: string) => href === '/conteudo/' && pathname.startsWith('/conteudo');

  return (
    <details className="menu-celular" ref={ref}>
      <summary className="menu-celular__botao">
        <span className="menu-celular__icone" aria-hidden="true" />
        Menu
      </summary>
      <div className="menu-celular__painel">
        <nav aria-label="Seções do site">
          <ul>
            {SECOES.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  aria-current={ativo(s.href) ? 'page' : undefined}
                  onClick={() => ref.current?.removeAttribute('open')}
                >
                  {s.nome}
                </Link>
              </li>
            ))}
          </ul>
          <div className="menu-celular__tema">
            <span>Tema</span>
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </details>
  );
}
