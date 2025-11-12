"use client";

import { useState } from "react";
import { runWorkflow } from "../actions/workflow";

export default function WorkflowTester() {
	const [loading, setLoading] = useState(false);
	const [result, setResult] = useState<any>(null);
	const [error, setError] = useState<string | null>(null);

	const handleRunWorkflow = async () => {
		setLoading(true);
		setError(null);
		setResult(null);

		try {
			const data = await runWorkflow();

			if (data.success) {
				setResult(data.data);
			} else {
				setError(data.error || "Unknown error");
			}
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to run workflow");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="flex-col justify-items w-full max-w-md p-6 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800">
			<h2 className="text-xl font-semibold mb-4 text-black dark:text-white">
				Test Workflow
			</h2>

			<div className="space-y-4">
				<button
					type="button"
					onClick={handleRunWorkflow}
					disabled={loading}
					className="w-full px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-md font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed"
				>
					{loading ? "Running Workflow..." : "Run Workflow"}
				</button>

				{result && (
					<div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
						<h3 className="font-medium text-green-900 dark:text-green-100 mb-2">
							Result:
						</h3>
						<pre className="text-sm text-green-800 dark:text-green-200 overflow-x-auto">
							{JSON.stringify(result, null, 2)}
						</pre>
					</div>
				)}

				{error && (
					<div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
						<h3 className="font-medium text-red-900 dark:text-red-100 mb-2">
							Error:
						</h3>
						<p className="text-sm text-red-800 dark:text-red-200">{error}</p>
					</div>
				)}
			</div>
		</div>
	);
}
