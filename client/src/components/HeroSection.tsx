import { Button } from "@/components/ui/button";
import { Users, Sparkles } from "lucide-react";

interface HeroSectionProps {
  onScrollToRecruit: () => void;
}

export default function HeroSection({ onScrollToRecruit }: HeroSectionProps) {
  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-[hsl(260,85%,55%)] to-[hsl(190,75%,55%)]">
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/50" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium">대학생 공모전 & 팀 프로젝트 매칭 플랫폼</span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-6">
          완벽한 팀원을 찾는<br />가장 쉬운 방법
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
          공모전과 프로젝트에 딱 맞는 팀원을 찾고,<br />
          협업이 끝난 후에는 익명으로 평가할 수 있어요
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 font-semibold px-8 min-h-12"
            onClick={onScrollToRecruit}
            data-testid="button-start-recruit"
          >
            <Users className="w-5 h-5 mr-2" />
            팀원 모집하기
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-2 border-white/30 text-white backdrop-blur-sm bg-white/10 hover:bg-white/20 font-semibold px-8 min-h-12"
            onClick={() => {
              const applySection = document.getElementById('apply-section');
              applySection?.scrollIntoView({ behavior: 'smooth' });
            }}
            data-testid="button-start-apply"
          >
            팀에 지원하기
          </Button>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </div>
      
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-40 right-20 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white/10 rounded-full blur-xl animate-pulse delay-1000" />
      </div>
    </section>
  );
}
