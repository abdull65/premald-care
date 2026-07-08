"use client";

import Image from "next/image";
import { ArticleStatusBadge } from "./article-status-badge";
import { BlogArticle } from "../data/blog.mock";
import { ArticleActionsMenu } from "./article-actions-menu";

export function ArticlesTable({ articles }: { articles: BlogArticle[] }) {

  return (
    <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-6 py-5">
        <h2 className="font-heading text-2xl tracking-[-0.03em] text-primary">
          Articles
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1180px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-[#F8FAFC] text-xs uppercase tracking-[0.12em] text-slate-500">
            <tr>
              <th className="px-6 py-4 font-semibold">Article</th>
              <th className="px-6 py-4 font-semibold">Category</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold">Updated</th>
              <th className="px-6 py-4 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {articles.map((article) => (
              <tr key={article.id} className="transition hover:bg-slate-50">
                <td className="px-6 py-5">
                  <div className="flex min-w-0 gap-4">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-slate-100">
                      <Image
                        src={article.coverImage}
                        alt={article.title}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="line-clamp-1 font-semibold text-primary">
                        {article.title}
                      </h3>
                      <p className="mt-1 line-clamp-1 text-sm text-slate-500">
                        {article.excerpt}
                      </p>
                      <p className="mt-2 line-clamp-1 text-xs text-slate-400">
                        /resources/{article.slug}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-5 text-slate-500">{article.category}</td>

                <td className="px-6 py-5">
                  <ArticleStatusBadge status={article.status} />
                </td>

                <td className="px-6 py-5 text-slate-500">
                  {article.updatedAt}
                </td>

                <td className="px-6 py-5">
                  <div className="flex justify-end">
                    <ArticleActionsMenu article={article} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
