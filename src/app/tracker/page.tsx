import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Smile, Frown, Meh } from "lucide-react";

export default function TrackerPage() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8">Emotion Tracker</h1>
       <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
            <CardTitle>Live Feed</CardTitle>
        </CardHeader>
        <CardContent>
             <p className="text-muted-foreground mb-4">This page is under construction. Below is a concept of the live feed.</p>
             <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-lg bg-card/80">
                    <Smile className="w-8 h-8 text-green-400" />
                    <div>
                        <p className="font-semibold">Anonymous user is feeling happy.</p>
                        <p className="text-sm text-muted-foreground">Just now</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-card/80">
                    <Frown className="w-8 h-8 text-red-400" />
                    <div>
                        <p className="font-semibold">Anonymous user is feeling sad.</p>
                        <p className="text-sm text-muted-foreground">2 minutes ago</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-card/80">
                    <Meh className="w-8 h-8 text-yellow-400" />
                    <div>
                        <p className="font-semibold">Anonymous user is feeling neutral.</p>
                        <p className="text-sm text-muted-foreground">5 minutes ago</p>
                    </div>
                </div>
             </div>
        </CardContent>
      </Card>
    </div>
  );
}
