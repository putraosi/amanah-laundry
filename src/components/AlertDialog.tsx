import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface AlertDialogProps {
  open: boolean;
  title: string;
  description: string;
  onConfirm: () => void;
  onCancel: () => void;
  onNext?: () => void;
}

export const AlertDialog = ({
  open,
  title,
  description,
  onConfirm,
  onCancel,
  onNext,
}: AlertDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onCancel}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (onNext) {
                onNext?.();
              } else {
                onCancel();
              }
            }}
            className="flex-1"
          >
            Lanjutkan
          </Button>
          <Button
            type="button"
            onClick={onConfirm}
            className="flex-1 bg-primary hover:bg-primary/90"
          >
            Tambahkan Biaya Ongkir
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
