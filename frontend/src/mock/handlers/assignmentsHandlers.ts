import { http, HttpResponse } from 'msw';
import { mockAssignmentsList } from '../assignmentsMockData';

export const assignmentsHandlers = [
  http.get(`/api/v1/assignments`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockAssignmentsList,
        totalElements: mockAssignmentsList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Assignments records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/assignments/:id`, ({ params }) => {
    const item = mockAssignmentsList.find((i) => i.id === params.id) || mockAssignmentsList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Assignments record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/assignments`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `assignments-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Assignments record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
