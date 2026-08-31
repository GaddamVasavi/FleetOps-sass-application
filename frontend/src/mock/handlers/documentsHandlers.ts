import { http, HttpResponse } from 'msw';
import { mockDocumentsList } from '../documentsMockData';

export const documentsHandlers = [
  http.get(`/api/v1/documents`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockDocumentsList,
        totalElements: mockDocumentsList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Documents records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/documents/:id`, ({ params }) => {
    const item = mockDocumentsList.find((i) => i.id === params.id) || mockDocumentsList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Documents record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/documents`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `documents-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Documents record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
