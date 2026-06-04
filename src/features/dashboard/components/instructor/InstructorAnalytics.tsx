import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import { Progress } from "@/shared/components/ui/progress";
import { Button } from "@/shared/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/shared/components/ui/chart";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { TrendingUp, TrendingDown, Users, Clock, Award, BookOpen, Target, Flame, Download, FileText, FileSpreadsheet } from "lucide-react";
import { toast } from "sonner";

// Mock data para analytics
const coursePerformanceData = [
  { name: "React", completion: 78, engagement: 85, satisfaction: 92 },
  { name: "Node.js", completion: 65, engagement: 72, satisfaction: 88 },
  { name: "TypeScript", completion: 82, engagement: 90, satisfaction: 95 },
];

const studentActivityData = [
  { day: "Seg", ativos: 234, novos: 15 },
  { day: "Ter", ativos: 289, novos: 22 },
  { day: "Qua", ativos: 312, novos: 18 },
  { day: "Qui", ativos: 278, novos: 25 },
  { day: "Sex", ativos: 345, novos: 32 },
  { day: "Sab", ativos: 189, novos: 12 },
  { day: "Dom", ativos: 156, novos: 8 },
];

const completionRateData = [
  { name: "Concluíram", value: 68, color: "hsl(var(--secondary))" },
  { name: "Em progresso", value: 24, color: "hsl(var(--primary))" },
  { name: "Abandonaram", value: 8, color: "hsl(var(--destructive))" },
];

const monthlyGrowthData = [
  { month: "Jan", alunos: 450 },
  { month: "Fev", alunos: 520 },
  { month: "Mar", alunos: 680 },
  { month: "Abr", alunos: 720 },
  { month: "Mai", alunos: 890 },
  { month: "Jun", alunos: 1050 },
];

const topStudents = [
  { id: 1, name: "Mariana Costa", avatar: "", coursesCompleted: 3, hoursWatched: 48, streak: 15 },
  { id: 2, name: "Felipe Oliveira", avatar: "", coursesCompleted: 2, hoursWatched: 42, streak: 12 },
  { id: 3, name: "Juliana Ferreira", avatar: "", coursesCompleted: 3, hoursWatched: 38, streak: 10 },
  { id: 4, name: "Bruno Santos", avatar: "", coursesCompleted: 2, hoursWatched: 35, streak: 8 },
  { id: 5, name: "Carolina Lima", avatar: "", coursesCompleted: 2, hoursWatched: 32, streak: 7 },
];

const modulesPerformance = [
  { module: "Introdução", views: 1247, avgTime: "8:30", completionRate: 98 },
  { module: "Fundamentos", views: 1180, avgTime: "15:45", completionRate: 92 },
  { module: "Projetos", views: 980, avgTime: "22:10", completionRate: 78 },
  { module: "Avançado", views: 720, avgTime: "18:20", completionRate: 65 },
];

const chartConfig = {
  completion: {
    label: "Taxa de Conclusão",
    color: "hsl(var(--primary))",
  },
  engagement: {
    label: "Engajamento",
    color: "hsl(var(--secondary))",
  },
  satisfaction: {
    label: "Satisfação",
    color: "hsl(142 76% 36%)",
  },
  ativos: {
    label: "Alunos Ativos",
    color: "hsl(var(--primary))",
  },
  novos: {
    label: "Novos Alunos",
    color: "hsl(var(--secondary))",
  },
  alunos: {
    label: "Total de Alunos",
    color: "hsl(var(--primary))",
  },
};

