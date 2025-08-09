
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Eye, EyeOff, Heart, AlertCircle, UserPlus } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { db, auth } from "@/lib/firebase";
import { collection, doc, setDoc, getDocs, query, where, limit } from "firebase/firestore";
import { createUserWithEmailAndPassword } from "firebase/auth";


export default function StudentRegistrationPage() {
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
        const mentorEmail = data.mentorEmail as string;

        if (!email.endsWith('@gmail.com')) {
            toast({
                title: "Invalid Email",
                description: "Please use a @gmail.com address to register.",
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
            // Find Mentor UID by email
            const mentorsRef = collection(db, "mentors");
            const q = query(mentorsRef, where("email", "==", mentorEmail), limit(1));
            const querySnapshot = await getDocs(q);

            let mentorId: string | null = null;
            if (!querySnapshot.empty) {
                mentorId = querySnapshot.docs[0].id;
            } else {
                toast({
                    title: "Mentor Not Found",
                    description: "Could not find a mentor with that email. Please check and try again.",
                    variant: "destructive",
                });
                return;
            }


            // Step 1: Create user with Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Step 2: Save student details to Firestore, using the UID from Auth as the document ID
            await setDoc(doc(db, "students", user.uid), {
                uid: user.uid,
                firstName: data.firstName,
                lastName: data.lastName,
                grade: data.grade,
                email: email,
                institutionId: data.institutionId,
                createdAt: new Date(),
                mentorId: mentorId
            });

            toast({
                title: "Account Created!",
                description: "Your student account has been successfully created. Please log in.",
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
      <div className="max-w-md mx-auto">
        <Link href="/login" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
            <ArrowLeft className="w-4 h-4"/>
            Back to Login
        </Link>
        <Card className="rounded-2xl shadow-2xl border-border/10 overflow-hidden backdrop-blur-lg bg-card/60">
            <CardContent className="p-8 md:p-10">
                <div className="text-center mb-8">
                    <div className="inline-block p-4 bg-primary/20 rounded-2xl mb-4">
                        <Heart className="w-10 h-10 text-primary" />
                    </div>
                    <h1 className="text-3xl font-bold">Join EduPulse</h1>
                    <p className="text-muted-foreground mt-2">Create your student account to begin your wellness journey</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="firstName">First Name</Label>
                            <Input id="firstName" name="firstName" placeholder="John" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="lastName">Last Name</Label>
                            <Input id="lastName" name="lastName" placeholder="Doe" required />
                        </div>
                    </div>

                     <div className="space-y-2">
                        <Label htmlFor="grade">Grade</Label>
                        <Input id="grade" name="grade" placeholder="e.g. 10th" required />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" name="email" type="email" placeholder="john.doe@gmail.com" required />
                    </div>

                    <div className="space-y-2 relative">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" name="password" type={showPassword ? "text" : "password"} placeholder="Create a secure password" required />
                         <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute bottom-2.5 right-3 text-muted-foreground">
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>
                    <div className="space-y-2 relative">
                        <Label htmlFor="confirmPassword">Confirm Password</Label>
                        <Input id="confirmPassword" name="confirmPassword" type={showConfirmPassword ? "text" : "password"} placeholder="Confirm your password" required />
                        <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute bottom-2.5 right-3 text-muted-foreground">
                            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>
                    
                    <div className="space-y-2">
                        <Label htmlFor="mentorEmail">Mentor's Email Address</Label>
                        <Input id="mentorEmail" name="mentorEmail" type="email" placeholder="mentor.name@example.com" required />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="institutionId">Institution ID</Label>
                        <Input id="institutionId" name="institutionId" placeholder="Enter your institution ID" />
                    </div>

                    <div className="bg-blue-500/10 border border-blue-500/20 text-blue-700 dark:text-blue-300 p-3 rounded-lg flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
                        <p className="text-sm">
                            Don't know your Institution ID? Use <code className="bg-blue-500/20 px-1 py-0.5 rounded">demo123</code> to get started immediately. You can update it later.
                        </p>
                    </div>

                    <div className="pt-4 flex flex-col items-center gap-4">
                        <Button type="submit" size="lg" className="w-full">Create My Account</Button>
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
