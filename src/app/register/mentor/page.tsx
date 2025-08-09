
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, GraduationCap, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { db, auth } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { createUserWithEmailAndPassword } from "firebase/auth";

export default function MentorRegistrationPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const router = useRouter();
    const { toast } = useToast();

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const data = Object.fromEntries(formData.entries());
        const email = data.email as string;
        const password = data.password as string;

        if (!email.endsWith('@gmail.com') && !email.endsWith('@example.com')) {
            toast({
                title: "Invalid Email",
                description: "Please use a valid email address to register.",
                variant: "destructive",
            });
            return;
        }

        if (password !== data.confirmPassword) {
            toast({
                title: "Error",
                description: "Passwords do not match.",
                variant: "destructive",
            });
            return;
        }

        try {
            // Step 1: Create user with Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Step 2: Save mentor details to Firestore
            await setDoc(doc(db, "mentors", user.uid), {
                uid: user.uid,
                fullName: data.fullName,
                email: email,
                expertise: data.expertise,
                experience: data.experience,
                bio: data.bio,
                createdAt: new Date(),
            });

            toast({
                title: "Account Created!",
                description: "Your mentor account has been successfully created. Please log in.",
            });
            router.push('/login');

        } catch (error: any) {
            console.error("Error creating account: ", error);
            let description = "Something went wrong. Please try again.";
            if (error.code === 'auth/email-already-in-use') {
                description = "This email address is already in use by another account.";
            } else if (error.code === 'auth/weak-password') {
                description = "The password is too weak. Please choose a stronger password.";
            }
            
            toast({
                title: "Registration Error",
                description: description,
                variant: "destructive",
            })
        }
    }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-100 via-purple-100 to-green-100 dark:from-indigo-900/10 dark:via-purple-900/10 dark:to-green-900/10 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Link href="/login" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
            <ArrowLeft className="w-4 h-4"/>
            Back to Login
        </Link>
        <Card className="rounded-2xl shadow-2xl border-border/10 overflow-hidden backdrop-blur-lg bg-card/60">
            <CardContent className="p-8 md:p-12">
                <div className="text-center mb-10">
                    <div className="inline-block p-4 bg-primary/20 rounded-2xl mb-4">
                        <GraduationCap className="w-10 h-10 text-primary" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold">Join as a Mentor</h1>
                    <p className="text-muted-foreground mt-2">Help students succeed by sharing your expertise and guidance</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="fullName">Full Name *</Label>
                            <Input id="fullName" name="fullName" placeholder="Dr. Emily Carter" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address *</Label>
                            <Input id="email" name="email" type="email" placeholder="mentor@example.com" required />
                        </div>
                        <div className="space-y-2 relative">
                            <Label htmlFor="password">Password *</Label>
                            <Input id="password" name="password" type={showPassword ? "text" : "password"} placeholder="Create a strong password" required />
                             <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute bottom-2.5 right-3 text-muted-foreground">
                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                        <div className="space-y-2 relative">
                            <Label htmlFor="confirmPassword">Confirm Password *</Label>
                            <Input id="confirmPassword" name="confirmPassword" type={showConfirmPassword ? "text" : "password"} placeholder="Confirm your password" required />
                            <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute bottom-2.5 right-3 text-muted-foreground">
                                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="expertise">Areas of Expertise *</Label>
                        <Input id="expertise" name="expertise" placeholder="e.g. Psychology, Academic Success, Career Guidance" required />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="experience">Years of Experience</Label>
                        <Input id="experience" name="experience" type="number" placeholder="e.g. 5" />
                    </div>
                    
                    <div className="space-y-2">
                        <Label htmlFor="bio">Brief Bio</Label>
                        <Textarea id="bio" name="bio" rows={4} placeholder="Tell students about yourself and how you can help them..."/>
                    </div>

                    <div className="pt-4 flex flex-col items-center gap-4">
                        <Button type="submit" size="lg" className="w-full md:w-auto">Create Mentor Account</Button>
                        <p className="text-sm text-muted-foreground">
                            Already have an account?{' '}
                            <Link href="/login" className="underline hover:text-primary">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </form>

            </CardContent>
        </Card>
      </div>
    </div>
  );
}
