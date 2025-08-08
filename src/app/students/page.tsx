import StudentsTable from "@/components/students-table";
import { Button } from "@/components/ui/button";

export default function StudentsPage() {
  return (
    <div className="container mx-auto py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Student List</h1>
        <Button>Add New Student</Button>
      </div>
      <StudentsTable />
    </div>
  );
}
