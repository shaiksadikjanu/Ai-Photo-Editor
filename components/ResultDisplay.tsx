
import React from 'react';
import { DownloadIcon, SparkleIcon, XCircleIcon } from './IconComponents';

interface ResultDisplayProps {
  editedImage: string | null;
  isLoading: boolean;
  error: string | null;
}

const SkeletonLoader: React.FC = () => (
    <div className="w-full h-full bg-gray-800/50 rounded-lg p-4 border-2 border-dashed border-gray-600 animate-pulse">
        <div className="w-full h-full bg-gray-700 rounded-md"></div>
    </div>
);

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ editedImage, isLoading, error }) => {
  if (isLoading) {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gray-800/50 rounded-lg p-4 border-2 border-dashed border-gray-600">
             <div className="flex flex-col items-center gap-4">
                <div className="relative">
                    <SparkleIcon className="h-16 w-16 text-blue-400" />
                    <SparkleIcon className="h-4 w-4 text-purple-400 absolute top-0 right-0 animate-ping" />
                </div>
                <p className="text-white font-semibold">AI is creating magic...</p>
                <p className="text-gray-400 text-sm">This may take a moment.</p>
            </div>
        </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-red-900/20 text-red-300 rounded-lg p-4 border-2 border-dashed border-red-500/50">
        <XCircleIcon />
        <h3 className="mt-2 font-semibold">Generation Failed</h3>
        <p className="text-sm text-center">{error}</p>
      </div>
    );
  }

  if (editedImage) {
    const imageUrl = `data:image/png;base64,${editedImage}`;
    return (
      <div className="w-full h-full bg-gray-800/50 rounded-lg p-4 flex flex-col items-center justify-center border-2 border-dashed border-gray-600 space-y-4">
        <img src={imageUrl} alt="Edited result" className="w-full h-auto max-h-[420px] object-contain rounded-md" />
        <a
          href={imageUrl}
          download="edited-image.png"
          className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 rounded-md font-semibold text-white bg-green-600 hover:bg-green-700 transition-colors duration-300"
        >
          <DownloadIcon />
          Download Image
        </a>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gray-800/50 rounded-lg p-4 border-2 border-dashed border-gray-600">
      <SparkleIcon className="h-10 w-10 text-gray-500" />
      <h3 className="mt-2 text-white font-semibold">Your edited image will appear here</h3>
      <p className="text-gray-400 text-sm">Upload an image and describe your edit to get started.</p>
    </div>
  );
};
