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
    text: "تدرين أنتي أحلى شي صار بحياتي؟ مثل الشكر اللي يحلي كل أيامي المرة.. ربي لا يحرمني منج يا أغلى من الروح 🍭",
    type: "story",
    buttonText: "ولا منك... 💖"
  },
  {
    text: "أنتِ صديقتي وأغلى ناسي، وتوأم روحي، والي أريد أقضي عمري كله وياها.. ما أتخيل يومي بدونج يا أحلى جمانة بالكون 🎀",
    type: "story",
    buttonText: "متابعة 🥰"
  },
  {
    text: "أريد نكبر سوا، ونعجز سوا، ونضل نحب بعض مثل هسة وأكثر.. أنتِ أماني وسندي وضحكتي اللي ما أريد أفقدها 🏰",
    type: "story",
    buttonText: "وياك للأبد... 🕊️"
  },
  {
    text: "أريد نبني حياة كلها حب وجمال، مثل قلبج الطيب والدافئ.. أنتِ قطعة من الجنة نزلت على الأرض حتى تحليني 🕊️",
    type: "story",
    buttonText: "فدوة لقلبك... 😍"
  },
  {
    text: "كل كلمة حب قليلة بحقج، وكل وردة تذبل كدام جمالج.. أنتِ جمانتي اللي ماكو منها ثنين، والي انطت لحياتي معنى 💎",
    type: "story",
    buttonText: "يا بعد روحي... ❤️"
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
      }, 1500);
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
        <Card className="max-w-4xl w-full p-10 md:p-14 glass-card rounded-[3.5rem] relative overflow-hidden z-20 transition-all duration-500">
          {/* Kitty Toy Stickers */}
          <div className="absolute top-4 left-4 rotate-[-10deg] animate-float">
             {kittyToys[0]?.imageUrl && (
               <div className="relative w-20 h-20 rounded-full border-4 border-white shadow-xl overflow-hidden bg-white">
                 <Image 
                   src={kittyToys[0].imageUrl} 
                   alt="Kitty Sticker" 
                   width={80} 
                   height={80} 
                   className="object-cover"
                   data-ai-hint="hello kitty"
                 />
               </div>
             )}
          </div>

          <div className="space-y-6 min-h-[400px] flex flex-col justify-center relative z-10">
            {!showProposal ? (
              <div key={currentStep} className="animate-fade-in space-y-10">
                <p className={cn(
                  "text-xl md:text-2xl font-body font-bold leading-relaxed drop-shadow-sm text-accent transition-all duration-700",
                  currentStep === 0 && "text-primary-foreground text-3xl md:text-4xl scale-110"
                )}>
                  {storySteps[currentStep].text}
                </p>
                <Button 
                  onClick={nextStep}
                  className="rounded-full px-8 py-5 bg-primary hover:bg-primary/80 text-primary-foreground text-lg shadow-2xl transition-all hover:scale-110 active:scale-95 border-2 border-white font-bold"
                >
                  {storySteps[currentStep].buttonText}
                </Button>
              </div>
            ) : (
              <div className="animate-fade-in space-y-10">
                <h2 className="text-4xl md:text-6xl font-headline text-accent font-black leading-tight drop-shadow-lg">
                  جمانة، تقبلين تتزوجيني؟ 🎀💍
                </h2>
                <div className="flex flex-col items-center gap-8">
                  <Button 
                    onClick={handleAccept}
                    className="bg-accent hover:bg-accent/90 text-white font-bold text-lg py-4 px-8 rounded-full shadow-2xl animate-pulse-soft border-4 border-white/50 transition-all hover:scale-110"
                  >
                    أي طبعاً! <Heart className="mr-2 fill-current w-5 h-5" />
                  </Button>
                  <p className="text-primary-foreground font-body italic text-base drop-shadow-md">أحبج كومة يا روح نونو! ❤️</p>
                </div>
              </div>
            )}
          </div>
        </Card>
      ) : (
        <div className="animate-fade-in max-w-5xl w-full space-y-10 px-4 relative z-20">
          <div className="flex justify-center gap-8 items-center mb-6">
             <Heart size={100} className="fill-accent text-accent animate-pulse drop-shadow-[0_0_40px_rgba(255,0,0,1)]" />
             <Sparkles className="text-gold w-14 h-14 animate-spin-slow" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-headline text-white font-black leading-tight drop-shadow-[0_5px_20px_rgba(0,0,0,0.8)]">
            أحلى وأغلى جمانة بالدنيا 🌹
          </h1>

          {/* Improved Valentine Envelope */}
          <div className="envelope-container mt-16">
            <div className={cn("envelope", envelopeOpen && "open")}>
              <div className="envelope-flap"></div>
              <div className="envelope-pocket"></div>
              <div className="letter text-right shadow-2xl border-t-8 border-accent transition-all duration-1000">
                <div className="relative p-4">
                  <span className="absolute -top-6 -right-6 text-5xl">🌷</span>
                  <p className="text-sm md:text-base font-body text-gray-800 leading-relaxed font-bold italic">
                    {finalMessage}
                  </p>
                  <div className="h-0.5 w-32 bg-accent/20 mx-auto my-8" />
                  <div className="flex justify-center items-center gap-6">
                    <span className="text-base font-headline text-accent font-black">نونو & جمانة</span>
                    <Heart className="fill-accent text-accent w-6 h-6" />
                    <span className="text-base font-headline text-accent font-black">قصتنا للأبد</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hello Kitty Themed Music Player UI */}
          <div className="mt-16 mx-auto max-w-md">
             <div className="bg-white/95 p-5 rounded-[2.5rem] shadow-2xl border-4 border-accent flex items-center justify-between gap-6 animate-float backdrop-blur-xl">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center text-white shadow-inner animate-pulse">
                    <Music className="w-7 h-7" />
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">تسمعين الآن 🎵</p>
                    <p className="text-sm font-black text-accent truncate max-w-[150px]">قلب على الورقة</p>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="rounded-full text-accent hover:bg-accent/10 w-14 h-14"
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7" />}
                </Button>
             </div>
          </div>

          {/* Music Autoplay Fix - Using a direct iframe trigger */}
          {accepted && (
            <div className="hidden">
              <iframe 
                width="0" 
                height="0" 
                src={`https://www.youtube.com/embed/-q1qOfIKyRg?autoplay=1&start=186&controls=0&showinfo=0&rel=0&enablejsapi=1${!isPlaying ? '&mute=1' : ''}`} 
                title="YouTube music" 
                allow="autoplay; encrypted-media"
              />
            </div>
          )}

          <div className="pt-12">
            <Button 
              onClick={() => window.location.reload()}
              variant="ghost"
              className="text-white hover:text-accent transition-all font-body text-sm font-bold border-2 border-white/40 rounded-full px-10 py-4 hover:bg-white/10"
            >
              <RefreshCcw className="ml-2 w-5 h-5" /> شوفي قصتنا مرة ثانية 🎀
            </Button>
          </div>
        </div>
      )}

      {/* Scattered Flowers and Bows */}
      <div className="fixed inset-0 pointer-events-none opacity-30 z-0">
        <div className="absolute top-[10%] left-[5%] text-7xl animate-float">🌹</div>
        <div className="absolute top-[20%] right-[10%] text-6xl animate-float delay-700">🎀</div>
        <div className="absolute bottom-[15%] left-[15%] text-8xl animate-float delay-1000">💐</div>
        <div className="absolute bottom-[30%] right-[5%] text-7xl animate-float delay-300">🎀</div>
        <div className="absolute top-[45%] left-[2%] text-5xl animate-float delay-500">⭐</div>
        <div className="absolute bottom-[50%] right-[2%] text-5xl animate-float delay-200">🌷</div>
      </div>
    </div>
  );
}
