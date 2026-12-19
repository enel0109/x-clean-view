console.log("X Clean View 起動！");

function hideAds() {
  document.querySelectorAll('a[id$="-promoted"], [data-testid="placementTracking"]').forEach((ad) => {
    const item = ad.closest("li") || ad.closest('[role="article"]') || ad.closest('div[data-testid="cellInnerDiv"]');
    if (item && item.style.display !== "none") {
      item.style.display = "none";
      console.log("広告を1件隠しました");
    }
  });
}

function autoShowNewPosts() {
  if (window.scrollY > 100) return;
  const main = document.querySelector("main");
  if (!main) return;
  for (const btn of main.querySelectorAll("button")) {
    const t = btn.textContent.trim();
    if (/^\d+\s*件.*ポスト/.test(t) || /^Show \d+ posts?$/.test(t)) {
      btn.click();
      console.log("新着ポストを表示:", t);
      break;
    }
  }
}

const observer = new MutationObserver(hideAds);
observer.observe(document.body, { childList: true, subtree: true });
hideAds();
setInterval(autoShowNewPosts, 5000);