import { http, HttpResponse } from 'msw';
import { mockExpensesList } from '../expensesMockData';

export const expensesHandlers = [
  http.get(`/api/v1/expenses`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        content: mockExpensesList,
        totalElements: mockExpensesList.length,
        totalPages: 1,
        pageNumber: 0,
        pageSize: 20,
        first: true,
        last: true,
      },
      message: 'Expenses records retrieved successfully',
      timestamp: new Date().toISOString(),
    });
  }),

  http.get(`/api/v1/expenses/:id`, ({ params }) => {
    const item = mockExpensesList.find((i) => i.id === params.id) || mockExpensesList[0];
    return HttpResponse.json({
      success: true,
      data: item,
      message: 'Expenses record found',
      timestamp: new Date().toISOString(),
    });
  }),

  http.post(`/api/v1/expenses`, async ({ request }) => {
    const body = (await request.json()) as any;
    const newItem = {
      id: `expenses-uuid-${Date.now()}`,
      tenantId: '11111111-1111-1111-1111-111111111111',
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
    return HttpResponse.json({
      success: true,
      data: newItem,
      message: 'Expenses record created',
      timestamp: new Date().toISOString(),
    }, { status: 201 });
  }),
];
