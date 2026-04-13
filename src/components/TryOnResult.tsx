
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Download, Share2, RefreshCcw } from 'lucide-react';

interface TryOnResultProps {
  resultImageUrl: string;
  onReset: () => void;
}

export function TryOnResult({ resultImageUrl, onReset }: TryOnResultProps) {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = resultImageUrl;
    link.download = 'my-style-sim-look.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My StyleSim Look',
          text: 'Check out this outfit I tried on virtually with StyleSim!',
          url: window.location.href,
        });
      } catch (err) {
        console.error('Share failed:', err);
      }
    } else {
      alert('Sharing is not supported on this browser. Try downloading the image!');
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 animate-in fade-in zoom-in duration-500">
      <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl ring-8 ring-white">
        <Image 
          src={resultImageUrl} 
          alt="Virtual Try-On Result" 
          fill 
          className="object-cover"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
        <Button 
          size="lg" 
          className="flex-1 rounded-full h-14 text-lg bg-primary hover:bg-primary/90"
          onClick={handleDownload}
        >
          <Download className="mr-2 h-5 w-5" />
          Save to Device
        </Button>
        <Button 
          size="lg" 
          variant="outline"
          className="flex-1 rounded-full h-14 text-lg border-2"
          onClick={handleShare}
        >
          <Share2 className="mr-2 h-5 w-5" />
          Share Look
        </Button>
      </div>

      <Button 
        variant="ghost" 
        className="text-primary hover:text-primary/80"
        onClick={onReset}
      >
        <RefreshCcw className="mr-2 h-4 w-4" />
        Try something else
      </Button>
    </div>
  );
}
