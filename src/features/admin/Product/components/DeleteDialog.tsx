"use client";

import React, { useState } from "react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../../../../components/ui/alert-dialog";
import { Button } from "../../../../components/ui/button";
import { Trash, X } from "lucide-react";
import { extractErrorMessages } from "../../../../utils/helpers/extractErrorMessage";
import toast from "react-hot-toast";

interface DeleteDialogProps {
  title?: string;
  description?: string;
  itemName?: string;
  onDelete: () => Promise<unknown> | unknown;
  children?: React.ReactNode;
}

export default function DeleteDialogAlert({
  title = "Are you sure?",
  description = "This action cannot be undone.",
  itemName,
  onDelete,
  children,
}: DeleteDialogProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    setError(null);
    try {
      setLoading(true);
      await onDelete();
      setOpen(false);
      toast.success("Product deleted successfully.")
    } catch (err: any) {
      setError(extractErrorMessages(err) ?? "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      {children ? (
        <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      ) : (
        <AlertDialogTrigger asChild>
          <Button
            variant="destructive"
            className="flex items-center h-10 w-10 rounded-full justify-center gap-2"
          >
            <Trash className="h-4 w-4" />
          </Button>
        </AlertDialogTrigger>
      )}

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center justify-between gap-4">
            <span>{title}</span>
            <button
              aria-label="Close"
              className="rounded-md p-1 hover:bg-muted"
              onClick={() => setOpen(false)}
            >
              <X className="h-4 w-4" />
            </button>
          </AlertDialogTitle>
          <AlertDialogDescription>
            {itemName ? (
              <>
                {description} <strong className="ml-1">"{itemName}"</strong>
              </>
            ) : (
              description
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {error ? (
          <div className="mt-4 text-sm text-destructive">{error}</div>
        ) : null}

        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button variant="outline" disabled={loading}>
              Cancel
            </Button>
          </AlertDialogCancel>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={loading}
            className="text-white hover:bg-red-500"
          >
            {loading ? "Deleting..." : "Delete"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
