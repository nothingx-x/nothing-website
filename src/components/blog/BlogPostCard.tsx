export type BlogPostCardProps = {
  title: string;
  description: string;
  date: string;
  slug: string;
};

export default function BlogPostCard({
  title,
  description,
  date,
  slug,
}: BlogPostCardProps) {
  return (
    <a href={`/blog/${slug}`} class="block">
      <article
        class="flex flex-col gap-2 rounded-xl px-4 py-4 bg-zinc-700
      hover:bg-zinc-900 hover:shadow-sm transition-all duration-200 cursor-pointer"
      >
        <h2 class="text-2xl font-bold">{title}</h2>
        <p class="text-balance">{description}</p>
        <time class="self-end text-sm text-primary">{date}</time>
      </article>
    </a>
  );
}
