# Mülküm360 satış politikası (taslak, 10.12.2026)

Onay bekliyor. Kodda, veritabanında ve mağazalarda henüz hiçbir değişiklik yapılmadı.

## Karar verilenler
- Şirket kurulana kadar ilan verme kapalı.
- Satış yalnız Google Play ve App Store uygulama içi satın alma ile. Kartı mağaza çeker.
- Toplanan ilan bilgileri uygulamada ve sitede gösterilmez.
- "Kaynakların en yükseği alınır" kuralı kalktı; değerleme veriye göre yeniden tasarlanır.

## Satılan ürünler
| Ürün | Kredi |
|---|---|
| Değer raporu (daire, satılık ve kiralık) | 1 |
| MülkümDeko görseli | 1 |
| MülkümVideo Drone / Tanıtım | 5 |
| Çok odalı tur | 9 / 15 |
| Uzaydan konuma iniş | 1 |

## Fiyatlar
- **Tek rapor (yeni):** `rapor_tek`, 1 kredi yükler, 99,99 TL. Mevcut `rapor_olustur` krediyi harcar; iki mağazada tek bakiye.
- **Paketler (1 kredi = 99,99 TL):** 5 kredi 479,99 / 15 kredi 1.399,99 / 40 kredi 3.499,99 / 100 kredi 7.999,99 TL (kredi başı 96 / 93 / 87 / 80 TL). Emlakçılara ek indirim ilk açılış kampanyasıyla ayrıca yapılacak.
- Yeni üyeye 1 kredi hediyesi: sürsün mü, karar bekliyor.
- Ödemeden önce ücretsiz ön bakış: emsal sayısı ve güven düzeyi. Veri yetersizse rapor satılmaz.

## Rapor içeriği
- Yalnız özet: emsal sayısı, orta m² fiyatı, alt ve üst çeyrek, dönem. İlan satırı, başlık, bağlantı yok.
- Özet tablosu anonim okumaya kapalı (RLS), hesap sunucuda.
- "İlan fiyatlarına dayanır, SPK lisanslı değerleme yerine geçmez."

## Kapatılacaklar
- Görünürlük (doping) ürünleri: `aktif=false` (veritabanı) ve Play Console'da pasif.
- Business Partner abonelikleri (9): Play Console'da pasif.
- Kapalı özellik için ödeme alınmamalı.

## Yapılacak geliştirme
1. **Stüdyo:** ilansız fotoğraf yükleyip Deko ve Video. Bugün düğmeler yalnız ilan sayfasında. Çok odalı turun sesli anlatımı sunucuda ilan istiyor.
2. **Tek rapor** ürünü ve ön bakış ekranı.
3. **Brüt m²** alanı rapor formunda zorunlu.
4. **iOS ödeme:** satın alma eklentisi iOS projesinde var; `satis.js` yalnız Google Play kaydediyor ve sunucu yalnız Google belirtecini doğruluyor. App Store platformu, sunucu doğrulaması, aynı kimlikli ürünler gerekli.
5. `satis.js` video için 3 kredi, `video.js` 5 kredi yazıyor: düzeltilecek.
6. İlan verme, ilan arama ve ilgili menülerin gizlenmesi.

## Sahibinin işleri
- Apple Developer hesabı, ücretli uygulamalar sözleşmesi, banka bilgisi.
- Play Console ürünleri.
- Mali müşavir: GVK mükerrer 20/B (mağaza geliri için şirketsiz %15 stopaj; istisna belgesi, 2026 sınırı 5.300.000 TL olarak geçiyor, teyit edilmeli).
  - https://musavirlerkulubu.com.tr/makale/2026-gvk-mukerrer-20b-istisnasi-5300000-tl-kazanc-siniri-rehberi
  - https://evrenozmen.com.tr/mobil-uygulama-gelirleri-vergisi-app-store-google-play
- Hukukçu: toplanan ilan verisine dayalı rapor satışı.

## Değerleme: karar bekliyor
Yeni mahalle özeti, eski il referansına göre m² başına ilan ağırlıklı ortanca %21 düşük. Eski kaynakların net mi brüt mü olduğu doğrulanmadı. Brüt/net oranı 1,15 ise konut değerindeki fark yaklaşık %9, 1,25 ise %1.
Yerel dosyalar: `C:\LocalAIStudio\workspace\veriler\degerleme\` (`m2_ozet.csv`, `eski_yeni_satilik.csv`).
