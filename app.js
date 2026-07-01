/**
 * BÌNH AN ECOSYSTEM - DYNAMIC CLIENT SIDE SCRIPT
 * Hosted dynamically on GitHub Pages: https://aff-binhan.github.io/app.js
 * Controls dynamic layouts, form validation, and interactive widgets.
 */

document.addEventListener("DOMContentLoaded", function() {
    console.log("Bình An Dynamic App initialized successfully.");

    // 1. Dynamic Footer Year Update
    const copyrightParagraph = document.querySelector("footer p:first-of-type");
    if (copyrightParagraph) {
        const currentYear = new Date().getFullYear();
        copyrightParagraph.innerHTML = `© ${currentYear} Hệ sinh thái Kinh Doanh Bình An. Được tối ưu hóa cho di động và máy tính.`;
    }

    // 2. Add Floating CTA Button for Zalo Support Group (Bottom-Right corner)
    createFloatingZaloCTA();

    // 3. Form submission enhancements and validation
    enhanceRegistrationForms();

    // 4. Inject dynamic announcements banner on Single Post views
    injectDynamicBanner();
});

/**
 * Creates and injects a premium floating Zalo CTA button on the bottom-right corner
 */
function createFloatingZaloCTA() {
    if (document.getElementById("floating-zalo-btn")) return;

    const zaloBtn = document.createElement("a");
    zaloBtn.id = "floating-zalo-btn";
    zaloBtn.href = "https://zalo.me/g/nhom_tieu_dung_binh_an";
    zaloBtn.target = "_blank";
    zaloBtn.innerHTML = `
        <span style="font-size: 20px; margin-right: 8px;">💬</span>
        Hỗ Trợ Zalo 24/7
    `;
    
    // Inline styling for the premium float button matching Binh An design tokens
    Object.assign(zaloBtn.style, {
        position: "fixed",
        bottom: "25px",
        right: "25px",
        backgroundColor: "#E5A93B",
        color: "#0A130E",
        padding: "12px 20px",
        borderRadius: "50px",
        fontWeight: "700",
        fontFamily: "'Outfit', sans-serif",
        fontSize: "14px",
        boxShadow: "0 4px 16px rgba(229, 169, 59, 0.4)",
        zIndex: "9999",
        display: "flex",
        alignItems: "center",
        textDecoration: "none",
        transition: "all 0.3s ease",
        border: "1px solid rgba(255,255,255,0.1)"
    });

    // Hover transitions
    zaloBtn.addEventListener("mouseenter", () => {
        zaloBtn.style.backgroundColor = "#F3B94D";
        zaloBtn.style.transform = "translateY(-3px) scale(1.03)";
        zaloBtn.style.boxShadow = "0 6px 20px rgba(229, 169, 59, 0.5)";
    });

    zaloBtn.addEventListener("mouseleave", () => {
        zaloBtn.style.backgroundColor = "#E5A93B";
        zaloBtn.style.transform = "translateY(0) scale(1)";
        zaloBtn.style.boxShadow = "0 4px 16px rgba(229, 169, 59, 0.4)";
    });

    document.body.appendChild(zaloBtn);
}

/**
 * Validates registration inputs and adds analytical tracking parameters dynamically
 */
function enhanceRegistrationForms() {
    const regForm = document.querySelector(".hero-form-card form");
    if (!regForm) return;

    regForm.addEventListener("submit", function(e) {
        const phoneInput = regForm.querySelector("input[name='phone']");
        const nameInput = regForm.querySelector("input[name='fullname']");
        
        if (phoneInput && phoneInput.value.length < 10) {
            e.preventDefault();
            alert("Vui lòng nhập số điện thoại hợp lệ (tối thiểu 10 chữ số) để nhận mã kích hoạt ID đối tác.");
            phoneInput.focus();
            return;
        }

        if (nameInput && nameInput.value.trim().split(" ").length < 2) {
            e.preventDefault();
            alert("Vui lòng nhập đầy đủ Họ và Tên của bạn.");
            nameInput.focus();
            return;
        }

        console.log(`Lead form submitted successfully for: ${nameInput.value}`);
        // Google analytics or custom tracking triggers can be called here
    });
}

/**
 * Automatically injects a call-to-action banner inside single post detail pages
 */
function injectDynamicBanner() {
    const postBody = document.querySelector(".post-detail-body");
    if (!postBody) return;

    // Check if post is long enough to warrant a banner (contains multiple paragraphs)
    const paragraphs = postBody.querySelectorAll("p");
    if (paragraphs.length >= 3) {
        const banner = document.createElement("div");
        banner.className = "dynamic-banner";
        banner.innerHTML = `
            <h4 style="font-family: 'Outfit', sans-serif; color: #E5A93B; margin-bottom: 8px; font-size: 16px;">
                🎁 Quà Tặng Độc Quyền Cho Độc Giả
            </h4>
            <p style="font-size: 13px; color: #94A89D; margin-bottom: 15px;">
                Đăng ký ngay hôm nay để nhận miễn phí <strong>Cẩm nang Tiêu dùng Thông minh & Thực dưỡng Ohsawa</strong> định dạng PDF!
            </p>
            <a href="${window.location.origin}" style="display: inline-block; background-color: #4CAF50; color: white; padding: 8px 16px; border-radius: 5px; font-weight: 600; font-size: 13px; text-decoration: none; transition: background 0.3s;">
                Quay Lại Trang Chủ Để Nhận Quà
            </a>
        `;
        
        // Insert banner after the 2nd paragraph
        paragraphs[1].after(banner);
    }
}
