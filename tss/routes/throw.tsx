import { createFileRoute } from "@tanstack/react-router";

function RouteErrorComponent({ error }: { error: unknown }) {
    return (
        <main id="route-error-component">
            <h1>Route error component rendered</h1>
            <pre>{error instanceof Error ? error.message : String(error)}</pre>
        </main>
    );
}

function ThrowPage() {
    return <main id="throw-page">This page should never render.</main>;
}

export const Route = createFileRoute("/throw")({
    beforeLoad: () => {
        console.log("CHILD_BEFORE_LOAD_THROW_ROUTE_HIT");
        throw "CHILD_ERROR";
    },
    component: ThrowPage,
    errorComponent: RouteErrorComponent,
});
