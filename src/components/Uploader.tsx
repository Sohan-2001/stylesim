
'use client';

import { useState, useRef } from 'react';
import { Camera, Upload, CheckCircle2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface UploaderProps {
  onImageUpload: (dataUri: string) => void;
  currentImage?: string | null;
}

export function Uploader({ onImageUpload, currentImage }: UploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        onImageUpload(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const onDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const triggerUpload = () => {
    inputRef.current?.click();
  };

  if (currentImage) {
    return (
      <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-white border-2 border-primary/20">
        <Image 
          src={currentImage} 
          alt="Your photo" 
          fill 
          className="object-cover"
        />
        <div className="absolute top-4 right-4 flex gap-2">
           <Button 
            size="icon" 
            variant="destructive" 
            className="rounded-full h-10 w-10 shadow-lg"
            onClick={() => onImageUpload('')}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl flex items-center gap-3">
          <CheckCircle2 className="h-6 w-6 text-green-500" />
          <span className="text-sm font-medium text-primary">Photo ready! You look great.</span>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={cn(
        "relative w-full aspect-[4/5] rounded-2xl border-4 border-dashed transition-all flex flex-col items-center justify-center p-8 text-center cursor-pointer",
        dragActive ? "border-accent bg-accent/5" : "border-primary/20 bg-white hover:border-primary/40"
      )}
      onDragEnter={onDrag}
      onDragLeave={onDrag}
      onDragOver={onDrag}
      onDrop={onDrop}
      onClick={triggerUpload}
    >
      <input 
        ref={inputRef}
        type="file" 
        className="hidden" 
        accept="image/*" 
        onChange={onChange}
      />
      
      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
        <Camera className="h-10 w-10 text-primary" />
      </div>
      
      <h3 className="text-2xl font-bold text-primary mb-2 font-headline">Take or Upload a Photo</h3>
      <p className="text-muted-foreground mb-8 max-w-xs text-lg">
        Stand in good lighting and look straight at the camera.
      </p>
      
      <Button size="lg" className="rounded-full px-8 h-14 text-lg bg-primary hover:bg-primary/90">
        <Upload className="mr-2 h-5 w-5" />
        Choose Photo
      </Button>
      
      <div className="mt-8 grid grid-cols-2 gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <CheckCircle2 className="h-4 w-4 text-accent" />
          <span>Front facing</span>
        </div>
        <div className="flex items-center gap-1">
          <CheckCircle2 className="h-4 w-4 text-accent" />
          <span>Clear lighting</span>
        </div>
      </div>
    </div>
  );
}
