import WorkflowTester from "./components/WorkflowTester";

export default function Home() {
	return (
		<div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black p-8">
			<main className="flex w-full max-w-4xl flex-col items-center gap-12">
				<div className="flex flex-col items-center gap-4">
					<h1 className="text-4xl font-bold text-black dark:text-white text-center">
						Workflow Monorepo Test
					</h1>
				</div>

				<WorkflowTester />
			</main>
		</div>
	);
}
