// app/contact/page.tsx
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send, Clock, GraduationCap, BookOpen, Users, Award } from "lucide-react";
import MapComponent from './MapComponent';

export const metadata: Metadata = {
  title: "Contact Us | LearnHub LMS - Nepal's #1 Learning Platform",
  description: "Get support for courses, payments (eSewa/Khalti), technical issues, instructor partnerships, or student inquiries. Kathmandu-based team.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-emerald-50 py-8 sm:py-12 lg:py-16">
      <div className="container px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* LMS Hero Header */}
        <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
            <GraduationCap className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-primary tracking-wide">📍 Kathmandu, Nepal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-gray-900 via-indigo-900 to-emerald-700 bg-clip-text text-transparent mb-6 leading-tight">
            Let's Connect
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Course issues? eSewa payments? Instructor partnerships? Our Kathmandu team responds within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 xl:gap-10">
          {/* Left Column - Contact Info (LMS Specific) */}
          <div className="xl:col-span-4 space-y-6">
            {/* Main Contact Card */}
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 h-fit">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-3">
                  <MapPin className="h-7 w-7 text-primary flex-shrink-0" />
                  LearnHub Nepal
                </CardTitle>
                <CardDescription className="text-base">
                  Bagmati Province HQ - Fast Nepal-time support
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                {/* Email - LMS Specific */}
                <div className="group flex items-start gap-4 p-4 rounded-2xl hover:bg-indigo-50/50 transition-all duration-200 border hover:border-primary/20">
                  <div className="p-3 bg-gradient-to-br from-primary to-indigo-500 rounded-xl group-hover:scale-105 transition-all">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-lg mb-1">Student Support</h4>
                    <p className="text-sm font-mono text-primary">support@learnhub.com.np</p>
                    <p className="text-xs text-muted-foreground mt-1">Courses • eSewa • Certificates</p>
                  </div>
                </div>

                {/* Phone - Nepal Specific */}
                <div className="group flex items-start gap-4 p-4 rounded-2xl hover:bg-indigo-50/50 transition-all duration-200 border hover:border-primary/20">
                  <div className="p-3 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl group-hover:scale-105 transition-all">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-lg mb-1">Call Anytime</h4>
                    <p className="text-lg font-bold text-emerald-600 leading-tight">+977 980-123-4567</p>
                    <p className="text-xs text-muted-foreground">9AM-6PM (NPT) • 7 days</p>
                  </div>
                </div>

                {/* Hours - Nepal Time */}
                <div className="group flex items-start gap-4 p-4 rounded-2xl hover:bg-indigo-50/50 transition-all duration-200 border hover:border-primary/20">
                  <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl group-hover:scale-105 transition-all">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Support Hours</h4>
                    <p className="text-sm text-muted-foreground">
                      Mon-Fri: <span className="font-semibold">9AM - 7PM NPT</span><br />
                      Sat-Sun: <span className="font-semibold">10AM - 5PM NPT</span>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* LMS Quick Links */}
            <Card className="border-0 shadow-xl bg-gradient-to-br from-indigo-500/5 to-emerald-500/5 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <BookOpen className="h-6 w-6" />
                  Quick Help
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-2">
                {[
                  { icon: GraduationCap, text: "Course Access Issues", href: "/support/courses" },
                  { icon: Users, text: "Payment (eSewa/Khalti)", href: "/support/payments" },
                  { icon: Award, text: "Certificates", href: "/support/certificates" },
                ].map(({ icon: Icon, text, href }, i) => (
                  <Button key={i} variant="ghost" className="w-full justify-start h-14 px-4 rounded-xl hover:bg-white/50 transition-all group" asChild>
                    <a href={href} className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                      <span className="text-left">{text}</span>
                    </a>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Map - Centered */}
          <div className="xl:col-span-4 row-span-2">
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm h-full hover:shadow-2xl transition-all min-h-[450px]">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Find Us in Kathmandu
                </CardTitle>
                <CardDescription className="text-base">Bagmati Province, Nepal</CardDescription>
              </CardHeader>
              <CardContent className="p-1 h-72 sm:h-80 lg:h-96 rounded-2xl overflow-hidden">
                <MapComponent />
              </CardContent>
            </Card>
          </div>

          {/* Form - Right Column */}
          <div className="xl:col-span-4 space-y-6">
            {/* Form Card */}
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 h-fit">
              <CardHeader>
                <CardTitle className="text-2xl sm:text-3xl font-bold text-gray-900">Get Fast Help</CardTitle>
                <CardDescription className="text-lg leading-relaxed">
                  Course enrollment? Payment stuck? Technical support? Describe your issue below.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <form className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-foreground">Full Name *</label>
                      <Input placeholder="e.g. Ram Bahadur" className="h-12" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-foreground">Email/Phone *</label>
                      <Input placeholder="ram@email.com or 9801234567" className="h-12" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Issue Type *</label>
                    <Input placeholder="Course enrollment, eSewa payment, certificate..." className="h-12" required />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Describe Your Issue</label>
                    <Textarea 
                      placeholder="Tell us exactly what happened..." 
                      rows={4} 
                      className="min-h-[120px] resize-none"
                      required 
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-600/90 shadow-lg hover:shadow-xl transition-all duration-200">
                    <Send className="mr-3 h-5 w-5" />
                    Send Support Request
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Nepal Social */}
            <Card className="border-0 shadow-xl bg-gradient-to-r from-indigo-500/10 via-white/50 to-emerald-500/10">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900">Connect Nepal</CardTitle>
              </CardHeader>
              <CardContent className="flex gap-3 p-0 pt-4 pb-6">
                {[
                  { href: "https://facebook.com/learnhubnepal", icon: "M9.198 21.5h4.004v-8.5h2.74l.411-3.5h-3.151V7c0-.995.284-1.672 1.7-1.672h1.815V1.5h-2.74C11.07 1.5 9.198 3.373 9.198 6.5v2.5H7.198v3.5h2v8.5z", label: "Facebook" },
                  { href: "https://tiktok.com/@learnhubnepal", icon: "M12.53.02C13.24 0 14 1.53 14 3.37V11.5H9.36V6.7c0-.88.64-1.63 1.5-1.63.84 0 1.53.64 1.53 1.63v1.17H9.36V5.27c0-.41.34-.75.76-.75s.76.34.76.75v4.48h1.41Z", label: "TikTok" },
                  { href: "https://youtube.com/@learnhubnepal", icon: "M21.543 6.498C22 8.28 22 12 22 12s-.457 3.72-1.457 5.502A3 3 0 0 1 18 19H6a3 3 0 0 1-2.086-5.498C4.457 15.72 4 12 4 12s.457-3.72 1.457-5.502A3 3 0 0 1 6 5h12a3 3 0 0 1 2.543 1.498Z", label: "YouTube" },
                ].map(({ href, icon, label }, i) => (
                  <Button key={i} variant="outline" size="lg" className="h-16 flex-1 group border-2 hover:bg-white hover:border-primary/50 transition-all" asChild>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                      <svg className="h-6 w-6 group-hover:scale-110 transition-all" fill="currentColor" viewBox="0 0 24 24">
                        <path d={icon} />
                      </svg>
                      <span className="sr-only">{label}</span>
                    </a>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
