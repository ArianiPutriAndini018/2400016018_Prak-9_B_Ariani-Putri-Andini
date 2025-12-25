import Link from "next/link";
import { posts } from "../data/posts";

export default function HomePage() {
  return (
    <section className="flex flex-col gap-20">
      <header className="max-w-4xl mx-auto text-center mt-20 px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Blog Informasi & Pembelajaran Next.js
        </h1>

        <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto">
          Sumber artikel informatif untuk mempelajari Next.js App Router,
          routing berbasis file system, dan praktik pengembangan web modern
          secara terstruktur dan mudah dipahami.
        </p>
      </header>

      {/* ARTIKEL TERBARU */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold">Artikel Terbaru</h2>

          <Link
            href="/blog"
            className="text-blue-600 font-medium hover:underline"
          >
            Lihat semua →
          </Link>
        </div>

        <div className="grid gap-8">
          {posts.slice(0, 3).map((post) => (
            <article
              key={post.id}
              className="glass border border-gray-200 rounded-xl p-6 md:p-8 hover:shadow-xl transition"
            >
              <h3 className="text-2xl font-bold mb-2">{post.title}</h3>

              <div className="text-sm text-gray-500 mb-4">
                {post.author} • {post.date}
              </div>

              <p className="text-gray-700 mb-5 line-clamp-3">{post.content}</p>

              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1 text-blue-600 font-medium hover:underline"
              >
                Baca selengkapnya <span aria-hidden>→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* TENTANG BLOG */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="glass border border-gray-200 rounded-xl p-8 md:p-10">
          <h2 className="text-2xl font-semibold mb-4">Tentang Blog Ini</h2>

          <p className="text-gray-700 leading-relaxed">
            Blog ini dibuat sebagai media pembelajaran dan dokumentasi untuk
            memahami konsep Next.js App Router, routing berbasis file system,
            serta praktik pengembangan web modern. Setiap artikel disusun
            berdasarkan studi kasus sederhana dan contoh implementasi nyata agar
            mudah dipahami.
          </p>
        </div>
      </section>

      <div className="text-center mb-24">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Jelajahi Semua Artikel <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}