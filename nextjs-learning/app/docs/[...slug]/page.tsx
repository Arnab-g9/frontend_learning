// app/docs/[...slug]/page.tsx - matches /docs/a, /docs/a/b, /docs/a/b/c, etc.

export const instant = false;

export default async function DocsPage({ params }: { params: Promise<{ slug: string[] }> }) {
    const { slug } = await params;
    return <h1>Docs path: {slug.join("/")}</h1>
}