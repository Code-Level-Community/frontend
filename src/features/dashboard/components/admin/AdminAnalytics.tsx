import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { Progress } from "@/shared/components/ui/progress";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/shared/components/ui/chart";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import {
  FileText,
  Download,
  Users,
  TrendingUp,
  Clock,
  Target,
  Award,
  Activity,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

// Dados mock para os gráficos
const userGrowthData = [
  { month: "Jul", novos: 120, ativos: 850 },
  { month: "Ago", novos: 145, ativos: 920 },
  { month: "Set", novos: 180, ativos: 1050 },
  { month: "Out", novos: 210, ativos: 1180 },
  { month: "Nov", novos: 250, ativos: 1350 },
  { month: "Dez", novos: 290, ativos: 1520 },
];

const engagementByCategory = [
  { category: "Frontend", acessos: 4500, cor: "hsl(var(--chart-1))" },
  { category: "Backend", acessos: 3800, cor: "hsl(var(--chart-2))" },
  { category: "DevOps", acessos: 2200, cor: "hsl(var(--chart-3))" },
  { category: "Mobile", acessos: 1800, cor: "hsl(var(--chart-4))" },
  { category: "Data Science", acessos: 1500, cor: "hsl(var(--chart-5))" },
];

const progressDistribution = [
  { name: "Concluído", value: 35, fill: "hsl(var(--chart-1))" },
  { name: "Em Progresso", value: 45, fill: "hsl(var(--chart-2))" },
  { name: "Inativos", value: 20, fill: "hsl(var(--chart-3))" },
];

const weeklyActivity = [
  { dia: "Seg", acessos: 1200, tempo: 45 },
  { dia: "Ter", acessos: 1350, tempo: 52 },
  { dia: "Qua", acessos: 1180, tempo: 48 },
  { dia: "Qui", acessos: 1420, tempo: 55 },
  { dia: "Sex", acessos: 980, tempo: 38 },
  { dia: "Sáb", acessos: 650, tempo: 62 },
  { dia: "Dom", acessos: 520, tempo: 58 },
];

const topCourses = [
  { nome: "React Avançado", inscritos: 450, conclusao: 72 },
  { nome: "Node.js do Zero", inscritos: 380, conclusao: 65 },
  { nome: "TypeScript Pro", inscritos: 320, conclusao: 78 },
  { nome: "Docker & K8s", inscritos: 280, conclusao: 58 },
  { nome: "Python para Data", inscritos: 250, conclusao: 62 },
];

const conversionFunnel = [
  { etapa: "Visitantes", valor: 10000, taxa: 100 },
  { etapa: "Cadastros", valor: 2500, taxa: 25 },
  { etapa: "Início Curso", valor: 1800, taxa: 72 },
  { etapa: "50% Progresso", valor: 1100, taxa: 61 },
  { etapa: "Conclusão", valor: 630, taxa: 57 },
];

const topUsers = [
  { nome: "Ana Silva", cursos: 8, horas: 156, nivel: "Avançado" },
  { nome: "Carlos Mendes", cursos: 6, horas: 142, nivel: "Intermediário" },
  { nome: "Juliana Costa", cursos: 7, horas: 138, nivel: "Avançado" },
  { nome: "Pedro Santos", cursos: 5, horas: 125, nivel: "Intermediário" },
  { nome: "Maria Oliveira", cursos: 6, horas: 118, nivel: "Avançado" },
];

const chartConfig = {
  novos: { label: "Novos Usuários", color: "hsl(var(--chart-1))" },
  ativos: { label: "Usuários Ativos", color: "hsl(var(--chart-2))" },
  acessos: { label: "Acessos", color: "hsl(var(--chart-1))" },
  tempo: { label: "Tempo Médio (min)", color: "hsl(var(--chart-2))" },
  inscritos: { label: "Inscritos", color: "hsl(var(--chart-1))" },
  valor: { label: "Usuários", color: "hsl(var(--chart-1))" },
};

