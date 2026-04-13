
'use client';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface WardrobeProps {
  selectedId?: string | null;
  onSelect: (itemId: string, itemDataUri: string) => void;
}

export function Wardrobe({ selectedId, onSelect }: WardrobeProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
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
