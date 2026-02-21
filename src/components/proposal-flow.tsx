"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heart, Stars, Sparkles, Music } from 'lucide-react';
import { generateCelebrationMessage } from '@/ai/flows/generate-celebration-message';
import { cn } from '@/lib/utils';

// Hello Kitty Bow Sticker SVG
const KittyBow = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={cn("w-12 h-12 fill-accent drop-shadow-md", className)}>
    <path d="M50 40c-10-15-40-15-40 5s20 25 40 10c20 15 40-5 40-10s-30-20-40-5z" />
    <circle cx="50" cy="40" r="8" className="fill-accent stroke-white stroke-2" />
  </svg>
);

const storySteps = [
  {
    text: "اكلج جمانة",
    type: "greeting",
    buttonText: "ها"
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

  const nextStep = () => {
    if (currentStep < storySteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowProposal(true);
    }
  };

  const handleAccept = async () => {
    setAccepted(true);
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
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center overflow-hidden" dir="rtl">
      {!accepted ? (
        <Card className="max-w-2xl w-full p-8 md:p-12 border-4 border-primary/30 bg-white/60 backdrop-blur-lg kitty-shadow rounded-[3rem] relative overflow-hidden">
          {/* Stickers */}
          <div className="absolute top-4 left-4 -rotate-12 animate-bounce">
            <KittyBow className="w-16 h-16" />
          </div>
          <div className="absolute top-4 right-4 rotate-12">
            <Heart className="text-primary fill-primary w-10 h-10 animate-pulse" />
          </div>
          <div className="absolute bottom-6 left-10 opacity-40">
            <Stars className="text-secondary w-12 h-12" />
          </div>

          <div className="space-y-10 min-h-[350px] flex flex-col justify-center relative z-10">
            {!showProposal ? (
              <div key={currentStep} className="animate-fade-in space-y-8">
                <p className={cn(
                  "text-4xl md:text-6xl font-headline text-accent font-bold leading-tight",
                  currentStep === 0 ? "text-primary text-5xl md:text-7xl" : ""
                )}>
                  {storySteps[currentStep].text}
                </p>
                <Button 
                  onClick={nextStep}
                  className="rounded-full px-12 py-8 bg-primary hover:bg-primary/90 text-white text-2xl shadow-lg transition-transform hover:scale-105 active:scale-95 font-body border-4 border-white"
                >
                  {storySteps[currentStep].buttonText}
                </Button>
              </div>
            ) : (
              <div className="animate-fade-in space-y-12">
                <h2 className="text-4xl md:text-7xl font-headline text-accent font-extrabold leading-tight">
                  جمانة، تقبلين تتزوجيني؟ 🎀
                </h2>
                <div className="flex flex-col items-center gap-8">
                  <Button 
                    onClick={handleAccept}
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-white font-bold text-4xl py-10 px-20 rounded-full shadow-2xl animate-pulse-soft border-8 border-white"
                  >
                    أي طبعاً! <Heart className="mr-3 fill-current w-10 h-10" />
                  </Button>
                  <div className="flex gap-4">
                     <KittyBow className="w-10 h-10" />
                     <p className="text-primary font-body italic text-xl">أحبج كومة!</p>
                     <KittyBow className="w-10 h-10" />
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5 pointer-events-none select-none text-9xl flex items-center justify-center flex-wrap gap-20 overflow-hidden">
             <span>🎀</span><span>🌸</span><span>🎀</span><span>🌸</span>
          </div>
        </Card>
      ) : (
        <div className="animate-fade-in max-w-4xl space-y-12 px-4 relative">
          <div className="flex justify-center gap-6 items-center">
            <KittyBow className="w-20 h-20 animate-bounce" />
            <Heart size={80} className="fill-primary text-primary animate-pulse drop-shadow-xl" />
            <KittyBow className="w-20 h-20 animate-bounce delay-200" />
          </div>
          
          <h1 className="text-6xl md:text-9xl font-headline text-primary font-black leading-tight drop-shadow-md">
            أحلى جمانة
          </h1>
          
          <Card className="p-8 md:p-16 border-8 border-white bg-white/80 backdrop-blur-2xl shadow-[0_20px_60px_rgba(255,182,193,0.5)] rounded-[4rem] relative">
            <div className="absolute -top-10 -right-10 rotate-12">
               <div className="bg-secondary p-4 rounded-full shadow-lg border-4 border-white">
                 <Music className="text-white w-8 h-8" />
               </div>
            </div>
            
            {loadingMsg ? (
              <div className="flex flex-col items-center gap-6 py-12">
                <div className="w-16 h-16 border-8 border-primary border-t-transparent rounded-full animate-spin" />
                <p className="font-body text-primary animate-pulse text-2xl font-bold">الحب يزهر وردياً...</p>
              </div>
            ) : (
              <div className="space-y-8 animate-fade-in">
                <p className="text-3xl md:text-4xl font-body text-foreground leading-relaxed font-medium italic">
                  "{aiMessage}"
                </p>
                <div className="h-2 w-48 bg-primary/20 mx-auto rounded-full" />
                <div className="flex justify-center items-center gap-4">
                  <span className="text-2xl font-headline text-accent font-bold">نونو & جمانة</span>
                  <KittyBow className="w-8 h-8" />
                  <span className="text-2xl font-headline text-accent font-bold">إلى الأبد</span>
                </div>
              </div>
            )}
          </Card>

          <Button 
            onClick={() => window.location.reload()}
            variant="ghost"
            className="text-primary hover:text-accent transition-colors font-body text-xl font-bold border-2 border-primary/20 rounded-full px-8"
          >
            شوفي مرة ثانية 🎀
          </Button>
        </div>
      )}
    </div>
  );
}