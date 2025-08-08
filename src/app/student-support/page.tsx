import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot, Lightbulb, UserCheck } from "lucide-react";

const supportFeatures = [
    {
        icon: Bot,
        title: "AI-Powered Intervention Suggestions",
        description: "SoulSense AI analyzes student data to provide you with tailored intervention strategies for students who are showing signs of emotional distress or academic decline."
    },
    {
        icon: Lightbulb,
        title: "Resource Library",
        description: "Access a curated library of articles, activities, and conversation starters to help you effectively support your students on various topics like stress management, anxiety, and study skills."
    },
    {
        icon: UserCheck,
        title: "Track Interventions",
        description: "Log the support actions you've taken for each student, monitor their effectiveness over time, and collaborate with other staff members on student well-being plans."
    }
]

export default function StudentSupportPage() {
  return (
    <div className="container mx-auto py-10">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">Student Support Workflow</h1>
        <p className="text-lg text-muted-foreground mt-2">Leverage AI-powered tools and resources to provide effective, timely support.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {supportFeatures.map(feature => (
            <Card key={feature.title} className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm flex flex-col">
                <CardHeader className="items-center text-center">
                    <div className="p-4 bg-primary/20 rounded-full mb-4">
                        <feature.icon className="w-10 h-10 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                    <CardDescription>{feature.description}</CardDescription>
                </CardContent>
                <CardContent>
                    <Button className="w-full">Learn More</Button>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