// Função que gera análises textuais baseadas nos dados
const generateAnalysis = () => {
  // Análise de performance dos cursos
  const bestCourse = coursePerformanceData.reduce((a, b) =>
    (a.completion + a.engagement + a.satisfaction) > (b.completion + b.engagement + b.satisfaction) ? a : b
  );
  const worstCourse = coursePerformanceData.reduce((a, b) =>
    (a.completion + a.engagement + a.satisfaction) < (b.completion + b.engagement + b.satisfaction) ? a : b
  );

  // Análise de atividade semanal
  const totalAtivos = studentActivityData.reduce((sum, d) => sum + d.ativos, 0);
  const totalNovos = studentActivityData.reduce((sum, d) => sum + d.novos, 0);
  const avgAtivos = Math.round(totalAtivos / studentActivityData.length);
  const melhorDia = studentActivityData.reduce((a, b) => a.ativos > b.ativos ? a : b);
  const piorDia = studentActivityData.reduce((a, b) => a.ativos < b.ativos ? a : b);

  // Análise de crescimento
  const crescimentoTotal = ((monthlyGrowthData[monthlyGrowthData.length - 1].alunos - monthlyGrowthData[0].alunos) / monthlyGrowthData[0].alunos * 100).toFixed(1);

  // Análise de módulos
  const moduloMaisVisto = modulesPerformance.reduce((a, b) => a.views > b.views ? a : b);
  const moduloMenosConcluido = modulesPerformance.reduce((a, b) => a.completionRate < b.completionRate ? a : b);

  // Top aluno
  const melhorAluno = topStudents[0];
  const totalHoras = topStudents.reduce((sum, s) => sum + s.hoursWatched, 0);

  return {
    resumoExecutivo: `Seus cursos apresentam uma taxa de conclusão média de 75%, com crescimento de 5% em relação ao mês anterior. O engajamento geral está em 82%, indicando que os alunos estão ativamente participando das aulas. A nota média de 4.8 estrelas reflete a alta qualidade do conteúdo oferecido.`,

    analiseCursos: `O curso "${bestCourse.name}" é o destaque do período, com as melhores métricas combinadas: ${bestCourse.completion}% de conclusão, ${bestCourse.engagement}% de engajamento e ${bestCourse.satisfaction}% de satisfação. Por outro lado, "${worstCourse.name}" apresenta oportunidades de melhoria, especialmente na taxa de conclusão (${worstCourse.completion}%). Recomenda-se revisar o conteúdo deste curso para identificar possíveis pontos de abandono.`,

    analiseAtividade: `Em média, ${avgAtivos} alunos acessam a plataforma diariamente. O dia de maior atividade é ${melhorDia.day} com ${melhorDia.ativos} alunos ativos, enquanto ${piorDia.day} registra menor movimento (${piorDia.ativos} alunos). Esta semana, ${totalNovos} novos alunos se inscreveram. Considere agendar lançamentos e lives nos dias de maior movimento para maximizar o alcance.`,

    analiseConclusao: `68% dos alunos concluem os cursos, 24% estão em progresso e apenas 8% abandonaram. A taxa de abandono está abaixo da média do mercado (15-20%), o que é um excelente indicador. Para melhorar ainda mais, considere enviar lembretes para alunos que estão há mais de 7 dias sem acessar.`,

    analiseCrescimento: `Seus cursos tiveram um crescimento de ${crescimentoTotal}% nos últimos 6 meses, saindo de ${monthlyGrowthData[0].alunos} para ${monthlyGrowthData[monthlyGrowthData.length - 1].alunos} alunos. Este crescimento consistente indica boa reputação e marketing efetivo. Continue investindo na divulgação para manter essa tendência.`,

    analiseAlunos: `${melhorAluno.name} lidera o ranking de engajamento com ${melhorAluno.coursesCompleted} cursos concluídos, ${melhorAluno.hoursWatched}h assistidas e uma sequência de ${melhorAluno.streak} dias. Os top 5 alunos somam ${totalHoras}h de conteúdo consumido. Considere criar um programa de embaixadores com esses alunos mais engajados.`,

    analiseModulos: `O módulo "${moduloMaisVisto.module}" é o mais acessado com ${moduloMaisVisto.views} visualizações. Já o módulo "${moduloMenosConcluido.module}" tem a menor taxa de conclusão (${moduloMenosConcluido.completionRate}%), sugerindo que pode haver dificuldades ou conteúdo muito denso. Avalie dividir este módulo em partes menores ou adicionar exercícios práticos.`,

    recomendacoes: [
      `Revisar o curso "${worstCourse.name}" para identificar pontos de abandono`,
      `Agendar conteúdos novos para ${melhorDia.day}, dia de maior movimento`,
      `Implementar sistema de lembretes para alunos inativos há 7+ dias`,
      `Criar programa de reconhecimento para alunos mais engajados`,
      `Simplificar o módulo "${moduloMenosConcluido.module}" ou dividi-lo em partes menores`,
      `Manter estratégia atual de crescimento que gerou +${crescimentoTotal}% em 6 meses`
    ]
  };
};

