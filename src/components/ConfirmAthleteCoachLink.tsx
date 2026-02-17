import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface ConfirmAthleteCoachLinkProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  coachName: string;
  onConfirm: () => void;
  isLoading?: boolean;
}

export function ConfirmAthleteCoachLink({
  open,
  onOpenChange,
  coachName,
  onConfirm,
  isLoading = false,
}: ConfirmAthleteCoachLinkProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Link to Coach</AlertDialogTitle>
          <AlertDialogDescription>
            You are about to link your athlete account to{' '}
            <strong className="font-semibold text-foreground">{coachName}</strong>.
            <br />
            <br />
            This will allow them to view your performance data and analyses.
            Do you want to continue?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isLoading}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} disabled={isLoading}>
            {isLoading ? 'Linking...' : 'Confirm Link'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
