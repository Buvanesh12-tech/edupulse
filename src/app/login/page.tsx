import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import LoginForm from '@/components/login-form';
import { motion } from 'framer-motion';

// This is a server component, so we can't use framer-motion directly here.
// We will wrap the content in a client component or apply animations in LoginForm.
// For now, LoginForm handles the animations.

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Tabs defaultValue="student" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="student">Student</TabsTrigger>
            <TabsTrigger value="mentor">Mentor</TabsTrigger>
            <TabsTrigger value="admin">Institution</TabsTrigger>
          </TabsList>
          <TabsContent value="student">
            <Card className="rounded-2xl shadow-2xl bg-card/70 backdrop-blur-sm border-border/20">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Student Login</CardTitle>
                <CardDescription>
                  Enter your credentials to access your dashboard.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <LoginForm />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="mentor">
            <Card className="rounded-2xl shadow-2xl bg-card/70 backdrop-blur-sm border-border/20">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Mentor Login</CardTitle>
                <CardDescription>
                  Welcome back, mentor.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <LoginForm />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="admin">
            <Card className="rounded-2xl shadow-2xl bg-card/70 backdrop-blur-sm border-border/20">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Admin Login</CardTitle>
                <CardDescription>
                  Institution administration portal.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <LoginForm />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
