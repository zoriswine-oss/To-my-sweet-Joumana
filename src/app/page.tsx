
import { SparkleBackground } from '@/components/sparkle-background';
import { ProposalFlow } from '@/components/proposal-flow';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <SparkleBackground />
      <div className="relative z-10">
        <ProposalFlow />
      </div>
      
      {/* Decorative floating elements */}
      <div className="fixed bottom-10 right-10 opacity-20 pointer-events-none">
        <div className="text-[120px] md:text-[200px] leading-none text-primary/20 rotate-12">
          ❀
        </div>
      </div>
      <div className="fixed top-20 left-10 opacity-20 pointer-events-none">
        <div className="text-[100px] md:text-[150px] leading-none text-accent/20 -rotate-12">
          ✿
        </div>
      </div>
    </main>
  );
}
