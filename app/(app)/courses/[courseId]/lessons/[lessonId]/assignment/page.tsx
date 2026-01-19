// app/courses/[courseId]/lessons/[lessonId]/assignment/page.tsx
"use client";

import { useState } from "react";
import { AssignmentUpload } from "@/components/upload/AssignmentUpload";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppDispatch } from "@/hooks/useAppSelector";
import { showSuccess, showError } from "@/features/ui/uiSlice";

export default function AssignmentPage({
  params,
}: {
  params: { courseId: string; lessonId: string };
}) {
  const dispatch = useAppDispatch();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState({
    assignmentId: "assg-123", // This would come from props/API
    files: [] as string[],
    comment: "",
  });

  const handleFileUpload = (url: string, fileName: string) => {
    setSubmission((prev) => ({
      ...prev,
      files: [...prev.files, url],
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/assignments/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          assignmentId: submission.assignmentId,
          courseId: params.courseId,
          lessonId: params.lessonId,
          files: submission.files,
          comment: submission.comment,
        }),
      });

      if (!response.ok) throw new Error("Submission failed");

      dispatch(showSuccess("Assignment submitted successfully!"));
      // Redirect or show confirmation
    } catch (error) {
      dispatch(showError("Failed to submit assignment"));
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container max-w-3xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Submit Assignment</CardTitle>
          <p className="text-gray-600">
            Upload your assignment files and add any comments for your instructor
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* File Upload Section */}
          <div>
            <h3 className="font-medium mb-4">Upload Files</h3>
            <p className="text-sm text-gray-500 mb-4">
              Upload your assignment files (PDF, Word, ZIP, etc.)
            </p>
            <AssignmentUpload
              assignmentId={submission.assignmentId}
              courseId={params.courseId}
              lessonId={params.lessonId}
              onUploadComplete={handleFileUpload}                      
            />
          </div>

          {/* Comments Section */}
          <div>
            <h3 className="font-medium mb-4">Additional Comments</h3>
            <Textarea
              placeholder="Add any comments or notes for your instructor..."
              value={submission.comment}
              onChange={(e) => setSubmission((prev) => ({ ...prev, comment: e.target.value }))}
              rows={4}
            />
          </div>

          {/* Submission Info */}
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-800 mb-2">Before submitting:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>✓ Make sure all required files are uploaded</li>
              <li>✓ Check that your files are in the correct format</li>
              <li>✓ Review your submission one last time</li>
              <li>✓ Once submitted, you cannot make changes</li>
            </ul>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting || submission.files.length === 0}
              size="lg"
            >
              {isSubmitting ? "Submitting..." : "Submit Assignment"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
