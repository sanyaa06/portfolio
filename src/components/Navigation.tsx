import { ClickFeedback } from './ClickFeedback';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  activeView: 'home' | 'project';
  onNavigateHome: (sectionId?: string) => void;
  onOpenCV: (track?: 'ai' | 'swe') => void;
}

export function Navigation({ activeView, onNavigateHome, onOpenCV }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (sectionId?: string) => {
    setMobileOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6D6D6] bg-[#FFFFFF]/95 backdrop-blur-xs no-print">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-1 px-3 sm:px-6 py-4 md:px-10">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick()}
          className="font-serif text-lg sm:text-xl font-medium tracking-tight text-[#171717] whitespace-nowrap shrink-0 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232]"
        >
          Sanya Srivastava.
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 font-sans text-[13px] font-normal text-[#171717]"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('top')}
            className={`nav-link cursor-pointer whitespace-nowrap shrink-0 py-0.5 transition-colors hover:text-orchid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232] ${
              activeView === 'home' ? 'text-[#171717]' : 'text-[#666666]'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('selected-work')}
            className="nav-link cursor-pointer whitespace-nowrap shrink-0 py-0.5 transition-colors hover:text-orchid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232]"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('experience')}
            className="nav-link cursor-pointer whitespace-nowrap shrink-0 py-0.5 transition-colors hover:text-orchid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232]"
          >
            Experience
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('field-notes')}
            className="nav-link cursor-pointer whitespace-nowrap shrink-0 py-0.5 transition-colors hover:text-orchid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232]"
          >
            Field Notes
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('playground')}
            className="nav-link cursor-pointer whitespace-nowrap shrink-0 py-0.5 transition-colors hover:text-orchid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232]"
          >
            Playground
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('about')}
            className="nav-link cursor-pointer whitespace-nowrap shrink-0 py-0.5 transition-colors hover:text-orchid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232]"
          >
            About
          </button>
        </nav>

        {/* Zone 3: Single Clean Underlined Action */}
        <div className="flex items-center gap-1 sm:gap-3 shrink-0">
          <ClickFeedback />
          <button
            type="button"
            onClick={() => onOpenCV('ai')}
            className="hidden min-[370px]:inline-flex items-center font-sans text-[13px] font-medium text-[#171717] editorial-link cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232]"
          >
            Resume
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center border border-[#D6D6D6] p-2 text-[#171717] hover:border-[#171717] cursor-pointer min-h-[40px] min-w-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D52232]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="border-t border-[#D6D6D6] bg-[#FFFFFF] px-6 py-4 lg:hidden"
        >
          <div className="flex flex-col font-sans text-sm font-normal text-[#171717]">
            <button
              type="button"
              onClick={() => handleLinkClick('top')}
              className="py-2.5 text-left border-b border-[#D6D6D6] hover:text-orchid cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('selected-work')}
              className="py-2.5 text-left border-b border-[#D6D6D6] hover:text-orchid cursor-pointer"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('experience')}
              className="py-2.5 text-left border-b border-[#D6D6D6] hover:text-orchid cursor-pointer"
            >
              Experience
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('field-notes')}
              className="py-2.5 text-left border-b border-[#D6D6D6] hover:text-orchid cursor-pointer"
            >
              Field Notes
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('playground')}
              className="py-2.5 text-left border-b border-[#D6D6D6] hover:text-orchid cursor-pointer"
            >
              Playground
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('about')}
              className="py-2.5 text-left border-b border-[#D6D6D6] hover:text-orchid cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCV('ai');
              }}
              className="pt-3 pb-1 text-left font-medium text-orchid cursor-pointer"
            >
              Resume →
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
