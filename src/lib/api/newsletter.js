import { mockRequest } from './client.js';

/**
 * Subscribes an email to the newsletter. Mock: nothing is stored or sent.
 *
 * @param {string} _email
 * @returns {Promise<void>}
 */
export function subscribeToNewsletter(_email) {
  return mockRequest(() => undefined);
}
