// src/services/api.js
export async function fetchSiteContent() {
    try {
        const response = await fetch('/api/content/');
        return await response.json();
    } catch (error) {
        console.error('خطا در دریافت اطلاعات سایت:', error);
        return {};
    }
}