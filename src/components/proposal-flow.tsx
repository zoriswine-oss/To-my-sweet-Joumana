"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heart, Music, Play, Pause, RefreshCcw } from 'lucide-react';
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
    text: "من أول يوم شفتج بي، صار عالمي وردي وأحلى بهواية.",
    type: "story",
    buttonText: "وبعد؟"
  },
  {
    text: "كل ضحكة وكل لحظة سوا، خلتني أحس إني أسعد نونو بالدنيا.",
    type: "story",
    buttonText: "كمل..."
  },
  {
    text: "أنتِ صديقتي وأغلى ناسي، وتوأم روحي، والي أريد أقضي عمري كله وياها.",
    type: "story",
    buttonText: "متابعة"
  },
  {
    text: "أريد نبني حياة كلها حب وجمال، مثل قلبج الطيب والدافئ.",
    type: "story",
    buttonText: "أوكي..."
  }
];

export function ProposalFlow() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showProposal, setShowProposal] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const kittyToys = PlaceHolderImages.filter(img => img.id.startsWith('kitty-toy'));
  const roses = PlaceHolderImages.filter(img => img.id.includes('rose'));
  const roseBg = roses.find(r => r.id === 'red-roses-bg')?.imageUrl;

  const finalMessage = "إلى جمانة، حبيبتي الأبدية، كل نبضة قلبٍ تناديكِ وتتوق إلى مستقبلٍ يزهر بالحب والسعادة اللامتناهية بجانبكِ. أنتِ النور الذي أضاء دربي، والوعد الذي أعيشه كل يوم. أتخيل أيامنا القادمة معًا، مليئة بالضحكات الصادقة، المغامرات التي لا تُنسى، والأحلام التي نحققها سويًا تحت سماء حبنا الذي لا يعرف حدودًا. يا جمانة، أنتِ قصتي الأجمل، وحكايتي الأبدية. أحبكِ، نونو.";

  useEffect(() => {
    if (accepted) {
      const timer = setTimeout(() => {
        setEnvelopeOpen(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [accepted]);

  const nextStep = () => {
    if (currentStep < storySteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowProposal(true);
    }
  };

  const handleAccept = () => {
    setAccepted(true);
    setIsPlaying(true);
  };

  return (
    <div className={cn(
      "flex flex-col items-center justify-center min-h-screen p-4 text-center overflow-x-hidden transition-all duration-1000",
      accepted ? "crimson-theme" : "bg-animate"
    )} dir="rtl">
      
      {/* Background Roses for Final Scene */}
      {accepted && roseBg && (
        <div className="fixed inset-0 opacity-40 pointer-events-none z-0">
          <Image 
            src={roseBg} 
            alt="Roses Background"
            fill
            className="object-cover"
          />
        </div>
      )}

      {!accepted ? (
        <Card className="max-w-3xl w-full p-6 md:p-10 glass-card rounded-[3rem] relative overflow-hidden z-20">
          {/* Kitty Toy Stickers */}
          <div className="absolute -top-4 -left-4 rotate-[-15deg] animate-float">
            <div className="relative w-20 h-20 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white">
               {kittyToys[0]?.imageUrl && (
                 <Image 
                   src={kittyToys[0].imageUrl} 
                   alt="Kitty Sticker" 
                   width={80} 
                   height={80} 
                   className="object-cover"
                   data-ai-hint="hello kitty"
                 />
               )}
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 rotate-[15deg] animate-float delay-1000">
            <div className="relative w-20 h-20 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white">
               {kittyToys[1]?.imageUrl && (
                 <Image 
                   src={kittyToys[1].imageUrl} 
                   alt="Kitty Sticker" 
                   width={80} 
                   height={80} 
                   className="object-cover"
                   data-ai-hint="kitty toy"
                 />
               )}
            </div>
          </div>

          <div className="space-y-6 min-h-[300px] flex flex-col justify-center relative z-10">
            {!showProposal ? (
              <div key={currentStep} className="animate-fade-in space-y-6">
                <p className={cn(
                  "text-2xl md:text-4xl font-headline font-bold leading-tight drop-shadow-sm",
                  currentStep === 0 ? "text-primary-foreground text-3xl md:text-5xl" : "text-accent"
                )}>
                  {storySteps[currentStep].text}
                </p>
                <Button 
                  onClick={nextStep}
                  className="rounded-full px-8 py-6 bg-primary hover:bg-primary/80 text-primary-foreground text-xl shadow-xl transition-all hover:scale-105 active:scale-95 border-2 border-white"
                >
                  {storySteps[currentStep].buttonText}
                </Button>
              </div>
            ) : (
              <div className="animate-fade-in space-y-8">
                <h2 className="text-3xl md:text-5xl font-headline text-accent font-extrabold leading-tight drop-shadow-lg">
                  جمانة، تقبلين تتزوجيني؟ 🎀
                </h2>
                <div className="flex flex-col items-center gap-6">
                  <Button 
                    onClick={handleAccept}
                    size="default"
                    className="bg-accent hover:bg-accent/90 text-white font-bold text-2xl py-6 px-12 rounded-full shadow-2xl animate-pulse-soft border-4 border-white/50"
                  >
                    أي طبعاً! <Heart className="mr-2 fill-current w-8 h-8" />
                  </Button>
                  <p className="text-primary-foreground font-body italic text-lg drop-shadow-md">أحبج كومة!</p>
                </div>
              </div>
            )}
          </div>
        </Card>
      ) : (
        <div className="animate-fade-in max-w-5xl w-full space-y-8 px-4 relative z-20">
          <div className="flex justify-center gap-6 items-center mb-4">
             <div className="relative w-24 h-24 rounded-full border-4 border-accent shadow-2xl animate-bounce overflow-hidden bg-white">
                {kittyToys[0]?.imageUrl && <Image src={kittyToys[0].imageUrl} alt="Kitty" width={96} height={96} />}
             </div>
             <Heart size={60} className="fill-accent text-accent animate-pulse drop-shadow-[0_0_20px_rgba(255,0,0,0.8)]" />
             <div className="relative w-24 h-24 rounded-full border-4 border-accent shadow-2xl animate-bounce delay-300 overflow-hidden bg-white">
                {kittyToys[1]?.imageUrl && <Image src={kittyToys[1].imageUrl} alt="Kitty" width={96} height={96} />}
             </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-headline text-white font-black leading-tight drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
            أحلى جمانة
          </h1>

          {/* Valentine Envelope */}
          <div className="envelope-container mt-8">
            <div className={cn("envelope", envelopeOpen && "open")}>
              <div className="letter text-right">
                <div className="relative">
                  <span className="absolute -top-6 -right-6 text-4xl">🌹</span>
                  <p className="text-lg md:text-xl font-body text-gray-800 leading-relaxed font-bold italic">
                    {finalMessage}
                  </p>
                  <div className="h-0.5 w-32 bg-accent/30 mx-auto my-6" />
                  <div className="flex justify-center items-center gap-4">
                    <span className="text-xl font-headline text-accent font-black">نونو & جمانة</span>
                    <Heart className="fill-accent text-accent w-6 h-6" />
                    <span className="text-xl font-headline text-accent font-black">إلى الأبد</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Music Player UI */}
          <div className="mt-8 mx-auto max-w-sm">
             <div className="bg-white/90 p-4 rounded-3xl shadow-2xl border-4 border-accent flex items-center justify-between gap-4 animate-float backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white">
                    <Music className="w-5 h-5" />
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-muted-foreground font-bold">يشتغل الآن</p>
                    <p className="text-xs font-black text-accent truncate max-w-[100px]">قلب على الورقة</p>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="rounded-full text-accent hover:bg-accent/10 w-10 h-10"
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                </Button>
             </div>
          </div>

          {/* YouTube Embed Fix */}
          {isPlaying && (
            <div className="hidden">
              <iframe 
                width="0" 
                height="0" 
                src="https://www.youtube.com/embed/-q1qOfIKyRg?autoplay=1&start=186&enablejsapi=1" 
                title="YouTube music" 
                allow="autoplay"
              />
            </div>
          )}

          <div className="pt-8">
            <Button 
              onClick={() => window.location.reload()}
              variant="ghost"
              className="text-white hover:text-accent transition-all font-body text-lg font-bold border-2 border-white/30 rounded-full px-8 py-4 hover:bg-white/10"
            >
              <RefreshCcw className="ml-2 w-5 h-5" /> شوفي مرة ثانية 🎀
            </Button>
          </div>
        </div>
      )}

      {/* Scattered Flowers and Bows */}
      <div className="fixed inset-0 pointer-events-none opacity-20 z-0">
        <div className="absolute top-[10%] left-[5%] text-6xl animate-float">🌹</div>
        <div className="absolute top-[20%] right-[10%] text-5xl animate-float delay-700">🎀</div>
        <div className="absolute bottom-[15%] left-[15%] text-7xl animate-float delay-1000">🌹</div>
        <div className="absolute bottom-[30%] right-[5%] text-6xl animate-float delay-300">🎀</div>
      </div>
    </div>
  );
}
