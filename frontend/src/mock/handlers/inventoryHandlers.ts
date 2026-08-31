import { http, HttpResponse } from 'msw';
import { mockInventoryList } from '../inventoryMockData';

export const inventoryHandlers = [
  http.get(`/api/v1/inventory`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockInventoryList,
        totalElements: mockInventoryList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Inventory records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/inventory/:id`, ({ params }) => {
    const item = mockInventoryList.find((i) => i.id === params.id) || mockInventoryList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Inventory record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/inventory`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `inventory-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Inventory record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
