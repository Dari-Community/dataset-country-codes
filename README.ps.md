# د نړۍ د هېوادونو کوډونه

<p align="center">
  <a href="README.md">دری</a> | <a href="README.ps.md">پښتو</a>
</p>

یو عام او وړیا API چې د هېوادونو نومونه په **دري، انګلیسي او پښتو** ژبو وړاندې کوي، د معیاري کوډونو او نړیوالو اړیکو شمېرو سره.

دا پروژه د [دري ټولنې (Dari Community)](https://github.com/Dari-Community) د خلاصو معلوماتو برخه ده. معلومات د ثابتو فایلونو په توګه د GitHub Pages له لارې وړاندې کېږي؛ نو د API کلیدي، نوملیکنې یا ځانګړي سرور اړتیا نشته.

## معلوماتو ته لاسرسی

- د لټون او معلوماتو د ترلاسه کولو پاڼه: <https://github.com/Dari-Community/dataset-country-codes/>
- عام API (بشپړ JSON): <https://github.com/Dari-Community/dataset-country-codes/api/country-codes>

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

د ویب پاڼې له لارې کولای شئ په معلوماتو کې لټون وکړئ او د خپلې خوښې ډګرونو سره یې په JSON، CSV یا TSV بڼه ترلاسه کړئ. د نورو پروګرامي ژبو بېلګې هم په همدې پاڼه کې شته.

## د معلوماتو جوړښت

د API فایل یو JSON توکی دی چې د هېوادونو لیست یې د `countries` په کلیدي کې ځای لري.

| کلیدي        | تشریح                     |
| ------------ | ------------------------- |
| `version`    | د ډیټاسېټ نسخه            |
| `updatedAt`  | د وروستي تازه کېدو نېټه   |
| `sourceNote` | د معلوماتو د سرچینو یادښت |
| `count`      | د ريکارډونو شمېر (۲۴۹)    |
| `countries`  | د هېوادونو او سیمو لیست   |

په `countries` کې هر ريکارډ:

| ډګر                               | تشریح                                          |
| --------------------------------- | ---------------------------------------------- |
| `id`                              | پېژندنه؛ د ISO دوه توری کوډ په وړو توریو       |
| `name.en` / `name.fa` / `name.ps` | نوم په انګلیسي، دري او پښتو                    |
| `iso2`                            | د ISO 3166-1 دوه توری کوډ                      |
| `iso3`                            | د ISO 3166-1 درې توری کوډ                      |
| `numeric`                         | د ISO 3166-1 عددي کوډ (درې رقمه، د متن په بڼه) |
| `callingCode`                     | نړیوال اړیکې کوډ؛ که نه وي `null`              |
| `region`                          | وچه یا لویه سیمه؛ که نه وي `null`              |
| `subregion`                       | فرعي سیمه؛ که نه وي `null`                     |
| `flag`                            | د بیرغ ایموجي                                  |

بېلګه:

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

## یادښتونه

- ډیټاسېټ د ISO 3166-1 له لیست څخه ۲۴۹ مواردو لري؛ یعنې د هېوادونو ترڅنګ ځينې سیمې هم پکې شاملې دي.
- څو هېوادونه یا سیمې کولای شي ګډ اړیکې کوډ ولري (لکه `+1` یا `+44`)؛ دا سمه حالت دی او تېروتنه نه ده.
- د بووې ټاپو، د فرانسې سویلي سیمو او د هرد او مک‌ډونالډ ټاپوګانو لپاره اړیکې کوډ نه دی ثبت شوی او ارزښت یې `null` دی. د انتارکتیکا (`AQ`) او د متحدو ایالتونو د لرې پرتو کوچنیو ټاپوګانو (`UM`) لپاره سیمه او فرعي سیمه `null` ده.
- د ځينو هېوادونو اړیکې کوډ د سیمه‌ییز کوډ سره ثبت شوی دی (لکه باهاماس `+1242`).

## سرچینې

- د ISO پېژندنې: [pycountry](https://github.com/pycountry/pycountry)
- ځايي شوي نومونه: CLDR د [Babel](https://babel.pocoo.org/) له لارې
- د اړیکې کوډونه: [CountryInfo](https://github.com/porimol/countryinfo) د ناقصو سیمو لپاره د لاسي بشپړونې سره

په تولیدي چاپېریال کې د کارولو دمخه د اړیکې کوډونه د ITU E.164 له رسمي لیست سره پرتله کړئ.

## ونډه اخیستل

که په نومونو یا کوډونو کې تېروتنه وینئ، یو Issue پرانیزئ یا Pull Request واستوئ. بشپړ لارښود په [CONTRIBUTING.md](CONTRIBUTING.md) کې دی. د امنیتي ستونزې د راپور لپاره [SECURITY.md](SECURITY.md) او د ملاتړ لپاره [SUPPORT.md](SUPPORT.md) وګورئ.

## جواز

د کارونې شرایط په [LICENSE.md](LICENSE.md) فایل کې راغلي دي.
