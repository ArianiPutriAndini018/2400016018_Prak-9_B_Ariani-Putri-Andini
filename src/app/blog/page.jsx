import Link from "next/link";
import { posts } from "../../data/posts";

export default function BlogList() {
  return (
    <section className="max-w-5xl mx-auto mt-12 px-4">
      <header className="mb-10">
        <h1 className="text-4xl font-bold mb-2">Daftar Artikel</h1>
        <p className="text-gray-600">
          Kumpulan artikel informatif seputar Next.js dan pengembangan web
          modern.
        </p>
      </header>

      <div className="grid gap-6">
        {posts.map((post) => (
          <article
            key={post.id}
            className="glass border border-gray-200 rounded-xl p-6 md:p-8 hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-bold mb-2">{post.title}</h2>

            <div className="text-sm text-gray-500 mb-4">
              {post.author} • {post.date}
            </div>

            <p className="text-gray-700 mb-5 line-clamp-3">{post.content}</p>

            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center gap-1 text-blue-600 font-medium hover:underline"
            >
              Baca Selengkapnya <span aria-hidden>→</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}