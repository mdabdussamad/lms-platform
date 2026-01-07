// components/admin/bulk-actions.tsx
"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  CheckSquare, Square, Download, Trash2, 
  UserCheck, UserX, Mail, Edit3 
} from "lucide-react";
import { toast } from "sonner";

interface BulkActionsProps {
  type: "users" | "courses";
  selectedIds: string[];
  onClearSelection: () => void;
  onRefresh: () => void;
}

export default function BulkActions({ 
  type, 
  selectedIds, 
  onClearSelection,
  onRefresh 
}: BulkActionsProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleBulkAction = async (action: string) => {
    if (selectedIds.length === 0) {
      toast.error("No items selected");
      return;
    }

    setIsProcessing(true);

    try {
      let endpoint = "";
      let body = { ids: selectedIds };

      switch (action) {
        case "delete":
          endpoint = `/api/admin/${type}/bulk-delete`;
          break;
        case "activate":
          endpoint = `/api/admin/${type}/bulk-activate`;
          break;
        case "deactivate":
          endpoint = `/api/admin/${type}/bulk-deactivate`;
          break;
        case "export":
          // Export functionality
          exportToCSV(selectedIds);
          return;
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        toast.success(`Bulk ${action} completed`);
        onClearSelection();
        onRefresh();
      } else {
        throw new Error("Bulk operation failed");
      }
    } catch (error) {
      toast.error("Bulk operation failed");
    } finally {
      setIsProcessing(false);
    }
  };

  const exportToCSV = (ids: string[]) => {
    // CSV export implementation
    toast.info("Export feature coming soon");
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <CheckSquare className="h-4 w-4" />
        <span>{selectedIds.length} selected</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearSelection}
          className="h-6 px-2"
        >
          Clear
        </Button>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="outline" 
            disabled={selectedIds.length === 0 || isProcessing}
          >
            Bulk Actions
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          
          {type === "users" && (
            <>
              <DropdownMenuItem onClick={() => handleBulkAction("activate")}>
                <UserCheck className="mr-2 h-4 w-4" />
                Activate Users
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleBulkAction("deactivate")}>
                <UserX className="mr-2 h-4 w-4" />
                Deactivate Users
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleBulkAction("send-email")}>
                <Mail className="mr-2 h-4 w-4" />
                Send Email
              </DropdownMenuItem>
            </>
          )}

          {type === "courses" && (
            <>
              <DropdownMenuItem onClick={() => handleBulkAction("publish")}>
                <Edit3 className="mr-2 h-4 w-4" />
                Publish Courses
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleBulkAction("unpublish")}>
                <Edit3 className="mr-2 h-4 w-4" />
                Unpublish Courses
              </DropdownMenuItem>
            </>
          )}

          <DropdownMenuSeparator />
          
          <DropdownMenuItem 
            onClick={() => handleBulkAction("export")}
            className="text-blue-600"
          >
            <Download className="mr-2 h-4 w-4" />
            Export to CSV
          </DropdownMenuItem>
          
          <DropdownMenuSeparator />
          
          <DropdownMenuItem 
            onClick={() => handleBulkAction("delete")}
            className="text-red-600"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete Selected
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}