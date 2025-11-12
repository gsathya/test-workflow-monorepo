import { sendRandomBytes } from "@sample-app/steps";

export async function exampleWorkflow() {
	"use workflow";

	const bytes = await sendRandomBytes();

	return bytes;
}
