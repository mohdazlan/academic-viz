import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useData } from '@/contexts/DataContext';
import { StudentData } from '@/utils/csvParser';
import Papa from 'papaparse';
import { toast } from 'sonner';

export const UploadCSVModal = () => {
  const { data, setData } = useData();
  const [open, setOpen] = useState(false);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const uploadedHeaders = results.meta.fields;
          const expectedHeaders = Object.keys(data[0]);

          if (JSON.stringify(uploadedHeaders) === JSON.stringify(expectedHeaders)) {
            const newStudentData = results.data as StudentData[];
            setData(newStudentData);
            toast.success('CSV file uploaded successfully!');
            setOpen(false);
          } else {
            toast.error('CSV headers do not match the required structure.');
          }
        },
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="w-full">
          Upload CSV
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Upload CSV</DialogTitle>
          <DialogDescription>
            The CSV file must have the following columns in this exact order:
          </DialogDescription>
        </DialogHeader>
        <div className="text-sm text-muted-foreground">
          <pre>{Object.keys(data[0] || {}).join(', ')}</pre>
        </div>
        <div className="mt-4">
          <input type="file" accept=".csv" onChange={handleFileUpload} />
        </div>
      </DialogContent>
    </Dialog>
  );
};
