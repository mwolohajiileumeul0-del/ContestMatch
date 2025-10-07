import { Shield, Zap, ThumbsUp } from "lucide-react";
import { Card } from "@/components/ui/card";

const benefits = [
  {
    icon: Shield,
    title: "신뢰할 수 있는 팀원",
    description: "검증된 대학생들과 함께 프로젝트를 진행하세요. 학교와 전공 정보로 더 믿을 수 있어요."
  },
  {
    icon: ThumbsUp,
    title: "익명 평가 시스템",
    description: "프로젝트가 끝나면 서로를 익명으로 평가해요. 더 나은 협업 문화를 만들어갑니다."
  },
  {
    icon: Zap,
    title: "빠른 매칭",
    description: "원하는 분야의 팀원을 빠르게 찾을 수 있어요. 시간을 아끼고 프로젝트에 집중하세요."
  }
];

export default function WhyMateUp() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            왜 MateUp을 사용해야 할까요?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            대학생 공모전과 프로젝트를 위한 최고의 팀원 매칭 서비스
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card 
                key={index} 
                className="p-6 hover-elevate active-elevate-2 transition-all duration-200"
                data-testid={`card-benefit-${index}`}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
