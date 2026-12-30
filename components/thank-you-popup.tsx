"use client";

import { CheckCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

interface ThankYouPopupProps {
  open: boolean;
  message: string;
  onClose: () => void;
}

export default function ThankYouPopup({
  open,
  message,
  onClose,
}: ThankYouPopupProps) {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-sm text-center">
        <CheckCircle className="mx-auto h-14 w-14 text-green-500" />
        <DialogTitle className="text-2xl text-[#00418d]">Thank You!</DialogTitle>
        <DialogDescription className="text-base text-gray-600">
          {message}
        </DialogDescription>
        <button
          type="button"
          onClick={onClose}
          className="mx-auto rounded-md bg-[#00418d] px-10 py-2 font-medium text-white hover:bg-[#042578]"
        >
          Close
        </button>
      </DialogContent>
    </Dialog>
  );
}
