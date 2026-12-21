import { Suspense } from 'react'
import Filters from './filters'
import { notFound } from 'next/navigation'

export default function BlogPost({
    params
}: {
    params: Promise<{ slug: string }>
}) {
    return (
        <Suspense fallback={<h1>Loading post...</h1>}>
            <BlogPostContent params={params} />
            <Filters />
        </Suspense>
    )
}

async function BlogPostContent({
    params
}: {
    params: Promise<{ slug: string }>
}) {
    await new Promise((res, req) => setTimeout(res, 1000))
    const { slug } = await params;
    if (slug === "error") throw new Error("Something went wrong")
    if (slug === "notFound") notFound()
    return <h1>Reading Post: {slug}</h1>
}