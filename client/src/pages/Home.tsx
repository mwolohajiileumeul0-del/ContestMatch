import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import WhyMateUp from "@/components/WhyMateUp";
import TeamRecruitForm from "@/components/TeamRecruitForm";
import TeamApplyForm from "@/components/TeamApplyForm";
import AdminLoginDialog from "@/components/AdminLoginDialog";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const recruitRef = useRef<HTMLDivElement>(null);

  const scrollToRecruit = () => {
    recruitRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLoginSuccess = () => {
    setLocation('/admin');
  };

  return (
    <div className="min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">M</span>
            </div>
            <span className="text-xl font-bold">MateUp</span>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setShowAdminLogin(true)}
            data-testid="button-admin-access"
          >
            <Lock className="w-4 h-4 mr-2" />
            관리자
          </Button>
        </div>
      </header>

      <div className="pt-16">
        <HeroSection onScrollToRecruit={scrollToRecruit} />
        <WhyMateUp />
        
        <section ref={recruitRef} id="recruit-section" className="py-16 md:py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <TeamRecruitForm />
          </div>
        </section>

        <section id="apply-section" className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <TeamApplyForm />
          </div>
        </section>

        <footer className="border-t py-8 bg-card">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center text-muted-foreground">
            <p>&copy; 2024 MateUp. All rights reserved.</p>
          </div>
        </footer>
      </div>

      <AdminLoginDialog 
        open={showAdminLogin}
        onOpenChange={setShowAdminLogin}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}
