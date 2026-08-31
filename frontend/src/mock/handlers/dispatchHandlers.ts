import { http, HttpResponse } from 'msw';
import { mockDispatchList } from '../dispatchMockData';

export const dispatchHandlers = [
  http.get(`/api/v1/dispatch`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockDispatchList,
        totalElements: mockDispatchList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Dispatch records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/dispatch/:id`, ({ params }) => {
    const item = mockDispatchList.find((i) => i.id === params.id) || mockDispatchList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Dispatch record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/dispatch`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `dispatch-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Dispatch record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
