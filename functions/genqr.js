import QRCode from "qrcode/lib/server.js";
import { demoPayload } from "../src/qr.js";

export async function onRequestGet({ request }) {
	const { searchParams } = new URL(request.url);
	const name = searchParams.get("name");
	const code = searchParams.get("code");
	const latitude = searchParams.get("latitude");
	const longitude = searchParams.get("longitude");

	if (!code || !name || !latitude || !longitude) {
		return new Response("missing parameters", {
			status: 400,
		});
	}

	// Create a QR code with the given parameters using demo key
	const text = demoPayload(`${name.toUpperCase()}:${code.toUpperCase()}:${latitude}:${longitude}`);
	const qrCode = await QRCode.toString(text, { type: "svg" });
	return new Response(qrCode, { headers: { "Content-Type": "image/svg+xml" } });
}
