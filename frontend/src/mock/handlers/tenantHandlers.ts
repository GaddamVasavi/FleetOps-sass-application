import { http, HttpResponse } from 'msw';
import { mockTenantList } from '../tenantMockData';

export const tenantHandlers = [
  http.get(`/api/v1/tenant`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockTenantList,
        totalElements: mockTenantList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Tenant records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/tenant/:id`, ({ params }) => {
    const item = mockTenantList.find((i) => i.id === params.id) || mockTenantList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Tenant record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/tenant`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `tenant-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Tenant record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
