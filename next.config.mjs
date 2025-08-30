/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'static.blazeblog.co',
                port: '',
                pathname: '**',
            },
        ],
    },
};

export default nextConfig;
