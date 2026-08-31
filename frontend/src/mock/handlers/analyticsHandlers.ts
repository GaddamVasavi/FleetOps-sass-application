import { http, HttpResponse } from 'msw';
import { mockAnalyticsList } from '../analyticsMockData';

export const analyticsHandlers = [
  http.get(`/api/v1/analytics`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockAnalyticsList,
        totalElements: mockAnalyticsList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Analytics records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/analytics/:id`, ({ params }) => {
    const item = mockAnalyticsList.find((i) => i.id === params.id) || mockAnalyticsList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Analytics record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/analytics`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `analytics-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Analytics record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
