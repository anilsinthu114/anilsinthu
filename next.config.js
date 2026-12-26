/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The sections used to be separate pages; keep old links working.
  async headers() {
    return [{
      source: '/admin',
      headers: [
        // The admin page holds a GitHub token: no framing, and it may only talk to GitHub.
        { key: 'Content-Security-Policy', value: "connect-src 'self' https://api.github.com; frame-ancestors 'none'" },
        { key: 'Referrer-Policy', value: 'no-referrer' },
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
      ],
    }];
  },
  async redirects() {
    return ['about', 'skills', 'experience', 'projects', 'certifications', 'contact'].map((page) => ({
      source: `/${page}`,
      destination: `/#${{ about: 'education', certifications: 'recognition' }[page] || page}`,
      permanent: true,
    }));
  },
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig;
