"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heart, Music, Play, Pause, RefreshCcw, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const storySteps = [
  {
    text: "اكلج جمانة 🎀",
    type: "greeting",
    buttonText: "ها"
  },
  {
    text: "وجعاا تدرين اني احبج لولا؟ 🥰",
    type: "question",
    buttonText: "اي ادري"
  },
  {
    text: "من أول يوم شفتج بي، صار عالمي وردي وأحلى بهواية.. أنتِ مو بس حبيبتي، أنتِ عيوني اللي أشوف بيها الدنيا 🌹",
    type: "story",
    buttonText: "وبعد؟ ✨"
  },
  {
    text: "كل ضحكة وكل لحظة سوا، خلتني أحس إني أسعد نونو بالدنيا.. ضحكتج هي اللي تنور أيامي المظلمة 🌟",
    type: "story",
    buttonText: "كمل... ❤️"
  },
  {
    text: "أنتِ صديقتي وأغلى ناسي، وتوأم روحي، والي أريد أقضي عمري كله وياها.. ما أتخيل يومي بدونج يا أحلى جمانة بالكون 🎀",
    type: "story",
    buttonText: "متابعة 🥰"
  },
  {
    text: "أريد نبني حياة كلها حب وجمال، مثل قلبج الطيب والدافئ.. أنتِ قطعة من الجنة نزلت على الأرض 🕊️",
    type: "story",
    buttonText: "فدوة... 😍"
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
      }, 1200);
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
        <Card className="max-w-3xl w-full p-8 md:p-12 glass-card rounded-[3rem] relative overflow-hidden z-20">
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

          <div className="space-y-6 min-h-[350px] flex flex-col justify-center relative z-10">
            {!showProposal ? (
              <div key={currentStep} className="animate-fade-in space-y-8">
                <p className={cn(
                  "text-xl md:text-2xl font-body font-bold leading-relaxed drop-shadow-sm text-accent",
                  currentStep === 0 && "text-primary-foreground text-3xl md:text-4xl"
                )}>
                  {storySteps[currentStep].text}
                </p>
                <Button 
                  onClick={nextStep}
                  className="rounded-full px-6 py-4 bg-primary hover:bg-primary/80 text-primary-foreground text-lg shadow-xl transition-all hover:scale-105 active:scale-95 border-2 border-white font-bold"
                >
                  {storySteps[currentStep].buttonText}
                </Button>
              </div>
            ) : (
              <div className="animate-fade-in space-y-8">
                <h2 className="text-3xl md:text-5xl font-headline text-accent font-black leading-tight drop-shadow-lg">
                  جمانة، تقبلين تتزوجيني؟ 🎀💍
                </h2>
                <div className="flex flex-col items-center gap-6">
                  <Button 
                    onClick={handleAccept}
                    className="bg-accent hover:bg-accent/90 text-white font-bold text-xl py-4 px-10 rounded-full shadow-2xl animate-pulse-soft border-4 border-white/50"
                  >
                    أي طبعاً! <Heart className="mr-2 fill-current w-6 h-6" />
                  </Button>
                  <p className="text-primary-foreground font-body italic text-base drop-shadow-md">أحبج كومة يا روح نونو! ❤️</p>
                </div>
              </div>
            )}
          </div>
        </Card>
      ) : (
        <div className="animate-fade-in max-w-4xl w-full space-y-8 px-4 relative z-20">
          <div className="flex justify-center gap-6 items-center mb-4">
             <Heart size={80} className="fill-accent text-accent animate-pulse drop-shadow-[0_0_30px_rgba(255,0,0,0.9)]" />
             <Sparkles className="text-gold w-12 h-12 animate-spin-slow" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-headline text-white font-black leading-tight drop-shadow-[0_5px_15px_rgba(0,0,0,0.7)]">
            أحلى وأغلى جمانة بالدنيا 🌹
          </h1>

          {/* Redesigned Valentine Envelope */}
          <div className="envelope-container mt-12">
            <div className={cn("envelope", envelopeOpen && "open")}>
              <div className="envelope-flap"></div>
              <div className="envelope-pocket"></div>
              <div className="letter text-right shadow-2xl border-t-8 border-accent">
                <div className="relative p-2">
                  <span className="absolute -top-4 -right-4 text-4xl">🌷</span>
                  <p className="text-base md:text-lg font-body text-gray-800 leading-relaxed font-bold italic">
                    {finalMessage}
                  </p>
                  <div className="h-0.5 w-24 bg-accent/20 mx-auto my-6" />
                  <div className="flex justify-center items-center gap-4">
                    <span className="text-lg font-headline text-accent font-black">نونو & جمانة</span>
                    <Heart className="fill-accent text-accent w-5 h-5" />
                    <span className="text-lg font-headline text-accent font-black">قصتنا للأبد</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Music Player UI */}
          <div className="mt-12 mx-auto max-w-sm">
             <div className="bg-white/95 p-4 rounded-[2rem] shadow-2xl border-4 border-accent flex items-center justify-between gap-4 animate-float backdrop-blur-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-white shadow-inner">
                    <Music className="w-6 h-6" />
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">تسمعين الآن 🎵</p>
                    <p className="text-sm font-black text-accent truncate max-w-[120px]">قلب على الورقة</p>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="rounded-full text-accent hover:bg-accent/10 w-12 h-12"
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                </Button>
             </div>
          </div>

          {/* Fixed Music Implementation */}
          {isPlaying && (
            <div className="hidden">
              <iframe 
                width="0" 
                height="0" 
                src="https://www.youtube.com/embed/-q1qOfIKyRg?autoplay=1&start=186&controls=0&showinfo=0&rel=0&enablejsapi=1" 
                title="YouTube music" 
                allow="autoplay; encrypted-media"
              />
            </div>
          )}

          <div className="pt-10">
            <Button 
              onClick={() => window.location.reload()}
              variant="ghost"
              className="text-white hover:text-accent transition-all font-body text-base font-bold border-2 border-white/40 rounded-full px-8 py-3 hover:bg-white/10"
            >
              <RefreshCcw className="ml-2 w-4 h-4" /> شوفي قصتنا مرة ثانية 🎀
            </Button>
          </div>
        </div>
      )}

      {/* Scattered Flowers and Bows */}
      <div className="fixed inset-0 pointer-events-none opacity-25 z-0">
        <div className="absolute top-[15%] left-[10%] text-6xl animate-float">🌹</div>
        <div className="absolute top-[25%] right-[15%] text-5xl animate-float delay-700">🎀</div>
        <div className="absolute bottom-[20%] left-[20%] text-7xl animate-float delay-1000">💐</div>
        <div className="absolute bottom-[35%] right-[10%] text-6xl animate-float delay-300">🎀</div>
        <div className="absolute top-[50%] left-[5%] text-4xl animate-float delay-500">⭐</div>
      </div>
    </div>
  );
}
