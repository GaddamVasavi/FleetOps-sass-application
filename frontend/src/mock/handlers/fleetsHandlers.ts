import { http, HttpResponse } from 'msw';
import { mockFleetsList } from '../fleetsMockData';

export const fleetsHandlers = [
  http.get(`/api/v1/fleets`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockFleetsList,
        totalElements: mockFleetsList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Fleets records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/fleets/:id`, ({ params }) => {
    const item = mockFleetsList.find((i) => i.id === params.id) || mockFleetsList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Fleets record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/fleets`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `fleets-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Fleets record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
