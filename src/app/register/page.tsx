
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Building, User, GraduationCap } from "lucide-react";
import Link from "next/link";

export default function RegisterPage() {
    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-indigo-100 via-purple-100 to-green-100 dark:from-indigo-900/10 dark:via-purple-900/10 dark:to-green-900/10 py-12 px-4 flex items-center justify-center">
             <div className="max-w-lg mx-auto w-full">
                <Link href="/login" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
                    <ArrowLeft className="w-4 h-4"/>
                    Back to Login
                </Link>
                <Card className="rounded-2xl shadow-2xl border-border/10 backdrop-blur-lg bg-card/60">
                    <CardHeader className="text-center">
                        <CardTitle className="text-2xl">Join EduPulse</CardTitle>
                        <CardDescription>How would you like to register?</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Button variant="outline" className="h-24 flex-col gap-2" asChild>
                            <Link href="/register/student">
                                <User className="w-8 h-8"/>
                                <span>Student</span>
                            </Link>
                        </Button>
                        <Button variant="outline" className="h-24 flex-col gap-2" asChild>
                            <Link href="/register/mentor">
                                <GraduationCap className="w-8 h-8"/>
                                <span>Mentor</span>
                            </Link>
                        </Button>
                        <Button variant="outline" className="h-24 flex-col gap-2" asChild>
                            <Link href="/register/institution">
                                <Building className="w-8 h-8"/>
                                <span>Institution</span>
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
