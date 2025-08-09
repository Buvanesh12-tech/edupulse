
"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Send, FileText, Bot } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const conversations = [
    {
        id: 1,
        name: "Dr. Emily Carter",
        role: "Mentor",
        avatar: "https://placehold.co/100x100.png",
        lastMessage: "It's definitely paying off. Remember to take breaks too.",
        time: "10:42 AM",
        unread: 0,
    },
    {
        id: 2,
        name: "AI Counselor",
        role: "AI Support",
        avatar: "https://placehold.co/100x100.png",
        lastMessage: "I can offer advice, answer questions about stress...",
        time: "Yesterday",
        unread: 1,
    },
    {
        id: 3,
        name: "Academic Support",
        role: "Administration",
        avatar: "https://placehold.co/100x100.png",
        lastMessage: "Your mid-term grades have been posted.",
        time: "3d ago",
        unread: 0,
    },
];

const chatHistory = {
    "1": [
        { role: 'other', content: "Hey! Just checking in. I saw your latest English score was fantastic. Great job!" },
        { role: 'user', content: "Thanks! I've been studying a lot more for that class." },
        { role: 'other', content: "It's definitely paying off. Remember to take breaks too. Let me know if you want to discuss any strategies for the upcoming history paper." },
    ],
    "2": [
        { role: 'other', content: "Hello! I'm your AI counselor. How are you feeling today? I can offer advice, answer questions about stress, or help you connect with your mentor." }
    ],
    "3": [
         { role: 'other', content: "Your mid-term grades have been posted. You can view them in the 'My Reports' section." }
    ]
}


export default function MessagesPage() {
    const [selectedConversation, setSelectedConversation] = useState(conversations[0]);

    return (
        <div className="container mx-auto py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 h-[calc(100vh-10rem)]">
                {/* Conversation List */}
                <Card className="md:col-span-1 lg:col-span-1 rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm flex flex-col">
                    <div className="p-4 border-b">
                        <h2 className="text-xl font-bold">Messages</h2>
                        <div className="relative mt-2">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search..." className="pl-10 bg-input/50" />
                        </div>
                    </div>
                    <div className="flex-grow overflow-y-auto">
                        {conversations.map(convo => (
                            <div
                                key={convo.id}
                                className={cn(
                                    "flex items-center gap-3 p-4 cursor-pointer hover:bg-muted/50 transition-colors border-l-4",
                                    selectedConversation.id === convo.id ? "border-primary bg-muted/30" : "border-transparent"
                                )}
                                onClick={() => setSelectedConversation(convo)}
                            >
                                <Avatar className="w-12 h-12">
                                    <AvatarImage src={convo.avatar} data-ai-hint="user avatar" />
                                    <AvatarFallback>
                                        {convo.name.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex-grow truncate">
                                    <p className="font-semibold">{convo.name}</p>
                                    <p className="text-sm text-muted-foreground truncate">{convo.lastMessage}</p>
                                </div>
                                <div className="text-xs text-muted-foreground text-right">
                                    <p>{convo.time}</p>
                                    {convo.unread > 0 && 
                                        <div className="w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs ml-auto mt-1">
                                            {convo.unread}
                                        </div>
                                    }
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Chat Window */}
                <Card className="md:col-span-2 lg:col-span-3 rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm flex flex-col">
                    <div className="flex items-center gap-4 p-4 border-b">
                         <Avatar className="w-10 h-10">
                            <AvatarImage src={selectedConversation.avatar} data-ai-hint="user avatar" />
                            <AvatarFallback>
                                {selectedConversation.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <h3 className="font-semibold text-lg">{selectedConversation.name}</h3>
                            <p className="text-sm text-muted-foreground">{selectedConversation.role}</p>
                        </div>
                    </div>
                    <div className="flex-grow p-6 overflow-y-auto space-y-6">
                        {(chatHistory[selectedConversation.id as keyof typeof chatHistory] || []).map((msg, index) => (
                             <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                                className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}
                            >
                                 {msg.role === 'other' && (
                                    <Avatar className="w-8 h-8">
                                        <AvatarImage src={selectedConversation.avatar} />
                                        <AvatarFallback>{selectedConversation.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                    </Avatar>
                                 )}
                                 <div className={`rounded-2xl p-3 max-w-md text-sm ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                    <p>{msg.content}</p>
                                </div>
                                 {msg.role === 'user' && (
                                    <Avatar className="w-8 h-8">
                                        <AvatarFallback>You</AvatarFallback>
                                    </Avatar>
                                 )}
                            </motion.div>
                        ))}
                    </div>
                    <div className="p-4 border-t">
                        <div className="relative">
                            <Input placeholder="Type a message..." className="pr-12 bg-input/50 h-12" />
                            <Button size="icon" className="absolute top-1/2 right-2 -translate-y-1/2">
                                <Send className="w-5 h-5"/>
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    )
}
