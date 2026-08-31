import { http, HttpResponse } from 'msw';
import { mockTrackingList } from '../trackingMockData';

export const trackingHandlers = [
  http.get(`/api/v1/tracking`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockTrackingList,
        totalElements: mockTrackingList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Tracking records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/tracking/:id`, ({ params }) => {
    const item = mockTrackingList.find((i) => i.id === params.id) || mockTrackingList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Tracking record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/tracking`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `tracking-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Tracking record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
