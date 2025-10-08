import UploadArea from '../UploadArea';

export default function UploadAreaExample() {
  const handleFileSelect = (file: File) => {
    console.log('File selected:', file.name);
  };

  return <UploadArea onFileSelect={handleFileSelect} />;
}