// KPIs
const kpis = {
  mau: { valor: 1520, variacao: 12.5, label: "MAU" },
  dau: { valor: 380, variacao: 8.2, label: "DAU" },
  retencao: { valor: 68, variacao: 3.1, label: "Retenção 30d" },
  nps: { valor: 72, variacao: 5, label: "NPS" },
  taxaConclusao: { valor: 45, variacao: -2.3, label: "Taxa Conclusão" },
  tempoMedio: { valor: 48, variacao: 6.8, label: "Tempo Médio (min)" },
};

const generatePlatformAnalysis = () => {
  const analysis = {
    resumoExecutivo: `A plataforma apresenta crescimento consistente com ${kpis.mau.valor} usuários ativos mensais, representando um aumento de ${kpis.mau.variacao}% em relação ao mês anterior. O engajamento se mantém saudável com ${kpis.dau.valor} usuários diários e uma taxa de retenção de ${kpis.retencao.valor}%.`,

    analiseCrescimento: `O crescimento de novos cadastros mostra tendência positiva, com média de ${Math.round(userGrowthData.reduce((acc, d) => acc + d.novos, 0) / userGrowthData.length)} novos usuários por mês nos últimos 6 meses. O mês de dezembro registrou o maior pico com ${userGrowthData[5].novos} novos cadastros. A base de usuários ativos cresceu ${Math.round((userGrowthData[5].ativos - userGrowthData[0].ativos) / userGrowthData[0].ativos * 100)}% no período.`,

    analiseEngajamento: `Frontend lidera o interesse dos usuários com ${engagementByCategory[0].acessos} acessos, seguido por Backend (${engagementByCategory[1].acessos}) e DevOps (${engagementByCategory[2].acessos}). Isso indica forte demanda por conteúdo de desenvolvimento web, sendo uma área estratégica para parcerias com empresas de tecnologia.`,

    analiseRetencao: `A distribuição de progresso mostra que ${progressDistribution[0].value}% dos usuários concluíram seus cursos, ${progressDistribution[1].value}% estão em progresso ativo, e ${progressDistribution[2].value}% estão inativos. A taxa de conversão do funil indica que ${conversionFunnel[4].taxa}% dos usuários que iniciam um curso chegam à conclusão.`,

    analiseAtividade: `Os dias de maior atividade são terça (${weeklyActivity[1].acessos} acessos) e quinta-feira (${weeklyActivity[3].acessos} acessos). Interessantemente, o tempo médio de estudo é maior nos finais de semana (${weeklyActivity[5].tempo}min no sábado), indicando sessões de estudo mais profundas.`,

    potencialPatrocinio: `Com uma audiência qualificada de ${kpis.mau.valor} desenvolvedores ativos, a plataforma oferece alcance direto a profissionais de tecnologia. O NPS de ${kpis.nps.valor} demonstra alta satisfação, e a taxa de conclusão de ${kpis.taxaConclusao.valor}% indica engajamento real com o conteúdo. Os ${topCourses.reduce((acc, c) => acc + c.inscritos, 0)} alunos inscritos nos top 5 cursos representam potencial significativo para branding de patrocinadores.`,

    recomendacoes: [
      "Investir em conteúdo de Frontend e Backend, áreas de maior demanda",
      "Criar campanhas de reengajamento para os 20% de usuários inativos",
      "Aproveitar quintas-feiras para lançamentos de conteúdo novo",
      "Desenvolver parcerias com empresas que buscam desenvolvedores web",
      "Implementar certificações para aumentar valor percebido pelos usuários",
    ],
  };

  return analysis;
};

