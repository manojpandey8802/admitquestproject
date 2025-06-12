const path = require('path')

/** @type {import('next').NextConfig} */
const nextConfig = {
  sassOptions: {
    includePaths: [path.join(__dirname, 'styles')],
  },
  images: {
    domains: [ 'd8b3huk0hg8ab.cloudfront.net'],
  },
}

module.exports = nextConfig 