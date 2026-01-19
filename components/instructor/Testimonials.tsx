// components/instructor/Testimonials.tsx
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Full-Stack Developer",
    avatar: "/avatars/sarah.jpg",
    rating: 5,
    text: "LearnHub completely transformed my career. The Next.js course was hands-down the best I've taken. Clear explanations, real-world projects, and responsive instructor support.",
  },
  {
    name: "Alex Kim",
    role: "AI Engineer",
    avatar: "/avatars/alex.jpg",
    rating: 5,
    text: "The AI Applications course with LangChain is gold. I went from zero to building production-ready AI apps in weeks. Worth every penny and more!",
  },
  {
    name: "Maria Rodriguez",
    role: "UI/UX Designer",
    avatar: "/avatars/maria.jpg",
    rating: 4,
    text: "Great platform with high-quality content. The TypeScript course helped me level up my skills significantly. Just wish there were more design-focused courses.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-gray-50 dark:bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            What Our Students Say
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Join thousands of satisfied learners who transformed their careers with LearnHub LMS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-900 hover:shadow-xl transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="h-14 w-14">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5"
                      fill={i < testimonial.rating ? "#f59e0b" : "none"}
                      stroke={i < testimonial.rating ? "#f59e0b" : "#d1d5db"}
                    />
                  ))}
                </div>

                <p className="text-gray-700 dark:text-gray-300 italic">
                  "{testimonial.text}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}