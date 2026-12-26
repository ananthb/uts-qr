import QRCode from "qrcode";
import { demoPayload } from "./qr.js";

customElements.define("station-qr", class extends HTMLElement {
    static observedAttributes = ["station"];

    attributeChangedCallback(name, previous, station) {
        QRCode.toString(demoPayload(station), (error, svg) => {
            if (error) {
                this.textContent = "Unable to generate a QR code for these values.";
                return;
            }
            const image = new Image(200, 200);
            image.alt = "";
            image.src = "data:image/svg+xml," + encodeURIComponent(svg);
            this.replaceChildren(image);
        });
    }
});
