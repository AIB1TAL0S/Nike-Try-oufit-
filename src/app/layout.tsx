// Same head as the original static page: hero image preloaded at high priority, stylesheet
// before first paint. The hero <img> lives inside the raw markup string in page.tsx, so
// Next cannot see it to emit a preload itself.
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          as="image"
          href="https://reel-ref-try-the-look.vercel.app/assets/model-1-640.webp"
          fetchPriority="high"
        />
        <link rel="stylesheet" href="/runway.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
