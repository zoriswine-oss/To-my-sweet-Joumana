
"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heart, Music, Play, Pause, RefreshCcw } from 'lucide-react';
import { generateCelebrationMessage } from '@/ai/flows/generate-celebration-message';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const storySteps = [
  {
    text: "اكلج جمانة",
    type: "greeting",
    buttonText: "ها"
  },
  {
    text: "وجعاا تدرين اني احبج لولا؟",
    type: "question",
    buttonText: "اي ادري"
  },
  {
    text: "منذ اللحظة الأولى التي التقينا فيها، صار عالمي وردي وأجمل بكثير.",
    type: "story",
    buttonText: "وبعد؟"
  },
  {
    text: "كل ضحكة وكل لحظة سوا، خلتني أحس إني أسعد نونو بالكون.",
    type: "story",
    buttonText: "كمل..."
  },
  {
    text: "أنتِ صديقتي المفضلة، وتوأم روحي، والي أريد أقضي كل عمري وياها.",
    type: "story",
    buttonText: "متابعة"
  },
  {
    text: "أريد نبني حياة كلها حب وجمال، مثل قلبج الطيب.",
    type: "story",
    buttonText: "أوكي..."
  }
];

export function ProposalFlow() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showProposal, setShowProposal] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState(false);
  const [aiMessage, setAiMessage] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);

  const kittyToys = PlaceHolderImages.filter(img => img.id.startsWith('kitty-toy'));
  const roses = PlaceHolderImages.filter(img => img.id.includes('rose'));
  const roseBg = roses.find(r => r.id === 'red-roses-bg')?.imageUrl;

  const nextStep = () => {
    if (currentStep < storySteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowProposal(true);
    }
  };

  const handleAccept = async () => {
    setAccepted(true);
    setIsPlaying(true);
    setLoadingMsg(true);
    try {
      const result = await generateCelebrationMessage({
        proposerName: "نونو",
        proposeeName: "جمانة"
      });
      setAiMessage(result.message);
    } catch (error) {
      setAiMessage("جمانة الغالية، مبروك علينا هذا الحب. رح نبني أحلى حياة سوا!");
    } finally {
      setLoadingMsg(false);
    }
  };

  return (
    <div className={cn(
      "flex flex-col items-center justify-center min-h-screen p-6 text-center overflow-hidden transition-all duration-1000",
      accepted ? "crimson-theme" : "bg-animate"
    )} dir="rtl">
      
      {/* Background Roses for Final Scene */}
      {accepted && roseBg && (
        <div className="absolute inset-0 opacity-40 pointer-events-none">
          <Image 
            src={roseBg} 
            alt="Roses Background"
            fill
            className="object-cover"
          />
        </div>
      )}

      {!accepted ? (
        <Card className="max-w-2xl w-full p-8 md:p-12 glass-card rounded-[4rem] relative overflow-hidden z-20">
          {/* Kitty Toy Stickers */}
          <div className="absolute -top-6 -left-6 rotate-[-15deg] animate-float">
            <div className="relative w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden">
               {kittyToys[0]?.imageUrl && (
                 <Image 
                   src={kittyToys[0].imageUrl} 
                   alt="Kitty Sticker" 
                   width={100} 
                   height={100} 
                   className="object-cover"
                   data-ai-hint="hello kitty"
                 />
               )}
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 rotate-[15deg] animate-float delay-1000">
            <div className="relative w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden">
               {kittyToys[1]?.imageUrl && (
                 <Image 
                   src={kittyToys[1].imageUrl} 
                   alt="Kitty Sticker" 
                   width={100} 
                   height={100} 
                   className="object-cover"
                   data-ai-hint="kitty toy"
                 />
               )}
            </div>
          </div>

          <div className="space-y-10 min-h-[350px] flex flex-col justify-center relative z-10">
            {!showProposal ? (
              <div key={currentStep} className="animate-fade-in space-y-8">
                <p className={cn(
                  "text-4xl md:text-6xl font-headline font-bold leading-tight drop-shadow-sm",
                  currentStep === 0 ? "text-primary-foreground text-5xl md:text-7xl" : "text-accent"
                )}>
                  {storySteps[currentStep].text}
                </p>
                <Button 
                  onClick={nextStep}
                  className="rounded-full px-12 py-8 bg-primary hover:bg-primary/80 text-primary-foreground text-2xl shadow-xl transition-all hover:scale-110 active:scale-95 font-body border-4 border-white"
                >
                  {storySteps[currentStep].buttonText}
                </Button>
              </div>
            ) : (
              <div className="animate-fade-in space-y-12">
                <h2 className="text-4xl md:text-7xl font-headline text-accent font-extrabold leading-tight drop-shadow-lg">
                  جمانة، تقبلين تتزوجيني؟ 🎀
                </h2>
                <div className="flex flex-col items-center gap-8">
                  <Button 
                    onClick={handleAccept}
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-white font-bold text-4xl py-12 px-24 rounded-full shadow-2xl animate-pulse-soft border-8 border-white/50"
                  >
                    أي طبعاً! <Heart className="mr-3 fill-current w-12 h-12" />
                  </Button>
                  <p className="text-primary-foreground font-body italic text-2xl drop-shadow-md">أحبج كومة!</p>
                </div>
              </div>
            )}
          </div>
        </Card>
      ) : (
        <div className="animate-fade-in max-w-4xl w-full space-y-12 px-4 relative z-20">
          <div className="flex justify-center gap-8 items-center mb-8">
             <div className="relative w-32 h-32 rounded-full border-8 border-accent shadow-2xl animate-bounce overflow-hidden">
                {kittyToys[0]?.imageUrl && <Image src={kittyToys[0].imageUrl} alt="Kitty" width={128} height={128} />}
             </div>
             <Heart size={100} className="fill-accent text-accent animate-pulse drop-shadow-[0_0_30px_rgba(255,0,0,0.8)]" />
             <div className="relative w-32 h-32 rounded-full border-8 border-accent shadow-2xl animate-bounce delay-300 overflow-hidden">
                {kittyToys[1]?.imageUrl && <Image src={kittyToys[1].imageUrl} alt="Kitty" width={128} height={128} />}
             </div>
          </div>
          
          <h1 className="text-7xl md:text-9xl font-headline text-white font-black leading-tight drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
            أحلى جمانة
          </h1>
          
          <Card className="p-8 md:p-16 border-8 border-white/20 bg-black/40 backdrop-blur-3xl shadow-[0_20px_80px_rgba(139,0,0,0.6)] rounded-[5rem] relative">
            {/* Music Player UI */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2">
               <div className="bg-white p-4 rounded-3xl shadow-2xl border-4 border-accent flex items-center gap-4 animate-float">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-white">
                    <Music className="w-6 h-6" />
                  </div>
                  <div className="text-left pr-4">
                    <p className="text-xs text-muted-foreground font-bold">Now Playing</p>
                    <p className="text-sm font-black text-accent truncate max-w-[120px]">حب الأبد</p>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="rounded-full text-accent hover:bg-accent/10"
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? <Pause /> : <Play />}
                  </Button>
               </div>
            </div>

            {/* Hidden Youtube Embed */}
            {isPlaying && (
              <iframe 
                width="0" 
                height="0" 
                src="https://www.youtube.com/embed/-q1qOfIKyRg?start=186&autoplay=1" 
                title="YouTube music" 
                allow="autoplay"
                className="hidden"
              />
            )}
            
            {loadingMsg ? (
              <div className="flex flex-col items-center gap-6 py-12">
                <div className="w-20 h-20 border-8 border-accent border-t-transparent rounded-full animate-spin" />
                <p className="font-body text-white animate-pulse text-3xl font-bold">الحب يزهر بجمال الورد...</p>
              </div>
            ) : (
              <div className="space-y-8 animate-fade-in">
                <div className="relative inline-block">
                  <span className="absolute -top-10 -right-10 text-6xl">🌹</span>
                  <p className="text-3xl md:text-5xl font-body text-white leading-relaxed font-medium italic drop-shadow-md">
                    "{aiMessage}"
                  </p>
                  <span className="absolute -bottom-10 -left-10 text-6xl">🌹</span>
                </div>
                
                <div className="h-1 w-64 bg-accent/40 mx-auto rounded-full mt-12" />
                
                <div className="flex justify-center items-center gap-6 pt-4">
                  <span className="text-3xl font-headline text-accent font-black">نونو & جمانة</span>
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg border-2 border-accent">
                    <Heart className="fill-accent text-accent w-8 h-8" />
                  </div>
                  <span className="text-3xl font-headline text-accent font-black">إلى الأبد</span>
                </div>
              </div>
            )}
          </Card>

          <Button 
            onClick={() => window.location.reload()}
            variant="ghost"
            className="text-white hover:text-accent transition-all font-body text-xl font-bold border-2 border-white/30 rounded-full px-10 py-6 hover:bg-white/10"
          >
            <RefreshCcw className="ml-2 w-6 h-6" /> شوفي مرة ثانية 🎀
          </Button>
        </div>
      )}

      {/* Scattered Roses and Bows */}
      <div className="fixed inset-0 pointer-events-none opacity-20 z-0">
        <div className="absolute top-[10%] left-[5%] text-8xl animate-float">🌹</div>
        <div className="absolute top-[20%] right-[10%] text-7xl animate-float delay-700">🎀</div>
        <div className="absolute bottom-[15%] left-[15%] text-9xl animate-float delay-1000">🌹</div>
        <div className="absolute bottom-[30%] right-[5%] text-8xl animate-float delay-300">🎀</div>
      </div>
    </div>
  );
}
