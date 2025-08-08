
    "use client";

    import { Button } from "@/components/ui/button";
    import { Card, CardContent } from "@/components/ui/card";
    import { Input } from "@/components/ui/input";
    import { Label } from "@/components/ui/label";
    import { Textarea } from "@/components/ui/textarea";
    import { AlertCircle, ArrowLeft, Shield } from "lucide-react";
    import Link from "next/link";

    export default function InstitutionRegistrationPage() {
        const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            const data = Object.fromEntries(formData.entries());
            console.log("Institution Registration submitted:", data);
            alert("Application Submitted! Check the browser console for form data.");
        }
    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-indigo-100 via-purple-100 to-green-100 dark:from-indigo-900/10 dark:via-purple-900/10 dark:to-green-900/10 py-12 px-4">
        <div className="max-w-4xl mx-auto">
            <Link href="/login" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
                <ArrowLeft className="w-4 h-4"/>
                Back to Login
            </Link>
            <Card className="rounded-2xl shadow-2xl border-border/10 overflow-hidden backdrop-blur-lg bg-card/60">
                <CardContent className="p-8 md:p-12">
                    <div className="text-center mb-10">
                        <div className="inline-block p-4 bg-primary/20 rounded-2xl mb-4">
                            <Shield className="w-10 h-10 text-primary" />
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold">Institution Registration</h1>
                        <p className="text-muted-foreground mt-2">Join EduPulse to support student wellbeing at your institution</p>
                    </div>

                    <div className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-700 dark:text-yellow-300 p-4 rounded-lg mb-8 flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
                        <p className="text-sm">
                            Institution applications require verification by our team. You'll receive access within 2-3 business days after approval.
                        </p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div>
                            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Institution Information</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="institutionName">Institution Name *</Label>
                                    <Input id="institutionName" name="institutionName" placeholder="University of Example" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="institutionType">Institution Type *</Label>
                                    <Input id="institutionType" name="institutionType" placeholder="University, College, School" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="studentCount">Student Count *</Label>
                                    <Input id="studentCount" name="studentCount" type="number" placeholder="Approximate number" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="address">Address *</Label>
                                    <Input id="address" name="address" placeholder="Institution address" required />
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Primary Contact</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="contactName">Contact Name *</Label>
                                    <Input id="contactName" name="contactName" placeholder="Dr. Jane Smith" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="contactEmail">Contact Email *</Label>
                                    <Input id="contactEmail" name="contactEmail" type="email" placeholder="jane.smith@university.edu" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="contactPhone">Contact Phone *</Label>
                                    <Input id="contactPhone" name="contactPhone" type="tel" placeholder="(555) 123-4567" required />
                                </div>
                            </div>
                        </div>
                        
                        <div>
                            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Additional Information</h2>
                            <div className="space-y-2">
                                <Label htmlFor="additionalInfo">Tell us about your mental health support needs and any specific requirements...</Label>
                                <Textarea id="additionalInfo" name="additionalInfo" rows={4} placeholder="Describe your needs..."/>
                            </div>
                        </div>

                        <div className="pt-6 flex justify-end">
                            <Button type="submit" size="lg">Submit Application</Button>
                        </div>
                    </form>

                </CardContent>
            </Card>
        </div>
        </div>
    );
    }
