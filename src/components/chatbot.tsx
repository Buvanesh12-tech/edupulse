
"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "./ui/button";
import { Paperclip, Send, Bot, AlertTriangle, X, LoaderCircle } from "lucide-react";
import { Textarea } from "./ui/textarea";
import { ChatMessageList } from "./ui/chat-message-list";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { streamCounselorResponse } from "@/ai/flows/counselor-flow";
import { useToast } from "@/hooks/use-toast";


interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}

const initialMessage: ChatMessage = { role: 'assistant', content: "Hello! I'm your AI counselor. How are you feeling today? I can offer advice, answer questions about stress, or help you connect with your mentor." };

export const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = React.useState(false);
    const [messages, setMessages] = React.useState<ChatMessage[]>([initialMessage]);
    const [input, setInput] = React.useState("");
    const [isLoading, setIsLoading] = React.useState(false);
    const { toast } = useToast();

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage: ChatMessage = { role: 'user', content: input };
        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setInput("");
        setIsLoading(true);

        try {
            // Filter out the initial message before sending to the AI
            const historyForAI = newMessages.slice(1);

            const stream = await streamCounselorResponse({
                history: historyForAI.slice(0, -1), // Send all but the last message as history
                message: userMessage.content,
            });

            let assistantResponse = "";
            let firstChunk = true;
            
            for await (const chunk of stream) {
                if(firstChunk) {
                    setMessages(prev => [...prev, { role: 'assistant', content: "" }]);
                    firstChunk = false;
                }
                assistantResponse += chunk;
                setMessages(prev => {
                    const lastMessage = prev[prev.length - 1];
                    if(lastMessage.role === 'assistant') {
                        return [...prev.slice(0, -1), { ...lastMessage, content: assistantResponse }];
                    }
                    return prev;
                });
            }

        } catch (error) {
            console.error("Error calling AI flow:", error);
            toast({
                title: "Error",
                description: "The AI counselor is currently unavailable. Please try again later.",
                variant: "destructive",
            });
             setMessages(prev => prev.slice(0, -1));
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="fixed bottom-24 right-4 md:right-8 w-[calc(100%-2rem)] max-w-lg h-[60vh] bg-card/80 backdrop-blur-lg border border-border/30 rounded-2xl shadow-2xl flex flex-col z-50"
                    >
                        {/* Header */}
                        <header className="flex items-center justify-between p-4 border-b border-border/30">
                            <div className="flex items-center gap-3">
                                <Bot className="w-6 h-6 text-primary" />
                                <h2 className="font-semibold text-lg">AI Counselor</h2>
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                                <X className="w-5 h-5" />
                            </Button>
                        </header>
                        
                        {/* Message List */}
                        <ChatMessageList smooth className="flex-1">
                             {messages.map((message, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: index * 0.1 }}
                                    className={`flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}
                                >
                                     {message.role === 'assistant' && (
                                        <Avatar className="w-8 h-8">
                                            <AvatarFallback>AI</AvatarFallback>
                                        </Avatar>
                                     )}
                                     <div className={`rounded-2xl p-3 max-w-sm ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                        <p className="text-sm">{message.content}</p>
                                    </div>
                                </motion.div>
                            ))}
                            {isLoading && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex items-start gap-3"
                                >
                                    <Avatar className="w-8 h-8">
                                        <AvatarFallback>AI</AvatarFallback>
                                    </Avatar>
                                    <div className="rounded-2xl p-3 max-w-sm bg-muted flex items-center">
                                       <LoaderCircle className="w-5 h-5 animate-spin text-muted-foreground" />
                                    </div>
                                </motion.div>
                            )}
                        </ChatMessageList>

                        {/* Input Area */}
                        <footer className="p-4 border-t border-border/30">
                            <div className="flex items-center justify-center p-2 text-xs text-muted-foreground bg-muted/50 rounded-lg mb-2">
                                <AlertTriangle className="w-4 h-4 mr-2 text-amber-500"/>
                                <span>Privacy Note: Conversations are confidential but not a substitute for professional help.</span>
                            </div>
                            <div className="relative">
                                <Textarea
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !e.shiftKey) {
                                            e.preventDefault();
                                            handleSend();
                                        }
                                    }}
                                    placeholder="Ask about stress, or anything else..."
                                    className="pr-24 bg-input/50"
                                    rows={2}
                                />
                                <div className="absolute bottom-2.5 right-3 flex items-center gap-2">
                                     <Button variant="ghost" size="icon">
                                        <Paperclip className="w-5 h-5"/>
                                    </Button>
                                    <Button size="icon" onClick={handleSend} disabled={!input.trim() || isLoading}>
                                        {isLoading ? <LoaderCircle className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5"/>}
                                    </Button>
                                </div>
                            </div>
                        </footer>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Action Button */}
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5, type: 'spring' }}
                className="fixed bottom-6 right-4 md:right-8 z-50"
            >
                <Button 
                    size="lg" 
                    className="rounded-full w-16 h-16 shadow-lg"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <Bot className="w-8 h-8"/>
                </Button>
            </motion.div>
        </>
    );
};
