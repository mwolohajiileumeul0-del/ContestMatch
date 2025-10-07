import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { X, Plus, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

const recruitSchema = z.object({
  name: z.string().min(1, "이름을 입력해주세요"),
  email: z.string().email("올바른 이메일을 입력해주세요"),
  school: z.string().min(1, "학교명을 입력해주세요"),
  department: z.string().min(1, "학과를 입력해주세요"),
  studentId: z.string().min(1, "학번을 입력해주세요"),
  phone: z.string().min(1, "전화번호를 입력해주세요"),
  competitionName: z.string().min(1, "공모전/프로젝트 이름을 입력해주세요"),
  description: z.string().min(1, "소개 및 목표를 입력해주세요"),
});

type RecruitFormData = z.infer<typeof recruitSchema>;

const defaultFields = ["기획", "디자인", "개발", "마케팅"];

export default function TeamRecruitForm() {
  const { toast } = useToast();
  const [selectedFields, setSelectedFields] = useState<string[]>([]);
  const [customField, setCustomField] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<RecruitFormData>({
    resolver: zodResolver(recruitSchema),
    defaultValues: {
      name: "",
      email: "",
      school: "",
      department: "",
      studentId: "",
      phone: "",
      competitionName: "",
      description: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: RecruitFormData & { fields: string[] }) => {
      const res = await apiRequest('POST', '/api/recruitments', data);
      return await res.json();
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: "신청이 완료되었습니다!",
        description: "팀원 모집 신청이 성공적으로 제출되었습니다.",
      });

      setTimeout(() => {
        setIsSubmitted(false);
        form.reset();
        setSelectedFields([]);
      }, 3000);
    },
    onError: (error) => {
      console.error("Recruitment submission error:", error);
      toast({
        title: "신청 실패",
        description: "신청서 제출 중 오류가 발생했습니다. 다시 시도해주세요.",
        variant: "destructive",
      });
    },
  });

  const toggleField = (field: string) => {
    setSelectedFields(prev => 
      prev.includes(field) 
        ? prev.filter(f => f !== field)
        : [...prev, field]
    );
  };

  const addCustomField = () => {
    if (customField.trim() && !selectedFields.includes(customField.trim())) {
      setSelectedFields(prev => [...prev, customField.trim()]);
      setCustomField("");
    }
  };

  const removeField = (field: string) => {
    setSelectedFields(prev => prev.filter(f => f !== field));
  };

  const onSubmit = async (data: RecruitFormData) => {
    if (selectedFields.length === 0) {
      toast({
        title: "모집 분야를 선택해주세요",
        description: "최소 하나 이상의 모집 분야를 선택해야 합니다.",
        variant: "destructive",
      });
      return;
    }

    mutation.mutate({ ...data, fields: selectedFields });
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-12" data-testid="success-message">
        <CheckCircle2 className="w-16 h-16 text-chart-3 mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-2">신청이 완료되었습니다!</h3>
        <p className="text-muted-foreground">관리자가 검토 후 연락드리겠습니다.</p>
      </div>
    );
  }

  return (
    <Card className="p-6 max-w-2xl mx-auto">
      <h3 className="text-2xl font-bold mb-6">팀원을 모집하세요</h3>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>이름 <span className="text-destructive">*</span></FormLabel>
                  <FormControl>
                    <Input placeholder="홍길동" {...field} data-testid="input-recruit-name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>이메일 <span className="text-destructive">*</span></FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="example@email.com" {...field} data-testid="input-recruit-email" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="school"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>학교명 <span className="text-destructive">*</span></FormLabel>
                  <FormControl>
                    <Input placeholder="○○대학교" {...field} data-testid="input-recruit-school" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="department"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>학과 <span className="text-destructive">*</span></FormLabel>
                  <FormControl>
                    <Input placeholder="컴퓨터공학과" {...field} data-testid="input-recruit-department" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="studentId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>학번 <span className="text-destructive">*</span></FormLabel>
                  <FormControl>
                    <Input placeholder="20230001" {...field} data-testid="input-recruit-studentid" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>전화번호 <span className="text-destructive">*</span></FormLabel>
                  <FormControl>
                    <Input placeholder="010-1234-5678" {...field} data-testid="input-recruit-phone" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div>
            <FormLabel>모집 분야 <span className="text-destructive">*</span></FormLabel>
            <div className="mt-2 flex flex-wrap gap-2">
              {defaultFields.map(field => (
                <Badge
                  key={field}
                  variant={selectedFields.includes(field) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleField(field)}
                  data-testid={`badge-recruit-field-${field}`}
                >
                  {field}
                </Badge>
              ))}
              {selectedFields.filter(f => !defaultFields.includes(f)).map(field => (
                <Badge
                  key={field}
                  variant="default"
                  className="cursor-pointer gap-1"
                  data-testid={`badge-recruit-custom-${field}`}
                >
                  {field}
                  <X className="w-3 h-3" onClick={(e) => { e.stopPropagation(); removeField(field); }} />
                </Badge>
              ))}
            </div>
            <div className="mt-2 flex gap-2">
              <Input
                placeholder="직접 입력"
                value={customField}
                onChange={(e) => setCustomField(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomField())}
                data-testid="input-recruit-custom-field"
              />
              <Button type="button" variant="outline" size="icon" onClick={addCustomField} data-testid="button-add-custom-field">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <FormField
            control={form.control}
            name="competitionName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>공모전/프로젝트 이름 <span className="text-destructive">*</span></FormLabel>
                <FormControl>
                  <Input placeholder="2024 ○○ 공모전" {...field} data-testid="input-recruit-competition" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>간단한 소개 및 목표 <span className="text-destructive">*</span></FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="프로젝트 소개와 함께할 팀원에게 바라는 점을 작성해주세요" 
                    className="min-h-32 resize-y" 
                    {...field} 
                    data-testid="input-recruit-description"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            className="w-full" 
            size="lg" 
            disabled={mutation.isPending}
            data-testid="button-submit-recruit"
          >
            {mutation.isPending ? "제출 중..." : "팀원 모집 신청하기"}
          </Button>
        </form>
      </Form>
    </Card>
  );
}
