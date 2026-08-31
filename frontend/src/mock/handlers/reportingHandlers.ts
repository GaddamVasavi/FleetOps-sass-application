import { http, HttpResponse } from 'msw';
import { mockReportingList } from '../reportingMockData';

export const reportingHandlers = [
  http.get(`/api/v1/reporting`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockReportingList,
        totalElements: mockReportingList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Reporting records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/reporting/:id`, ({ params }) => {
    const item = mockReportingList.find((i) => i.id === params.id) || mockReportingList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Reporting record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/reporting`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `reporting-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Reporting record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
