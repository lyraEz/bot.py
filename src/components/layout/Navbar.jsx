import { Link } from 'react-router-dom';

const navLinks = [
  { label: 'Início', href: '/' },
  { label: 'Filmes', href: '/movies' },
  { label: 'Séries', href: '/series' },
  { label: 'Minha Lista', href: '/my-list' },
];

function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/30 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-lg font-semibold tracking-wide text-violet-200">
          LiquidGlass Cinema
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="text-sm text-slate-200 transition hover:text-violet-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="rounded-full border border-violet-300/30 bg-violet-500/20 px-4 py-2 text-xs font-medium text-violet-100 shadow-glow transition hover:bg-violet-400/30"
        >
          Entrar
        </button>
      </div>
    </header>
  );
}

export default Navbar;
