// components/courses/instructor/PublishStep.tsx
"use client";

import { UseFormReturn } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
} from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle2, AlertCircle } from "lucide-react";

export default function PublishStep({
  form,
  courseId,
}: {
  form: UseFormReturn<any>;
  courseId: string | null;
}) {
  const title = form.watch("title");
  const description = form.watch("description");
  const thumbnail = form.watch("thumbnail");
  const price = form.watch("price");

  const isValid =
    title?.length >= 5 &&
    description?.length >= 50 &&
    thumbnail &&
    price >= 0;

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Ready to Publish?</h3>

        <div className="grid gap-3">
          <div className="flex items-center gap-3">
            {title?.length >= 5 ? (
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            ) : (
              <AlertCircle className="h-5 w-5 text-amber-600" />
            )}
            <span>Title (min 5 characters)</span>
          </div>

          <div className="flex items-center gap-3">
            {description?.length >= 50 ? (
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            ) : (
              <AlertCircle className="h-5 w-5 text-amber-600" />
            )}
            <span>Description (min 50 characters)</span>
          </div>

          <div className="flex items-center gap-3">
            {thumbnail ? (
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            ) : (
              <AlertCircle className="h-5 w-5 text-amber-600" />
            )}
            <span>Thumbnail uploaded</span>
          </div>

          <div className="flex items-center gap-3">
            {price >= 0 ? (
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            ) : (
              <AlertCircle className="h-5 w-5 text-amber-600" />
            )}
            <span>Valid price set</span>
          </div>
        </div>
      </div>

      <FormField
        control={form.control}
        name="published"
        render={({ field }) => (
          <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <FormLabel className="text-base">Make course public</FormLabel>
              <FormDescription>
                Students will be able to find and enroll in this course
              </FormDescription>
            </div>
            <FormControl>
              <Switch
                checked={field.value}
                onCheckedChange={field.onChange}
                disabled={!isValid}
              />
            </FormControl>
          </FormItem>
        )}
      />

      {!isValid && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Please complete all required fields before publishing
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}