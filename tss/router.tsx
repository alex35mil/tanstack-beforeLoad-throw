import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

function DefaultErrorComponent({ error }: { error: unknown }) {
    return (
        <main id="default-error-component">
            <h1>Default error component rendered</h1>
            <pre>{error instanceof Error ? error.message : String(error)}</pre>
        </main>
    );
}

export function getRouter() {
    return createRouter({
        routeTree,
        defaultErrorComponent: DefaultErrorComponent,
    });
}

declare module "@tanstack/react-router" {
    interface Register {
        router: ReturnType<typeof getRouter>;
    }
}
