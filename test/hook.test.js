const test = require('node:test')
const assert = require('node:assert/strict')
const register = require('../index.js')

test('registers an items.create action per configured collection', () => {
  const actions = {}
  const logs = []
  register(
    { action: (evt, fn) => (actions[evt] = fn) },
    {
      env: {
        DESKCREW_WIDGET_KEY: 'pub_abc12345',
        DESKCREW_SITE_URL: 'https://x.y',
        DESKCREW_COLLECTIONS: 'contact_form, feedback',
      },
      logger: { info: (m) => logs.push(m), warn: (m) => logs.push(m) },
    },
  )
  assert.deepEqual(Object.keys(actions).sort(), [
    'contact_form.items.create',
    'feedback.items.create',
  ])
})

test('stays idle without a key or collections', () => {
  const logs = []
  register(
    { action: () => assert.fail('should not register') },
    { env: {}, logger: { info: (m) => logs.push(m), warn: () => {} } },
  )
  assert.match(logs[0], /idle/)
})
