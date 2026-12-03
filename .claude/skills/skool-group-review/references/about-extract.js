// Run with the built-in browser's javascript_tool on any page under https://www.skool.com/
// Reads public About-page data for each slug from Skool's own page data. Read only.
// Edit SLUGS, then run. Returns a JSON string.
const SLUGS = ["the-catalyst-method-6847"];

const out = [];
for (const s of SLUGS) {
  try {
    const html = await (await fetch('/' + s + '/about')).text();
    const json = JSON.parse(html.match(/<script id="__NEXT_DATA__" type="application\/json">(.*?)<\/script>/s)[1]);
    const g = json.props.pageProps.currentGroup;
    const m = g.metadata;
    const gallery = (JSON.parse(m.lpAttachmentsData || '{}').attachments_data) || [];
    const survey = m.survey ? (JSON.parse(m.survey).survey || []) : [];
    out.push({
      slug: s,
      name: m.displayName,
      members: m.totalMembers,
      posts: m.totalPosts,
      price: m.displayPrice || 'free',
      cardDescription: m.description || null,
      cardDescriptionLength: (m.description || '').length,
      aboutCopy: m.lpDescription || null,
      aboutWords: (m.lpDescription || '').split(/\s+/).filter(Boolean).length,
      cover: m.coverSmallUrl || null,
      icon: m.logoUrl || null,
      gallery: gallery.map(x => x.landing_page_attachment_type == 2
        ? { type: 'video', url: x.video.video_url, seconds: x.video.video_length_ms ? Math.round(x.video.video_length_ms / 1000) : null }
        : { type: 'image', url: x.image.big_url || x.image.original_url }),
      joinQuestions: survey.map(q => q.question),
      rules: m.totalRules,
      courses: m.numCourses,
      tabs: m.tabs ? JSON.parse(m.tabs) : null,
      reviews: m.reviewCount || 0,
      rating: m.reviewAverageRating || null,
    });
  } catch (e) {
    out.push({ slug: s, error: String(e).slice(0, 120) });
  }
}
JSON.stringify(out, null, 1);
