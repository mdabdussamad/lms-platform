// app/test-upload/page.tsx
"use client";

import { ProfilePictureUpload } from "@/components/user/ProfilePictureUpload";
import { CourseThumbnailUpload } from "@/components/upload/CourseThumbnailUpload";

export default function TestUploadPage() {
  return (
    <div className="container mx-auto p-8 space-y-8">
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Test Profile Picture Upload</h2>
        <ProfilePictureUpload 
          userId="test-user-123"
          onUpdate={(url) => console.log("Profile updated:", url)}
        />
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Test Course Thumbnail Upload</h2>
        <CourseThumbnailUpload
          onUploadComplete={(url) => console.log("Thumbnail uploaded:", url)}
          courseId="test-course-123"
        />
      </div>
    </div>
  );
}

