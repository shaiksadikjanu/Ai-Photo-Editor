import React from 'react';
import { SparkleIcon, LoadingSpinner } from './IconComponents';

interface EditControlsProps {
  prompt: string;
  onPromptChange: (prompt: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
  hasImage: boolean;
}

export const EditControls: React.FC<EditControlsProps> = ({ prompt, onPromptChange, onGenerate, isLoading, hasImage }) => {
  const isButtonDisabled = isLoading || !hasImage || !prompt.trim();

  return (
    <div className="w-full space-y-4">
        <h2 className="text-lg font-semibold text-white">Describe your edit</h2>
      <textarea
        value={prompt}
        onChange={(e) => onPromptChange(e.target.value)}
        placeholder="e.g., 'Apply the artistic style of the second image' or 'Place the person into the background of the second image'"
        className="w-full h-32 p-3 bg-gray-800 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 resize-none"
        disabled={isLoading}
      />
      <button
        onClick={onGenerate}
        disabled={isButtonDisabled}
        className="w-full flex items-center justify-center p-3 rounded-md font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-300"
      >
        {isLoading ? (
          <>
            <LoadingSpinner />
            <span className="ml-2">Generating...</span>
          </>
        ) : (
          <>
            <SparkleIcon />
            <span>Generate</span>
          </>
        )}
      </button>
    </div>
  );
};