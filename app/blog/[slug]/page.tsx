import Link from 'next/link'

type Post = {
  id: string
  title: string
  slug: string
  summary: string
  publishedDate: string
 
}

async function getPost(slug: string) {
  const res = await fetch(
    `https://my-blog-cms-production.up.railway.app/api/posts?where[slug][equals]=${slug}`
  )
  const data = await res.json()
  return data.docs[0] as Post
}

export default async function PostPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    return (
      <main className="max-w-3xl mx-auto px-6 py-12">
        <p className="text-gray-400">Post not found.</p>
      </main>
    )
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <Link href="/" className="text-blue-400 text-sm mb-8 block hover:underline">
        ← Back to all posts
      </Link>
      <p className="text-sm text-gray-500 mb-2">
  {new Date(post.publishedDate).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })}
</p>
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-400 text-lg mb-8 border-b border-gray-700 pb-8">
        {post.summary}
      </p>
    </main>
  )
}