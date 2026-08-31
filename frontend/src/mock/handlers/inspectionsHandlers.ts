import { http, HttpResponse } from 'msw';
import { mockInspectionsList } from '../inspectionsMockData';

export const inspectionsHandlers = [
  http.get(`/api/v1/inspections`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockInspectionsList,
        totalElements: mockInspectionsList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Inspections records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/inspections/:id`, ({ params }) => {
    const item = mockInspectionsList.find((i) => i.id === params.id) || mockInspectionsList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Inspections record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/inspections`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `inspections-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Inspections record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
