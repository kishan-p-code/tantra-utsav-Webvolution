// ============================================================================
// Webvolution (Web Designing Lab) 2026 - Supabase & Payment Configuration
// ============================================================================

window.TIMEVERSE_CONFIG = {
    // 1. Event Metadata & Table
    EVENT_NAME: "Webvolution (Web Designing Lab) 2026",
    EVENT_SLUG: "webvolution",
    TABLE_NAME: "registrations_webvolution",

    // 2. Supabase Project URL & Anon Key
    SUPABASE_URL: "https://jmxamhpobcmhmlpnjbyp.supabase.co",
    SUPABASE_ANON_KEY: "sb_publishable_8V2t10P12jp7_tWDCnD0mg_hTsshSh2",

    // 3. Storage Bucket Name for payment screenshots
    STORAGE_BUCKET: "payment-screenshots",

    // 4. Team Size & Payment QR / Fee Settings
    TEAM_SIZE_MIN: 1,
    TEAM_SIZE_MAX: 1,
    FEE_PER_PERSON: 50,
    PAYMENT_QR_BY_SIZE: {
        1: "./QRcode%2050.jpeg"
    },
    PAYMENT_QR_IMAGE_URL: "./QRcode%2050.jpeg",
    UPI_ID: "sahilsingh272003-1@oksbi",
    PAYEE_NAME: "Tantra Utsav - WEBVOLUTION",
    REGISTRATION_FEE_TEXT: "₹50 per person (Individual Participation)",

    // 5. Confirmation Email Settings (EmailJS client-side)
    ORGANIZER_EMAIL: "#tantrautsav26@gmail.com",
    EMAILJS_PUBLIC_KEY: "#1-eWLNdXjKaaWLJ6l",
    EMAILJS_SERVICE_ID: "#tantrautsav26kp@",
    EMAILJS_TEMPLATE_ID: "#template_coknkiq"
};
