/*
 * تنظیمات اختصاصی هر دیتاست.
 * هنگام استفاده از این قالب، فقط همین فایل را برای نام، توضیحات،
 * مخزن، مسیر API و ظاهر پروژه تنظیم کنید.
 */
window.DATASET_CONFIG = {
  id: "country-codes",
  title: "کد کشورهای جهان",
  description: "یک API عمومی و رایگان برای دریافت نام کشورها به دری، انگلیسی و پشتو، همراه با کدهای استاندارد و شماره تماس بین‌المللی",
  repository: "https://github.com/Dari-Community/dataset-country-codes",
  publicBaseUrl: "https://dari-community.github.io",
  manifestUrl: "./api/manifest.json",
  dataUrl: "./api/country-codes",
  recordsKey: "countries",
  pageSize: 25,
  locale: "fa",
  direction: "rtl",
  theme: {
    background: "#eef2f7",
    surface: "#ffffff",
    ink: "#1c2433",
    muted: "#66728a",
    accent: "#2b4a9a",
    accentSoft: "#e2e9f7",
    line: "#d5dce8",
    code: "#1b2233"
  },
  fields: {
    id: { label: "شناسه", visible: true },
    name: { label: "نام", visible: true },
    iso2: { label: "کد ISO دوحرفی", visible: true },
    iso3: { label: "کد ISO سه‌حرفی", visible: true },
    numeric: { label: "کد عددی", visible: true },
    callingCode: { label: "کد تماس", visible: true },
    region: { label: "منطقه", visible: true },
    subregion: { label: "زیرمنطقه", visible: true },
    flag: { label: "پرچم", visible: true }
  }
};
