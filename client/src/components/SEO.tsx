import { Helmet } from "react-helmet-async";

const DEFAULT_IMAGE = "https://10xgrowth.com/favicon.png";

interface SEOProps {
    title: string;
    description: string;
    url?: string;
    image?: string;
    type?: string;
    noIndex?: boolean;
}

export function SEO({ title, description, url, image = DEFAULT_IMAGE, type = "website", noIndex = false }: SEOProps) {
    return (
        <Helmet>
            <title>{title}</title>
            <meta name="description" content={description} />
            {url && <link rel="canonical" href={url} />}
            {noIndex && <meta name="robots" content="noindex, nofollow" />}

            {/* Open Graph */}
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            {url && <meta property="og:url" content={url} />}
            <meta property="og:type" content={type} />
            <meta property="og:site_name" content="10xGrowth" />

            {/* Twitter Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
        </Helmet>
    );
}
