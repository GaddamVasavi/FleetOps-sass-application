import { http, HttpResponse } from 'msw';
import { mockAuditList } from '../auditMockData';

export const auditHandlers = [
  http.get(`/api/v1/audit`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockAuditList,
        totalElements: mockAuditList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Audit records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/audit/:id`, ({ params }) => {
    const item = mockAuditList.find((i) => i.id === params.id) || mockAuditList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Audit record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/audit`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `audit-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Audit record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
