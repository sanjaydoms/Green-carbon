import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDownIcon, MenuIcon, XIcon } from 'lucide-react';
import { Logo } from './Logo';
import { ProductsMegaMenu } from './ProductsMegaMenu';

const navItems = [
{ name: 'Products', href: '/products', mega: true },
{ name: 'Applications', href: '/applications', mega: false },
{ name: 'Technology', href: '/technology', mega: false },
{ name: 'Sustainability', href: '/sustainability', mega: false },
{ name: 'About', href: '/about', mega: false }];


export function Header() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const overHero = location.pathname === '/' && !scrolled && !megaOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  const tone = overHero ? 'light' : 'dark';
  const linkColor = overHero ?
  'text-bone/80 hover:text-bone' :
  'text-ink/70 hover:text-ink';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-out ${
      overHero ? 'bg-transparent' : 'border-b border-ink/10 bg-bone/95 backdrop-blur'}`
      }
      onMouseLeave={() => setMegaOpen(false)}>
      
      <div className="mx-auto flex h-[74px] w-full max-w-shell items-center justify-between px-6 md:px-10 lg:px-16">
        <div className="flex items-center gap-14">
          <Logo tone={tone} />
          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {navItems.map((item) =>
            item.mega ?
            <button
              key={item.name}
              type="button"
              onMouseEnter={() => setMegaOpen(true)}
              onClick={() => setMegaOpen((open) => !open)}
              aria-expanded={megaOpen}
              className={`flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-label transition-colors duration-200 ease-out ${linkColor}`}>
              
                  {item.name}
                  <ChevronDownIcon
                className={`h-3 w-3 transition-transform duration-200 ease-out ${
                megaOpen ? 'rotate-180' : ''}`
                }
                strokeWidth={1.5}
                aria-hidden="true" />
              
                </button> :

            <Link
              key={item.name}
              to={item.href}
              onMouseEnter={() => setMegaOpen(false)}
              className={`font-mono text-[11px] uppercase tracking-label transition-colors duration-200 ease-out ${linkColor} ${
              location.pathname === item.href && !overHero ? 'text-ink' : ''}`
              }>
              
                  {item.name}
                </Link>

            )}
          </nav>
        </div>

        <div className="hidden items-center gap-8 lg:flex">
          <Link
            to="/contact"
            className={`font-mono text-[11px] uppercase tracking-label transition-colors duration-200 ease-out ${linkColor}`}>
            
            Contact
          </Link>
          <Link
            to="/contact#expert"
            className={`font-mono text-[11px] uppercase tracking-label transition-colors duration-200 ease-out ${
            overHero ?
            'border border-bone/35 px-5 py-3 text-bone hover:border-moss-light hover:text-moss-light' :
            'bg-ink px-5 py-3 text-bone hover:bg-moss'}`
            }>
            
            Talk to an Expert
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className={`lg:hidden ${overHero ? 'text-bone' : 'text-ink'}`}>
          
          {mobileOpen ?
          <XIcon className="h-5 w-5" strokeWidth={1.5} /> :

          <MenuIcon className="h-5 w-5" strokeWidth={1.5} />
          }
        </button>
      </div>

      <AnimatePresence>
        {megaOpen && <ProductsMegaMenu onNavigate={() => setMegaOpen(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen &&
        <motion.nav
          aria-label="Mobile"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          className="border-t border-ink/10 bg-bone px-6 py-8 lg:hidden">
          
            <ul className="space-y-5">
              {navItems.map((item) =>
            <li key={item.name}>
                  <Link
                to={item.href}
                className="text-[26px] font-medium tracking-tightest text-ink">
                
                    {item.name}
                  </Link>
                </li>
            )}
              <li className="border-t border-ink/10 pt-5">
                <Link to="/news" className="text-[26px] font-medium tracking-tightest text-ink">
                  News
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[26px] font-medium tracking-tightest text-ink">
                  Contact
                </Link>
              </li>
            </ul>
          </motion.nav>
        }
      </AnimatePresence>
    </header>);

}