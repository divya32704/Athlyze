import { AclChatbot } from "./AclChatbot";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "./ui/sheet";

interface AthlyzeAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AthlyzeAssistant({ isOpen, onClose }: AthlyzeAssistantProps) {
  return (
    <Sheet
      open={isOpen}
      onOpenChange={(open: boolean) => {
        if (!open) onClose();
      }}
    >
      <SheetContent side="right" className="w-full sm:w-[480px]">
        <SheetHeader>
          <SheetTitle>Athlyze Assistant</SheetTitle>
          <SheetDescription>
            Ask questions about exercises, recovery, and training plans.
          </SheetDescription>
        </SheetHeader>
        <div className="h-full">
          <AclChatbot role="athlete" />
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default AthlyzeAssistant;
