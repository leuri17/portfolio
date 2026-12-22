'use client';

import { CommandLineIcon, DownloadIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import MobileMenu from './MobileMenu';
import Navbar from './Navbar';

import LinkButton from '../ui/LinkButton';

const Header = () => {
  return (
    <header id="top" className="flex items-center justify-between pt-8">
      <a href="#top" className="flex items-center gap-3 group">
        <div className="bg-primary size-10 rounded-full flex items-center justify-center transition-transform group-hover:scale-105">
          <HugeiconsIcon icon={CommandLineIcon} strokeWidth={2} />
        </div>

        <span className="text-lg font-bold leading-5 line-clamp-2">
          Leuri <span className="md:block">Alonso</span>
        </span>
      </a>

      <Navbar />

      <LinkButton
        href="/cv.pdf"
        download="Leuri Alonso - Resume.pdf"
        variant="button"
        label="Resume"
        icon={DownloadIcon}
        size="lg"
        className="max-md:hidden"
      />

      <MobileMenu />
    </header>
  );
};

export default Header;
