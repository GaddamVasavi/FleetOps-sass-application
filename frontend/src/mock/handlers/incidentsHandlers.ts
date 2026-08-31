import { http, HttpResponse } from 'msw';
import { mockIncidentsList } from '../incidentsMockData';

export const incidentsHandlers = [
  http.get(`/api/v1/incidents`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockIncidentsList,
        totalElements: mockIncidentsList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Incidents records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/incidents/:id`, ({ params }) => {
    const item = mockIncidentsList.find((i) => i.id === params.id) || mockIncidentsList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Incidents record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/incidents`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `incidents-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Incidents record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
