import { http, HttpResponse } from 'msw';
import { mockComplianceList } from '../complianceMockData';

export const complianceHandlers = [
  http.get(`/api/v1/compliance`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockComplianceList,
        totalElements: mockComplianceList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Compliance records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/compliance/:id`, ({ params }) => {
    const item = mockComplianceList.find((i) => i.id === params.id) || mockComplianceList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Compliance record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/compliance`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `compliance-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Compliance record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
