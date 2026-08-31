import { http, HttpResponse } from 'msw';
import { mockBillingList } from '../billingMockData';

export const billingHandlers = [
  http.get(`/api/v1/billing`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockBillingList,
        totalElements: mockBillingList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Billing records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/billing/:id`, ({ params }) => {
    const item = mockBillingList.find((i) => i.id === params.id) || mockBillingList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Billing record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/billing`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `billing-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Billing record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
