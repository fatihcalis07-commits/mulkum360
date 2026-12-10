// Mülküm360 Stüdyo (#/studyo): ilan açmadan fotoğraf yükleyip MülkümDeko ve MülkümVideo kullanma.
// dekoSheet() ve videoSheet() ilan benzeri bir nesne bekler; studyoNesne() onu verir (studyo: true).
// Fotoğraflar "ilan-fotolari" deposuna yüklenir; liste ve Deko görselleri bu cihazda saklanır.
const STUDYO_EN_COK = 12;
const studyoAnahtar = () => 'studyo:' + S.oturum;

function studyoNesne() {
  let k = {}; try { k = JSON.parse(localStorage.getItem(studyoAnahtar()) || '{}'); } catch (_) {}
  return { id: null, studyo: true, ana: 'emlak', sahip: S.oturum, baslik: 'Mülküm360 Stüdyo', fotolar: k.fotolar || [], alanlar: { deko: k.deko || [], videolar: k.videolar || [] } };
}
function studyoKaydet(i) {
  try { localStorage.setItem(studyoAnahtar(), JSON.stringify({ fotolar: i.fotolar, deko: i.alanlar.deko || [], videolar: i.alanlar.videolar || [] })); }
  catch (_) { toast('Bu cihazda yer kalmadı; görseli indirip sakla.'); }
}

EKRAN.studyo = () => {
  if (girisGerek('Stüdyo için giriş yap')) return;
  const i = studyoNesne(), var_ = i.fotolar.length > 0;
  app.innerHTML = ustBar('Stüdyo') + `<div class="ic">
    <div class="k soluk">Fotoğrafını yükle; odayı yapay zekâyla döşe ya da tanıtım videosu hazırla. İlan açman gerekmez.</div>
    <label class="btn tam">${ic('foto', 18, '#fff')}Fotoğraf ekle<input type="file" id="stDosya" accept="image/*" multiple hidden></label>
    <div class="k soluk" id="stDurum" style="text-align:center">${i.fotolar.length}/${STUDYO_EN_COK} fotoğraf · liste bu cihazda saklanır</div>
    <div class="deko-izgara">${i.fotolar.map((f, n) => `<button data-cikar="${n}" style="background-image:url('${kac(f)}')" aria-label="Fotoğrafı çıkar"><span>Çıkar</span></button>`).join('')}</div>
    <button class="btn tam" id="stDeko" ${var_ ? '' : 'disabled'}>${ic('yildiz', 18, '#fff')}MülkümDeko ile döşe</button>
    <button class="btn koyu" id="stVideo" ${var_ ? '' : 'disabled'}>MülkümVideo hazırla</button>
    <a class="btn sade tam" href="#/kredi">${ic('kredi', 18)}Bakiyen: ${ben().kredi ?? 0} kredi · Kredi al</a>
    ${i.alanlar.deko.length ? `<div class="bolum-bas"><h2>Döşenen görseller</h2></div>${i.alanlar.deko.map((d) => `<div class="kart"><b>${kac(d.oda)} · ${kac(d.stil)}</b>${dekoKarsilastir(d)}<a class="btn sade tam" href="${kac(d.url)}" target="_blank" rel="noopener">${ic('indir', 18)}Görseli aç / indir</a></div>`).join('')}<div class="k soluk">Görseller yapay zekâ ile oluşturulmuştur.</div>` : ''}
  </div>`;
  navCiz('hesap');
  dekoBagla(app);
  $('#stDeko').onclick = () => dekoSheet(studyoNesne());
  $('#stVideo').onclick = () => videoSheet(studyoNesne());
  app.querySelectorAll('[data-cikar]').forEach((x) => (x.onclick = () => { i.fotolar.splice(+x.dataset.cikar, 1); studyoKaydet(i); EKRAN.studyo(); }));
  $('#stDosya').onchange = async (e) => {
    const dosyalar = [...e.target.files].slice(0, STUDYO_EN_COK - i.fotolar.length), d = $('#stDurum');
    if (!dosyalar.length) return toast(`En çok ${STUDYO_EN_COK} fotoğraf eklenebilir.`);
    let n = 0;
    for (const dosya of dosyalar) {
      d.textContent = `Yükleniyor ${++n}/${dosyalar.length}…`;
      try { i.fotolar.push(await fotoYukle(await fotoKucult(dosya))); studyoKaydet(i); }
      catch (x) { toast(hataMetni(x)); }
    }
    if (location.hash.startsWith('#/studyo')) EKRAN.studyo();
  };
};
