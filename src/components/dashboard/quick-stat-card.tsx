
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface QuickStatCardProps {
    title: string;
    value: string;
    icon: LucideIcon;
    className?: string;
}

export function QuickStatCard({ title, value, icon: Icon, className }: QuickStatCardProps) {
    return (
        <motion.div whileHover={{ translateY: -5 }} className="h-full">
            <Card className={cn("rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm h-full", className)}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{title}</CardTitle>
                    <Icon className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{value}</div>
                </CardContent>
            </Card>
        </motion.div>
    );
}
