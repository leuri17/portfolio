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
        <div className="bg-primary size-10 rounded-full bg-linear-to-br from-primary to-destructive flex items-center justify-center transition-transform group-hover:scale-105">
          <HugeiconsIcon icon={CommandLineIcon} strokeWidth={2} className="shadow-[0_0_25px] shadow-red-500/45" />
        </div>

        <span className="text-lg font-bold uppercase leading-5 tracking-wide line-clamp-2">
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
