/* Tanıtım sitesinde Google ile üyelik/giriş. Uygulamayla aynı Supabase hesabı kullanılır.
   Anahtar herkese açık (publishable) anahtardır; güvenlik RLS kurallarıyla sağlanır. */
(function () {
  const dugme = document.getElementById('uyeAc'), kutu = document.getElementById('uyeKutu');
  if (!dugme || !kutu || !window.supabase) return;
  const sb = window.supabase.createClient('https://klnabwqduyavaqmbzxpo.supabase.co', 'sb_publishable_3eqaHNFBU3_r4WfYx_qvCg_DZfaor5c', { auth: { flowType: 'pkce' } });
  const el = (id) => document.getElementById(id);
  const hata = (m) => { el('uyeHata').textContent = m; };

  function ciz(oturum) {
    const k = oturum && oturum.user;
    const ad = k ? (k.user_metadata && (k.user_metadata.full_name || k.user_metadata.name)) || k.email : '';
    dugme.textContent = k ? 'Hesabım' : 'Giriş yap / Üye ol';
    el('uyeMisafir').hidden = !!k;
    el('uyeUye').hidden = !k;
    el('uyeAd').textContent = ad;
  }

  // Kredi ve rapor bilgisi. Yönetici kuralı her satırı okutabildiği için sorgular kullanıcıya süzülür.
  async function bilgiYukle() {
    const { data } = await sb.auth.getSession();
    const k = data.session && data.session.user;
    if (!k) return;
    el('uyeEposta').textContent = k.email || '';
    el('uyeKredi').textContent = '…';
    el('uyeHareket').replaceChildren();
    const [oz, rap, har] = await Promise.all([
      sb.from('profil_ozel').select('kredi').eq('id', k.id).maybeSingle(),
      sb.from('raporlar').select('id', { count: 'exact', head: true }).eq('sahip', k.id),
      sb.from('kredi_hareketleri').select('miktar, aciklama, zaman').eq('kullanici', k.id).order('zaman', { ascending: false }).limit(5),
    ]);
    el('uyeKredi').textContent = oz.error || !oz.data ? '—' : oz.data.kredi;
    el('uyeRapor').textContent = rap.error ? '—' : rap.count;
    if (oz.error || har.error) hata('Hesap bilgileri şu an alınamadı. Lütfen sonra tekrar dene.');
    for (const h of har.data || []) {
      const li = document.createElement('li');
      li.textContent = new Date(h.zaman).toLocaleDateString('tr-TR') + ' · ' + h.aciklama + ' · ' + (h.miktar > 0 ? '+' : '') + h.miktar;
      el('uyeHareket').appendChild(li);
    }
  }

  dugme.addEventListener('click', () => { hata(''); kutu.showModal(); bilgiYukle(); });
  el('uyeKapat').addEventListener('click', () => kutu.close());
  el('uyeGoogle').addEventListener('click', async () => {
    const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname, queryParams: { prompt: 'select_account' } } });
    if (error) hata('Giriş başlatılamadı. Lütfen tekrar dene.');
  });
  el('uyeCikis').addEventListener('click', async () => { await sb.auth.signOut(); kutu.close(); });

  const donus = new URLSearchParams(location.search);
  const dondu = donus.has('code') || donus.has('error');
  sb.auth.onAuthStateChange((_, oturum) => ciz(oturum));
  sb.auth.getSession().then(({ data }) => {
    ciz(data.session);
    if (!dondu) return;
    history.replaceState(null, '', location.pathname);
    if (!data.session) hata('Giriş tamamlanamadı. Lütfen tekrar dene.');
    kutu.showModal();
    bilgiYukle();
  });
})();
