import { http, HttpResponse } from 'msw';
import { mockWarehousesList } from '../warehousesMockData';

export const warehousesHandlers = [
  http.get(`/api/v1/warehouses`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockWarehousesList,
        totalElements: mockWarehousesList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Warehouses records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/warehouses/:id`, ({ params }) => {
    const item = mockWarehousesList.find((i) => i.id === params.id) || mockWarehousesList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Warehouses record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/warehouses`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `warehouses-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Warehouses record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
