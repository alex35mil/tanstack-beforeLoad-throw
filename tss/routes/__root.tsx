import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";

function RootDocument() {
    return (
        <html lang="en">
            <head>
                <HeadContent />
            </head>
            <body>
                <Outlet />
                <Scripts />
            </body>
        </html>
    );
}

function RootErrorComponent({ error }: { error: unknown }) {
    return (
        <main id="root-error-component">
            <h1>Root route error component rendered</h1>
            <pre>{error instanceof Error ? error.message : String(error)}</pre>
        </main>
    );
}

export const Route = createRootRoute({
    beforeLoad: () => {
        console.log("ROOT_BEFORE_LOAD_THROW_HIT");
        throw "ROOT_ERROR";
    },
    component: RootDocument,
    errorComponent: RootErrorComponent,
});
