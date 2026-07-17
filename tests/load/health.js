import http from 'k6/http';
import { check } from 'k6';

export const options = {
  vus: 20,
  duration: '1m',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<250'],
  },
};

const baseUrl = __ENV.BASE_URL || 'http://127.0.0.1:3000';

export default function () {
  const response = http.get(`${baseUrl}/api/health`);
  check(response, {
    'health returns 200': (result) => result.status === 200,
    'health returns ok': (result) => result.json('status') === 'ok',
  });
}
