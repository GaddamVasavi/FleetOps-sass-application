import { http, HttpResponse } from 'msw';
import { mockFuelList } from '../fuelMockData';

export const fuelHandlers = [
  http.get(`/api/v1/fuel`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockFuelList,
        totalElements: mockFuelList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Fuel records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/fuel/:id`, ({ params }) => {
    const item = mockFuelList.find((i) => i.id === params.id) || mockFuelList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Fuel record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/fuel`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `fuel-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Fuel record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
