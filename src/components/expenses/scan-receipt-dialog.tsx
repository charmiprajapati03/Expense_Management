"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { extractExpenseData, type ExtractExpenseDataOutput } from "@/ai/flows/extract-expense-data-from-receipt";

interface ScanReceiptDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onScanComplete: (data: ExtractExpenseDataOutput) => void;
}

export function ScanReceiptDialog({ isOpen, onOpenChange, onScanComplete }: ScanReceiptDialogProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleScan = async () => {
    if (!selectedFile) {
        toast({
            variant: "destructive",
            title: "No file selected",
            description: "Please choose a receipt image to scan.",
        });
        return;
    }

    setIsScanning(true);
    toast({ title: "Scanning receipt...", description: "The AI is extracting details from your receipt." });

    try {
        const reader = new FileReader();
        reader.readAsDataURL(selectedFile);
        reader.onload = async () => {
            const base64Data = reader.result as string;
            const result = await extractExpenseData({ receiptDataUri: base64Data });
            onScanComplete(result);
            onOpenChange(false); // Close dialog on success
        };
        reader.onerror = () => {
             toast({
                variant: "destructive",
                title: "File Read Error",
                description: "Could not read the selected file.",
            });
        }
    } catch (error) {
        console.error("OCR Error:", error);
        toast({
            variant: "destructive",
            title: "Scan Failed",
            description: "The AI could not read the receipt. Please enter details manually.",
        });
    } finally {
        setIsScanning(false);
        setSelectedFile(null);
    }
  };
  
  const handleClose = (open: boolean) => {
    if (!open) {
      setSelectedFile(null);
    }
    onOpenChange(open);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Scan Receipt</DialogTitle>
          <DialogDescription>Upload an image of your receipt to automatically fill in expense details.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Input id="receipt-upload" type="file" accept="image/*" onChange={handleFileChange} disabled={isScanning} />
            </div>
            {selectedFile && <p className="text-sm text-muted-foreground">Selected: {selectedFile.name}</p>}
        </div>
        <div className="flex justify-end">
            <Button onClick={handleScan} disabled={isScanning || !selectedFile}>
                {isScanning ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
                {isScanning ? "Scanning..." : "Scan & Upload"}
            </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
