// const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
const API_URL = "https://api.ediniq.com"

export const getImageUrl = (
    imagePath?: string | null
): string => {
    if (!imagePath) return "/images/default-avatar.png";

    // Already a complete URL
    if (/^https?:\/\//i.test(imagePath)) {
        return imagePath;
    }

    const normalizedPath = imagePath.replace(/^\/+/, "");
    const imageUrl = `${API_URL}/${normalizedPath}`;

    console.log(imageUrl);

    return imageUrl;
};