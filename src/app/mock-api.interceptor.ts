import {
  HttpErrorResponse,
  HttpEvent,
  HttpInterceptorFn,
  HttpResponse,
} from '@angular/common/http';
import { Observable, delay, of, throwError } from 'rxjs';

export interface Order {
  id: number;
  item: string;
  qty: number;
}

/** Matikan error acak dengan `randomError: false`. */
export const MOCK_CONFIG = { randomError: true, errorRate: 0.1 };

let db: Order[] = [
  { id: 1, item: 'Keyboard', qty: 2 },
  { id: 2, item: 'Mouse', qty: 5 },
];

function fail(url: string, status: number, wait: number): Observable<HttpEvent<unknown>> {
  return throwError(() => new HttpErrorResponse({ status, url })).pipe(delay(wait));
}

export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith('/api/orders')) return next(req);

  const wait = 400 + Math.random() * 400;
  if (MOCK_CONFIG.randomError && Math.random() < MOCK_CONFIG.errorRate) {
    return fail(req.url, 500, wait);
  }

  const byId = /^\/api\/orders\/(\d+)$/.exec(req.url);
  let body: unknown;
  let status = 200;

  if (req.method === 'GET' && byId) {
    const found = db.find((o) => o.id === Number(byId[1]));
    if (!found) return fail(req.url, 404, wait);
    body = found;
  } else if (req.method === 'GET' && req.url === '/api/orders') {
    body = db;
  } else if (req.method === 'POST' && req.url === '/api/orders') {
    const order: Order = { ...(req.body as Omit<Order, 'id'>), id: Date.now() };
    db = [...db, order];
    body = order;
    status = 201;
  } else {
    return next(req);
  }

  return of(new HttpResponse({ status, body })).pipe(delay(wait));
};
