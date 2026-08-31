import { http, HttpResponse } from 'msw';
import { mockSupportList } from '../supportMockData';

export const supportHandlers = [
  http.get(`/api/v1/support`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockSupportList,
        totalElements: mockSupportList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Support records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/support/:id`, ({ params }) => {
    const item = mockSupportList.find((i) => i.id === params.id) || mockSupportList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Support record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/support`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `support-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Support record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
