// components/courses/instructor/PricingStep.tsx
"use client";

import { UseFormReturn } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

export default function PricingStep({ form }: { form: UseFormReturn<any> }) {
  return (
    <div className="space-y-6 max-w-md">
      <FormField
        control={form.control}
        name="price"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Course Price (USD)</FormLabel>
            <FormControl>
              <Input
                type="number"
                min="0"
                step="0.01"
                placeholder="0 for free course"
                {...field}
                onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
              />
            </FormControl>
            <FormDescription>
              {field.value === 0
                ? "This will be a free course"
                : `You will earn approximately $${(field.value * 0.8).toFixed(2)} per enrollment (80%)`}
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}