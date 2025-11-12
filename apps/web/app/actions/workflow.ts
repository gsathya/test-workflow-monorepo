"use server";

import { start } from "workflow/api";
import { exampleWorkflow } from "../../workflows/example";

export async function runWorkflow() {
	try {
		const run = await start(exampleWorkflow, []);

		// Wait for the workflow to complete
		const data = await run.returnValue;

		return {
			success: true,
			data,
		};
	} catch (error) {
		console.error("Workflow error:", error);
		return {
			success: false,
			error: error instanceof Error ? error.message : "Unknown error",
		};
	}
}
