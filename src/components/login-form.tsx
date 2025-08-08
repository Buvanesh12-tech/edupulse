
"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useState } from 'react';

const formVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const inputVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
};

interface LoginFormProps {
    onSignIn: (credentials: {email: string, password?: string}) => void;
}

export default function LoginForm({ onSignIn }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSignIn({ email, password });
  }

  return (
    <motion.form
      variants={formVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4 pt-4"
      onSubmit={handleSubmit}
    >
      <motion.div variants={inputVariants} className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input 
          id="email" 
          name="email" 
          type="email" 
          placeholder="m@example.com" 
          required 
          className="bg-input/50"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </motion.div>
      <motion.div variants={inputVariants} className="space-y-2">
        <div className="flex items-center">
          <Label htmlFor="password">Password</Label>
          <Link href="#" className="ml-auto inline-block text-sm underline hover:text-primary">
            Forgot your password?
          </Link>
        </div>
        <Input 
          id="password" 
          name="password" 
          type="password" 
          required 
          className="bg-input/50"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </motion.div>
      <motion.div variants={inputVariants}>
        <Button type="submit" className="w-full">
            Login
        </Button>
      </motion.div>
      <motion.p variants={inputVariants} className="text-center text-sm text-muted-foreground">
        Don't have an account?{' '}
        <Link href="/register" className="underline hover:text-primary">
          Sign up
        </Link>
      </motion.p>
    </motion.form>
  );
}
