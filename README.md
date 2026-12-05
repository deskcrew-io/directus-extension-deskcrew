<!-- deskcrew-header:start -->
<p align="center">
  <a href="https://deskcrew.io"><img src="https://deskcrew.io/logo.png" alt="DeskCrew" width="96" height="96"></a>
</p>

<h1 align="center">directus-extension-deskcrew</h1>

<p align="center"><b>Directus hook extension that turns new items in chosen collections, such as contact forms and feedback, into DeskCrew support tickets. Configured from the Directus .env.</b></p>

<p align="center">
  <a href="https://deskcrew.io"><b>Website</b></a> •
  <a href="https://deskcrew.io/integrations"><b>Integrations</b></a> •
  <a href="https://deskcrew.io/agents"><b>For agents</b></a> •
  <a href="https://deskcrew.io/signup"><b>Sign up</b></a>
</p>

<p align="center">
  <a href="https://github.com/deskcrew-io/directus-extension-deskcrew/stargazers"><img src="https://img.shields.io/github/stars/deskcrew-io/directus-extension-deskcrew?style=flat&logo=github&label=Stars&color=ffd33d" alt="GitHub stars"></a>
  <a href="https://github.com/deskcrew-io/directus-extension-deskcrew"><img src="https://img.shields.io/github/license/deskcrew-io/directus-extension-deskcrew?style=flat&label=License&color=e3a82b" alt="License"></a>
</p>

<p align="center">
  <a href="https://deskcrew.io"><img src="https://img.shields.io/badge/Visit_our_website-6366F1?style=for-the-badge&logoColor=white" alt="Visit our website"></a>
  <a href="https://discord.gg/hdWZgrYDqB"><img src="https://img.shields.io/badge/Join_our_Discord-5865F2?style=for-the-badge&logoColor=white&logo=discord" alt="Join our Discord"></a>
  <a href="https://x.com/getdeskcrew"><img src="https://img.shields.io/badge/Follow_%40getdeskcrew-000000?style=for-the-badge&logoColor=white&logo=x" alt="Follow @getdeskcrew"></a>
  <a href="https://whop.com/deskcrew/"><img src="https://img.shields.io/badge/Join_us_on_Whop-FF6243?style=for-the-badge&logoColor=white" alt="Join us on Whop"></a>
  <a href="https://www.tiktok.com/@deskcrew"><img src="https://img.shields.io/badge/Follow_on_TikTok-111111?style=for-the-badge&logoColor=white&logo=tiktok" alt="Follow on TikTok"></a>
  <a href="https://www.instagram.com/costnerner/"><img src="https://img.shields.io/badge/Follow_on_Instagram-E4405F?style=for-the-badge&logoColor=white&logo=instagram" alt="Follow on Instagram"></a>
  <a href="https://www.youtube.com/channel/UCW7g7TLiUbnK8zWF513ckFA"><img src="https://img.shields.io/badge/Watch_on_YouTube-FF0000?style=for-the-badge&logoColor=white&logo=youtube" alt="Watch on YouTube"></a>
</p>

<p align="center">
  <a href="https://github.com/deskcrew-io/directus-extension-deskcrew"><img src="https://deskcrew.io/packages/deskcrew-star.gif" alt="Find DeskCrew useful? Star this repository. One click helps other small teams find us." width="640"></a>
</p>
<!-- deskcrew-header:end -->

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
