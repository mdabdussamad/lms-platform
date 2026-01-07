// app/instructor/testimonials/page.tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { Star } from "lucide-react";
import { revalidatePath } from "next/cache";

// Fetch all testimonials
const testimonials = await prisma.testimonial.findMany({
  orderBy: { createdAt: "desc" },
});

async function approveTestimonial(id: string) {
  "use server";

  await prisma.testimonial.update({
    where: { id },
    data: { approved: true },
  });

  // Revalidate home page to show updated testimonials
  revalidatePath("/");
}

export default function TestimonialPage() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8">Manage Testimonials</h1>

      {testimonials.length === 0 ? (
        <p className="text-muted-foreground text-center py-10">
          No testimonials submitted yet.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col gap-4">
                  <div className="flex-1">
                    <p className="italic text-muted-foreground mb-4">"{t.content}"</p>
                    <div>
                      <p className="font-semibold">{t.name}</p>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                      <div className="flex mt-2">
                        {Array.from({ length: t.rating || 5 }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                        ))}
                      </div>
                    </div>
                  </div>

                  <form action={approveTestimonial.bind(null, t.id)}>
                    <Button
                      type="submit"
                      variant={t.approved ? "default" : "outline"}
                      className="w-full"
                      disabled={t.approved}
                    >
                      {t.approved ? "Approved ✓" : "Approve"}
                    </Button>
                  </form>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}