import React, { useState } from 'react';
import type { ImageFile } from './types';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { EditControls } from './components/EditControls';
import { ResultDisplay } from './components/ResultDisplay';
import { editImageWithGemini } from './services/geminiService';

const App: React.FC = () => {
  const [primaryImage, setPrimaryImage] = useState<ImageFile | null>(null);
  const [styleImage, setStyleImage] = useState<ImageFile | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handlePrimaryImageChange = (file: File | null) => {
    if (file) {
      setPrimaryImage({
        file,
        url: URL.createObjectURL(file),
      });
      setEditedImage(null);
      setError(null);
    } else {
      setPrimaryImage(null);
    }
  };

  const handleStyleImageChange = (file: File | null) => {
    if (file) {
      setStyleImage({
        file,
        url: URL.createObjectURL(file),
      });
      setEditedImage(null);
      setError(null);
    } else {
      setStyleImage(null);
    }
  };
  
  const handleGenerate = async () => {
    if (!primaryImage || !prompt.trim()) {
      return;
    }

    setIsLoading(true);
    setError(null);
    setEditedImage(null);

    try {
      const filesToProcess: File[] = [primaryImage.file];
      if (styleImage) {
          filesToProcess.push(styleImage.file);
      }
      const resultBase64 = await editImageWithGemini(filesToProcess, prompt);
      setEditedImage(resultBase64);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Column: Controls */}
          <div className="flex flex-col space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <ImageUploader
                  title="Primary Image"
                  subtitle="The main image to edit."
                  image={primaryImage}
                  onImageChange={handlePrimaryImageChange}
                />
                <ImageUploader
                  title="Reference Image"
                  subtitle="Optional: for style or elements."
                  image={styleImage}
                  onImageChange={handleStyleImageChange}
                />
            </div>
            <div className="flex-shrink-0">
               <EditControls 
                prompt={prompt}
                onPromptChange={setPrompt}
                onGenerate={handleGenerate}
                isLoading={isLoading}
                hasImage={!!primaryImage}
              />
            </div>
          </div>
          
          {/* Right Column: Result */}
          <div className="flex flex-col">
              <ResultDisplay 
                editedImage={editedImage}
                isLoading={isLoading}
                error={error}
              />
          </div>

        </div>
      </main>
      <footer className="text-center py-4 text-gray-500 text-sm">
        <p>Built with React, Tailwind CSS, and the Gemini API.</p>
      </footer>
    </div>
  );
};

export default App;