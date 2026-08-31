import { http, HttpResponse } from 'msw';
import { mockDeliveriesList } from '../deliveriesMockData';

export const deliveriesHandlers = [
  http.get(`/api/v1/deliveries`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockDeliveriesList,
        totalElements: mockDeliveriesList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Deliveries records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/deliveries/:id`, ({ params }) => {
    const item = mockDeliveriesList.find((i) => i.id === params.id) || mockDeliveriesList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Deliveries record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/deliveries`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `deliveries-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Deliveries record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
