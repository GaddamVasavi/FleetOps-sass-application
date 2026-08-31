import { http, HttpResponse } from 'msw';
import { mockShipmentsList } from '../shipmentsMockData';

export const shipmentsHandlers = [
  http.get(`/api/v1/shipments`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockShipmentsList,
        totalElements: mockShipmentsList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Shipments records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/shipments/:id`, ({ params }) => {
    const item = mockShipmentsList.find((i) => i.id === params.id) || mockShipmentsList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Shipments record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/shipments`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `shipments-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Shipments record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
