import React from "react";
import { Button } from "@/components/ui/button";
import { FolderOpen } from "lucide-react";

export default function EmptyState({ message, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center text-gray-500">
      <FolderOpen className="h-12 w-12 mb-4 text-gray-400" />
      <p className="mb-4 text-lg">{message}</p>
      {actionLabel && (
        <Button onClick={onAction} className="bg-blue-600 hover:bg-blue-700 text-white">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
