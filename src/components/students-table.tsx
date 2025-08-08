
"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { collection, getDocs, DocumentData } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Skeleton } from "@/components/ui/skeleton";

interface Student extends DocumentData {
  id: string;
  firstName: string;
  lastName: string;
  grade: string;
  // These are placeholders for now
  emotion: string;
  risk: string;
  attendance: string;
}

const getRiskVariant = (risk: string) => {
    switch (risk.toLowerCase()) {
        case 'low': return 'secondary';
        case 'medium': return 'default';
        case 'high': return 'destructive';
        default: return 'outline';
    }
}

export default function StudentsTable() {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStudents = async () => {
            setLoading(true);
            const querySnapshot = await getDocs(collection(db, "students"));
            const studentsData = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                // Placeholder data
                emotion: "😊",
                risk: "Low",
                attendance: "95%",
            })) as Student[];
            setStudents(studentsData);
            setLoading(false);
        };

        fetchStudents();
    }, []);

    if (loading) {
        return (
            <div className="rounded-2xl border border-border/20 bg-card/50 backdrop-blur-sm shadow-lg overflow-hidden p-4 space-y-2">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </div>
        )
    }

    return (
        <div className="rounded-2xl border border-border/20 bg-card/50 backdrop-blur-sm shadow-lg overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Grade</TableHead>
                        <TableHead>Attendance</TableHead>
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
                            <TableCell className="font-medium">{`${student.firstName} ${student.lastName}`}</TableCell>
                            <TableCell>{student.grade}</TableCell>
                            <TableCell>{student.attendance}</TableCell>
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
