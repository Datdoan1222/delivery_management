import { FileRejection } from 'react-dropzone';
import { toast } from 'sonner';

export function getImageDropzoneConfig(
  handleImageChange: (file: File) => void,
  maxSizeMB: number = 5,
) {
  return {
    onDrop: (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (file) {
        handleImageChange(file);
      }
    },
    accept: { 'image/*': ['.png', '.jpg', '.jpeg'] },
    maxFiles: 1,
    maxSize: maxSizeMB * 1024 * 1024,
    onDropRejected: (fileRejections: FileRejection[]) => {
      const rejection = fileRejections[0];
      const errorCode = rejection?.errors[0]?.code;

      if (errorCode === 'file-too-large') {
        toast.error(`Kích thước file không được vượt quá ${maxSizeMB}MB`);
      } else if (errorCode === 'file-invalid-type') {
        toast.error('Vui lòng chọn file hình ảnh hợp lệ');
      } else {
        toast.error('File không hợp lệ');
      }
    },
  };
}
