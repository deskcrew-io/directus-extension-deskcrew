# directus-extension-deskcrew

![Directus items become DeskCrew tickets: install, configure, every new form entry lands in your inbox](https://deskcrew.io/packages/deskcrew-directus.gif)

Turn new items in your Directus collections into [DeskCrew](https://deskcrew.io) support tickets. Name the collections your forms write to (a contact form, feedback, support requests) and every created item lands in your DeskCrew inbox with the sender's name, email and message.

DeskCrew is an AI-powered helpdesk: a support widget for your site, AI answers grounded in your knowledge base, a human approval step before anything sends, and every conversation as a ticket. You need a free DeskCrew account: https://deskcrew.io/signup

## Install

```
npm install directus-extension-deskcrew
```

Add to the Directus `.env` and restart:

```
DESKCREW_WIDGET_KEY=pub_your_widget_key
DESKCREW_SITE_URL=https://www.example.com
DESKCREW_COLLECTIONS=contact_form,feedback
# optional, when your fields are named differently
DESKCREW_FIELD_NAME=name
DESKCREW_FIELD_EMAIL=email
DESKCREW_FIELD_MESSAGE=message
```

Each item created in a listed collection becomes a ticket. Items without an email or a message are skipped, and sending never blocks the create.

The extension is a hook, so it needs the host to allow non-sandboxed extensions (`MARKETPLACE_TRUST=all` when installing from the Marketplace, or install it through npm as above).

## The widget on your frontend

The widget itself lives in the site that renders your content, not in the Directus app. Add one script tag there, or use the package for your frontend framework: https://deskcrew.io/integrations

## What the extension sends

Only the mapped name, email and message, with your public widget key, to `https://deskcrew.io/api/widget/submit`, using `DESKCREW_SITE_URL` as the request origin. Nothing else leaves your project. Terms: https://deskcrew.io/terms. Privacy: https://deskcrew.io/privacy.

## License

MIT
