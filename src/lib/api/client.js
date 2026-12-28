const RESPONSE_TIME = 400;
const FAILURE_KEY = 'estatein:fail-requests';

// Reading storage throws when the browser blocks it. Requests must still work then.
function shouldFail() {
  try {
    return Boolean(sessionStorage.getItem(FAILURE_KEY));
  } catch {
    return false;
  }
}

/**
 * Stands in for `fetch` until there is a real backend: waits, then answers with `getResponse()`.
 * To see the error states, run `sessionStorage.setItem('estatein:fail-requests', '1')`
 * in the browser console. Remove the item to go back to normal.
 *
 * @template T
 * @param {() => T} getResponse
 * @returns {Promise<T>}
 */
export async function mockRequest(getResponse) {
  await new Promise((resolve) => {
    setTimeout(resolve, RESPONSE_TIME);
  });
  if (shouldFail()) throw new Error('Mock request failed');
  return getResponse();
}
