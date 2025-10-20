import React from 'react';
import type { ImageFile } from '../types';
import { UploadIcon } from './IconComponents';

interface ImageUploaderProps {
  image: ImageFile | null;
  onImageChange: (file: File | null) => void;
  title: string;
  subtitle?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ image, onImageChange, title, subtitle }) => {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageChange(file);
    }
     // Reset the input value to allow re-uploading the same file
    event.target.value = '';
  };
  
  const handleRemoveImage = () => {
    onImageChange(null);
  };

  return (
    <div className="flex flex-col gap-3 h-full">
      <div>
        <h3 className="text-md font-semibold text-white">{title}</h3>
        {subtitle && <p className="text-sm text-gray-400">{subtitle}</p>}
      </div>
      <div className="w-full grow bg-gray-800/50 rounded-lg p-4 flex flex-col items-center justify-center border-2 border-dashed border-gray-600 min-h-[200px]">
        {image ? (
          <div className="relative group w-full">
            <img
              src={image.url}
              alt="Uploaded content"
              className="w-full h-auto max-h-96 object-contain rounded-md"
            />
            <button
              onClick={handleRemoveImage}
              className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-red-500"
              aria-label="Remove image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        ) : (
          <label htmlFor={`file-upload-${title.replace(/\s/g, '')}`} className="cursor-pointer text-center p-8 space-y-2">
            <UploadIcon />
            <h3 className="text-white font-semibold">Upload an image</h3>
            <p className="text-gray-400 text-sm">PNG, JPG, WEBP up to 10MB</p>
            <input
              id={`file-upload-${title.replace(/\s/g, '')}`}
              name="file-upload"
              type="file"
              className="sr-only"
              accept="image/png, image/jpeg, image/webp"
              onChange={handleFileChange}
            />
          </label>
        )}
      </div>
    </div>
  );
};