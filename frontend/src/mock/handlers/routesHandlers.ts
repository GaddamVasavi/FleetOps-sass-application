import { http, HttpResponse } from 'msw';
import { mockRoutesList } from '../routesMockData';

export const routesHandlers = [
  http.get(`/api/v1/routes`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockRoutesList,
        totalElements: mockRoutesList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Routes records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/routes/:id`, ({ params }) => {
    const item = mockRoutesList.find((i) => i.id === params.id) || mockRoutesList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Routes record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/routes`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `routes-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Routes record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
