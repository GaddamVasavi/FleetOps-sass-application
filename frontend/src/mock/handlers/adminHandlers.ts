import { http, HttpResponse } from 'msw';
import { mockAdminList } from '../adminMockData';

export const adminHandlers = [
  http.get(`/api/v1/admin`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockAdminList,
        totalElements: mockAdminList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Admin records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/admin/:id`, ({ params }) => {
    const item = mockAdminList.find((i) => i.id === params.id) || mockAdminList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Admin record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/admin`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `admin-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Admin record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
