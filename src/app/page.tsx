
'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { Uploader } from '@/components/Uploader';
import { Wardrobe } from '@/components/Wardrobe';
import { TryOnResult } from '@/components/TryOnResult';
import { virtualTryOn } from '@/ai/flows/ai-virtual-try-on';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles, User, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Home() {
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<{ id: string; dataUri: string } | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleTryOn = async () => {
    if (!userPhoto || !selectedItem) return;

    setIsProcessing(true);
    try {
      const output = await virtualTryOn({
        userPhotoDataUri: userPhoto,
        clothingItemDataUri: selectedItem.dataUri,
        instruction: "Overlay this clothing item onto the person in the photo realistically. Maintain the person's pose and adapt to the lighting conditions for a natural look."
      });
      setResultImage(output.resultImageDataUri);
    } catch (error) {
      console.error("Virtual try-on failed:", error);
      alert("Oops! Something went wrong while trying on the clothes. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const resetAll = () => {
    setUserPhoto(null);
    setSelectedItem(null);
    setResultImage(null);
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen flex flex-col font-body bg-background selection:bg-accent/30">
      <Header />
      
      <main className="flex-1 container max-w-6xl mx-auto px-4 py-8 md:py-12">
        {!resultImage && !isProcessing && (
          <div className="space-y-12">
            <div className="text-center space-y-4 mb-12">
              <h1 className="text-4xl md:text-5xl font-extrabold text-primary tracking-tight font-headline">
                Your Virtual Fitting Room
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                See how clothes look on you without leaving your home. It&apos;s simple, fast, and fun!
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Step 1: Upload */}
              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold shadow-lg">
                    1
                  </div>
                  <h2 className="text-2xl font-bold text-primary font-headline flex items-center gap-2">
                    <User className="h-6 w-6" /> Your Photo
                  </h2>
                </div>
                <div className="step-shadow rounded-2xl">
                  <Uploader 
                    onImageUpload={(uri) => {
                      setUserPhoto(uri || null);
                      setResultImage(null);
                    }} 
                    currentImage={userPhoto} 
                  />
                </div>
              </section>

              {/* Step 2: Wardrobe */}
              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold shadow-lg">
                    2
                  </div>
                  <h2 className="text-2xl font-bold text-primary font-headline flex items-center gap-2">
                    <ShoppingBag className="h-6 w-6" /> Pick an Outfit
                  </h2>
                </div>
                <div className="bg-white p-6 rounded-2xl step-shadow">
                  <Wardrobe 
                    selectedId={selectedItem?.id}
                    onSelect={(id, uri) => setSelectedItem({ id, dataUri: uri })}
                  />
                  
                  <div className="mt-8">
                    <Button 
                      disabled={!userPhoto || !selectedItem}
                      className={cn(
                        "w-full h-16 rounded-full text-xl font-bold shadow-xl transition-all",
                        (!userPhoto || !selectedItem) ? "bg-muted text-muted-foreground" : "bg-accent hover:bg-accent/90 text-accent-foreground"
                      )}
                      onClick={handleTryOn}
                    >
                      <Sparkles className="mr-2 h-6 w-6" />
                      Show the Magic
                    </Button>
                    {(!userPhoto || !selectedItem) && (
                      <p className="text-center text-sm text-muted-foreground mt-4 italic">
                        {!userPhoto ? "First, upload your photo" : "Now, pick a clothing item above"}
                      </p>
                    )}
                  </div>
                </div>
              </section>
            </div>
          </div>
        )}

        {isProcessing && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 animate-in fade-in duration-500">
            <div className="relative">
              <div className="h-32 w-32 rounded-full border-4 border-primary/10 border-t-accent animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="h-12 w-12 text-accent animate-pulse" />
              </div>
            </div>
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold text-primary font-headline">Dressing you up...</h2>
              <p className="text-muted-foreground text-lg">Our AI is stitching your new look together.</p>
            </div>
            <div className="w-full max-w-xs bg-muted h-2 rounded-full overflow-hidden">
               <div className="bg-accent h-full w-2/3 animate-[loading_2s_ease-in-out_infinite]" style={{
                 animation: 'loading 2s ease-in-out infinite'
               }} />
               <style jsx>{`
                 @keyframes loading {
                   0% { transform: translateX(-100%); }
                   100% { transform: translateX(200%); }
                 }
               `}</style>
            </div>
          </div>
        )}

        {resultImage && !isProcessing && (
          <div className="space-y-8 max-w-2xl mx-auto">
             <div className="text-center space-y-4">
              <h1 className="text-4xl font-extrabold text-primary tracking-tight font-headline flex items-center justify-center gap-3">
                <Sparkles className="h-8 w-8 text-accent" />
                You look stunning!
              </h1>
              <p className="text-xl text-muted-foreground">
                Here is your virtual try-on result.
              </p>
            </div>
            <TryOnResult resultImageUrl={resultImage} onReset={resetAll} />
          </div>
        )}
      </main>

      <footer className="border-t py-8 bg-white/50 backdrop-blur-sm">
        <div className="container text-center text-muted-foreground text-sm">
          <p>© 2024 StyleSim. All rights reserved.</p>
          <p className="mt-1">Modern styling powered by AI.</p>
        </div>
      </footer>
    </div>
  );
}
