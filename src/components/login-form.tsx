"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';

const formVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const inputVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
};

export default function LoginForm() {
  return (
    <motion.form
      variants={formVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4"
      onSubmit={(e) => e.preventDefault()}
    >
      <motion.div variants={inputVariants} className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="m@example.com" required className="bg-input/50"/>
      </motion.div>
      <motion.div variants={inputVariants} className="space-y-2">
        <div className="flex items-center">
          <Label htmlFor="password">Password</Label>
          <Link href="#" className="ml-auto inline-block text-sm underline hover:text-primary">
            Forgot your password?
          </Link>
        </div>
        <Input id="password" type="password" required className="bg-input/50"/>
      </motion.div>
      <motion.div variants={inputVariants}>
        <Button type="submit" className="w-full" asChild>
            <Link href="/dashboard">Login</Link>
        </Button>
      </motion.div>
      <motion.p variants={inputVariants} className="text-center text-sm text-muted-foreground">
        Don't have an account?{' '}
        <Link href="#" className="underline hover:text-primary">
          Sign up
        </Link>
      </motion.p>
    </motion.form>
  );
}
