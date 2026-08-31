import { http, HttpResponse } from 'msw';
import { mockTripsList } from '../tripsMockData';

export const tripsHandlers = [
  http.get(`/api/v1/trips`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockTripsList,
        totalElements: mockTripsList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Trips records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/trips/:id`, ({ params }) => {
    const item = mockTripsList.find((i) => i.id === params.id) || mockTripsList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Trips record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/trips`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `trips-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Trips record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
