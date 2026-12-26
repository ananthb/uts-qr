# UTS QR Code Generator

[Open the QR generator](https://ananthb.github.io/uts-qr/).

## Build

Use Node.js 24 to install the dependencies and build the site.

```console
npm ci
npm run build
```

Serve the `public` directory using a web server.

The browser generates demonstration QR codes locally. GitHub Pages serves the
static site at https://ananthb.github.io/uts-qr/.
The optional functions in `functions/` require a separate server deployment.
