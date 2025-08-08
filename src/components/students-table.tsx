"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";

const students = [
  { id: 1, name: "Alice Johnson", grade: "10th", emotion: "😊 Happy", risk: "Low" },
  { id: 2, name: "Bob Williams", grade: "11th", emotion: "😐 Neutral", risk: "Low" },
  { id: 3, name: "Charlie Brown", grade: "9th", emotion: "😢 Sad", risk: "High" },
  { id: 4, name: "Diana Miller", grade: "12th", emotion: "😠 Angry", risk: "Medium" },
  { id: 5, name: "Ethan Davis", grade: "10th", emotion: "😊 Happy", risk: "Low" },
  { id: 6, name: "Fiona Wilson", grade: "11th", emotion: "😟 Anxious", risk: "Medium" },
];

const getRiskVariant = (risk: string) => {
    switch (risk.toLowerCase()) {
        case 'low': return 'secondary';
        case 'medium': return 'default';
        case 'high': return 'destructive';
        default: return 'outline';
    }
}

export default function StudentsTable() {
    return (
        <div className="rounded-2xl border border-border/20 bg-card/50 backdrop-blur-sm shadow-lg overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Grade</TableHead>
                        <TableHead>Current Emotion</TableHead>
                        <TableHead>Risk Level</TableHead>
                        <TableHead></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {students.map((student, index) => (
                        <motion.tr 
                            key={student.id} 
                            className="hover:bg-muted/50"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.01, zIndex: 10, boxShadow: '0 10px 20px rgba(0,0,0,0.2)' }}
                        >
                            <TableCell className="font-medium">{student.name}</TableCell>
                            <TableCell>{student.grade}</TableCell>
                            <TableCell>{student.emotion}</TableCell>
                            <TableCell>
                                <Badge variant={getRiskVariant(student.risk)}>{student.risk}</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <Button asChild variant="ghost" size="sm">
                                    <Link href={`/students/${student.id}`}>View Profile</Link>
                                </Button>
                            </TableCell>
                        </motion.tr>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}
