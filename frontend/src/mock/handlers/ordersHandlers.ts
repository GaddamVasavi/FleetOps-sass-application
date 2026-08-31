import { http, HttpResponse } from 'msw';
import { mockOrdersList } from '../ordersMockData';

export const ordersHandlers = [
  http.get(`/api/v1/orders`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockOrdersList,
        totalElements: mockOrdersList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Orders records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/orders/:id`, ({ params }) => {
    const item = mockOrdersList.find((i) => i.id === params.id) || mockOrdersList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Orders record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/orders`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `orders-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Orders record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
