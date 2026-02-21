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
  const roseBg = PlaceHolderImages.find(r => r.id === 'red-roses-bg')?.imageUrl;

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

  const toggleEnvelope = () => {
    if (accepted) {
      setEnvelopeOpen(!envelopeOpen);
    }
  };

  return (
    <div className={cn(
      "flex flex-col items-center justify-center min-h-screen p-4 text-center overflow-x-hidden transition-all duration-1000",
      accepted ? "crimson-theme" : "bg-animate"
    )} dir="rtl">
      
      {/* Background Roses for Final Scene */}
      {accepted && roseBg && (
        <div className="fixed inset-0 opacity-30 pointer-events-none z-0">
          <Image 
            src={roseBg} 
            alt="Roses Background"
            fill
            className="object-cover"
          />
        </div>
      )}

      {!accepted ? (
        <Card className="max-w-2xl w-full p-8 md:p-12 glass-card rounded-[3.5rem] relative overflow-hidden z-20 transition-all duration-500">
          {/* Kitty Toy Sticker */}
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
                <p className={cn(
                  "text-lg md:text-xl font-body font-bold leading-relaxed drop-shadow-sm text-accent transition-all duration-700",
                  currentStep === 0 && "text-primary-foreground text-2xl md:text-3xl scale-105"
                )}>
                  {storySteps[currentStep].text}
                </p>
                <Button 
                  onClick={nextStep}
                  className="rounded-full px-6 py-4 bg-primary hover:bg-primary/80 text-primary-foreground text-base shadow-2xl transition-all hover:scale-110 active:scale-95 border-2 border-white font-bold"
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
                    className="bg-accent hover:bg-accent/90 text-white font-bold text-base py-3 px-6 rounded-full shadow-2xl animate-pulse-soft border-4 border-white/50 transition-all hover:scale-110"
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
        <div className="animate-fade-in max-w-4xl w-full space-y-8 px-4 relative z-20">
          <div className="flex justify-center gap-6 items-center mb-4">
             <div className="relative">
                <Heart size={100} className="fill-accent text-accent animate-pulse drop-shadow-[0_0_30px_rgba(255,0,0,1)]" />
                <span className="absolute -top-4 -right-4 text-5xl animate-bounce">💍</span>
             </div>
          </div>
          
          <h1 className="text-4xl md:text-7xl font-headline text-white font-black leading-tight drop-shadow-[0_5px_20px_rgba(0,0,0,0.8)]">
            جمانة الأبدية 🌹💍🧸
          </h1>

          <p className="text-white/80 font-body text-sm animate-pulse">اضغطي على مغلف كيتي لفتح الرسالة 💋</p>

          {/* Hello Kitty Envelope */}
          <div className="envelope-container mt-12" onClick={toggleEnvelope}>
            <div className={cn("envelope", envelopeOpen && "open")}>
              <div className="envelope-flap flex items-center justify-center">
                 {!envelopeOpen && <span className="text-4xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">💋</span>}
              </div>
              
              {/* Pink Bow */}
              <div className="kitty-bow">
                <svg width="100" height="60" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 30C50 30 30 5 10 15C-10 25 10 55 50 35C90 55 110 25 90 15C70 5 50 30 50 30Z" fill="#ff4d6d" stroke="white" strokeWidth="4"/>
                  <circle cx="50" cy="30" r="10" fill="#ff4d6d" stroke="white" strokeWidth="4"/>
                </svg>
              </div>

              <div className="envelope-pocket">
                 <div className="absolute top-1/4 left-10 text-2xl">💋</div>
                 <div className="absolute bottom-1/4 right-10 text-3xl">💋</div>
              </div>

              {/* Parchment Letter */}
              <div className="letter text-right shadow-2xl transition-all duration-1000 bg-[#f5e6d3]">
                <div className="faded-hearts" />
                <div className="paper-ornament-top" />
                
                <div className="relative p-8 pt-20 space-y-6">
                  <div className="text-xs md:text-sm font-body text-[#3d0303] leading-loose font-bold italic space-y-6">
                    <p className="text-2xl text-[#8b0000] border-b-2 border-[#8b0000]/20 pb-2 text-center">إلى جمانة، نبض قلبي ونور عيوني... 💌</p>
                    
                    <p>جمانة، يا أغلى ما أملك في هذا الكون الواسع. لا توجد كلمات في قواميس الحب تصف ما أشعر به تجاهكِ. منذ اللحظة الأولى التي دخلتِ فيها حياتي، تحول كل شيء إلى ألوان زاهية وضحكات لا تنتهي. أنتِ لستِ مجرد حبيبة، أنتِ الأمان الذي كنت أبحث عنه، والسند الذي لا يميل أبداً. ✨💖</p>
                    
                    <p>أتخيل مستقبلنا معاً، بيتاً مليئاً بالدفء، وحياةً تزهر بضحكاتنا. أريد أن نكبر سوياً، أن نتقاسم القهوة في الصباح والمغامرات في المساء. أنتِ الوعد الذي قطعته لقلبي بأن أصونه وأحبكِ أكثر في كل ثانية تمر. 🏰☕️</p>

                    <div className="bg-[#8b0000]/5 p-6 rounded-xl border-r-4 border-[#8b0000] space-y-4">
                       <p className="text-[#8b0000] text-lg">لتلوميني لان اني اتحارش واغازلج هواي اني صقطة وانتي تشكين شك 😂😂</p>
                       
                       <div className="text-center py-4 text-base md:text-xl font-headline font-black text-[#5a0000] leading-loose">
                         <p>أغازلها وأسرف في هواها</p>
                         <p>كأن الله لم يخلق سواها</p>
                         <p>ولو عيني رأت وجها جميلاً</p>
                         <p>فإني دونما وعي أراها</p>
                       </div>
                    </div>

                    <div className="space-y-4 pt-4">
                       <p>أنتِ جمانتي الفريدة، اللؤلؤة التي تتلألأ في سمائي المظلمة. كل تفصيلة فيكِ هي معجزة بالنسبة لي، من لمعة عينيكِ إلى دفء يديكِ. يا بعد روحي، يا كل أهلي وناسي، ربي يحفظج لي طول العمر. 💎🧿</p>
                       
                       <p>لا تظني يوماً أن حبي لكِ قد ينقص، بل هو كالورد، يزداد جمالاً وعطراً مع كل صباح جديد نعيشه سوياً. 🌷☁️</p>
                    </div>

                    <div className="text-center py-6 text-sm md:text-lg font-headline font-black text-[#8b0000] italic leading-loose">
                      <p>يا مَن ملكتِ القلبَ والروحَ معاً</p>
                      <p>أنتِ الهوى، وأنتِ الدواءُ والوطنُ</p>
                      <p>سأبقى أحبكِ ما حييتُ وفاءً</p>
                      <p>يا جنةَ الدنيا، يا أغلى مَن سكُنوا</p>
                    </div>
                  </div>

                  <div className="h-0.5 w-48 bg-[#8b0000]/20 mx-auto my-8" />
                  <div className="flex flex-col items-center gap-3">
                    <p className="text-2xl font-headline text-[#8b0000] font-black animate-bounce">احبج للموت 💋</p>
                    <div className="flex items-center gap-4">
                      <span className="text-xl font-headline text-[#8b0000] font-black">نونو 💋</span>
                      <Heart className="fill-[#8b0000] text-[#8b0000] w-8 h-8" />
                    </div>
                  </div>
                </div>

                <div className="paper-ornament-bottom" />
              </div>
            </div>
          </div>

          {/* Music Player UI */}
          <div className="mt-20 mx-auto max-w-sm">
             <div className="bg-white/95 p-4 rounded-[2.5rem] shadow-2xl border-4 border-pink-400 flex items-center justify-between gap-4 animate-float backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-pink-500 flex items-center justify-center text-white shadow-inner animate-pulse">
                    <Music className="w-7 h-7" />
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-pink-600 font-bold uppercase tracking-widest">قلب على الورقه 🎵</p>
                    <p className="text-sm font-black text-pink-700 truncate max-w-[130px]">لحن الحب الأبدي</p>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="rounded-full text-pink-600 hover:bg-pink-100 w-12 h-12"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsPlaying(!isPlaying);
                  }}
                >
                  {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7" />}
                </Button>
             </div>
          </div>

          {/* Music Integration - Starting at 3:06 (186s) */}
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

          <div className="pt-10">
            <Button 
              onClick={(e) => {
                e.stopPropagation();
                window.location.reload();
              }}
              variant="ghost"
              className="text-white hover:text-pink-300 transition-all font-body text-sm font-bold border-2 border-white/40 rounded-full px-10 py-4 hover:bg-white/10"
            >
              <RefreshCcw className="ml-2 w-5 h-5" /> نعيد القصة؟ 🎀
            </Button>
          </div>
        </div>
      )}

      {/* Valentine Decorations (Roses, Teddy Bears, Rings) */}
      <div className="fixed inset-0 pointer-events-none opacity-60 z-0">
        <div className="absolute top-[8%] left-[8%] text-7xl animate-float">🌹</div>
        <div className="absolute top-[12%] right-[12%] text-8xl animate-float delay-500">🧸</div>
        <div className="absolute top-[45%] right-[6%] text-6xl animate-float delay-1000">💍</div>
        <div className="absolute bottom-[22%] left-[12%] text-9xl animate-float delay-700">🧸</div>
        <div className="absolute bottom-[12%] right-[12%] text-8xl animate-float delay-300">🌹</div>
        <div className="absolute bottom-[45%] left-[5%] text-7xl animate-float delay-1500">💍</div>
        <div className="absolute top-[55%] left-[18%] text-6xl animate-float delay-2000">🌹</div>
        <div className="absolute top-[25%] left-[40%] text-5xl animate-float delay-1000">💍</div>
        <div className="absolute bottom-[10%] left-[45%] text-6xl animate-float delay-500">🧸</div>
      </div>
    </div>
  );
}
