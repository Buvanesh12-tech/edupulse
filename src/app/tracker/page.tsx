
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmotionalHeatmap } from "@/components/dashboard/emotional-heatmap";

export default function TrackerPage() {
  return (
    <div className="container mx-auto py-10 px-4 md:px-6">
      <div className="mb-8">
          <h1 className="text-3xl font-bold">Emotional Heatmap</h1>
          <p className="text-muted-foreground">A real-time overview of student emotional check-ins.</p>
      </div>

       <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
            <CardTitle>Student Status Overview</CardTitle>
            <CardDescription>
                Each block represents a student. Hover for their name and click to view their detailed profile.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <EmotionalHeatmap />
        </CardContent>
      </Card>
    </div>
  );
}
