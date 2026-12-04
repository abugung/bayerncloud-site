import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';

export const FaqDialog = ({ imageUrl, imageDesc }) => {
  return (
    <Dialog>
      <DialogTrigger>
        <img
          src={imageUrl}
          alt='Leitfaden zu Statische Daten'
          className='mt-4 max-w-(--breakpoint-md) rounded-md object-cover'
        />
      </DialogTrigger>
      <DialogContent className='z-10001 max-w-(--breakpoint-lg)'>
        <DialogHeader>
          <DialogTitle></DialogTitle>
          <DialogDescription>{imageDesc}</DialogDescription>
        </DialogHeader>
        <img src={imageUrl} alt={imageDesc} className='max-w-full rounded-md' />
      </DialogContent>
    </Dialog>
  );
};
