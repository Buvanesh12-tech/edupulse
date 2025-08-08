
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Briefcase, Building, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { EduPulseLogo } from './edupulse-logo';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const tagline = "Empowering student wellbeing through insightful data and proactive support.";

export default function LandingPage() {
  const [typedTagline, setTypedTagline] = useState('');

  useEffect(() => {
    if (typedTagline.length < tagline.length) {
      const timeoutId = setTimeout(() => {
        setTypedTagline(tagline.slice(0, typedTagline.length + 1));
      }, 50);
      return () => clearTimeout(timeoutId);
    }
  }, [typedTagline]);


  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      <main className="flex-1">
        <section className="w-full py-20 md:py-32 lg:py-40">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-1 lg:gap-x-12 xl:grid-cols-2">
              <div className="flex flex-col justify-center space-y-6">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="flex items-center gap-4"
                >
                  <EduPulseLogo className="h-16 w-16 text-primary" />
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    EduPulse
                  </h1>
                </motion.div>
                
                <p className="max-w-[600px] text-muted-foreground md:text-xl h-24">
                  {typedTagline}
                  <span className="inline-block w-0.5 h-6 bg-primary animate-ping ml-1"></span>
                </p>

                <motion.div
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 1 }}
                  className="flex flex-col gap-2 min-[400px]:flex-row"
                >
                  <Button size="lg" asChild>
                    <Link href="/login">Get Started</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="#features">Learn More</Link>
                  </Button>
                </motion.div>
              </div>
              <motion.div
                className="mx-auto aspect-video overflow-hidden rounded-2xl sm:w-full lg:order-last"
                variants={fadeIn}
                initial="hidden"
                animate="visible"
                transition={{ delay: 1.2 }}
              >
              <Image
                src="https://firebasestorage.googleapis.com/v0/b/firebase-studio-demos.appspot.com/o/projects%2Fstudio-edupulse%2F12534f3b8908f51a37c3858c892b1b3b.png?alt=media&token=48028a49-99e5-4a58-8684-2a138031d24c"
                width="600"
                height="400"
                alt="Hero image showing a student using EduPulse on a laptop in a classroom with a teacher."
                data-ai-hint="student classroom"
                className="object-cover object-center w-full h-full"
              />
              </motion.div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-background/50">
          <div className="container px-4 md:px-6">
            <motion.div
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              className="flex flex-col items-center justify-center space-y-4 text-center"
            >
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Key Features</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  A comprehensive platform for students, mentors, and institutions to foster a positive educational environment.
                </p>
              </div>
            </motion.div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 pt-12">
              {[
                { icon: Users, title: 'For Students', description: 'Track your mood, reflect on your progress, and connect with mentors.' },
                { icon: Briefcase, title: 'For Mentors', description: 'Access student insights, provide support, and monitor progress.' },
                { icon: Building, title: 'For Institutions', description: 'Oversee student wellbeing, coordinate mentors, and analyze trends.' },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  variants={fadeIn}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ delay: 0.2 * index }}
                >
                  <Card className="rounded-2xl h-full shadow-2xl bg-card/70 backdrop-blur-sm border-border/20 hover:shadow-primary/20 hover:-translate-y-2 transition-all duration-300">
                    <CardHeader className="flex flex-row items-center gap-4">
                      <div className="bg-primary/20 p-3 rounded-full">
                        <feature.icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle>{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
                <motion.div
                    variants={fadeIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }} 
                    className="space-y-3"
                >
                    <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">Ready to Improve Student Wellbeing?</h2>
                    <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Join EduPulse today and make a difference.
                    </p>
                </motion.div>
                <motion.div 
                    variants={fadeIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ delay: 0.2 }}
                    className="mx-auto w-full max-w-sm space-x-2"
                >
                    <Button asChild size="lg">
                        <Link href="/login">Sign In <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                </motion.div>
            </div>
        </section>
      </main>
    </div>
  );
}
