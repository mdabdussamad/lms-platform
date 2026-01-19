import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, BookOpen, Award, Globe, Zap, GraduationCap, MapPin, Clock, TrendingUp, Verified } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About LearnHub | Nepal's #1 LMS Platform",
  description: "LearnHub Nepal - Connecting Kathmandu instructors with learners across Nepal & worldwide. eSewa payments, Nepali courses, lifetime access.",
  openGraph: {
    title: "About LearnHub Nepal LMS",
    description: "Proudly serving Nepal with quality online education since 2024",
    images: ["https://plus.unsplash.com/premium_vector-1682298728195-eed44def23a5?q=80&w=1028&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-emerald-50">
      {/* Nepal Hero Section - Diverse Students Learning */}
      <section className="relative py-16 sm:py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,theme(colors.primary/0.3)_0%,transparent_50%)]" />
        <div className="container relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 items-center gap-12 lg:gap-16">
            {/* Hero Content */}
            <div className="lg:order-2 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-emerald-500/80 text-white px-5 py-2 rounded-full mb-8 shadow-lg">
                <MapPin className="h-4 w-4" />
                <span className="text-sm font-semibold tracking-wide uppercase">Made in Kathmandu, Nepal</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black bg-gradient-to-r from-gray-900 via-indigo-900 to-emerald-700 bg-clip-text text-transparent mb-6 leading-tight">
                Nepal's Learning Revolution
              </h1>
              <p className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground mb-10 max-w-lg lg:max-w-none leading-relaxed">
                Quality education powered by eSewa, taught by Kathmandu experts, accessible to every Nepali learner
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="text-lg px-8 h-14 shadow-xl" asChild>
                  <Link href="/courses">Start Learning</Link>
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 h-14 border-2 shadow-lg" asChild>
                  <Link href="/instructor">Teach on LearnHub</Link>
                </Button>
              </div>
            </div>
            {/* Hero Image - Students studying together */}
            <div className="relative lg:order-1 h-80 sm:h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://plus.unsplash.com/premium_vector-1682298728195-eed44def23a5?q=80&w=1028&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Nepali students learning together on LearnHub LMS"
                width={1200}
                height={800}
                className="object-cover hover:scale-105 transition-transform duration-500"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Nepal - Professional Team Collaboration */}
      <section className="py-20 lg:py-28 bg-white/50">
        <div className="container px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-indigo-900 to-emerald-700 bg-clip-text text-transparent mb-6">
              Our Nepal Mission
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Bridging Kathmandu expertise with nationwide learning opportunities
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Card className="p-4 border-0 shadow-xl bg-gradient-to-br from-indigo-500/5 backdrop-blur-sm hover:shadow-2xl transition-all">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold flex items-center gap-3 text-indigo-900">
                    <GraduationCap className="h-10 w-10 text-primary" />
                    Democratize Nepal Education
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 pt-2">
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Connect Kathmandu's top instructors with students from Pokhara, Biratnagar, Nepalgunj, and beyond. 
                    eSewa payments make learning accessible to every Nepali.
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div className="flex items-center gap-2 text-sm">
                      <Verified className="h-4 w-4 text-emerald-500" />
                      <span>Nepali + English</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-emerald-500" />
                      <span>Lifetime Access</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="relative h-80 lg:h-96 rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://plus.unsplash.com/premium_vector-1682310990227-03ea59ce77ff?q=80&w=1104&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="LearnHub Nepal team collaboration in Kathmandu"
                width={800}
                height={600}
                className="object-cover border border-r-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Rest of the page remains exactly the same... */}
      {/* LMS Features Grid */}
      <section className="py-20 lg:py-28">
        <div className="container px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="pl-52 text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 to-indigo-900 bg-clip-text text-transparent mb-6">
              Why Nepal Chooses LearnHub
            </h2>
          </div>
          <div className="pl-52 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: "200+ Nepal Courses",
                desc: "IT, Language, Business, + Civil Service prep in Nepali/English",
                stats: "50K+ enrollments"
              },
              {
                icon: TrendingUp,
                title: "eSewa & Khalti Ready",
                desc: "Instant payments, no forex fees, works everywhere in Nepal",
                stats: "98% success rate"
              },
              {
                icon: Users,
                title: "50+ Kathmandu Instructors",
                desc: "Real experts teaching real skills for Nepal job market",
                stats: "4.8⭐ average"
              },
              {
                icon: Award,
                title: "Govt-Recognized Certificates",
                desc: "Valid for Nepal jobs + international opportunities",
                stats: "10K+ issued"
              },
              {
                icon: Zap,
                title: "Mobile-First Nepal",
                desc: "Perfect on NTC/Ncell 4G, offline download support",
                stats: "90% mobile users"
              },
              {
                icon: Globe,
                title: "Nepal to Worldwide",
                desc: "Global courses with local support in NPT timezone",
                stats: "25+ countries"
              }
            ].map((feature, i) => (
              <Card key={i} className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group h-full bg-white/80 backdrop-blur-sm">
                <CardHeader className="text-center pb-4">
                  <div className="w-20 h-20 mx-auto mb-6 p-5 bg-gradient-to-br from-primary to-emerald-500 rounded-2xl group-hover:scale-110 transition-all duration-300 shadow-lg">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center pt-0">
                  <p className="text-muted-foreground mb-4 leading-relaxed">{feature.desc}</p>
                  <div className="text-2xl font-bold text-primary">{feature.stats}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Nepal Stats */}
      <section className="py-20 px-52 lg:py-28 bg-gradient-to-b from-emerald-50 to-indigo-50">
        <div className="container px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Nepal Impact 2026
            </h2>
            <p className="text-xl text-muted-foreground">Proudly serving Bagmati Province and beyond</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: "15K+", label: "Nepali Learners" },
              { num: "250+", label: "Local Courses" },
              { num: "75+", label: "KTM Instructors" },
              { num: "500K+", label: "NPT Lessons" }
            ].map((stat, i) => (
              <div key={i} className="group">
                <div className="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-emerald-600 to-primary bg-clip-text text-transparent mb-3 group-hover:scale-105 transition-all">
                  {stat.num}
                </div>
                <p className="text-lg font-semibold text-muted-foreground tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nepal CTA */}
      <section className="py-20 lg:py-28 bg-gradient-to-r from-indigo-600 via-primary to-emerald-600">
        <div className="container px-4 sm:px-6 lg:px-8 text-center text-white">
          <GraduationCap className="h-20 w-20 mx-auto mb-8 opacity-80" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6 drop-shadow-lg">
            Join Nepal's Learning Future
          </h2>
          <p className="text-xl sm:text-2xl mb-12 max-w-3xl mx-auto opacity-90 leading-relaxed">
            Start with eSewa, learn from Kathmandu, succeed worldwide
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center max-w-2xl mx-auto">
            <Button size="lg" variant="secondary" className="text-lg px-12 h-16 shadow-2xl" asChild>
              <Link href="/courses">Browse Courses</Link>
            </Button>
            <Button size="lg" className="text-lg px-12 h-16 shadow-2xl bg-white/20 backdrop-blur-sm border-2 border-white/40 hover:bg-white/30" asChild>
              <Link href="/contact">Contact Kathmandu Team</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
