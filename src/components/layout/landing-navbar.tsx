"use client";

import { Menu, Rocket } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "../ui/sheet";

export default function LandingNavbar() {
  const [isOpen, setOpen] = useState(false);
  const navItems = ["How It Works", "Features", "Try Now"];
  return (
    <>
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="font-extrabold text-xl"
            onClick={() => window.scrollTo({ top: 0 })}
          >
            WillHired
          </Link>

          <div className="hidden md:flex gap-8 items-center">
            {navItems.map((item, index) => {
              const slug = item.toLowerCase().replace(/\s+/g, "-");
              if (slug === "try-now") {
                return (
                  <Button
                    asChild
                    key={index}
                    variant="default"
                    size="sm"
                    className="
                      font-semibold transition hover:text-foreground hover:scale-105"
                  >
                    <Link
                      href="/auth"
                      className="inline-flex items-center px-2 gap-2"
                    >
                      {item} <Rocket size={16} />
                    </Link>
                  </Button>
                );
              } else {
                return (
                  <a
                    key={index}
                    href={`#${slug}`}
                    className="font-semibold transition text-muted-foreground hover:text-primary"
                  >
                    {item}
                  </a>
                );
              }
            })}
          </div>

          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="w-72">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="mt-12 flex flex-col gap-6 mx-8">
                  {navItems.map((item, index) => {
                    const slug = item.toLowerCase().replace(/\s+/g, "-");
                    if (slug === "try-now") {
                      return (
                        <Button
                          asChild
                          key={index}
                          variant="default"
                          size="sm"
                          className="
                            bg-primary font-semibold text-base "
                        >
                          <Link
                            href="/auth"
                            onClick={() => setOpen(false)}
                            className="inline-flex items-center px-2 gap-2"
                          >
                            {item} <Rocket size={16} />
                          </Link>
                        </Button>
                      );
                    } else {
                      return (
                        <a
                          key={index}
                          href={`#${slug}`}
                          onClick={() => setOpen(false)}
                          className="font-medium text-base"
                        >
                          {item}
                        </a>
                      );
                    }
                  })}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </>
  );
}
