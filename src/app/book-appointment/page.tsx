
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowLeft, Clock } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const availableTimeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"
];

export default function BookAppointmentPage() {
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const { toast } = useToast();

    const handleBooking = () => {
        if (!selectedDate || !selectedTime) {
            toast({
                title: "Incomplete Selection",
                description: "Please select both a date and a time slot.",
                variant: "destructive"
            });
            return;
        }
        toast({
            title: "Session Booked!",
            description: `Your meeting with your mentor is confirmed for ${selectedDate.toLocaleDateString()} at ${selectedTime}.`,
        });
        // Here you would typically handle the booking logic,
        // like saving to a database and sending notifications.
    }

    return (
        <div className="container mx-auto py-10 px-4 md:px-6">
            <Link href="/dashboard/student" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
                <ArrowLeft className="w-4 h-4"/>
                Back to Dashboard
            </Link>
            <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm max-w-4xl mx-auto">
                <CardHeader>
                    <CardTitle className="text-3xl">Book a Mentor Session</CardTitle>
                    <CardDescription>Select an available date and time to meet with your assigned mentor.</CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-8 p-6">
                    <div>
                        <h3 className="font-semibold mb-4 text-lg">Select a Date</h3>
                        <div className="flex justify-center">
                            <Calendar
                                mode="single"
                                selected={selectedDate}
                                onSelect={setSelectedDate}
                                className="rounded-md border bg-card/80"
                                disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))}
                            />
                        </div>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-4 text-lg">Select a Time</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {availableTimeSlots.map(time => (
                                <Button 
                                    key={time}
                                    variant={selectedTime === time ? "default" : "outline"}
                                    onClick={() => setSelectedTime(time)}
                                    className={cn("justify-start", selectedTime === time && "ring-2 ring-primary")}
                                >
                                    <Clock className="mr-2 h-4 w-4"/>
                                    {time}
                                </Button>
                            ))}
                        </div>
                         <div className="mt-8 pt-8 border-t border-border/20">
                            <div className="flex items-center gap-4 mb-6">
                                <Avatar>
                                    <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="mentor portrait" />
                                    <AvatarFallback>M</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">Your Mentor: Dr. Emily Carter</p>
                                    <p className="text-sm text-muted-foreground">Expertise in Cognitive Psychology</p>
                                </div>
                            </div>
                             <Button onClick={handleBooking} className="w-full" size="lg" disabled={!selectedDate || !selectedTime}>
                                Confirm Booking
                             </Button>
                         </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
