import { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';

// Importaciones directas de MUI
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';

// Iconos
import Assignment from '@mui/icons-material/Assignment';
import CheckCircle from '@mui/icons-material/CheckCircle';
import Warning from '@mui/icons-material/Warning';
import Flag from '@mui/icons-material/Flag';
import TrendingUp from '@mui/icons-material/TrendingUp';

// --- TIPOS (Mismos del ejemplo anterior) ---
export interface Milestone {
  title: string;
  description?: string;
  date: number;
}

export interface Project {
  id: string;
  title: string;
  description?: string;
  startDate: string;
  endDate: string;
  acceptanceCriteria: string[];
  milestones: Milestone[];
  imagesUrls: string[];
}

// --- MOCK DATA ---
const mockProjects: Project[] = [
  {
    id: '1',
    title: 'Festival',
    description: 'Descripción válida.',
    startDate: '2023-10-01',
    endDate: '2023-12-01',
    acceptanceCriteria: [],
    milestones: [
      { title: 'M1', date: 1698796800000 },
      { title: 'M2', date: 1701388800000 },
    ],
    imagesUrls: ['url1', 'url2'], // Saludable
  },
  {
    id: '2',
    title: 'Feria de artistas',
    description: '', // Sin descripción -> Crítico
    startDate: '2023-11-01',
    endDate: '2024-01-20',
    acceptanceCriteria: [],
    milestones: [{ title: 'M1', date: 1704067200000 }],
    imagesUrls: ['url1'], // < 2 imagenes -> Crítico
  },
  {
    id: '3',
    title: 'Vista de los monumentos',
    description: 'Monumentos visibles',
    startDate: '2024-01-01',
    endDate: '2024-03-01',
    acceptanceCriteria: [],
    milestones: [
      { title: 'Alpha', date: 1706745600000 },
      { title: 'Beta', date: 1707955200000 },
      { title: 'Release', date: 1709251200000 },
    ],
    imagesUrls: ['url1', 'url2', 'url3'], // Saludable
  },
  {
    id: '4',
    title: 'Feria de pintura',
    description: 'Feria para disfrutar de la pintura',
    startDate: '2023-09-01',
    endDate: '2023-09-30',
    acceptanceCriteria: [],
    milestones: [],
    imagesUrls: [], // 0 imagenes -> Crítico
  },
];

// --- COLORES PARA GRÁFICAS ---
const COLORS = ['#2e7d32', '#d32f2f']; // Verde (Saludable), Rojo (Crítico)

// --- COMPONENTES AUXILIARES ---

interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

const StatCard = ({ title, value, icon, color, bgColor }: StatCardProps) => (
  <Card sx={{ height: '100%', boxShadow: 3 }}>
    <CardContent>
      <Stack direction="row" alignItems="center" spacing={2}>
        <Avatar sx={{ bgcolor: bgColor, color: color, width: 56, height: 56 }}>
          {icon}
        </Avatar>
        <Box>
          <Typography
            color="text.secondary"
            variant="subtitle2"
            textTransform="uppercase"
          >
            {title}
          </Typography>
          <Typography variant="h4" fontWeight="bold">
            {value}
          </Typography>
        </Box>
      </Stack>
    </CardContent>
  </Card>
);

// --- VISTA PRINCIPAL DEL DASHBOARD ---

export const DashboardView = () => {
  // 1. Procesamiento de Datos (Memoized para rendimiento)
  const kpiData = useMemo(() => {
    let healthyCount = 0;
    let criticalCount = 0;
    let totalMilestones = 0;
    let milestonesPerMonth: Record<string, number> = {};

    mockProjects.forEach((p) => {
      // Reglas de negocio
      const hasTitle = !!p.title;
      const hasDescription = !!p.description && p.description.trim().length > 0;
      const hasEnoughImages = p.imagesUrls.length >= 2;
      const isHealthy = hasTitle && hasDescription && hasEnoughImages;

      if (isHealthy) healthyCount++;
      else criticalCount++;

      // Contar hitos
      totalMilestones += p.milestones.length;

      // Agrupar hitos por mes (para gráfica de línea)
      p.milestones.forEach((m) => {
        const date = new Date(m.date);
        const key = `${date.getFullYear()}-${String(
          date.getMonth() + 1
        ).padStart(2, '0')}`; // YYYY-MM
        milestonesPerMonth[key] = (milestonesPerMonth[key] || 0) + 1;
      });
    });

    // Formatear datos para Recharts
    const healthData = [
      { name: 'Saludables', value: healthyCount },
      { name: 'Críticos', value: criticalCount },
    ];

    const projectCompositionData = mockProjects.map((p) => ({
      name: p.title.substring(0, 10) + '...', // Truncar nombre largo
      hitos: p.milestones.length,
      criterios: p.acceptanceCriteria.length,
    }));

    // Ordenar cronológicamente los hitos
    const milestoneTrendData = Object.entries(milestonesPerMonth)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([date, count]) => ({ date, hitos: count }));

    return {
      totalProjects: mockProjects.length,
      healthyCount,
      criticalCount,
      totalMilestones,
      healthData,
      projectCompositionData,
      milestoneTrendData,
    };
  }, []);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Dashboard de Proyectos
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Visión general del estado, riesgos y progreso de la cartera.
        </Typography>
        <Divider sx={{ mt: 2 }} />
      </Box>

      {/* SECCIÓN 1: TARJETAS DE KPIs */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Proyectos"
            value={kpiData.totalProjects}
            icon={<Assignment />}
            color="#1976d2"
            bgColor="#e3f2fd"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Proyectos Saludables"
            value={kpiData.healthyCount}
            icon={<CheckCircle />}
            color="#2e7d32"
            bgColor="#e8f5e9"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="En Riesgo / Críticos"
            value={kpiData.criticalCount}
            icon={<Warning />}
            color="#d32f2f"
            bgColor="#ffebee"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Hitos Totales"
            value={kpiData.totalMilestones}
            icon={<Flag />}
            color="#ed6c02"
            bgColor="#fff3e0"
          />
        </Grid>
      </Grid>

      {/* SECCIÓN 2: GRÁFICAS */}
      <Grid container spacing={3}>
        {/* Gráfica Circular: Salud del Proyecto */}
        <Grid item xs={12} md={4}>
          <Paper
            sx={{ p: 3, height: 400, display: 'flex', flexDirection: 'column' }}
          >
            <Typography variant="h6" gutterBottom>
              Salud de la Cartera
            </Typography>
            <Box sx={{ flexGrow: 1, width: '100%', minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={kpiData.healthData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {kpiData.healthData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => [`${value} Proyectos`, 'Cantidad']}
                  />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        {/* Gráfica de Barras: Hitos por Proyecto */}
        <Grid item xs={12} md={8}>
          <Paper
            sx={{ p: 3, height: 400, display: 'flex', flexDirection: 'column' }}
          >
            <Typography variant="h6" gutterBottom>
              Complejidad por Proyecto (Hitos)
            </Typography>
            <Box sx={{ flexGrow: 1, width: '100%', minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={kpiData.projectCompositionData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar
                    name="Hitos Definidos"
                    dataKey="hitos"
                    fill="#8884d8"
                    barSize={50}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        {/* Gráfica de Línea: Tendencia de Hitos (Timeline) */}
        <Grid item xs={12}>
          <Paper
            sx={{ p: 3, height: 350, display: 'flex', flexDirection: 'column' }}
          >
            <Stack direction="row" alignItems="center" gap={1} mb={2}>
              <TrendingUp color="primary" />
              <Typography variant="h6">
                Cronograma de Entregas (Hitos por Mes)
              </Typography>
            </Stack>

            <Box sx={{ flexGrow: 1, width: '100%', minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={kpiData.milestoneTrendData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis allowDecimals={false} />
                  <Tooltip labelFormatter={(label) => `Mes: ${label}`} />
                  <Legend />
                  <Line
                    type="monotone"
                    name="Hitos a Entregar"
                    dataKey="hitos"
                    stroke="#ed6c02"
                    strokeWidth={3}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};
