import { http, HttpResponse } from 'msw';
import { mockVehiclesList } from '../vehiclesMockData';

export const vehiclesHandlers = [
  http.get(`/api/v1/vehicles`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockVehiclesList,
        totalElements: mockVehiclesList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Vehicles records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/vehicles/:id`, ({ params }) => {
    const item = mockVehiclesList.find((i) => i.id === params.id) || mockVehiclesList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Vehicles record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/vehicles`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `vehicles-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Vehicles record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
