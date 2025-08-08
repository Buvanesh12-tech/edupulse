
"use client";
import { SignInPage, Testimonial } from "@/components/ui/sign-in";
import LoginForm from "@/components/login-form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Shield, School } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { auth, db } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

const sampleTestimonials: Testimonial[] = [
  {
    avatarSrc: "https://placehold.co/100x100.png",
    name: "Sarah Chen",
    handle: "@sarahdigital",
    text: "Amazing platform! The user experience is seamless and the features are exactly what I needed."
  },
  {
    avatarSrc: "https://placehold.co/100x100.png",
    name: "Marcus Johnson",
    handle: "@marcustech",
    text: "This service has transformed how I work. Clean design, powerful features, and excellent support."
  },
  {
    avatarSrc: "https://placehold.co/100x100.png",
    name: "David Martinez",
    handle: "@davidcreates",
    text: "I've tried many platforms, but this one stands out. Intuitive, reliable, and genuinely helpful for productivity."
  },
];

const SignInPageDemo = () => {
  const router = useRouter();
  const { toast } = useToast();
  
  const handleSignIn = async (role: 'Student' | 'Mentor' | 'Admin', { email, password }: { email: string, password?: string }) => {
    if (!email || !password) {
      toast({ title: "Error", description: "Email and password are required.", variant: "destructive" });
      return;
    }
    
    if (role === 'Admin') {
      alert("Admin Sign In is not implemented yet.");
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const studentDocRef = doc(db, "students", user.uid);
      const mentorDocRef = doc(db, "mentors", user.uid);

      const [studentDoc, mentorDoc] = await Promise.all([
          getDoc(studentDocRef),
          getDoc(mentorDocRef)
      ]);

      if (role === 'Student' && studentDoc.exists()) {
        toast({ title: "Success", description: "Logged in as Student." });
        router.push('/dashboard/student');
      } else if (role === 'Mentor' && mentorDoc.exists()) {
        toast({ title: "Success", description: "Logged in as Mentor." });
        router.push('/dashboard');
      } else {
         toast({
            title: "Login Error",
            description: `You are not registered as a ${role}. Please select the correct role.`,
            variant: "destructive",
        });
      }
    } catch (error: any) {
      console.error("Firebase Sign-In Error:", error);
       let description = "An unknown error occurred.";
       if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
            description = "Invalid email or password. Please try again.";
        }
      toast({
        title: "Login Failed",
        description: description,
        variant: "destructive",
      });
    }
  };


  const handleGoogleSignIn = () => {
    console.log("Continue with Google clicked");
    alert("Continue with Google clicked");
  };
  
  const handleResetPassword = () => {
    alert("Reset Password clicked");
  }

  const loginForms = (
    <Tabs defaultValue="student" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="student"><User className="mr-2 h-4 w-4" />Student</TabsTrigger>
        <TabsTrigger value="mentor"><Shield className="mr-2 h-4 w-4" />Mentor</TabsTrigger>
        <TabsTrigger value="admin"><School className="mr-2 h-4 w-4" />Institution</TabsTrigger>
      </TabsList>
      <TabsContent value="student">
        <LoginForm onSignIn={(creds) => handleSignIn('Student', creds)} />
      </TabsContent>
      <TabsContent value="mentor">
        <LoginForm onSignIn={(creds) => handleSignIn('Mentor', creds)} />
      </TabsContent>
      <TabsContent value="admin">
        <LoginForm onSignIn={(creds) => handleSignIn('Admin', creds)} />
      </TabsContent>
    </Tabs>
  );

  return (
    <div className="bg-background text-foreground">
      <SignInPage
        heroImageSrc="https://firebasestorage.googleapis.com/v0/b/firebase-studio-demos.appspot.com/o/projects%2Fstudio-edupulse%2F12534f3b8908f51a37c3858c892b1b3b.png?alt=media&token=48028a49-99e5-4a58-8684-2a138031d24c"
        testimonials={sampleTestimonials}
        onGoogleSignIn={handleGoogleSignIn}
        onResetPassword={handleResetPassword}
        onCreateAccount={() => router.push('/register')}
        formContent={loginForms}
      />
    </div>
  );
};

export default SignInPageDemo;
