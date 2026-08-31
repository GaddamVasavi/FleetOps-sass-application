import { http, HttpResponse } from 'msw';
import { mockUsersList } from '../usersMockData';

export const usersHandlers = [
  http.get(`/api/v1/users`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockUsersList,
        totalElements: mockUsersList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Users records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/users/:id`, ({ params }) => {
    const item = mockUsersList.find((i) => i.id === params.id) || mockUsersList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Users record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/users`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `users-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Users record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
