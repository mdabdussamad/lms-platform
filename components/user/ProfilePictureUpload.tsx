// components/upload/ProfilePictureUpload.tsx
"use client";

import { useState } from "react";
import { UploadButton } from "@/lib/uploadthing-components";
import { User, Camera, X } from "lucide-react";
import { Button } from "@/components/ui/button";

import { useAppDispatch } from "@/hooks/useAppSelector";
import { showSuccess, showError } from "@/features/ui/uiSlice";

interface ProfilePictureUploadProps {
  existingUrl?: string | null;
  onUpdate?: (url: string | null) => void;
}

export function ProfilePictureUpload({ existingUrl, onUpdate }: ProfilePictureUploadProps) {
  const dispatch = useAppDispatch();
  const [avatarUrl, setAvatarUrl] = useState<string | null>(existingUrl || null);
  const [isUploading, setIsUploading] = useState(false);

  const handleUploadComplete = async (res: any[]) => {
    setIsUploading(false);
    const url = res?.[0]?.url;
    if (url) {
      setAvatarUrl(url);

      try {
        const response = await fetch("/api/users/profile/picture", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ avatarUrl: url }),
        });

        if (!response.ok) throw new Error("Failed to save profile picture");

        dispatch(showSuccess("Profile picture updated!"));
        onUpdate?.(url);
      } catch (error) {
        dispatch(showError("Failed to save profile picture"));
      }
    }
  };

  const handleUploadError = () => {
    setIsUploading(false);
    dispatch(showError("Upload failed. Please try again."));
  };

  const handleRemove = async () => {
    setAvatarUrl(null);

    try {
      await fetch("/api/users/profile/picture", {
        method: "DELETE",
      });
      dispatch(showSuccess("Profile picture removed"));
      onUpdate?.(null);
    } catch (error) {
      dispatch(showError("Failed to remove profile picture"));
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      <div className="relative">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt="Profile"
            className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-2xl"
          />
        ) : (
          <div className="w-40 h-40 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center border-4 border-white shadow-2xl">
            <User className="w-20 h-20 text-gray-400 dark:text-gray-500" />
          </div>
        )}

        {/* Upload Button Overlay */}
        <div className="absolute bottom-0 right-0 translate-x-2 translate-y-2">
          <UploadButton
            endpoint="profilePictureUploader"
            onClientUploadComplete={handleUploadComplete}
            onUploadError={handleUploadError}
            content={{
              button({ ready, isUploading }) {
                return (
                  <Button
                    type="button"
                    size="icon"
                    className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 shadow-xl"
                    disabled={!ready || isUploading}
                  >
                    <Camera className="h-6 w-6 text-white" />
                    {isUploading && (
                      <span className="absolute inset-0 flex items-center justify-center text-xs">
                        ...
                      </span>
                    )}
                  </Button>
                );
              },
            }}
            appearance={{
              allowedContent: "hidden",
            }}
          />
        </div>
      </div>

      {avatarUrl && (
        <Button
          variant="outline"
          size="sm"
          onClick={handleRemove}
          disabled={isUploading}
          className="text-red-600 hover:text-red-700 hover:border-red-600"
        >
          <X className="w-4 h-4 mr-2" />
          Remove Picture
        </Button>
      )}

      {isUploading && (
        <p className="text-sm text-blue-600 font-medium animate-pulse">Uploading...</p>
      )}
    </div>
  );
}
