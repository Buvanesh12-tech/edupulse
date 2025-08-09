
import StudentsTable from "@/components/students-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function StudentsPage() {
  return (
    <div className="container mx-auto py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">All Students</h1>
        <div className="flex items-center gap-4">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search by name or ID..." className="pl-10 w-64 bg-input/50" />
            </div>
            <Button>Add New Student</Button>
        </div>
      </div>
      <StudentsTable />
    </div>
  );
}
