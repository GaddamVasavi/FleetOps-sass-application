import { http, HttpResponse } from 'msw';
import { mockNotificationsList } from '../notificationsMockData';

export const notificationsHandlers = [
  http.get(`/api/v1/notifications`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockNotificationsList,
        totalElements: mockNotificationsList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Notifications records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/notifications/:id`, ({ params }) => {
    const item = mockNotificationsList.find((i) => i.id === params.id) || mockNotificationsList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Notifications record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/notifications`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `notifications-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Notifications record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
