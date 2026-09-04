'use strict'

const { mapEntryToTicket, submitTicket, validKey } = require('./lib/ticket.js')

/**
 * Environment (the Directus .env):
 *   DESKCREW_WIDGET_KEY   pub_... from your DeskCrew dashboard (Install page)   required
 *   DESKCREW_SITE_URL     the site your widget runs on, e.g. https://www.example.com  required
 *   DESKCREW_COLLECTIONS  comma-separated collections to forward, e.g. contact_form,feedback
 *   DESKCREW_FIELD_NAME   field holding the sender's name      (default: name)
 *   DESKCREW_FIELD_EMAIL  field holding the sender's email     (default: email)
 *   DESKCREW_FIELD_MESSAGE field holding the message           (default: message)
 *
 * Every item created in a listed collection becomes a DeskCrew ticket. Items without an
 * email or a message are skipped; sending is best-effort and never blocks the create.
 */
module.exports = function registerDeskcrewHook({ action }, { env, logger }) {
  const config = {
    widgetKey: env.DESKCREW_WIDGET_KEY,
    siteUrl: env.DESKCREW_SITE_URL,
    appUrl: env.DESKCREW_APP_URL,
  }
  const collections = String(env.DESKCREW_COLLECTIONS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  const fields = {
    name: env.DESKCREW_FIELD_NAME || 'name',
    email: env.DESKCREW_FIELD_EMAIL || 'email',
    message: env.DESKCREW_FIELD_MESSAGE || 'message',
  }
  if (!validKey(config.widgetKey) || collections.length === 0) {
    logger.info(
      'deskcrew: set DESKCREW_WIDGET_KEY and DESKCREW_COLLECTIONS to forward items as tickets; idle for now',
    )
    return
  }
  for (const collection of collections) {
    action(`${collection}.items.create`, async (meta) => {
      const ticket = mapEntryToTicket(meta.payload || {}, fields)
      if (!ticket) return
      const ok = await submitTicket(config, ticket)
      if (!ok) logger.warn(`deskcrew: ticket from ${collection} #${meta.key} was not accepted`)
    })
  }
  logger.info(`deskcrew: forwarding new items from ${collections.join(', ')} as support tickets`)
}
