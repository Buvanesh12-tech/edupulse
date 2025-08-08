import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ReportsPage() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8">Report Generation</h1>
      <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Generate a New Report</CardTitle>
          <CardDescription>Select a student and a date range to generate a PDF report.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
                 <div>
                    <label className="text-sm font-medium mb-2 block">Student</label>
                    <Select>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select a student" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="1">Alice Johnson</SelectItem>
                            <SelectItem value="2">Bob Williams</SelectItem>
                            <SelectItem value="3">Charlie Brown</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>
                 <div>
                    <label className="text-sm font-medium mb-2 block">Date Range</label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                            variant={"outline"}
                            className={cn(
                                "w-full justify-start text-left font-normal",
                                !true && "text-muted-foreground"
                            )}
                            >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            <span>Pick a date range</span>
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                            mode="range"
                            numberOfMonths={2}
                            />
                        </PopoverContent>
                    </Popover>
                 </div>
            </div>
            <Button>Generate PDF</Button>
            <div className="mt-6 border-t border-border/20 pt-6">
                <h3 className="font-semibold mb-2">Preview</h3>
                <div className="p-8 border border-dashed border-border/50 rounded-lg text-center text-muted-foreground">
                    Report preview will appear here.
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
