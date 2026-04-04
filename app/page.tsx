import Link from 'next/link'

type Post = {
  id: string
  title: string
  slug: string
  summary: string
  publishedDate: string
}

async function getPosts() {
  try {
    const res = await fetch('https://my-blog-cms-production.up.railway.app/api/posts')
    if (!res.ok) return []
    const data = await res.json()
    return data.docs as Post[]
  } catch (error) {
    return []
  }   
}

export default async function HomePage() {
  const posts = await getPosts()

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-2">My Blog</h1>
      <p className="text-gray-400 mb-10">Thoughts, notes and ideas.</p>

      {posts.length === 0 && (
        <p className="text-gray-500">No posts found.</p>
      )}

      <div className="flex flex-col gap-8">
        {posts.map((post) => (
          <Link href={`/blog/${post.slug}`} key={post.id}>
            <div className="border border-gray-700 rounded-xl p-6 hover:border-gray-400 transition-all">
              <p className="text-sm text-gray-500 mb-2">
  {new Date(post.publishedDate).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })}
              </p>
              <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
              <p className="text-gray-400">{post.summary}</p>
              <p className="text-sm text-blue-400 mt-4">Read more →</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}