import { useMemo, useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, MessageSquarePlus, Search, Star, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CURATED_REVIEWS, REVIEW_BASELINE, REVIEW_METRIC_TAGS } from '../data/reviews';
import type { ProductCategory } from '../types/store';
import { formatShortDate } from '../utils/format';

const CATEGORY_LABELS: Record<'all' | ProductCategory, string> = {
  all: 'All Reviews',
  shoes: 'Footwear',
  watches: 'Watches',
  leather: 'Leather Goods',
};

function StarRow({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const cls = size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${cls} ${
            n <= rating
              ? 'fill-[#8C6D46] text-[#8C6D46]'
              : 'fill-transparent text-[#D4CEC4]'
          }`}
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const { liveReviews, submitReview, showToast } = useStore();
  const [filterCategory, setFilterCategory] = useState<'all' | ProductCategory>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Review submission state
  const [author, setAuthor] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState<ProductCategory>('shoes');
  const [rating, setRating] = useState(5);
  const [metricTag, setMetricTag] = useState(REVIEW_METRIC_TAGS[0]);
  const [headline, setHeadline] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  // Combine archived 911 baseline stats with newly submitted live Firestore reviews
  const stats = useMemo(() => {
    const breakdown: Record<number, number> = { ...REVIEW_BASELINE.breakdown };
    let total = REVIEW_BASELINE.total;
    for (const r of liveReviews) {
      const clamped = Math.min(5, Math.max(1, Math.round(r.rating)));
      breakdown[clamped] = (breakdown[clamped] ?? 0) + 1;
      total += 1;
    }
    const weighted =
      breakdown[5] * 5 +
      breakdown[4] * 4 +
      breakdown[3] * 3 +
      breakdown[2] * 2 +
      breakdown[1] * 1;
    const average = total > 0 ? (weighted / total).toFixed(1) : '4.9';
    return { total, breakdown, average };
  }, [liveReviews]);

  const allDisplayReviews = useMemo(
    () => [...liveReviews, ...CURATED_REVIEWS],
    [liveReviews],
  );

  const filteredReviews = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return allDisplayReviews.filter((rev) => {
      if (filterCategory !== 'all' && rev.category !== filterCategory) return false;
      if (!q) return true;
      return (
        rev.headline.toLowerCase().includes(q) ||
        rev.comment.toLowerCase().includes(q) ||
        rev.author.toLowerCase().includes(q) ||
        (rev.company ?? '').toLowerCase().includes(q) ||
        rev.location.toLowerCase().includes(q) ||
        (rev.metricTag ?? '').toLowerCase().includes(q)
      );
    });
  }, [allDisplayReviews, filterCategory, searchTerm]);

  const shownReviews = filteredReviews.slice(0, visibleCount);
  const hasMore = visibleCount < filteredReviews.length;

  const resetForm = () => {
    setAuthor('');
    setCompany('');
    setLocation('');
    setCategory('shoes');
    setRating(5);
    setMetricTag(REVIEW_METRIC_TAGS[0]);
    setHeadline('');
    setComment('');
    setFormError('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (author.trim().length < 2) {
      setFormError('Please enter your name.');
      return;
    }
    if (location.trim().length < 2) {
      setFormError('Please include your city or country.');
      return;
    }
    if (headline.trim().length < 3) {
      setFormError('Please add a brief headline for your review.');
      return;
    }
    if (comment.trim().length < 8) {
      setFormError('Please write at least a short performance comment.');
      return;
    }

    setSubmitting(true);
    try {
      await submitReview({
        author,
        company,
        location,
        category,
        rating,
        headline,
        comment,
        metricTag,
      });
      resetForm();
      setIsFormOpen(false);
      setFilterCategory('all');
      setSearchTerm('');
    } catch {
      setFormError('Could not save your review right now. Please try again.');
      showToast('Failed to submit review', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-[#FAF9F7] border-t border-[#E2DDD5] py-20 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E2DDD5]">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C6D46]">
              Client Performance Archive
            </p>
            <h2
              id="reviews-heading"
              className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-[#161513] tracking-[-0.015em]"
            >
              <span className="tabular-nums">{stats.total.toLocaleString()}</span> Reviews &amp;
              Performance Comments
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#625E56] leading-relaxed">
              Verified partner feedback spanning private-label footwear runs, Swiss &amp; Miyota
              timepiece assemblies, and small leather goods dispatches across Pakistan, the UK,
              GCC, and North America.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsFormOpen(true)}
            className="inline-flex self-start md:self-auto shrink-0 items-center gap-2 bg-[#161513] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF9F7] hover:bg-[#2A2825] transition-colors cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4 stroke-[1.6]" />
            Write a Review
          </button>
        </div>

        {/* Summary Band: Overall Score · Rating Distribution · Operational Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-10 border-b border-[#E2DDD5]">
          <div className="lg:col-span-3 flex flex-col justify-center">
            <div className="flex items-baseline gap-2.5">
              <span className="font-serif text-6xl font-medium text-[#161513] tabular-nums leading-none">
                {stats.average}
              </span>
              <span className="text-sm text-[#625E56]">/ 5.0</span>
            </div>
            <div className="mt-3">
              <StarRow rating={5} size="md" />
            </div>
            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#625E56]">
              Based on{' '}
              <span className="font-semibold text-[#161513] tabular-nums">
                {stats.total.toLocaleString()}
              </span>{' '}
              total reviews
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center space-y-2.5">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = stats.breakdown[star] ?? 0;
              const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
              return (
                <div key={star} className="flex items-center gap-3 text-xs">
                  <span className="w-8 font-medium text-[#161513] tabular-nums shrink-0">
                    {star} ★
                  </span>
                  <div className="flex-1 h-2 bg-[#ECE8E1] overflow-hidden">
                    <div
                      className="h-full bg-[#8C6D46] transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-[#625E56] tabular-nums shrink-0">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-4 lg:border-l lg:border-[#E2DDD5] lg:pl-8 content-center">
            {REVIEW_BASELINE.highlights.map((item) => (
              <div key={item.label} className="flex flex-col lg:flex-row lg:items-baseline lg:gap-3">
                <span className="font-serif text-2xl sm:text-3xl font-medium text-[#161513] tabular-nums leading-none">
                  {item.value}
                </span>
                <span className="text-[11px] uppercase tracking-[0.12em] text-[#625E56] mt-1 lg:mt-0">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-8">
          <div
            role="tablist"
            aria-label="Filter reviews by discipline"
            className="flex flex-wrap items-center gap-2"
          >
            {(['all', 'shoes', 'watches', 'leather'] as const).map((tab) => {
              const active = filterCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilterCategory(tab);
                    setVisibleCount(6);
                  }}
                  className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#161513] text-[#FAF9F7] border-[#161513]'
                      : 'bg-white text-[#625E56] border-[#E2DDD5] hover:border-[#161513] hover:text-[#161513]'
                  }`}
                >
                  {CATEGORY_LABELS[tab]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#625E56]" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setVisibleCount(6);
              }}
              placeholder="Search comments or cities..."
              aria-label="Search reviews and comments"
              className="w-full border border-[#D4CEC4] bg-white pl-9 pr-3 py-2 text-sm text-[#161513] placeholder:text-[#9C958A] focus:outline-none focus:border-[#161513]"
            />
          </div>
        </div>

        {/* Reviews Grid */}
        {shownReviews.length === 0 ? (
          <div className="border border-[#E2DDD5] bg-white py-14 px-6 text-center text-sm text-[#625E56]">
            No comments matched your search. Clear your filter to browse featured feedback from
            our {stats.total.toLocaleString()} reviews.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {shownReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between border border-[#E2DDD5] bg-white p-6 transition-colors hover:border-[#C7BFAF]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <StarRow rating={review.rating} />
                    <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#8C6D46]">
                      {review.category === 'shoes'
                        ? 'Footwear'
                        : review.category === 'watches'
                          ? 'Watches'
                          : 'Leather'}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-medium text-[#161513] leading-snug">
                    “{review.headline}”
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#625E56]">
                    {review.comment}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F2F0EC] flex flex-col gap-2">
                  {review.metricTag && (
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#8C6D46]">
                      {review.metricTag}
                    </span>
                  )}
                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#161513] truncate">
                        {review.author}
                      </p>
                      <p className="text-xs text-[#625E56] truncate">
                        {review.company ? `${review.company} · ` : ''}
                        {review.location}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      {review.verified ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#28422E]">
                          <CheckCircle2 className="w-3 h-3" />
                          Verified
                        </span>
                      ) : (
                        <span className="text-[10px] uppercase tracking-[0.12em] text-[#8C6D46]">
                          Recent
                        </span>
                      )}
                      {review.createdAt && (
                        <p className="text-[11px] text-[#625E56] tabular-nums">
                          {formatShortDate(review.createdAt)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Load More / Archive Note */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#625E56]">
            Showing <span className="font-medium text-[#161513] tabular-nums">{shownReviews.length}</span>{' '}
            highlighted comments from{' '}
            <span className="font-medium text-[#161513] tabular-nums">
              {stats.total.toLocaleString()}
            </span>{' '}
            total partner reviews.
          </p>
          {hasMore && (
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 6)}
              className="border border-[#161513] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#161513] hover:bg-[#161513] hover:text-[#FAF9F7] transition-colors cursor-pointer"
            >
              Load More Comments
            </button>
          )}
        </div>
      </div>

      {/* Write a Review Modal */}
      {isFormOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#161513]/65 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Submit a review or performance comment"
        >
          <div className="absolute inset-0" onClick={() => setIsFormOpen(false)} />
          <div className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#FAF9F7] border border-[#E2DDD5] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E2DDD5] bg-white px-6 py-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C6D46]">
                  Share Your Experience
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#161513]">
                  Write a Review
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                aria-label="Close review form"
                className="p-1.5 text-[#625E56] hover:text-[#161513] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => void handleSubmit(e)} className="p-6 space-y-4">
              <div>
                <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[#625E56] mb-2">
                  Overall Performance Rating
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRating(value)}
                      aria-label={`Rate ${value} out of 5`}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 transition-colors ${
                          value <= rating
                            ? 'fill-[#8C6D46] text-[#8C6D46]'
                            : 'fill-transparent text-[#D4CEC4] hover:text-[#8C6D46]'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-xs text-[#625E56] tabular-nums">
                    {rating}.0 / 5.0
                  </span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[#625E56] mb-1">
                    Your Name *
                  </label>
                  <input
                    required
                    type="text"
                    maxLength={80}
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g. Saad Mahmood"
                    className="w-full border border-[#D4CEC4] bg-white px-3 py-2 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[#625E56] mb-1">
                    Brand / Company
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Optional"
                    className="w-full border border-[#D4CEC4] bg-white px-3 py-2 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[#625E56] mb-1">
                    City / Country *
                  </label>
                  <input
                    required
                    type="text"
                    maxLength={80}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Lahore, Pakistan"
                    className="w-full border border-[#D4CEC4] bg-white px-3 py-2 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[#625E56] mb-1">
                    Discipline *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProductCategory)}
                    className="w-full border border-[#D4CEC4] bg-white px-3 py-2 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                  >
                    <option value="shoes">Footwear</option>
                    <option value="watches">Watches</option>
                    <option value="leather">Leather Accessories</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[#625E56] mb-1">
                  Performance Highlight
                </label>
                <select
                  value={metricTag}
                  onChange={(e) => setMetricTag(e.target.value)}
                  className="w-full border border-[#D4CEC4] bg-white px-3 py-2 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                >
                  {REVIEW_METRIC_TAGS.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[#625E56] mb-1">
                  Headline *
                </label>
                <input
                  required
                  type="text"
                  maxLength={120}
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder="Summarize your production or product experience"
                  className="w-full border border-[#D4CEC4] bg-white px-3 py-2 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[#625E56] mb-1">
                  Performance Comment *
                </label>
                <textarea
                  required
                  rows={4}
                  maxLength={900}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share details on leather quality, finishing, sample speed, packaging, or communication..."
                  className="w-full border border-[#D4CEC4] bg-white px-3 py-2 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                />
              </div>

              {formError && (
                <p className="text-xs text-red-700" role="alert">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-[#625E56] hover:text-[#161513] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 bg-[#161513] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF9F7] hover:bg-[#2A2825] disabled:opacity-50 cursor-pointer"
                >
                  {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Publish Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
