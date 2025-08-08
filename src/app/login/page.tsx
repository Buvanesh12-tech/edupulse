
"use client";
import { SignInPage, Testimonial } from "@/components/ui/sign-in";
import LoginForm from "@/components/login-form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Shield, School } from "lucide-react";
import { useRouter } from "next/navigation";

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

  const handleSignIn = (role: string) => (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log(`${role} Sign In submitted:`, data);

    if (role === 'Student') {
      router.push('/dashboard/student');
    } else if (role === 'Mentor') {
      router.push('/dashboard');
    }
    else {
      alert(`${role} Sign In Submitted! Check the browser console for form data.`);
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
        <LoginForm onSignIn={handleSignIn('Student')} />
      </TabsContent>
      <TabsContent value="mentor">
        <LoginForm onSignIn={handleSignIn('Mentor')} />
      </TabsContent>
      <TabsContent value="admin">
        <LoginForm onSignIn={handleSignIn('Admin')} />
      </TabsContent>
    </Tabs>
  );

  return (
    <div className="bg-background text-foreground">
      <SignInPage
        heroImageSrc="https://placehold.co/1080x1920.png"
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
