'use client';

import { DownloadIcon, Menu01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import LinkButton from '@/components/ui/LinkButton';
import { Button } from '@/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

import { navLinks } from './Navbar';

const MobileMenu = () => {
  return (
    <Sheet>
      <SheetTrigger
        render={<Button variant="ghost" size="icon-lg" className="size-11 md:hidden" aria-label="Open menu" />}
      >
        <HugeiconsIcon icon={Menu01Icon} strokeWidth={2} />
      </SheetTrigger>
      <SheetContent>
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <nav aria-label="Mobile" className="p-6 pt-16">
          <ul className="flex flex-col items-start gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <SheetClose
                  render={<LinkButton href={link.href} variant="link" label={link.label} icon={link.icon} size="lg" />}
                />
              </li>
            ))}
            <li>
              <SheetClose
                render={
                  <LinkButton
                    href="/cv.pdf"
                    download="Leuri Alonso - Resume.pdf"
                    variant="link"
                    label="Resume"
                    icon={DownloadIcon}
                    size="lg"
                  />
                }
              />
            </li>
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileMenu;
