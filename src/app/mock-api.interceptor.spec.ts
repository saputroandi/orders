import { HttpErrorResponse, HttpHandlerFn, HttpRequest, HttpResponse } from '@angular/common/http';
import { fakeAsync, tick } from '@angular/core/testing';
import { of } from 'rxjs';
import { MOCK_CONFIG, Order, mockApiInterceptor } from './mock-api.interceptor';

const passthrough: HttpHandlerFn = () => of(new HttpResponse({ status: 200, body: 'passthrough' }));

interface Outcome {
  res?: HttpResponse<unknown>;
  err?: HttpErrorResponse;
}

function run(req: HttpRequest<unknown>): Outcome {
  const out: Outcome = {};
  mockApiInterceptor(req, passthrough).subscribe({
    next: (e) => {
      if (e instanceof HttpResponse) out.res = e;
    },
    error: (e: HttpErrorResponse) => (out.err = e),
  });
  tick(1000); // delay mock maksimum 800ms
  return out;
}

describe('mockApiInterceptor', () => {
  const original = { ...MOCK_CONFIG };

  beforeEach(() => {
    MOCK_CONFIG.randomError = false;
  });

  afterEach(() => {
    Object.assign(MOCK_CONFIG, original);
  });

  it('passes through non-matching URLs', fakeAsync(() => {
    const { res } = run(new HttpRequest('GET', '/other'));
    expect(res?.body).toBe('passthrough');
  }));

  it('GET /api/orders returns the list', fakeAsync(() => {
    const { res } = run(new HttpRequest('GET', '/api/orders'));
    expect(res?.status).toBe(200);
    expect(Array.isArray(res?.body)).toBeTrue();
  }));

  it('GET /api/orders/:id returns one order', fakeAsync(() => {
    const { res } = run(new HttpRequest('GET', '/api/orders/1'));
    expect((res?.body as Order).id).toBe(1);
  }));

  it('GET /api/orders/:id returns 404 when missing', fakeAsync(() => {
    const { err } = run(new HttpRequest('GET', '/api/orders/999999'));
    expect(err?.status).toBe(404);
  }));

  it('POST /api/orders creates an order (201) that shows up in the list', fakeAsync(() => {
    const created = run(new HttpRequest('POST', '/api/orders', { item: 'Monitor', qty: 1 }));
    expect(created.res?.status).toBe(201);
    const id = (created.res?.body as Order).id;

    const list = run(new HttpRequest('GET', '/api/orders'));
    expect((list.res?.body as Order[]).some((o) => o.id === id)).toBeTrue();
  }));

  it('returns 500 when the random error triggers', fakeAsync(() => {
    MOCK_CONFIG.randomError = true;
    MOCK_CONFIG.errorRate = 1;
    const { err } = run(new HttpRequest('GET', '/api/orders'));
    expect(err?.status).toBe(500);
  }));
});
