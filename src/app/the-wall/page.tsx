
"use client";

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, Heart, ThumbsUp, Send } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const initialPosts = [
    {
        id: 1,
        author: "Anonymous Panda",
        initials: "AP",
        content: "Feeling really overwhelmed with the amount of work this week. It's tough to keep up. Anyone else feeling this way?",
        likes: 12,
        comments: 3,
    },
    {
        id: 2,
        author: "Anonymous Fox",
        initials: "AF",
        content: "I had a really positive interaction with a classmate today and it totally made my day. Just wanted to share some good vibes!",
        likes: 25,
        comments: 5,
    },
    {
        id: 3,
        author: "Anonymous Owl",
        initials: "AO",
        content: "Struggling to understand the material in my physics class. I'm afraid to ask questions in front of everyone.",
        likes: 8,
        comments: 7,
    },
     {
        id: 4,
        author: "Anonymous Bear",
        initials: "AB",
        content: "I'm feeling homesick. It's my first year away and it's harder than I expected.",
        likes: 15,
        comments: 10,
    }
];

const anonymousUsernames = ["Hedgehog", "Rabbit", "Deer", "Squirrel", "Badger", "Otter", "Wolf"];

export default function TheWallPage() {
    const [posts, setPosts] = useState(initialPosts);
    const [newPost, setNewPost] = useState("");
    const { toast } = useToast();

    const handlePost = () => {
        if (!newPost.trim()) {
            toast({
                title: "Empty Post",
                description: "You can't post an empty message.",
                variant: "destructive"
            });
            return;
        }

        const randomUsername = `Anonymous ${anonymousUsernames[Math.floor(Math.random() * anonymousUsernames.length)]}`;
        
        const newPostData = {
            id: posts.length + 1,
            author: randomUsername,
            initials: `A${randomUsername.split(' ')[1][0]}`,
            content: newPost,
            likes: 0,
            comments: 0
        };

        setPosts([newPostData, ...posts]);
        setNewPost("");
        toast({
            title: "Posted!",
            description: "Your anonymous thought has been shared on The Wall."
        });
    }


    return (
        <div className="container mx-auto py-12 px-4 md:px-6">
            <div className="text-center mb-10">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">The Wall</h1>
                <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">A space to share and connect anonymously. Read what others are feeling. You are not alone.</p>
            </div>

            <div className="max-w-2xl mx-auto space-y-8">
                <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                    <CardContent className="p-6">
                         <div className="flex items-start gap-4">
                            <Avatar>
                                <AvatarFallback>You</AvatarFallback>
                            </Avatar>
                            <div className="w-full space-y-2">
                                <Textarea 
                                    placeholder="Share your anonymous thoughts..." 
                                    className="bg-background/70"
                                    value={newPost}
                                    onChange={(e) => setNewPost(e.target.value)}
                                    rows={3}
                                />
                                <div className="flex justify-end">
                                    <Button onClick={handlePost} disabled={!newPost.trim()}>
                                        <Send className="mr-2 h-4 w-4"/>
                                        Post Anonymously
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    {posts.map((post, index) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="rounded-2xl shadow-lg border-border/20 bg-card/50 backdrop-blur-sm">
                                <CardHeader className="flex flex-row items-center gap-4">
                                    <Avatar>
                                        <AvatarFallback>{post.initials}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold">{post.author}</p>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-foreground/90">{post.content}</p>
                                </CardContent>
                                <CardFooter className="flex justify-between items-center text-muted-foreground">
                                    <div className="flex gap-6">
                                        <Button variant="ghost" size="sm" className="flex items-center gap-2">
                                            <Heart className="w-5 h-5" /> {post.likes}
                                        </Button>
                                        <Button variant="ghost" size="sm" className="flex items-center gap-2">
                                            <MessageCircle className="w-5 h-5" /> {post.comments}
                                        </Button>
                                    </div>
                                    <Button variant="ghost" size="sm" className="flex items-center gap-2">
                                        <ThumbsUp className="w-5 h-5" /> React
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    )
}
