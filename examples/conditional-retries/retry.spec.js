const { test, expect } = require('@playwright/test');

test.beforeAll(({}, testInfo) => {
  if (testInfo.retry === 0)
    throw new Error('transient setup error');
});

test('first', () => {});
test('second', () => expect(1).toBe(2));
