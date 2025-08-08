
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera } from "lucide-react";

export default function SettingsPage() {
    return (
        <div className="container mx-auto py-10 px-4 md:px-6 max-w-4xl">
            <header className="mb-8">
                <h1 className="text-3xl font-bold">Settings</h1>
                <p className="text-muted-foreground">Manage your account, privacy, and notification settings.</p>
            </header>

            <div className="space-y-12">
                {/* Account Information Section */}
                <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Account Information</CardTitle>
                        <CardDescription>Update your personal details.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center gap-6">
                             <div className="relative">
                                <Avatar className="h-20 w-20">
                                    <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="user avatar" />
                                    <AvatarFallback>U</AvatarFallback>
                                </Avatar>
                                <Button size="icon" className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full">
                                    <Camera className="h-4 w-4"/>
                                </Button>
                            </div>
                            <div className="grid gap-1.5 flex-1">
                               <Label htmlFor="fullName">Full Name</Label>
                               <Input id="fullName" defaultValue="Alex Doe" />
                            </div>
                            <div className="grid gap-1.5 flex-1">
                               <Label htmlFor="email">Email</Label>
                               <Input id="email" type="email" defaultValue="alex.doe@example.com" disabled/>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="border-t px-6 py-4">
                        <Button>Save Changes</Button>
                    </CardFooter>
                </Card>

                {/* Privacy Controls Section */}
                <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Privacy Controls</CardTitle>
                        <CardDescription>Control what information your mentors and institution administrators can see.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between rounded-lg border p-4">
                            <div>
                                <Label htmlFor="privacy-grades" className="font-semibold">Share Academic Grades</Label>
                                <p className="text-sm text-muted-foreground">Allow mentors to view your detailed grades and academic performance.</p>
                            </div>
                            <Switch id="privacy-grades" defaultChecked/>
                        </div>
                        <div className="flex items-center justify-between rounded-lg border p-4">
                            <div>
                                <Label htmlFor="privacy-emotions" className="font-semibold">Share Detailed Emotional Insights</Label>
                                <p className="text-sm text-muted-foreground">Allow mentors to see your day-to-day mood check-ins and trends.</p>
                            </div>
                            <Switch id="privacy-emotions" defaultChecked/>
                        </div>
                         <div className="flex items-center justify-between rounded-lg border p-4">
                            <div>
                                <Label htmlFor="privacy-attendance" className="font-semibold">Share Attendance Records</Label>
                                <p className="text-sm text-muted-foreground">Allow mentors to view your class attendance history.</p>
                            </div>
                            <Switch id="privacy-attendance" />
                        </div>
                    </CardContent>
                </Card>

                 {/* Notification Settings Section */}
                <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Notification Settings</CardTitle>
                        <CardDescription>Choose how you receive alerts and updates from EduPulse.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between rounded-lg border p-4">
                            <div>
                                <Label htmlFor="notif-meeting" className="font-semibold">Meeting Reminders</Label>
                                <p className="text-sm text-muted-foreground">Get notified about upcoming mentor sessions.</p>
                            </div>
                            <Switch id="notif-meeting" defaultChecked />
                        </div>
                         <div className="flex items-center justify-between rounded-lg border p-4">
                            <div>
                                <Label htmlFor="notif-risk" className="font-semibold">Low Attendance Alerts</Label>
                                <p className="text-sm text-muted-foreground">Receive alerts if your attendance drops.</p>
                            </div>
                            <Switch id="notif-risk" defaultChecked />
                        </div>
                        <div className="flex items-center justify-between rounded-lg border p-4">
                            <div>
                                <Label htmlFor="notif-summary" className="font-semibold">Weekly Summary</Label>
                                <p className="text-sm text-muted-foreground">Receive a weekly summary of your progress and well-being.</p>
                            </div>
                            <Switch id="notif-summary" />
                        </div>
                    </CardContent>
                </Card>


                {/* Security Section */}
                <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Security</CardTitle>
                        <CardDescription>Change your password.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="current-password">Current Password</Label>
                            <Input id="current-password" type="password" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="new-password">New Password</Label>
                            <Input id="new-password" type="password" />
                        </div>
                    </CardContent>
                     <CardFooter className="border-t px-6 py-4">
                        <Button>Update Password</Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
