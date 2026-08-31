import { http, HttpResponse } from 'msw';
import { mockDriversList } from '../driversMockData';

export const driversHandlers = [
  http.get(`/api/v1/drivers`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockDriversList,
        totalElements: mockDriversList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Drivers records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/drivers/:id`, ({ params }) => {
    const item = mockDriversList.find((i) => i.id === params.id) || mockDriversList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Drivers record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/drivers`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `drivers-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Drivers record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
