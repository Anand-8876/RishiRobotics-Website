import CourseCard from '@/components/CourseCard';
import { notFound } from 'next/navigation';

/**
 * Fetch all categories from Django backend
 */
async function getCategories() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/categories/`,
      { cache: 'no-store' }
    );

    if (!res.ok) {
      return [];
    }

    return res.json();
  } catch (err) {
    return [];
  }
}

/**
 * Fetch all articles (lessons) for a specific category id
 */
async function getArticlesByCategory(categoryId) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/articles/?category=${categoryId}`,
      { cache: 'no-store' }
    );

    if (!res.ok) {
      return [];
    }

    return res.json();
  } catch (err) {
    return [];
  }
}

export default async function CoursePage({ params }) {
  const { slug } = await params;

  // 1. Fetch all categories
  const categories = await getCategories();

  // 2. Find the category that matches the slug
  const category = categories.find((c) => c.slug === slug);

  // If no category is found or the fetch failed, show Next.js 404 page
  if (!category) {
    notFound();
  }

  // 3. Fetch all articles belonging to this category
  const articles = await getArticlesByCategory(category.id);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 hidden">
          <h1 className="text-3xl font-bold text-gray-900 capitalize mb-2">
            {category.name || slug.replace('-', ' ')}
          </h1>
          <p className="text-gray-600">
            {category.description || 'Explore our comprehensive lessons available in this module.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <CourseCard
              key={article.id}
              course={{
                title: article.title,
                description: (article.content || '').substring(0, 120) + '...',
                slug: `${slug}/${article.slug}`,
                icon: "Code2",
                color: "#3b82f6",
                difficulty_level: `${article.duration_minutes || 0} mins`
              }}
            />
          ))}
          {articles.length === 0 && (
            <div className="col-span-full py-12 text-center text-gray-500">
              No lessons have been published in this course yet. Check back soon!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
