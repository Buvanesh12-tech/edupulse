import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AcademicPerformanceChart } from "@/components/dashboard/academic-performance-chart";
import { EmotionTrendChart } from "@/components/dashboard/emotion-trend-chart";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function StudentProfilePage({ params }: { params: { id: string } }) {
    // In a real app, you would fetch student data based on params.id
    const student = {
        id: params.id,
        name: "Charlie Brown",
        initials: "CB",
        grade: "9th Grade",
        email: "charlie.brown@example.com",
    };

    return (
        <div className="container mx-auto py-10">
            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-1 space-y-8">
                    <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                        <CardHeader className="items-center text-center">
                            <Avatar className="w-24 h-24 mb-4">
                                <AvatarImage src={`https://placehold.co/100x100.png`} data-ai-hint="student portrait" />
                                <AvatarFallback>{student.initials}</AvatarFallback>
                            </Avatar>
                            <CardTitle className="text-2xl">{student.name}</CardTitle>
                            <CardDescription>{student.grade} | ID: {student.id}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-sm text-muted-foreground">
                                <p><strong>Email:</strong> {student.email}</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle>Teacher Notes</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           <div className="text-sm border-l-2 border-primary pl-4 py-2 bg-card/50 rounded-r-lg">
                                <p className="font-semibold">Ms. Davis - Math</p>
                                <p className="text-muted-foreground">Charlie has been distracted lately. Seems withdrawn.</p>
                           </div>
                           <Textarea placeholder="Add a new note..." className="bg-input/50"/>
                           <Button className="w-full">Save Note</Button>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-2 space-y-8">
                    <EmotionTrendChart />
                    <AcademicPerformanceChart />
                </div>
            </div>
        </div>
    );
}