export function AdminAnalytics() {
  const [exporting, setExporting] = useState(false);

  const generateCSV = () => {
    setExporting(true);
    const analysis = generatePlatformAnalysis();

    let csv = "RELATÓRIO DE ANALYTICS DA PLATAFORMA\n";
    csv += `Data de Geração: ${new Date().toLocaleDateString('pt-BR')}\n\n`;

    // KPIs
    csv += "=== INDICADORES CHAVE (KPIs) ===\n";
    csv += "Métrica,Valor,Variação\n";
    csv += `MAU (Usuários Ativos Mensais),${kpis.mau.valor},${kpis.mau.variacao}%\n`;
    csv += `DAU (Usuários Ativos Diários),${kpis.dau.valor},${kpis.dau.variacao}%\n`;
    csv += `Taxa de Retenção (30 dias),${kpis.retencao.valor}%,${kpis.retencao.variacao}%\n`;
    csv += `NPS (Net Promoter Score),${kpis.nps.valor},${kpis.nps.variacao}%\n`;
    csv += `Taxa de Conclusão,${kpis.taxaConclusao.valor}%,${kpis.taxaConclusao.variacao}%\n`;
    csv += `Tempo Médio por Sessão,${kpis.tempoMedio.valor} min,${kpis.tempoMedio.variacao}%\n\n`;

    // Crescimento
    csv += "=== CRESCIMENTO DE USUÁRIOS ===\n";
    csv += "Mês,Novos Usuários,Usuários Ativos\n";
    userGrowthData.forEach(d => {
      csv += `${d.month},${d.novos},${d.ativos}\n`;
    });
    csv += "\n";

    // Engajamento
    csv += "=== ENGAJAMENTO POR CATEGORIA ===\n";
    csv += "Categoria,Acessos\n";
    engagementByCategory.forEach(d => {
      csv += `${d.category},${d.acessos}\n`;
    });
    csv += "\n";

    // Top Cursos
    csv += "=== TOP CURSOS ===\n";
    csv += "Curso,Inscritos,Taxa de Conclusão\n";
    topCourses.forEach(d => {
      csv += `${d.nome},${d.inscritos},${d.conclusao}%\n`;
    });
    csv += "\n";

    // Funil
    csv += "=== FUNIL DE CONVERSÃO ===\n";
    csv += "Etapa,Usuários,Taxa de Conversão\n";
    conversionFunnel.forEach(d => {
      csv += `${d.etapa},${d.valor},${d.taxa}%\n`;
    });
    csv += "\n";

    // Análises
    csv += "=== ANÁLISE EXECUTIVA ===\n";
    csv += `"${analysis.resumoExecutivo}"\n\n`;
    csv += "=== ANÁLISE DE CRESCIMENTO ===\n";
    csv += `"${analysis.analiseCrescimento}"\n\n`;
    csv += "=== ANÁLISE DE ENGAJAMENTO ===\n";
    csv += `"${analysis.analiseEngajamento}"\n\n`;
    csv += "=== ANÁLISE DE RETENÇÃO ===\n";
    csv += `"${analysis.analiseRetencao}"\n\n`;
    csv += "=== POTENCIAL PARA PATROCINADORES ===\n";
    csv += `"${analysis.potencialPatrocinio}"\n\n`;
    csv += "=== RECOMENDAÇÕES ===\n";
    analysis.recomendacoes.forEach((r, i) => {
      csv += `${i + 1}. ${r}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `analytics-plataforma-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    setExporting(false);
  };

  const generatePDF = () => {
    setExporting(true);
    const analysis = generatePlatformAnalysis();

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      setExporting(false);
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Relatório de Analytics - Plataforma</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: 'Segoe UI', Arial, sans-serif; padding: 40px; color: #1a1a2e; line-height: 1.6; }
          .header { text-align: center; margin-bottom: 40px; padding-bottom: 20px; border-bottom: 3px solid #6366f1; }
          .header h1 { color: #6366f1; font-size: 28px; margin-bottom: 8px; }
          .header p { color: #64748b; font-size: 14px; }
          .executive-summary { background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; padding: 24px; border-radius: 12px; margin-bottom: 32px; }
          .executive-summary h2 { font-size: 18px; margin-bottom: 12px; }
          .executive-summary p { font-size: 14px; opacity: 0.95; }
          .kpi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 32px; }
          .kpi-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; text-align: center; }
          .kpi-card .value { font-size: 28px; font-weight: bold; color: #1e293b; }
          .kpi-card .label { font-size: 12px; color: #64748b; margin-top: 4px; }
          .kpi-card .change { font-size: 12px; margin-top: 4px; }
          .kpi-card .change.positive { color: #22c55e; }
          .kpi-card .change.negative { color: #ef4444; }
          .section { margin-bottom: 28px; page-break-inside: avoid; }
          .section h3 { color: #6366f1; font-size: 16px; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 2px solid #e2e8f0; }
          .section p { font-size: 14px; color: #475569; }
          table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 13px; }
          th, td { padding: 10px 12px; text-align: left; border-bottom: 1px solid #e2e8f0; }
          th { background: #f1f5f9; font-weight: 600; color: #374151; }
          .recommendations { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 16px; border-radius: 0 8px 8px 0; }
          .recommendations h3 { color: #b45309; margin-bottom: 12px; border: none; padding: 0; }
          .recommendations ol { margin-left: 20px; }
          .recommendations li { margin-bottom: 8px; color: #78350f; }
          .sponsor-highlight { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 24px; border-radius: 12px; margin: 32px 0; }
          .sponsor-highlight h3 { border: none; color: white; margin-bottom: 12px; }
          .sponsor-highlight p { opacity: 0.95; }
          .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0; text-align: center; color: #94a3b8; font-size: 12px; }
          @media print { body { padding: 20px; } .header { margin-bottom: 24px; } }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>📊 Relatório de Analytics da Plataforma</h1>
          <p>Gerado em ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}</p>
        </div>

        <div class="executive-summary">
          <h2>📋 Resumo Executivo</h2>
          <p>${analysis.resumoExecutivo}</p>
        </div>

        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="value">${kpis.mau.valor.toLocaleString()}</div>
            <div class="label">Usuários Ativos Mensais</div>
            <div class="change ${kpis.mau.variacao >= 0 ? 'positive' : 'negative'}">
              ${kpis.mau.variacao >= 0 ? '↑' : '↓'} ${Math.abs(kpis.mau.variacao)}% vs mês anterior
            </div>
          </div>
          <div class="kpi-card">
            <div class="value">${kpis.dau.valor}</div>
            <div class="label">Usuários Ativos Diários</div>
            <div class="change ${kpis.dau.variacao >= 0 ? 'positive' : 'negative'}">
              ${kpis.dau.variacao >= 0 ? '↑' : '↓'} ${Math.abs(kpis.dau.variacao)}% vs mês anterior
            </div>
          </div>
          <div class="kpi-card">
            <div class="value">${kpis.retencao.valor}%</div>
            <div class="label">Taxa de Retenção (30d)</div>
            <div class="change ${kpis.retencao.variacao >= 0 ? 'positive' : 'negative'}">
              ${kpis.retencao.variacao >= 0 ? '↑' : '↓'} ${Math.abs(kpis.retencao.variacao)}%
            </div>
          </div>
          <div class="kpi-card">
            <div class="value">${kpis.nps.valor}</div>
            <div class="label">NPS Score</div>
            <div class="change ${kpis.nps.variacao >= 0 ? 'positive' : 'negative'}">
              ${kpis.nps.variacao >= 0 ? '↑' : '↓'} ${Math.abs(kpis.nps.variacao)} pontos
            </div>
          </div>
          <div class="kpi-card">
            <div class="value">${kpis.taxaConclusao.valor}%</div>
            <div class="label">Taxa de Conclusão</div>
            <div class="change ${kpis.taxaConclusao.variacao >= 0 ? 'positive' : 'negative'}">
              ${kpis.taxaConclusao.variacao >= 0 ? '↑' : '↓'} ${Math.abs(kpis.taxaConclusao.variacao)}%
            </div>
          </div>
          <div class="kpi-card">
            <div class="value">${kpis.tempoMedio.valor}min</div>
            <div class="label">Tempo Médio/Sessão</div>
            <div class="change ${kpis.tempoMedio.variacao >= 0 ? 'positive' : 'negative'}">
              ${kpis.tempoMedio.variacao >= 0 ? '↑' : '↓'} ${Math.abs(kpis.tempoMedio.variacao)}%
            </div>
          </div>
        </div>

        <div class="section">
          <h3>📈 Crescimento de Usuários</h3>
          <p>${analysis.analiseCrescimento}</p>
          <table>
            <thead><tr><th>Mês</th><th>Novos Usuários</th><th>Usuários Ativos</th><th>Crescimento</th></tr></thead>
            <tbody>
              ${userGrowthData.map((d, i) => `
                <tr>
                  <td>${d.month}</td>
                  <td>${d.novos}</td>
                  <td>${d.ativos}</td>
                  <td>${i > 0 ? `+${Math.round((d.ativos - userGrowthData[i-1].ativos) / userGrowthData[i-1].ativos * 100)}%` : '-'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div class="section">
          <h3>🎯 Engajamento por Categoria</h3>
          <p>${analysis.analiseEngajamento}</p>
          <table>
            <thead><tr><th>Categoria</th><th>Acessos</th><th>% do Total</th></tr></thead>
            <tbody>
              ${engagementByCategory.map(d => `
                <tr>
                  <td>${d.category}</td>
                  <td>${d.acessos.toLocaleString()}</td>
                  <td>${Math.round(d.acessos / engagementByCategory.reduce((a, b) => a + b.acessos, 0) * 100)}%</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div class="section">
          <h3>🏆 Top Cursos</h3>
          <table>
            <thead><tr><th>Curso</th><th>Inscritos</th><th>Taxa de Conclusão</th></tr></thead>
            <tbody>
              ${topCourses.map(d => `
                <tr>
                  <td>${d.nome}</td>
                  <td>${d.inscritos}</td>
                  <td>${d.conclusao}%</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div class="section">
          <h3>🔄 Funil de Conversão</h3>
          <p>${analysis.analiseRetencao}</p>
          <table>
            <thead><tr><th>Etapa</th><th>Usuários</th><th>Taxa de Conversão</th></tr></thead>
            <tbody>
              ${conversionFunnel.map(d => `
                <tr>
                  <td>${d.etapa}</td>
                  <td>${d.valor.toLocaleString()}</td>
                  <td>${d.taxa}%</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div class="sponsor-highlight">
          <h3>💼 Potencial para Patrocinadores</h3>
          <p>${analysis.potencialPatrocinio}</p>
        </div>

        <div class="recommendations">
          <h3>💡 Recomendações Estratégicas</h3>
          <ol>
            ${analysis.recomendacoes.map(r => `<li>${r}</li>`).join('')}
          </ol>
        </div>

        <div class="footer">
          <p>Relatório gerado automaticamente pela plataforma de ensino</p>
        </div>
      </body>
      </html>
    `);

    printWindow.document.close();
    setTimeout(() => {
      printWindow.print();
      setExporting(false);
    }, 500);
  };

  return (
    <div className="space-y-6">
      {/* Header com exportação */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Analytics da Plataforma</h2>
          <p className="text-muted-foreground">Métricas e análises para tomada de decisão</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={generateCSV} disabled={exporting}>
            <Download className="h-4 w-4 mr-2" />
            CSV
          </Button>
          <Button onClick={generatePDF} disabled={exporting}>
            <FileText className="h-4 w-4 mr-2" />
            PDF
          </Button>
        </div>
      </div>

      {/* KPIs Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {Object.entries(kpis).map(([key, kpi]) => (
          <Card key={key}>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">
                  {kpi.valor.toLocaleString()}{key === 'retencao' || key === 'taxaConclusao' ? '%' : ''}
                  {key === 'tempoMedio' && <span className="text-sm font-normal">min</span>}
                </span>
                {kpi.variacao >= 0 ? (
                  <ArrowUp className="h-4 w-4 text-green-500" />
                ) : (
                  <ArrowDown className="h-4 w-4 text-red-500" />
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-1">{kpi.label}</p>
              <p className={`text-xs mt-1 ${kpi.variacao >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {kpi.variacao >= 0 ? '+' : ''}{kpi.variacao}%
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Gráficos - Linha 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Crescimento de Usuários */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Crescimento de Usuários
            </CardTitle>
            <CardDescription>Novos cadastros vs usuários ativos (últimos 6 meses)</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[280px] w-full">
              <AreaChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Area
                  type="monotone"
                  dataKey="ativos"
                  stackId="1"
                  stroke="hsl(var(--chart-2))"
                  fill="hsl(var(--chart-2))"
                  fillOpacity={0.3}
                />
                <Area
                  type="monotone"
                  dataKey="novos"
                  stackId="2"
                  stroke="hsl(var(--chart-1))"
                  fill="hsl(var(--chart-1))"
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Engajamento por Categoria */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Engajamento por Categoria
            </CardTitle>
            <CardDescription>Áreas de maior interesse dos usuários</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[280px] w-full">
              <BarChart data={engagementByCategory} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="category" type="category" width={100} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="acessos" fill="hsl(var(--chart-1))" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos - Linha 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Distribuição de Progresso */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              Distribuição de Progresso
            </CardTitle>
            <CardDescription>Status dos usuários na plataforma</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[220px] w-full">
              <PieChart>
                <Pie
                  data={progressDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                  labelLine={false}
                >
                  {progressDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Atividade Semanal */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Atividade Semanal
            </CardTitle>
            <CardDescription>Padrão de uso ao longo da semana</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[220px] w-full">
              <LineChart data={weeklyActivity}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="dia" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="acessos"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="tempo"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos - Linha 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Funil de Conversão */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Funil de Conversão
            </CardTitle>
            <CardDescription>Jornada do usuário na plataforma</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[280px] w-full">
              <BarChart data={conversionFunnel}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="etapa" angle={-15} textAnchor="end" height={60} />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="valor" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]}>
                  {conversionFunnel.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={`hsl(var(--chart-1) / ${1 - index * 0.15})`}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Top Cursos */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              Top 5 Cursos
            </CardTitle>
            <CardDescription>Cursos mais populares da plataforma</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topCourses.map((course, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="w-6 h-6 rounded-full p-0 flex items-center justify-center">
                        {index + 1}
                      </Badge>
                      <span className="font-medium text-sm">{course.nome}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{course.inscritos} inscritos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Progress value={course.conclusao} className="h-2 flex-1" />
                    <span className="text-xs text-muted-foreground w-12">{course.conclusao}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Usuários mais ativos */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Usuários Mais Ativos
          </CardTitle>
          <CardDescription>Top 5 usuários com maior engajamento</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-medium">Usuário</th>
                <th className="text-left py-3 px-4 font-medium">Cursos</th>
                <th className="text-left py-3 px-4 font-medium">Horas</th>
                <th className="text-left py-3 px-4 font-medium">Nível</th>
              </tr>
              </thead>
              <tbody>
              {topUsers.map((user, index) => (
                <tr key={index} className="border-b last:border-0">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="w-6 h-6 rounded-full p-0 flex items-center justify-center text-xs">
                        {index + 1}
                      </Badge>
                      {user.nome}
                    </div>
                  </td>
                  <td className="py-3 px-4">{user.cursos} cursos</td>
                  <td className="py-3 px-4">{user.horas}h</td>
                  <td className="py-3 px-4">
                    <Badge variant={user.nivel === "Avançado" ? "default" : "secondary"}>
                      {user.nivel}
                    </Badge>
                  </td>
                </tr>
              ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
