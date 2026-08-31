import { http, HttpResponse } from 'msw';
import { mockMaintenanceList } from '../maintenanceMockData';

export const maintenanceHandlers = [
  http.get(`/api/v1/maintenance`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockMaintenanceList,
        totalElements: mockMaintenanceList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Maintenance records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/maintenance/:id`, ({ params }) => {
    const item = mockMaintenanceList.find((i) => i.id === params.id) || mockMaintenanceList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Maintenance record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/maintenance`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `maintenance-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Maintenance record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