export const InstructorAnalytics = () => {
  const analysis = generateAnalysis();

  const generateCSV = () => {
    const kpis = [
      ["Métrica", "Valor", "Variação"],
      ["Taxa de Conclusão Média", "75%", "+5% vs mês anterior"],
      ["Tempo Médio por Aula", "12:45", "Dentro do esperado"],
      ["Engajamento Geral", "82%", "+8% este mês"],
      ["Nota Média", "4.8", "de 5 estrelas"],
    ];

    const analysisSection = [
      ["", ""],
      ["═══════════════════════════════════════════════════════════════"],
      ["ANÁLISE E INTERPRETAÇÃO DOS DADOS"],
      ["═══════════════════════════════════════════════════════════════"],
      [""],
      ["RESUMO EXECUTIVO"],
      [analysis.resumoExecutivo.replace(/,/g, ";")],
      [""],
      ["ANÁLISE DOS CURSOS"],
      [analysis.analiseCursos.replace(/,/g, ";")],
      [""],
      ["ANÁLISE DE ATIVIDADE SEMANAL"],
      [analysis.analiseAtividade.replace(/,/g, ";")],
      [""],
      ["ANÁLISE DE TAXA DE CONCLUSÃO"],
      [analysis.analiseConclusao.replace(/,/g, ";")],
      [""],
      ["ANÁLISE DE CRESCIMENTO"],
      [analysis.analiseCrescimento.replace(/,/g, ";")],
      [""],
      ["ANÁLISE DOS ALUNOS"],
      [analysis.analiseAlunos.replace(/,/g, ";")],
      [""],
      ["ANÁLISE DOS MÓDULOS"],
      [analysis.analiseModulos.replace(/,/g, ";")],
      [""],
      ["RECOMENDAÇÕES"],
      ...analysis.recomendacoes.map((r, i) => [`${i + 1}. ${r.replace(/,/g, ";")}`]),
      [""],
      ["═══════════════════════════════════════════════════════════════"],
    ];

    const coursePerformance = [
      ["", ""],
      ["Performance por Curso", ""],
      ["Curso", "Conclusão", "Engajamento", "Satisfação"],
      ...coursePerformanceData.map(c => [c.name, `${c.completion}%`, `${c.engagement}%`, `${c.satisfaction}%`]),
    ];

    const studentActivity = [
      ["", ""],
      ["Atividade Semanal", ""],
      ["Dia", "Alunos Ativos", "Novos Alunos"],
      ...studentActivityData.map(d => [d.day, d.ativos.toString(), d.novos.toString()]),
    ];

    const completionRate = [
      ["", ""],
      ["Taxa de Conclusão Geral", ""],
      ["Status", "Percentual"],
      ...completionRateData.map(c => [c.name, `${c.value}%`]),
    ];

    const monthlyGrowth = [
      ["", ""],
      ["Crescimento de Alunos", ""],
      ["Mês", "Total de Alunos"],
      ...monthlyGrowthData.map(m => [m.month, m.alunos.toString()]),
    ];

    const topStudentsList = [
      ["", ""],
      ["Alunos Mais Ativos", ""],
      ["Posição", "Nome", "Cursos Concluídos", "Horas Assistidas", "Streak (dias)"],
      ...topStudents.map((s, i) => [(i + 1).toString(), s.name, s.coursesCompleted.toString(), s.hoursWatched.toString(), s.streak.toString()]),
    ];

    const modulesPerf = [
      ["", ""],
      ["Performance por Módulo", ""],
      ["Módulo", "Views", "Tempo Médio", "Taxa de Conclusão"],
      ...modulesPerformance.map(m => [m.module, m.views.toString(), m.avgTime, `${m.completionRate}%`]),
    ];

    const allData = [
      ["RELATÓRIO DE ANALYTICS - INSTRUTOR"],
      [`Gerado em: ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}`],
      [""],
      ...kpis,
      ...analysisSection,
      ...coursePerformance,
      ...studentActivity,
      ...completionRate,
      ...monthlyGrowth,
      ...topStudentsList,
      ...modulesPerf,
    ];

    const csvContent = allData.map(row => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `relatorio-analytics-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    toast.success("Relatório CSV exportado com sucesso!");
  };

  const generatePDF = () => {
    const printContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Relatório de Analytics</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; color: #333; line-height: 1.6; }
          h1 { color: #1a1a1a; border-bottom: 2px solid #3b82f6; padding-bottom: 10px; }
          h2 { color: #3b82f6; margin-top: 30px; }
          h3 { color: #1e40af; margin-top: 20px; font-size: 16px; }
          .date { color: #666; margin-bottom: 30px; }
          .kpi-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin: 20px 0; }
          .kpi-card { background: #f8fafc; padding: 20px; border-radius: 8px; border-left: 4px solid #3b82f6; }
          .kpi-value { font-size: 24px; font-weight: bold; color: #1a1a1a; }
          .kpi-label { color: #666; font-size: 14px; }
          .kpi-change { color: #22c55e; font-size: 12px; }
          table { width: 100%; border-collapse: collapse; margin: 15px 0; }
          th, td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; }
          th { background: #f1f5f9; font-weight: 600; }
          tr:nth-child(even) { background: #f8fafc; }
          .section { page-break-inside: avoid; margin-bottom: 30px; }
          .analysis-box { background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); padding: 25px; border-radius: 12px; margin: 15px 0; border-left: 5px solid #3b82f6; }
          .analysis-text { font-size: 14px; color: #334155; text-align: justify; }
          .recommendations { background: #fef3c7; padding: 20px; border-radius: 8px; margin-top: 20px; }
          .recommendations h3 { color: #92400e; margin-top: 0; }
          .recommendations ul { margin: 0; padding-left: 20px; }
          .recommendations li { margin: 8px 0; color: #78350f; }
          .executive-summary { background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%); padding: 25px; border-radius: 12px; border-left: 5px solid #10b981; margin-bottom: 30px; }
          .executive-summary h2 { color: #047857; margin-top: 0; }
        </style>
      </head>
      <body>
        <h1>📊 Relatório de Analytics - Instrutor</h1>
        <p class="date">Gerado em: ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}</p>

        <div class="executive-summary">
          <h2>📋 Resumo Executivo</h2>
          <p class="analysis-text">${analysis.resumoExecutivo}</p>
        </div>

        <div class="section">
          <h2>📈 Indicadores Principais (KPIs)</h2>
          <div class="kpi-grid">
            <div class="kpi-card">
              <div class="kpi-label">Taxa de Conclusão Média</div>
              <div class="kpi-value">75%</div>
              <div class="kpi-change">+5% vs mês anterior</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Tempo Médio por Aula</div>
              <div class="kpi-value">12:45</div>
              <div class="kpi-change">Dentro do esperado</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Engajamento Geral</div>
              <div class="kpi-value">82%</div>
              <div class="kpi-change">+8% este mês</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Nota Média</div>
              <div class="kpi-value">4.8 ⭐</div>
              <div class="kpi-change">de 5 estrelas</div>
            </div>
          </div>
        </div>

        <div class="section">
          <h2>🎯 Performance por Curso</h2>
          <table>
            <tr><th>Curso</th><th>Conclusão</th><th>Engajamento</th><th>Satisfação</th></tr>
            ${coursePerformanceData.map(c => `<tr><td>${c.name}</td><td>${c.completion}%</td><td>${c.engagement}%</td><td>${c.satisfaction}%</td></tr>`).join('')}
          </table>
          <div class="analysis-box">
            <h3>💡 Análise dos Cursos</h3>
            <p class="analysis-text">${analysis.analiseCursos}</p>
          </div>
        </div>

        <div class="section">
          <h2>📅 Atividade Semanal</h2>
          <table>
            <tr><th>Dia</th><th>Alunos Ativos</th><th>Novos Alunos</th></tr>
            ${studentActivityData.map(d => `<tr><td>${d.day}</td><td>${d.ativos}</td><td>${d.novos}</td></tr>`).join('')}
          </table>
          <div class="analysis-box">
            <h3>💡 Análise de Atividade</h3>
            <p class="analysis-text">${analysis.analiseAtividade}</p>
          </div>
        </div>

        <div class="section">
          <h2>✅ Taxa de Conclusão Geral</h2>
          <table>
            <tr><th>Status</th><th>Percentual</th></tr>
            ${completionRateData.map(c => `<tr><td>${c.name}</td><td>${c.value}%</td></tr>`).join('')}
          </table>
          <div class="analysis-box">
            <h3>💡 Análise de Conclusão</h3>
            <p class="analysis-text">${analysis.analiseConclusao}</p>
          </div>
        </div>

        <div class="section">
          <h2>📈 Crescimento de Alunos</h2>
          <table>
            <tr><th>Mês</th><th>Total de Alunos</th></tr>
            ${monthlyGrowthData.map(m => `<tr><td>${m.month}</td><td>${m.alunos}</td></tr>`).join('')}
          </table>
          <div class="analysis-box">
            <h3>💡 Análise de Crescimento</h3>
            <p class="analysis-text">${analysis.analiseCrescimento}</p>
          </div>
        </div>

        <div class="section">
          <h2>🏆 Alunos Mais Ativos</h2>
          <table>
            <tr><th>#</th><th>Nome</th><th>Cursos Concluídos</th><th>Horas Assistidas</th><th>Streak</th></tr>
            ${topStudents.map((s, i) => `<tr><td>${i + 1}</td><td>${s.name}</td><td>${s.coursesCompleted}</td><td>${s.hoursWatched}h</td><td>${s.streak} dias</td></tr>`).join('')}
          </table>
          <div class="analysis-box">
            <h3>💡 Análise dos Alunos</h3>
            <p class="analysis-text">${analysis.analiseAlunos}</p>
          </div>
        </div>

        <div class="section">
          <h2>📚 Performance por Módulo</h2>
          <table>
            <tr><th>Módulo</th><th>Views</th><th>Tempo Médio</th><th>Taxa de Conclusão</th></tr>
            ${modulesPerformance.map(m => `<tr><td>${m.module}</td><td>${m.views}</td><td>${m.avgTime}</td><td>${m.completionRate}%</td></tr>`).join('')}
          </table>
          <div class="analysis-box">
            <h3>💡 Análise dos Módulos</h3>
            <p class="analysis-text">${analysis.analiseModulos}</p>
          </div>
        </div>

        <div class="section">
          <div class="recommendations">
            <h3>🎯 Recomendações de Ação</h3>
            <ul>
              ${analysis.recomendacoes.map(r => `<li>${r}</li>`).join('')}
            </ul>
          </div>
        </div>
      </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(printContent);
      printWindow.document.close();
      printWindow.print();
      toast.success("Relatório PDF gerado com sucesso!");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header com botões de exportação */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Analytics</h2>
          <p className="text-muted-foreground">Acompanhe o desempenho dos seus cursos e alunos</p>
        </div>
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Exportar Relatório
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={generatePDF} className="cursor-pointer">
              <FileText className="h-4 w-4 mr-2" />
              Exportar como PDF
            </DropdownMenuItem>
            <DropdownMenuItem onClick={generateCSV} className="cursor-pointer">
              <FileSpreadsheet className="h-4 w-4 mr-2" />
              Exportar como CSV
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* KPIs principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Taxa de Conclusão Média</p>
                <p className="text-2xl font-bold text-foreground">75%</p>
                <p className="text-xs text-secondary flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" /> +5% vs mês anterior
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center">
                <Target className="h-6 w-6 text-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tempo Médio por Aula</p>
                <p className="text-2xl font-bold text-foreground">12:45</p>
                <p className="text-xs text-primary flex items-center mt-1">
                  <Clock className="w-3 h-3 mr-1" /> Dentro do esperado
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Engajamento Geral</p>
                <p className="text-2xl font-bold text-foreground">82%</p>
                <p className="text-xs text-secondary flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" /> +8% este mês
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center">
                <Flame className="h-6 w-6 text-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Nota Média</p>
                <p className="text-2xl font-bold text-foreground">4.8</p>
                <p className="text-xs text-muted-foreground mt-1">
                  ⭐ de 5 estrelas
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Award className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos principais */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance por Curso */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Performance por Curso</CardTitle>
            <CardDescription>Comparação de métricas entre seus cursos</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart data={coursePerformanceData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="name" className="text-muted-foreground" />
                <YAxis className="text-muted-foreground" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="completion" fill="var(--color-completion)" radius={4} />
                <Bar dataKey="engagement" fill="var(--color-engagement)" radius={4} />
                <Bar dataKey="satisfaction" fill="var(--color-satisfaction)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Atividade Semanal */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Atividade Semanal</CardTitle>
            <CardDescription>Alunos ativos e novos inscritos por dia</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <AreaChart data={studentActivityData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="day" className="text-muted-foreground" />
                <YAxis className="text-muted-foreground" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Area
                  type="monotone"
                  dataKey="ativos"
                  stackId="1"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary) / 0.3)"
                />
                <Area
                  type="monotone"
                  dataKey="novos"
                  stackId="2"
                  stroke="hsl(var(--secondary))"
                  fill="hsl(var(--secondary) / 0.3)"
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Segunda linha de gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Taxa de Conclusão (Pizza) */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Taxa de Conclusão Geral</CardTitle>
            <CardDescription>Distribuição dos alunos por status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={completionRateData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {completionRateData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-4">
              {completionRateData.map((entry) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-xs text-muted-foreground">
                    {entry.name}: {entry.value}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Crescimento Mensal */}
        <Card className="bg-card border-border lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-foreground">Crescimento de Alunos</CardTitle>
            <CardDescription>Evolução do número de alunos nos últimos 6 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <LineChart data={monthlyGrowthData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" className="text-muted-foreground" />
                <YAxis className="text-muted-foreground" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="alunos"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Alunos mais ativos e Performance por módulo */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Alunos */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <Users className="h-5 w-5" />
              Alunos Mais Ativos
            </CardTitle>
            <CardDescription>Top 5 alunos com maior engajamento</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {topStudents.map((student, index) => (
              <div
                key={student.id}
                className="flex items-center gap-4 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <span className="text-lg font-bold text-muted-foreground w-6">
                  #{index + 1}
                </span>
                <Avatar className="h-10 w-10">
                  <AvatarImage src={student.avatar} />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {student.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{student.name}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center">
                      <BookOpen className="w-3 h-3 mr-1" />
                      {student.coursesCompleted} cursos
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {student.hoursWatched}h
                    </span>
                  </div>
                </div>
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  {student.streak} dias
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Performance por Módulo */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Performance por Módulo
            </CardTitle>
            <CardDescription>Métricas detalhadas do curso React</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {modulesPerformance.map((module) => (
              <div key={module.module} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">{module.module}</span>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{module.views} views</span>
                    <span>⏱️ {module.avgTime}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Progress value={module.completionRate} className="h-2 flex-1" />
                  <span className="text-sm font-medium text-foreground w-12">
                    {module.completionRate}%
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
