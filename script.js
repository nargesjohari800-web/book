// Simple JS interactions console.log("Classic Authors Page Loaded");

document.querySelectorAll('.filters button').forEach(btn => { btn.addEventListener('click', () => { document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active')); btn.classList.add('active'); }); });

// برای موس
document.addEventListener("mousemove", function(e) {
    // ایجاد یک div کوچک برای جوهر
    const ink = document.createElement("div");
    ink.style.position = "absolute";
    ink.style.width = "8px";
    ink.style.height = "8px";
    ink.style.background = "#2b1a10"; // رنگ جوهر قهوه‌ای سوخته
    ink.style.borderRadius = "50%";
    ink.style.left = e.pageX + "px";
    ink.style.top = e.pageY + "px";
    ink.style.pointerEvents = "none";
    ink.style.opacity = 0.7;
    ink.style.transition = "all 0.8s linear";
    
    document.body.appendChild(ink);
    
    // محو شدن و حذف از DOM
    setTimeout(() => {
        ink.style.opacity = 0;
        ink.style.width = "2px";
        ink.style.height = "2px";
    }, 100);

    setTimeout(() => {
        ink.remove();
    }, 900);
});
