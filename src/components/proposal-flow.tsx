
"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heart, Stars, Sparkles } from 'lucide-react';
import { generateCelebrationMessage } from '@/ai/flows/generate-celebration-message';
import { cn } from '@/lib/utils';

const storySteps = [
  {
    text: "عزيزتي جمانة،",
    type: "greeting"
  },
  {
    text: "منذ اللحظة الأولى التي التقينا فيها، تغير عالمي بطرق لم أكن أتخيلها أبدًا.",
    type: "story"
  },
  {
    text: "كل ضحكة شاركناها، وكل تحدٍ واجهناه، لم يزد حبي لكِ إلا عمقاً.",
    type: "story"
  },
  {
    text: "أنتِ صديقتي المفضلة، وتوأم روحي، والإنسانة التي أريد أن أستيقظ بجانبها كل يوم.",
    type: "story"
  },
  {
    text: "أريد أن أبني عمراً من الذكريات معكِ، يداً بيد، وقلباً لقلب.",
    type: "story"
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
      setAiMessage("عزيزتي جمانة، أتطلع إلى مستقبلنا الجميل معاً. أنتِ تجعلينني أسعد إنسان في الوجود.");
    } finally {
      setLoadingMsg(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center" dir="rtl">
      {!accepted ? (
        <Card className="max-w-2xl w-full p-8 md:p-12 border-none bg-white/20 backdrop-blur-md shadow-[0_8px_32px_rgba(234,101,168,0.2)] rounded-[2rem] border-gold/30 border-2 overflow-hidden relative">
          <div className="absolute top-4 left-4 text-gold/40 animate-pulse">
            <Stars size={32} />
          </div>
          <div className="absolute bottom-4 right-4 text-gold/40 animate-pulse delay-700">
            <Heart size={32} />
          </div>

          <div className="space-y-8 min-h-[300px] flex flex-col justify-center">
            {!showProposal ? (
              <div key={currentStep} className="animate-fade-in space-y-6">
                <p className={cn(
                  "text-3xl md:text-5xl font-headline text-accent leading-tight",
                  storySteps[currentStep].type === "greeting" ? "mb-4" : ""
                )}>
                  {storySteps[currentStep].text}
                </p>
                <Button 
                  onClick={nextStep}
                  variant="outline"
                  className="rounded-full px-8 py-6 border-gold/50 text-accent hover:bg-gold/10 text-xl transition-all duration-300 font-body"
                >
                  متابعة...
                </Button>
              </div>
            ) : (
              <div className="animate-fade-in space-y-12">
                <h2 className="text-4xl md:text-6xl font-headline text-accent font-bold leading-tight">
                  جمانة، هل تقبلين الزواج بي؟
                </h2>
                <div className="flex flex-col items-center gap-6">
                  <Button 
                    onClick={handleAccept}
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-white font-bold text-3xl py-8 px-16 rounded-full shadow-lg shadow-primary/40 animate-pulse-soft border-4 border-white/20"
                  >
                    نعم! <Heart className="mr-2 fill-current" />
                  </Button>
                  <p className="text-accent/60 font-body italic text-lg">أحبكِ أكثر مما تصفه الكلمات.</p>
                </div>
              </div>
            )}
          </div>
        </Card>
      ) : (
        <div className="animate-fade-in max-w-3xl space-y-12 px-4">
          <div className="flex justify-center gap-4 text-gold drop-shadow-lg">
            <Sparkles size={48} className="animate-sparkle" />
            <Heart size={64} className="fill-primary text-primary animate-pulse" />
            <Sparkles size={48} className="animate-sparkle delay-500" />
          </div>
          
          <h1 className="text-5xl md:text-8xl font-headline text-accent font-extrabold leading-tight drop-shadow-sm">
            إزهار الأبد
          </h1>
          
          <Card className="p-8 md:p-12 border-none bg-white/40 backdrop-blur-xl shadow-2xl rounded-[3rem] border-gold border-2">
            {loadingMsg ? (
              <div className="flex flex-col items-center gap-4 py-8">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                <p className="font-body text-accent animate-pulse text-xl">مستقبلنا يزهر الآن...</p>
              </div>
            ) : (
              <div className="space-y-6 animate-fade-in">
                <p className="text-2xl md:text-3xl font-body text-foreground leading-relaxed italic">
                  "{aiMessage}"
                </p>
                <div className="h-px w-24 bg-gold mx-auto my-6" />
                <p className="text-xl font-headline text-accent uppercase tracking-widest">
                  نونو وجمانة • دائماً
                </p>
              </div>
            )}
          </Card>

          <Button 
            onClick={() => window.location.reload()}
            variant="ghost"
            className="text-accent hover:text-primary transition-colors font-body text-lg"
          >
            شاهد مرة أخرى
          </Button>
        </div>
      )}
    </div>
  );
}
