/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The sections used to be separate pages; keep old links working.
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
