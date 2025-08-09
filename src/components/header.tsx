
"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu, BarChart, Users, MessageSquare, FileText, LogOut, HeartHandshake, AreaChart, Bell, Calendar, Award, AlertTriangle, Home, BookUser, Smile, SettingsIcon, Columns2 } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { EduPulseLogo } from './edupulse-logo';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useAuth } from '@/hooks/use-auth';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';

const mentorNavItems = [
  { name: 'Overview', href: '/dashboard', icon: BarChart },
  { name: 'Students', href: '/students', icon: Users },
  { name: 'Student Support', href: '/student-support', icon: HeartHandshake },
  { name: 'Emotional Heatmap', href: '/tracker', icon: AreaChart },
  { name: 'Reports', href: '/reports', icon: FileText },
];

const studentNavItems = [
    { name: 'Home', href: '/dashboard/student', icon: Home },
    { name: 'Well-being Hub', href: '/student-hub', icon: Smile },
    { name: 'The Wall', href: '/the-wall', icon: Columns2 },
    { name: 'Messages', href: '/messages', icon: MessageSquare },
    { name: 'My Reports', href: '/my-reports', icon: FileText },
]

const notifications = [
    {
        icon: Calendar,
        title: "Meeting Scheduled",
        description: "Your mentor scheduled a meeting for tomorrow at 10:00 AM.",
        time: "2m ago"
    },
    {
        icon: AlertTriangle,
        title: "Low Attendance",
        description: "You have had low attendance for the past 2 weeks. Please check in.",
        time: "1h ago"
    },
    {
        icon: Award,
        title: "Grades Improved!",
        description: "Congratulations! Your overall grade has improved by 5% this month.",
        time: "1d ago"
    }
]

const NotificationBell = () => (
    <Popover>
        <PopoverTrigger asChild>
            <motion.div whileHover={{ y: -2 }}>
                <Button variant="ghost" size="icon" aria-label="Notifications">
                    <Bell className="h-5 w-5" />
                </Button>
            </motion.div>
        </PopoverTrigger>
        <PopoverContent className="w-80" align="end">
            <div className="p-2">
                <h3 className="font-semibold text-lg mb-4">Notifications</h3>
                <div className="space-y-4">
                    {notifications.map((notification, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <Avatar className="w-8 h-8 mt-1">
                                <AvatarFallback className="bg-primary/10 text-primary">
                                    <notification.icon className="w-4 h-4" />
                                </AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold text-sm">{notification.title}</p>
                                <p className="text-xs text-muted-foreground">{notification.description}</p>
                                <p className="text-xs text-muted-foreground/70 mt-1">{notification.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
                 <Button variant="link" className="w-full mt-4">View all notifications</Button>
            </div>
        </PopoverContent>
    </Popover>
);


export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const { user, userData, loading } = useAuth();

  const isLandingPage = pathname === '/';
  const isLoginPage = pathname.startsWith('/login') || pathname.startsWith('/register');
  
  const navItems = userData?.role === 'student' ? studentNavItems : mentorNavItems;
  const displayName = userData?.fullName || userData?.firstName || 'User';
  const displayInitials = displayName.charAt(0).toUpperCase();

  const handleSignOut = async () => {
    try {
        await signOut(auth);
        toast({
            title: "Logged Out",
            description: "You have been successfully signed out.",
        });
        router.push('/login');
    } catch (error) {
        console.error("Error signing out: ", error);
        toast({
            title: "Error",
            description: "Failed to log out. Please try again.",
            variant: "destructive"
        })
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <EduPulseLogo className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block">EduPulse</span>
          </Link>
          {!isLandingPage && !isLoginPage && (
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
          { isLandingPage || isLoginPage || loading ? (
             <nav className="flex items-center gap-2">
                <Button variant="ghost" asChild>
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild>
                  <Link href="/login">Get Started</Link>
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
            <nav className="flex items-center gap-2">
              <NotificationBell />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                       <AvatarImage src="https://placehold.co/100x100.png" alt="User avatar" data-ai-hint="user avatar" />
                       <AvatarFallback>{displayInitials}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1">
                            <p className="text-sm font-medium leading-none">{displayName}</p>
                            <p className="text-xs leading-none text-muted-foreground">
                                {user?.email}
                            </p>
                        </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                        <Link href="/settings">
                            <SettingsIcon className="mr-2 h-4 w-4" />
                            <span>Settings</span>
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onSelect={handleSignOut}>
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Log out</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </nav>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
