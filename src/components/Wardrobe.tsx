
'use client';

import { useState, useRef } from 'react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Check, Upload, Plus } from 'lucide-react';

interface WardrobeProps {
  selectedId?: string | null;
  onSelect: (itemId: string, itemDataUri: string) => void;
}

export function Wardrobe({ selectedId, onSelect }: WardrobeProps) {
  const [customItem, setCustomItem] = useState<{ id: string; uri: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const uri = event.target?.result as string;
        const newItem = { id: 'custom-upload', uri };
        setCustomItem(newItem);
        onSelect(newItem.id, newItem.uri);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {/* Custom Upload Tile */}
      <div className="relative aspect-[3/4]">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
        <button
          onClick={customItem ? () => onSelect(customItem.id, customItem.uri) : handleUploadClick}
          className={cn(
            "group relative w-full h-full rounded-xl overflow-hidden border-4 border-dashed transition-all flex flex-col items-center justify-center gap-2",
            selectedId === 'custom-upload'
              ? "border-accent bg-accent/5 shadow-lg shadow-accent/20"
              : "border-primary/20 hover:border-primary/40 bg-gray-50/50"
          )}
        >
          {customItem ? (
            <>
              <Image
                src={customItem.uri}
                alt="Custom upload"
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
              {selectedId === 'custom-upload' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-accent text-white p-2 rounded-full shadow-lg">
                    <Check className="h-6 w-6" />
                  </div>
                </div>
              )}
              <div className="absolute top-2 right-2">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUploadClick();
                  }}
                  className="bg-white/90 p-1.5 rounded-full shadow-sm hover:bg-white text-primary"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                <Upload className="h-6 w-6" />
              </div>
              <span className="text-xs font-bold text-primary px-2">Upload Yours</span>
            </>
          )}
        </button>
      </div>

      {/* Predefined Items */}
      {PlaceHolderImages.map((item) => (
        <button
          key={item.id}
          onClick={() => onSelect(item.id, item.imageUrl)}
          className={cn(
            "group relative aspect-[3/4] rounded-xl overflow-hidden border-4 transition-all focus:outline-none focus:ring-4 focus:ring-accent/50",
            selectedId === item.id 
              ? "border-accent shadow-lg shadow-accent/20" 
              : "border-transparent hover:border-primary/20"
          )}
        >
          <Image 
            src={item.imageUrl} 
            alt={item.description}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            data-ai-hint={item.imageHint}
          />
          {selectedId === item.id && (
            <div className="absolute inset-0 bg-accent/20 flex items-center justify-center">
              <div className="bg-accent text-white p-2 rounded-full shadow-lg">
                <Check className="h-6 w-6" />
              </div>
            </div>
          )}
          <div className="absolute bottom-0 inset-x-0 p-2 bg-gradient-to-t from-black/60 to-transparent text-white text-left">
            <p className="text-xs font-medium truncate">{item.description}</p>
          </div>
        </button>
      ))}
    </div>
  );
}
