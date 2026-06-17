export function getRatingClass(rating: number): string {
    if (rating >= 8.5) return "rating good";
    if (rating >= 6.0) return "rating normal";
    return "rating bad";
}

export function getFallbackImage(name: string): string {
    return `https://placehold.co/400x400/e2e8f0/64748b?text=${encodeURIComponent(name)}`;
}