
"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "./ui/button";
import { Paperclip, Send, Bot, AlertTriangle, X } from "lucide-react";
import { Textarea } from "./ui/textarea";
import { ChatMessageList } from "./ui/chat-message-list";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}

export const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = React.useState(false);
    const [messages, setMessages] = React.useState<ChatMessage[]>([
        { role: 'assistant', content: "Hello! I'm your AI counselor. How are you feeling today? I can offer advice, answer questions about stress, or help you connect with your mentor." }
    ]);
    const [input, setInput] = React.useState("");

    const handleSend = () => {
        if (input.trim()) {
            setMessages([...messages, { role: 'user', content: input }]);
            // Here you would typically call your AI flow
            setInput("");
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
                                    <Button size="icon" onClick={handleSend} disabled={!input.trim()}>
                                        <Send className="w-5 h-5"/>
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
