import { dashboardMetrics, modules, reports, uiScreens } from '@dms/shared';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {})
    },
    cache: 'no-store'
  });
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function getExecutiveDashboard() {
  try {
    return await request<any>('/dashboard/executive');
  } catch {
    return {
      metrics: dashboardMetrics,
      charts: {
        salesTrend: [
          { label: 'Jan', value: 320 },
          { label: 'Feb', value: 360 },
          { label: 'Mar', value: 410 },
          { label: 'Apr', value: 430 },
          { label: 'May', value: 482 },
          { label: 'Jun', value: 518 }
        ],
        collectionTrend: [
          { label: 'Cash', value: 24 },
          { label: 'UPI', value: 39 },
          { label: 'Bank', value: 27 },
          { label: 'Cheque', value: 10 }
        ]
      },
      leaders: {
        territories: [
          { name: 'North Zone', sales: '₹1.42Cr', growth: '+14.2%' },
          { name: 'West Zone', sales: '₹1.18Cr', growth: '+11.7%' },
          { name: 'South Zone', sales: '₹1.06Cr', growth: '+9.4%' }
        ],
        distributors: [
          { name: 'Aarav Distributors', fillRate: '96%', sales: '₹64.2L' },
          { name: 'Medline Supply Co', fillRate: '94%', sales: '₹58.1L' },
          { name: 'FreshRoute Wholesale', fillRate: '91%', sales: '₹52.5L' }
        ]
      },
      alerts: {
        lowStock: [
          { sku: 'SKU-FMCG-001', product: 'Premium Basmati Rice 5kg', warehouse: 'Delhi DC', available: 28, reorderPoint: 120 },
          { sku: 'SKU-PHARMA-014', product: 'Vitamin C 500mg Strip', warehouse: 'Mumbai Pharma Hub', available: 42, reorderPoint: 200 },
          { sku: 'SKU-RTL-091', product: 'Detergent Liquid 1L', warehouse: 'Bengaluru DC', available: 16, reorderPoint: 90 }
        ]
      },
      aiInsights: [
        'Demand for Premium Basmati Rice is forecast to exceed available stock in 9 days.',
        'Collection risk is rising among retailers with overdue invoices above 60 days.',
        'Three delivery routes can be resequenced to reduce travel time by 11%.'
      ]
    };
  }
}

export async function getModuleRecords(slug: string) {
  try {
    return await request<{ total: number; data: any[] }>(`/modules/${slug}/records`);
  } catch {
    return {
      total: 8,
      data: Array.from({ length: 8 }, (_, index) => ({
        id: `${slug}_${index}`,
        code: `${slug.slice(0, 3).toUpperCase()}-${String(index + 1).padStart(4, '0')}`,
        name: `${modules.find((module) => module.slug === slug)?.name ?? slug} Record ${index + 1}`,
        status: ['Active', 'Pending', 'Closed'][index % 3],
        territory: ['North', 'West', 'South', 'East'][index % 4],
        value: Math.round(24000 + index * 18000),
        updatedAt: new Date().toISOString()
      }))
    };
  }
}

export const sharedData = {
  modules,
  reports,
  uiScreens
};
