import { mockRequest } from './client.js';

/**
 * Sends a question about one property, a request to find one, or a general message.
 * Mock: nothing is stored or sent.
 *
 * @param {{ kind: 'property' | 'request' | 'contact' } & Record<string, string | boolean>} _inquiry
 * @returns {Promise<void>}
 */
export function submitInquiry(_inquiry) {
  return mockRequest(() => undefined);
}
