import { createFileRoute, Link } from "@tanstack/react-router";

function HomePage() {
    return (
        <main id="home-page">
            <h1>beforeLoad throw repro</h1>
            <p>
                <Link to="/throw">Go to /throw</Link>
            </p>
        </main>
    );
}

export const Route = createFileRoute("/")({
    component: HomePage,
});
