
"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu, BarChart, Users, MessageSquare, FileText, LogOut, HeartHandshake, AreaChart } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { EduPulseLogo } from './edupulse-logo';

const navItems = [
  { name: 'Overview', href: '/dashboard', icon: BarChart },
  { name: 'Student Connections', href: '/students', icon: Users },
  { name: 'Student Support', href: '/student-support', icon: HeartHandshake },
  { name: 'Emotional Heatmap', href: '/tracker', icon: AreaChart },
  { name: 'Communication', href: '#', icon: MessageSquare },
  { name: 'Reports', href: '/reports', icon: FileText },
];

export default function Header() {
  const pathname = usePathname();

  const isLandingPage = pathname === '/';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <EduPulseLogo className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block">EduPulse</span>
          </Link>
          {!isLandingPage && (
            <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
              {navItems.map((item) => (
                <motion.div key={item.name} className="relative" whileHover="hover">
                  <Link
                    href={item.href}
                    className={cn("transition-colors hover:text-primary", pathname === item.href ? "text-primary" : "")}
                  >
                    {item.name}
                  </Link>
                  {pathname === item.href &&
                    <motion.div
                      className="absolute bottom-[-4px] left-0 h-0.5 bg-primary"
                      layoutId="underline"
                    />
                  }
                </motion.div>
              ))}
            </nav>
          )}
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
          { isLandingPage ? (
             <nav className="flex items-center gap-2">
                <Button variant="ghost" asChild>
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild>
                  <Link href="/dashboard">Get Started</Link>
                </Button>
              </nav>
          ) : (
            <>
            <div className="md:hidden">
              <Sheet>
                  <SheetTrigger asChild>
                      <Button variant="ghost" size="icon">
                          <Menu className="h-5 w-5" />
                          <span className="sr-only">Toggle Menu</span>
                      </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="pr-0 w-[240px]">
                      <Link href="/" className="mr-6 flex items-center space-x-2">
                          <EduPulseLogo className="h-6 w-6 text-primary" />
                          <span className="font-bold">EduPulse</span>
                      </Link>
                      <div className="my-4 h-[calc(100vh-8rem)] pb-10 pl-6">
                          <div className="flex flex-col space-y-3">
                            {navItems.map((item) => (
                                  <Link key={item.name} href={item.href} className={cn("text-muted-foreground transition-colors hover:text-primary", pathname === item.href ? "text-primary" : "")}>
                                      {item.name}
                                  </Link>
                              ))}
                          </div>
                      </div>
                  </SheetContent>
              </Sheet>
            </div>
            <nav className="hidden md:flex items-center gap-2">
              <motion.div whileHover={{ y: -2 }}>
                <Button variant="ghost" size="icon" aria-label="Logout">
                  <LogOut className="h-5 w-5" />
                </Button>
              </motion.div>
            </nav>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
