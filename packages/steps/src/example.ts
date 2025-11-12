import crypto from "node:crypto";

export async function sendRandomBytes() {
	"use step";

	const bytes = crypto.randomBytes(12);
	return `Here are some random bytes: ${bytes}!`;
}
