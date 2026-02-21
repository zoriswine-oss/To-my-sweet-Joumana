"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Music, Play, Pause, RefreshCcw } from 'lucide-react';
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
  const [isPlaying, setIsPlaying] = useState(false);

  const kittyToys = PlaceHolderImages.filter(img => img.id.startsWith('kitty-toy'));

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
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center overflow-x-hidden transition-all duration-1000 bg-animate" dir="rtl">
      
      {!accepted ? (
        <Card className="max-w-2xl w-full p-8 md:p-12 glass-card rounded-[3.5rem] relative overflow-hidden z-20 transition-all duration-500">
          <div className="absolute top-4 left-4 rotate-[-10deg] animate-float">
             {kittyToys[0]?.imageUrl && (
               <div className="relative w-16 h-16 rounded-full border-4 border-white shadow-xl overflow-hidden bg-white">
                 <Image 
                   src={kittyToys[0].imageUrl} 
                   alt="Kitty Sticker" 
                   width={64} 
                   height={64} 
                   className="object-cover"
                 />
               </div>
             )}
          </div>

          <div className="space-y-6 min-h-[300px] flex flex-col justify-center relative z-10">
            {!showProposal ? (
              <div key={currentStep} className="animate-fade-in space-y-8">
                <p className="text-base md:text-lg font-body font-bold leading-relaxed drop-shadow-sm text-accent transition-all duration-700">
                  {storySteps[currentStep].text}
                </p>
                <Button 
                  onClick={nextStep}
                  className="rounded-full px-6 py-4 bg-primary hover:bg-primary/80 text-primary-foreground text-sm shadow-2xl transition-all hover:scale-110 active:scale-95 border-2 border-white font-bold"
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
                    className="bg-accent hover:bg-accent/90 text-white font-bold text-sm py-2 px-4 rounded-full shadow-2xl animate-pulse-soft border-2 border-white transition-all hover:scale-110"
                  >
                    أي طبعاً! <Heart className="mr-2 fill-current w-4 h-4" />
                  </Button>
                  <p className="text-primary-foreground font-body italic text-sm drop-shadow-md">أحبج كومة يا روح نونو! ❤️</p>
                </div>
              </div>
            )}
          </div>
        </Card>
      ) : (
        <Card className="max-w-2xl w-full p-6 md:p-10 glass-card rounded-[3.5rem] relative z-20 animate-fade-in overflow-y-auto max-h-[90vh]">
          <div className="flex justify-center gap-4 items-center mb-6">
            <Heart size={40} className="fill-accent text-accent animate-pulse" />
            <h1 className="text-2xl md:text-4xl font-headline text-accent font-black">جمانة الأبدية 🌹💍</h1>
          </div>

          <div className="text-right space-y-6 text-sm md:text-base font-body font-bold text-[#3d0303] leading-loose italic">
            <p className="text-xl text-[#8b0000] border-b-2 border-[#8b0000]/20 pb-2 text-center">إلى جمانة، حبيبتي الأبدية... 💌</p>
            
            <p>كل نبضة قلبٍ تناديكِ وتتوق إلى مستقبلٍ يزهر بالحب والسعادة اللامتناهية بجانبكِ. أنتِ النور الذي أضاء دربي، والوعد الذي أعيشه كل يوم. أتخيل أيامنا القادمة معًا، مليئة بالضحكات الصادقة، المغامرات التي لا تُنسى، والأحلام التي نحققها سويًا تحت سماء حبنا الذي لا يعرف حدودًا. يا جمانة، أنتِ قصتي الأجمل، وحكايتي الأبدية. ✨💖</p>
            
            <p>جمانة، يا أغلى ما أملك في هذا الكون الواسع. لا توجد كلمات في قواميس الحب تصف ما أشعر به تجاهكِ. منذ اللحظة الأولى التي دخلتِ فيها حياتي، تحول كل شيء إلى ألوان زاهية وضحكات لا تنتهي. أنتِ لستِ مجرد حبيبة، أنتِ الأمان الذي كنت أبحث عنه، والسند الذي لا يميل أبداً. 🏰☕️</p>

            <div className="bg-accent/10 p-4 rounded-2xl border-r-4 border-accent space-y-4">
              <p className="text-accent text-base">لتلوميني لان اني اتحارش واغازلج هواي اني صقطة وانتي تشكين شك 😂😂</p>
              
              <div className="text-center py-4 text-base md:text-lg font-headline font-black text-accent leading-loose">
                <p>أغازلها وأسرف في هواها</p>
                <p>كأن الله لم يخلق سواها</p>
                <p>ولو عيني رأت وجها جميلاً</p>
                <p>فإني دونما وعي أراها</p>
              </div>
            </div>

            <p>أنتِ جمانتي الفريدة، اللؤلؤة التي تتلألأ في سمائي المظلمة. كل تفصيلة فيكِ هي معجزة بالنسبة لي، من لمعة عينيكِ إلى دفء يديكِ. يا بعد روحي، يا كل أهلي وناسي، ربي يحفظج لي طول العمر. 💎🧿</p>

            <div className="text-center py-4 space-y-2">
              <p className="text-xl font-headline text-accent font-black animate-bounce">احبج للموت 💋</p>
              <div className="flex items-center justify-center gap-3">
                <span className="text-lg font-headline text-accent font-black">نونو 💋</span>
                <Heart className="fill-accent text-accent w-6 h-6" />
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-4">
            <div className="bg-white/80 p-3 rounded-full shadow-lg flex items-center gap-4 backdrop-blur-md border-2 border-pink-200">
              <Music className="w-5 h-5 text-pink-500 animate-spin-slow" />
              <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-full text-pink-600"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
              </Button>
            </div>

            <Button 
              onClick={() => window.location.reload()}
              variant="ghost"
              className="text-accent text-xs font-bold border border-accent/20 rounded-full px-6 py-2 hover:bg-white/40"
            >
              <RefreshCcw className="ml-2 w-4 h-4" /> نعيد القصة؟ 🎀
            </Button>
          </div>

          {/* Music integration */}
          <div className="hidden">
            <iframe 
              width="0" 
              height="0" 
              src={`https://www.youtube.com/embed/-q1qOfIKyRg?autoplay=1&start=186&enablejsapi=1${!isPlaying ? '&mute=1' : ''}`} 
              allow="autoplay"
            />
          </div>
        </Card>
      )}

      {/* Valentine Decorations */}
      <div className="fixed inset-0 pointer-events-none opacity-40 z-0">
        <div className="absolute top-[10%] left-[10%] text-6xl animate-float">🌹</div>
        <div className="absolute top-[15%] right-[15%] text-7xl animate-float delay-500">🧸</div>
        <div className="absolute bottom-[20%] left-[15%] text-8xl animate-float delay-700">💍</div>
        <div className="absolute bottom-[15%] right-[10%] text-7xl animate-float delay-300">🌹</div>
      </div>
    </div>
  );
}
