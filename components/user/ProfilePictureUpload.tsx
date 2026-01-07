"use client";

import { useState } from "react";
import { UploadButton } from "@/providers/UploadThingProvider";
import { User, Camera, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppDispatch } from "@/hooks/useAppSelector";
import { showSuccess, showError } from "@/features/ui/uiSlice";

interface ProfilePictureUploadProps {
  userId: string;
  existingUrl?: string;
  onUpdate?: (url: string) => void;
}

export function ProfilePictureUpload({
  userId,
  existingUrl,
  onUpdate,
}: ProfilePictureUploadProps) {
  const dispatch = useAppDispatch();
  const [avatarUrl, setAvatarUrl] = useState(existingUrl);
  const [isUploading, setIsUploading] = useState(false);

  const handleUploadComplete = async (res: any) => {
    setIsUploading(false);
    const url = res?.[0]?.url;
    if (url) {
      setAvatarUrl(url);
      
      // Update in database
      try {
        const response = await fetch("/api/users/profile/picture", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ avatarUrl: url }),
        });

        if (!response.ok) throw new Error("Failed to update profile picture");

        dispatch(showSuccess("Profile picture updated!"));
        onUpdate?.(url);
      } catch (error) {
        dispatch(showError("Failed to update profile picture"));
        console.error(error);
      }
    }
  };

  const handleUploadError = (error: Error) => {
    setIsUploading(false);
    dispatch(showError(error.message));
  };

  const handleUploadBegin = () => {
    setIsUploading(true);
  };

  const handleRemove = async () => {
    setAvatarUrl(undefined);
    // Remove from database
    try {
      await fetch("/api/users/profile/picture", {
        method: "DELETE",
      });
      dispatch(showSuccess("Profile picture removed"));
      onUpdate?.("");
    } catch (error) {
      dispatch(showError("Failed to remove profile picture"));
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative inline-block">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
          />
        ) : (
          <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center border-4 border-white shadow-lg">
            <User className="w-16 h-16 text-gray-400" />
          </div>
        )}
        
        {/* Upload Button Overlay */}
        <div className="absolute bottom-0 right-0">
          <UploadButton
            endpoint="profilePictureUploader"
            onClientUploadComplete={handleUploadComplete}
            onUploadError={handleUploadError}
            onUploadBegin={handleUploadBegin}
            appearance={{
              button: 
                "w-10 h-10 rounded-full bg-blue-500 hover:bg-blue-600 flex items-center justify-center relative",
              allowedContent: "hidden",
            }}
          >
            <Camera className="w-5 h-5 text-white" />
          </UploadButton>
        </div>
      </div>

      {avatarUrl && (
        <Button
          variant="outline"
          size="sm"
          onClick={handleRemove}
          disabled={isUploading}
        >
          <X className="w-4 h-4 mr-2" />
          Remove Picture
        </Button>
      )}

      {isUploading && (
        <p className="text-sm text-gray-500">Uploading...</p>
      )}
    </div>
  );
}