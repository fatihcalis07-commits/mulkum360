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

  dugme.addEventListener('click', () => { hata(''); kutu.showModal(); });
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
  });
})();
