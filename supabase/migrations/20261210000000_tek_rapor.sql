-- 10.12.2026 fiyatları: 1 kredi 99,99 TL; paketlerde adet indirimi. Tek rapor ürünü paket listesinde gösterilmez.
insert into public.kredi_paketleri (id, ad, kredi, fiyat, rozet, play_urun, sira)
values ('tek_rapor', 'Tek rapor', 1, 99.99, null, 'rapor_tek', 0)
on conflict (id) do update set fiyat = excluded.fiyat;
update public.kredi_paketleri set fiyat = 479.99 where id = 'baslangic';
update public.kredi_paketleri set fiyat = 1399.99 where id = 'standart';
update public.kredi_paketleri set fiyat = 3499.99 where id = 'emlakci';
update public.kredi_paketleri set fiyat = 7999.99 where id = 'ofis';
