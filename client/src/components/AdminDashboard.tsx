import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LogOut, Users, UserPlus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { TeamRecruitment, TeamApplication } from "@shared/schema";

interface AdminDashboardProps {
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const { data: recruitments = [], isLoading: loadingRecruitments } = useQuery<TeamRecruitment[]>({
    queryKey: ['/api/recruitments'],
  });

  const { data: applications = [], isLoading: loadingApplications } = useQuery<TeamApplication[]>({
    queryKey: ['/api/applications'],
  });

  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">M</span>
            </div>
            <div>
              <h1 className="text-xl font-bold">MateUp 관리자</h1>
              <p className="text-sm text-muted-foreground">신청 내역 관리</p>
            </div>
          </div>
          <Button variant="outline" onClick={onLogout} data-testid="button-logout">
            <LogOut className="w-4 h-4 mr-2" />
            로그아웃
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        <Tabs defaultValue="recruitments" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="recruitments" data-testid="tab-recruitments">
              <Users className="w-4 h-4 mr-2" />
              팀원 모집 ({recruitments.length})
            </TabsTrigger>
            <TabsTrigger value="applications" data-testid="tab-applications">
              <UserPlus className="w-4 h-4 mr-2" />
              팀 지원 ({applications.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="recruitments" className="mt-6">
            {loadingRecruitments ? (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">로딩 중...</p>
              </Card>
            ) : recruitments.length === 0 ? (
              <Card className="p-12 text-center">
                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">아직 팀원 모집 신청이 없습니다</h3>
                <p className="text-muted-foreground">신청이 들어오면 여기에 표시됩니다</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {recruitments.map((recruitment) => (
                  <Card key={recruitment.id} className="p-6" data-testid={`card-recruitment-${recruitment.id}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold">{recruitment.competitionName}</h3>
                        <p className="text-sm text-muted-foreground">{formatDate(recruitment.submittedAt)}</p>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {recruitment.fields.map((field) => (
                          <Badge key={field} variant="secondary">{field}</Badge>
                        ))}
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">이름</p>
                        <p className="font-medium">{recruitment.name}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">이메일</p>
                        <p className="font-medium">{recruitment.email}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">학교</p>
                        <p className="font-medium">{recruitment.school}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">학과</p>
                        <p className="font-medium">{recruitment.department}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">학번</p>
                        <p className="font-medium">{recruitment.studentId}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">전화번호</p>
                        <p className="font-medium">{recruitment.phone}</p>
                      </div>
                    </div>
                    <div className="mt-4">
                      <p className="text-muted-foreground text-sm">프로젝트 소개</p>
                      <p className="mt-1">{recruitment.description}</p>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="applications" className="mt-6">
            {loadingApplications ? (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">로딩 중...</p>
              </Card>
            ) : applications.length === 0 ? (
              <Card className="p-12 text-center">
                <UserPlus className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">아직 팀 지원 신청이 없습니다</h3>
                <p className="text-muted-foreground">신청이 들어오면 여기에 표시됩니다</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {applications.map((application) => (
                  <Card key={application.id} className="p-6" data-testid={`card-application-${application.id}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold">{application.competitionName}</h3>
                        <p className="text-sm text-muted-foreground">{formatDate(application.submittedAt)}</p>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {application.fields.map((field) => (
                          <Badge key={field} variant="secondary">{field}</Badge>
                        ))}
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">이름</p>
                        <p className="font-medium">{application.name}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">이메일</p>
                        <p className="font-medium">{application.email}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">학교</p>
                        <p className="font-medium">{application.school}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">학과</p>
                        <p className="font-medium">{application.department}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">학번</p>
                        <p className="font-medium">{application.studentId}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">전화번호</p>
                        <p className="font-medium">{application.phone}</p>
                      </div>
                    </div>
                    <div className="mt-4">
                      <p className="text-muted-foreground text-sm">자기소개</p>
                      <p className="mt-1">{application.introduction}</p>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
