type SeoPreviewProps = {
  title?: string;
  slug?: string;
  description?: string;
};

export function SeoPreview({ title, slug, description }: SeoPreviewProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
      <p className="text-sm font-semibold text-[#0B1F5B]">SEO Preview</p>

      <div className="mt-4 space-y-2">
        <p className="text-sm font-semibold text-blue-700">
          {title || "Your article title will appear here"}
        </p>

        <p className="text-xs text-emerald-600">
          https://premaldcare.co.uk/blog/{slug || "your-article-slug"}
        </p>

        <p className="text-xs leading-5 text-slate-500">
          {description ||
            "Your meta description will appear here. Make sure it is compelling and includes your target keywords."}
        </p>
      </div>
    </div>
  );
}
