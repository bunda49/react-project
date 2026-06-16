export const posts = [
  {
    id: 1,
    title: "The Art of Writing Clean Code",
    excerpt:
      "Clean code is not just about making things work — it's about making things readable, maintainable, and elegant for the next developer who reads it.",
    content: `<p>Clean code is one of those concepts that every developer hears about early in their career, but few truly master. It's not simply about following a style guide or naming variables correctly — it's a philosophy.</p>
    <p>The first principle of clean code is clarity. Every function, variable, and module should have a single, well-defined purpose. When you read a function and immediately understand what it does, that's clean code.</p>
    <h2>Why It Matters</h2>
    <p>Code is read far more often than it is written. Whether it's you returning to a project six months later or a teammate picking up where you left off, readable code saves hours of confusion and debugging.</p>
    <h2>Practical Tips</h2>
    <p>Start by naming things clearly. Avoid abbreviations unless they're universally understood. Break large functions into smaller ones. Write comments that explain <em>why</em>, not <em>what</em>. And always, always write tests.</p>
    <p>Clean code is a craft. Like any craft, it takes deliberate practice, peer feedback, and a genuine care for the people who will read your work after you.</p>`,
    author: "Alex Rivera",
    date: "June 10, 2026",
    category: "Engineering",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
  },
  {
    id: 2,
    title: "Designing for Accessibility First",
    excerpt:
      "Accessibility isn't a checklist — it's a mindset that makes products better for everyone, including people without disabilities.",
    content: `<p>When we talk about accessibility in design, we often frame it as something we add at the end of a project. A contrast check here, an alt text there. But this approach misses the point entirely.</p>
    <p>Designing for accessibility from the start produces cleaner interfaces, better information hierarchy, and products that work across a far wider range of contexts — low bandwidth, bright sunlight, one-handed use, small screens.</p>
    <h2>The Curb Cut Effect</h2>
    <p>Curb cuts — the sloped ramps at street corners — were designed for wheelchair users. But they're used daily by people with strollers, delivery carts, cyclists, and anyone carrying heavy bags. Accessibility improvements almost always benefit the broader population.</p>
    <h2>Where to Start</h2>
    <p>Begin with semantic HTML. Use headings in order. Ensure color contrast meets WCAG AA at minimum. Make sure every interactive element is keyboard-navigable. Test with a screen reader at least once before you ship.</p>
    <p>Accessibility is empathy made tangible in your product.</p>`,
    author: "Priya Menon",
    date: "June 5, 2026",
    category: "Design",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1586717799252-bd134ad00e26?w=800&q=80",
  },
  {
    id: 3,
    title: "Understanding React Server Components",
    excerpt:
      "React Server Components change the way we think about data fetching and rendering — here's what you need to know.",
    content: `<p>React Server Components (RSCs) represent a fundamental shift in how React applications handle rendering and data. Unlike traditional components that run entirely in the browser, server components run exclusively on the server.</p>
    <p>This means you can directly access databases, file systems, and server-side APIs without exposing credentials or making round-trip network requests from the client. The component renders on the server and only the resulting HTML is sent to the browser.</p>
    <h2>What Changes?</h2>
    <p>The mental model shifts considerably. You no longer think in terms of "fetch data then render" — the component itself is the fetch. You write your data logic directly inside the component without useEffect, without useState for loading states, and without API route boilerplate.</p>
    <h2>When to Use Them</h2>
    <p>Server components shine for data-heavy, read-heavy views: dashboards, article pages, product listings. Client components remain the right choice for anything interactive — forms, real-time updates, animations, and anything that uses browser APIs.</p>
    <p>The hybrid model — server for data, client for interactivity — is the future of React architecture.</p>`,
    author: "Jordan Kim",
    date: "May 28, 2026",
    category: "React",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
  },
  {
    id: 4,
    title: "The Case for Slow Productivity",
    excerpt:
      "Doing fewer things at a higher quality, over a longer time horizon, is more sustainable and more impactful than the always-busy hustle.",
    content: `<p>We live in an age that celebrates busyness. Full calendars, overflowing inboxes, and 80-hour weeks are worn as badges of honor in many industries. But there is growing evidence that this model of productivity is not only unsustainable — it actively harms the quality of our output.</p>
    <p>Cal Newport's concept of "slow productivity" proposes a different model: do fewer things, work at a natural pace, and obsess over quality. The goal is not to produce more in less time, but to produce better work over a sustainable career.</p>
    <h2>The Quality Trap</h2>
    <p>When we're constantly busy, we optimize for output volume rather than output quality. We ship features instead of solving problems. We respond to emails instead of thinking deeply. Busyness becomes a substitute for impact.</p>
    <h2>A Different Metric</h2>
    <p>What if you measured success by the quality of the three things you shipped this year, rather than the number of tasks you closed this week? This reframe doesn't mean working less — it means working with more intention and protecting the deep work that produces genuinely valuable results.</p>`,
    author: "Sam Okonkwo",
    date: "May 20, 2026",
    category: "Productivity",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80",
  },
  {
    id: 5,
    title: "CSS Grid vs Flexbox: When to Use Each",
    excerpt:
      "Both layout systems are powerful — the key is understanding what problem each one solves so you can reach for the right tool.",
    content: `<p>The debate between CSS Grid and Flexbox is one of the most common questions among frontend developers. The answer isn't which is better — both are excellent — but which is appropriate for the layout problem you're solving.</p>
    <p>Flexbox is one-dimensional. It excels at distributing items along a single axis, either a row or a column. Navigation bars, button groups, card footers — anything where you need items to align and distribute along a line — are natural fits for Flexbox.</p>
    <h2>Grid Is Two-Dimensional</h2>
    <p>CSS Grid operates in two dimensions simultaneously. It's designed for placing content across both rows and columns at once. Page layouts, image galleries, dashboards, and any design with a deliberate two-dimensional structure belong in Grid.</p>
    <h2>The Practical Rule</h2>
    <p>A useful heuristic: if you're thinking about a layout from the container outward, use Grid. If you're thinking about it from the content outward — letting items dictate how they flow — use Flexbox. In practice, you'll often use both in the same component, and that's completely normal.</p>`,
    author: "Mei Zhang",
    date: "May 12, 2026",
    category: "CSS",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80",
  },
  {
    id: 6,
    title: "Building a Personal Brand as a Developer",
    excerpt:
      "Your personal brand as a developer isn't about self-promotion — it's about making your work findable by the people who need it.",
    content: `<p>Many developers bristle at the phrase "personal brand." It sounds like marketing, like performance, like something orthogonal to the craft of building software. But a personal brand is simpler than that: it's your reputation, made searchable.</p>
    <p>When a recruiter searches your name, when someone reads a blog post you wrote two years ago, when a potential collaborator checks your GitHub — each of those is a touchpoint with your professional identity. The question isn't whether to have a brand, but whether you're intentional about it.</p>
    <h2>Start With Writing</h2>
    <p>Writing is the highest-leverage thing a developer can do for their visibility. A well-written post about a problem you solved compounds indefinitely. It gets found in searches, shared in newsletters, and referenced in conversations you'll never know about.</p>
    <h2>Show Your Work</h2>
    <p>Ship things publicly. Open source a utility you built. Share your side projects even when they're unfinished. Contribute to discussions in communities you respect. The goal isn't followers — it's a trail of genuine contribution that tells the story of who you are as a builder.</p>`,
    author: "Alex Rivera",
    date: "May 3, 2026",
    category: "Career",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",
  },
];