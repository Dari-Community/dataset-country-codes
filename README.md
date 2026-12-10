# کد کشورهای جهان

<p align="center">
  <a href="README.md">دری</a> | <a href="README.ps.md">پښتو</a>
</p>

یک API عمومی و رایگان برای دریافت نام کشورها به **دری، انگلیسی و پشتو**، همراه با کدهای استاندارد و شماره تماس بین‌المللی.

این پروژه بخشی از مجموعه‌داده‌های آزاد [Dari Community](https://github.com/Dari-Community) است. داده‌ها به‌صورت فایل‌های ایستا روی GitHub Pages ارائه می‌شوند؛ بنابراین نیازی به کلید API، ثبت‌نام یا سرور اختصاصی نیست.

## دسترسی به داده‌ها

- صفحهٔ جستجو و دریافت اطلاعات: <https://github.com/Dari-Community/dataset-country-codes/>
- API عمومی (JSON کامل): <https://github.com/Dari-Community/dataset-country-codes/api/country-codes>

```bash
curl -L "https://github.com/Dari-Community/dataset-country-codes/api/country-codes"
```

```js
const response = await fetch(
  "https://github.com/Dari-Community/dataset-country-codes/api/country-codes",
);
const data = await response.json();
console.log(data.countries);
```

در صفحهٔ وب می‌توانید داده‌ها را جستجو کنید و با فیلدهای دلخواه به‌صورت JSON، CSV یا TSV دریافت کنید. نمونه‌کد برای زبان‌های دیگر هم در همان صفحه موجود است.

## ساختار داده

فایل API یک شیء JSON است که فهرست کشورها در کلید `countries` قرار دارد.

| کلید         | توضیح                      |
| ------------ | -------------------------- |
| `version`    | نسخهٔ دیتاست               |
| `updatedAt`  | تاریخ آخرین به‌روزرسانی    |
| `sourceNote` | یادداشت دربارهٔ منابع داده |
| `count`      | شمار رکوردها (۲۴۹)         |
| `countries`  | فهرست کشورها و قلمروها     |

هر رکورد در `countries`:

| فیلد                              | توضیح                                     |
| --------------------------------- | ----------------------------------------- |
| `id`                              | شناسه؛ همان کد ISO دوحرفی با حروف کوچک    |
| `name.en` / `name.fa` / `name.ps` | نام به انگلیسی، دری و پشتو                |
| `iso2`                            | کد ISO 3166-1 دوحرفی                      |
| `iso3`                            | کد ISO 3166-1 سه‌حرفی                     |
| `numeric`                         | کد ISO 3166-1 عددی (سه رقم، به‌صورت رشته) |
| `callingCode`                     | کد تماس بین‌المللی؛ در صورت نبود `null`   |
| `region`                          | قاره یا منطقهٔ بزرگ؛ در صورت نبود `null`  |
| `subregion`                       | زیرمنطقه؛ در صورت نبود `null`             |
| `flag`                            | ایموجی پرچم                               |

نمونه:

```json
{
  "id": "af",
  "name": { "en": "Afghanistan", "fa": "افغانستان", "ps": "افغانستان" },
  "iso2": "AF",
  "iso3": "AFG",
  "numeric": "004",
  "callingCode": "+93",
  "region": "Asia",
  "subregion": "Southern Asia",
  "flag": "🇦🇫"
}
```

## نکته‌ها

- دیتاست شامل ۲۴۹ مورد از فهرست ISO 3166-1 است؛ یعنی علاوه بر کشورها، برخی قلمروها هم در آن هستند.
- چند کشور یا قلمرو می‌توانند کد تماس مشترک داشته باشند (مثلاً `+1` یا `+44`)؛ این وضعیت درست است و خطا نیست.
- برای مناطقی مانند جزیرهٔ بووه، سرزمین‌های جنوبی فرانسه و جزیرهٔ هرد و مک‌دونالد، کد تماس ثبت نشده و مقدار آن `null` است. برای جنوبگان (`AQ`) و جزایر کوچک دورافتادهٔ امریکا (`UM`) منطقه و زیرمنطقه `null` است.
- کد تماس برخی کشورها همراه با کد منطقه ثبت شده است (مثلاً باهاما `+1242`).

## منابع

- شناسه‌های ISO: [pycountry](https://github.com/pycountry/pycountry)
- نام‌های بومی‌سازی‌شده: CLDR از طریق [Babel](https://babel.pocoo.org/)
- کدهای تماس: [CountryInfo](https://github.com/porimol/countryinfo) با تکمیل دستی برای قلمروهای ناقص

پیش از استفاده در محیط تولیدی، کدهای تماس را با فهرست رسمی ITU E.164 تطبیق دهید.

## مشارکت

اگر غلطی در نام‌ها یا کدها دیدید، یک Issue باز کنید یا Pull Request بفرستید. راهنمای کامل در [CONTRIBUTING.md](CONTRIBUTING.md) است. برای گزارش مشکل امنیتی [SECURITY.md](SECURITY.md) و برای پشتیبانی [SUPPORT.md](SUPPORT.md) را ببینید.

## مجوز

شرایط استفاده در فایل [LICENSE.md](LICENSE.md) آمده است.
