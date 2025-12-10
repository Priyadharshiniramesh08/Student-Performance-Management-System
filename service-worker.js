const CACHE_NAME = "spms-cache-v1";

const URLS_TO_CACHE = [
  "index.html",
  "login.html",
  "student-info.html",
  "dashboard.html",
  "students.html",
  "courses.html",
  "enrollments.html",
  "grades.html",
  "performance.html",
  "analytics.html",
  "manifest.json",
  "icon-192.png",
  "icon-512.png",
  "style.css",
  "chart.js", // Add this if you're using Chart.js in analytics
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(URLS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches
      .match(event.request)
      .then((response) => {
        return response || fetch(event.request);
      })
      .catch(() => {
        return caches.match("index.html"); // fallback if offline
      })
  );
});
