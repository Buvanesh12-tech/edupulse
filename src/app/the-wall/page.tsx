
"use client";

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, Heart, ThumbsUp, Send, LoaderCircle } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, DocumentData } from "firebase/firestore";

interface Post extends DocumentData {
    id: string;
    author: string;
    initials: string;
    content: string;
    likes: number;
    comments: number;
    createdAt: any;
}

const anonymousUsernames = ["Panda", "Fox", "Owl", "Bear", "Hedgehog", "Rabbit", "Deer", "Squirrel", "Badger", "Otter", "Wolf"];

export default function TheWallPage() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [newPost, setNewPost] = useState("");
    const [loading, setLoading] = useState(true);
    const [isPosting, setIsPosting] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        setLoading(true);
        const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const postsData = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Post[];
            setPosts(postsData);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching posts:", error);
            toast({
                title: "Error",
                description: "Could not load posts from The Wall. Please try again later.",
                variant: "destructive"
            });
            setLoading(false);
        });

        // Cleanup subscription on unmount
        return () => unsubscribe();
    }, [toast]);


    const handlePost = async () => {
        if (!newPost.trim()) return;
        setIsPosting(true);

        const randomUsername = `Anonymous ${anonymousUsernames[Math.floor(Math.random() * anonymousUsernames.length)]}`;
        
        try {
            await addDoc(collection(db, "posts"), {
                author: randomUsername,
                initials: `A${randomUsername.split(' ')[1][0]}`,
                content: newPost,
                likes: 0,
                comments: 0,
                createdAt: serverTimestamp()
            });
            
            setNewPost("");
            toast({
                title: "Posted!",
                description: "Your anonymous thought has been shared on The Wall."
            });
        } catch (error) {
            console.error("Error adding document: ", error);
            toast({
                title: "Error",
                description: "Could not post your message. Please try again.",
                variant: "destructive"
            });
        }
        setIsPosting(false);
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
                                    <Button onClick={handlePost} disabled={!newPost.trim() || isPosting}>
                                        {isPosting ? <LoaderCircle className="animate-spin mr-2"/> : <Send className="mr-2 h-4 w-4"/>}
                                        {isPosting ? 'Posting...' : 'Post Anonymously'}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                 {loading ? (
                    <div className="flex justify-center py-10">
                        <LoaderCircle className="w-8 h-8 animate-spin text-muted-foreground" />
                    </div>
                ) : (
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
                                        <p className="text-foreground/90 whitespace-pre-wrap">{post.content}</p>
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
                )}
            </div>
        </div>
    )
}
