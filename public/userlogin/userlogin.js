// ============================================================
//   INPIXEL NETWORK — userlogin.js (v5 — Supabase)
//   Three-service portal: Website, AI Ads & Meta Ads
// ============================================================

let currentUser = null;

// Restore an authenticated portal session after refresh within the same tab.
document.addEventListener('DOMContentLoaded', () => {
  try {
    const saved = JSON.parse(sessionStorage.getItem('inpixel_user') || 'null');
    if (!saved?.phone || !saved?.services) return;
    currentUser = saved;
    document.getElementById('loginStep').style.display = 'none';
    document.getElementById('serviceDashboard').style.display = 'block';
    document.getElementById('dashGreetName').textContent = saved.name || 'Client';
    applyServiceLocks();
  } catch {
    sessionStorage.removeItem('inpixel_user');
  }
});

// ── Checkbox / Radio visual toggles ────────────────────────
document.querySelectorAll('.checkbox-item input[type=checkbox]').forEach(cb => {
  cb.addEventListener('change', function() {
    this.closest('.checkbox-item').classList.toggle('selected', this.checked);
  });
});
document.querySelectorAll('.radio-item input[type=radio]').forEach(rb => {
  rb.addEventListener('change', function() {
    document.querySelectorAll('input[name="'+this.name+'"]').forEach(r => r.closest('.radio-item').classList.remove('selected'));
    this.closest('.radio-item').classList.add('selected');
  });
});
function toggleTerms(cb) { document.getElementById('termsLabel').classList.toggle('agreed', cb.checked); }

// ── Model selection ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.model-card').forEach(card => {
    card.addEventListener('click', function() {
      document.querySelectorAll('.model-card').forEach(c => c.classList.remove('selected'));
      this.classList.add('selected');
      document.getElementById('selectedModelInput').value = this.dataset.model;
    });
  });

  // Meta Ads objective buttons
  document.querySelectorAll('.objective-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.objective-btn').forEach(b => b.classList.remove('selected'));
      this.classList.add('selected');
      document.getElementById('metaObjectiveInput').value = this.dataset.value;
    });
  });

  // Meta Ads lead destination buttons
  document.querySelectorAll('.dest-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.dest-btn').forEach(b => b.classList.remove('selected'));
      this.classList.add('selected');
      document.getElementById('metaDestinationInput').value = this.dataset.value;
    });
  });
});

// ── Step 1: Login ───────────────────────────────────────────
async function handleLogin(e) {
  e.preventDefault();
  const phone = document.getElementById('l-phone').value.trim();
  const btn   = document.getElementById('loginBtn');
  const errEl = document.getElementById('loginError');

  errEl.style.display = 'none';
  btn.disabled = true;
  btn.innerHTML = '<svg class="spin" viewBox="0 0 24 24" stroke-width="2.5" style="width:16px;fill:none;stroke:currentColor"><path d="M12 2a10 10 0 1 0 10 10" stroke-linecap="round"/></svg> Verifying...';

  try {
    const result = await checkPhoneInSheet(phone);
    if (!result.approved) {
      errEl.style.display = 'flex';
      btn.disabled = false;
      btn.innerHTML = '<svg viewBox="0 0 24 24" stroke-width="2.5" style="width:16px;fill:none;stroke:currentColor"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg> Continue';
      return;
    }

    currentUser = { name: result.name || 'Client', email: '', phone, services: result.services || 'website' };
    sessionStorage.setItem('inpixel_user', JSON.stringify(currentUser));

    document.getElementById('loginStep').style.display = 'none';
    document.getElementById('serviceDashboard').style.display = 'block';
    document.getElementById('dashGreetName').textContent = result.name || 'Client';

    applyServiceLocks();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (err) {
    errEl.style.display = 'flex';
    errEl.querySelector('span').textContent = 'Could not verify. Please check your connection.';
    btn.disabled = false;
    btn.innerHTML = '<svg viewBox="0 0 24 24" stroke-width="2.5" style="width:16px;fill:none;stroke:currentColor"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg> Continue';
  }
}

function getServiceTokens(servicesStr) {
  return String(servicesStr || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
}

function applyServiceLocks() {
  const tokens    = getServiceTokens(currentUser.services);
  const hasWeb    = tokens.includes('website') || currentUser.services === 'both';
  const hasAi     = tokens.includes('aiads')   || currentUser.services === 'both';
  const hasMeta   = tokens.includes('metaads');
  const hasSocial = tokens.includes('socialmedia');

  document.getElementById('websiteFrame').classList.toggle('locked', !hasWeb);
  document.getElementById('aiAdsFrame').classList.toggle('locked', !hasAi);
  document.getElementById('metaAdsFrame').classList.toggle('locked', !hasMeta);
  document.getElementById('socialMediaFrame').classList.toggle('locked', !hasSocial);
  document.getElementById('websiteLock').style.display     = hasWeb    ? 'none' : 'flex';
  document.getElementById('aiAdsLock').style.display       = hasAi     ? 'none' : 'flex';
  document.getElementById('metaAdsLock').style.display     = hasMeta   ? 'none' : 'flex';
  document.getElementById('socialMediaLock').style.display = hasSocial ? 'none' : 'flex';
}

async function checkPhoneInSheet(phone) {
  const normalized = phone.replace(/[\s\-\(\)]/g, '');
  try {
    const res = await fetch('/api/auth/check-client', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: normalized })
    });
    const data = await res.json();
    if (!res.ok || !data.approved) return { approved: false, name: '', services: 'website' };
    return { approved: true, name: data.name || '', services: data.services || 'website' };
  } catch (err) {
    return { approved: false, name: '', services: 'website' };
  }
}

// ── Service Dashboard: open a section ───────────────────────
function openService(type) {
  const tokens    = getServiceTokens(currentUser.services);
  const hasWeb    = tokens.includes('website') || currentUser.services === 'both';
  const hasAi     = tokens.includes('aiads')   || currentUser.services === 'both';
  const hasMeta   = tokens.includes('metaads');
  const hasSocial = tokens.includes('socialmedia');

  if (type === 'website'     && !hasWeb)    return;
  if (type === 'aiads'       && !hasAi)     return;
  if (type === 'metaads'     && !hasMeta)   return;
  if (type === 'socialmedia' && !hasSocial) return;

  document.getElementById('serviceDashboard').style.display = 'none';

  if (type === 'website') {
    document.getElementById('reqFormWrap').style.display = 'block';
    document.getElementById('greetName').textContent    = currentUser.name;
    document.getElementById('greetContact').textContent = currentUser.phone + ' · ' + currentUser.email;
  } else if (type === 'aiads') {
    document.getElementById('aiAdsWrap').style.display = 'block';
    document.getElementById('aiGreetName').textContent    = currentUser.name;
    document.getElementById('aiGreetContact').textContent = currentUser.phone;
  } else if (type === 'metaads') {
    document.getElementById('metaAdsWrap').style.display = 'block';
    document.getElementById('metaGreetName').textContent    = currentUser.name;
    document.getElementById('metaGreetContact').textContent = currentUser.phone;
  } else if (type === 'socialmedia') {
    document.getElementById('socialMediaWrap').style.display = 'block';
    document.getElementById('socialGreetName').textContent    = currentUser.name;
    document.getElementById('socialGreetContact').textContent = currentUser.phone;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBackToDashboard() {
  document.getElementById('reqFormWrap').style.display     = 'none';
  document.getElementById('aiAdsWrap').style.display       = 'none';
  document.getElementById('metaAdsWrap').style.display     = 'none';
  document.getElementById('socialMediaWrap').style.display = 'none';
  document.getElementById('serviceDashboard').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── Website Requirement Form ────────────────────────────────
async function handleReqSubmit(e) {
  e.preventDefault();
  if (!document.getElementById('termsCheck').checked) {
    const lbl = document.getElementById('termsLabel');
    lbl.style.borderColor = '#ff4444';
    lbl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => lbl.style.borderColor = '', 2500);
    return;
  }

  const btn   = document.getElementById('reqSubmitBtn');
  const errEl = document.getElementById('reqFormError') || { style: { display: 'none' }, textContent: '' };
  btn.textContent = 'Submitting...'; btn.disabled = true;

  const user       = currentUser || JSON.parse(sessionStorage.getItem('inpixel_user') || '{}');
  const getChecked = n => [...document.querySelectorAll('input[name="'+n+'"]:checked')].map(i => i.value).join(', ');
  const getRadio   = n => { const el = document.querySelector('input[name="'+n+'"]:checked'); return el ? el.value : 'Not selected'; };

  const row = {
    client_name:      user.name  || '',
    client_phone:     user.phone || '',
    client_email:     user.email || '',
    services:         getChecked('websiteType'),
    business_name:    document.getElementById('r-business').value,
    industry:         document.getElementById('r-industry').value,
    location:         document.getElementById('r-location').value,
    description:      document.getElementById('r-desc').value,
    features:         getChecked('features'),
    design_style:     getRadio('designStyle'),
    colors:           document.getElementById('r-colors').value,
    has_logo:         getRadio('hasLogo'),
    references_urls:  document.getElementById('r-refs').value,
    pages:            document.getElementById('r-pages').value,
    content_provided: getRadio('contentProvided'),
    has_domain:       getRadio('hasDomain'),
    domain_name:      document.getElementById('r-domain').value,
    has_hosting:      getRadio('hasHosting'),
    extra_notes:      document.getElementById('r-extra').value,
    source:           document.getElementById('r-source').value
  };

  const { error } = await db.from('website_submissions').insert([row]);

  if (!error) {
    document.getElementById('reqForm').style.display      = 'none';
    document.getElementById('userGreeting').style.display = 'none';
    document.getElementById('reqSuccess').classList.add('show');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    btn.textContent = 'Submit Requirement'; btn.disabled = false;
    alert(error.message || 'Failed to submit. Please try again.');
  }
}

// ── AI Ads Form ─────────────────────────────────────────────
async function handleAiAdsSubmit(e) {
  e.preventDefault();
  const model  = document.getElementById('selectedModelInput').value;
  const script = document.getElementById('ai-script').value.trim();
  const btn    = document.getElementById('aiSubmitBtn');
  const errEl  = document.getElementById('aiFormError');

  errEl.style.display = 'none';
  if (!model)  { errEl.textContent = 'Please select a model first.'; errEl.style.display = 'block'; return; }
  if (!script) { errEl.textContent = 'Please enter your ad script.'; errEl.style.display = 'block'; return; }

  const user = currentUser || JSON.parse(sessionStorage.getItem('inpixel_user') || '{}');
  btn.innerHTML = '<svg class="spin" viewBox="0 0 24 24" stroke-width="2.5" style="width:16px;fill:none;stroke:currentColor"><path d="M12 2a10 10 0 1 0 10 10" stroke-linecap="round"/></svg> Submitting...';
  btn.disabled = true;

  const resetBtn = () => {
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:16px"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Submit Ad Request';
    btn.disabled = false;
  };

  const { error } = await db.from('ai_ads_submissions').insert([{
    name:     user.name  || '',
    phone:    user.phone || '',
    model_no: model,
    script:   script
  }]);

  if (!error) {
    document.getElementById('aiAdsForm').style.display  = 'none';
    document.getElementById('aiGreeting').style.display = 'none';
    document.getElementById('aiSuccess').classList.add('show');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    errEl.textContent = error.message || 'Failed to submit. Please try again.';
    errEl.style.display = 'block';
    resetBtn();
  }
}

// ── Meta Ads Form ────────────────────────────────────────────
async function handleMetaAdsSubmit() {
  const business     = document.getElementById('meta-business').value.trim();
  const advertising  = document.getElementById('meta-advertising').value.trim();
  const audience     = (document.getElementById('meta-audience')    || {value:''}).value.trim();
  const budget       = (document.getElementById('meta-budget')      || {value:''}).value.trim();
  const link         = (document.getElementById('meta-link')        || {value:''}).value.trim();
  const objective    = document.getElementById('metaObjectiveInput').value;
  const destEl       = document.getElementById('metaDestinationInput');
  const destination  = destEl ? destEl.value : '';
  const extra        = document.getElementById('meta-extra').value.trim();
  const termsEl      = document.getElementById('metaTermsCheck');
  const termsChecked = termsEl ? termsEl.checked : true;
  const btn          = document.getElementById('metaSubmitBtn');
  const errEl        = document.getElementById('metaFormError');

  errEl.style.display = 'none';
  if (!business)     { errEl.textContent = 'Please enter your business name.';          errEl.style.display = 'block'; return; }
  if (!advertising)  { errEl.textContent = 'Please describe what you are advertising.'; errEl.style.display = 'block'; return; }
  if (!objective)    { errEl.textContent = 'Please select a campaign objective.';       errEl.style.display = 'block'; return; }
  if (!destination)  { errEl.textContent = 'Please select where leads should go.';     errEl.style.display = 'block'; return; }
  if (!termsChecked) { errEl.textContent = 'Please agree to the Terms & Conditions.';  errEl.style.display = 'block'; return; }

  const user = currentUser || JSON.parse(sessionStorage.getItem('inpixel_user') || '{}');
  btn.innerHTML = '<svg class="spin" viewBox="0 0 24 24" stroke-width="2.5" style="width:16px;fill:none;stroke:currentColor"><path d="M12 2a10 10 0 1 0 10 10" stroke-linecap="round"/></svg> Submitting...';
  btn.disabled = true;

  const { error } = await db.from('meta_ads_submissions').insert([{
    name:                user.name  || '',
    phone:               user.phone || '',
    business_name:       business,
    what_advertising:    advertising,
    target_audience:     audience,
    campaign_objective:  objective,
    daily_budget:        budget,
    lead_destination:    destination,
    website_link:        link,
    extra_notes:         extra
  }]);

  if (!error) {
    document.getElementById('metaAdsForm').style.display = 'none';
    const greet = document.getElementById('metaGreeting'); if (greet) greet.style.display = 'none';
    document.getElementById('metaSuccess').classList.add('show');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    errEl.textContent = error.message || 'Failed to submit. Please try again.';
    errEl.style.display = 'block';
    resetMetaBtn(btn);
  }
}

function resetMetaBtn(btn) {
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:16px"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Submit Brief';
  btn.disabled = false;
}

function resetMetaForm() {
  ['meta-business','meta-advertising','meta-audience','meta-budget','meta-link','meta-extra'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });
  const oi = document.getElementById('metaObjectiveInput');   if (oi) oi.value = '';
  const di = document.getElementById('metaDestinationInput'); if (di) di.value = '';
  document.querySelectorAll('.objective-btn').forEach(b => b.classList.remove('selected'));
  document.querySelectorAll('.dest-btn').forEach(b => b.classList.remove('selected'));
  const tc = document.getElementById('metaTermsCheck'); if (tc) tc.checked = false;
  const tl = document.getElementById('metaTermsLabel'); if (tl) tl.classList.remove('agreed');
  document.getElementById('metaFormError').style.display = 'none';
  resetMetaBtn(document.getElementById('metaSubmitBtn'));
  document.getElementById('metaSuccess').classList.remove('show');
  document.getElementById('metaAdsForm').style.display = 'block';
  const greet = document.getElementById('metaGreeting'); if (greet) greet.style.display = 'flex';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── Social Media Management Form ─────────────────────────────
function toggleSocialPass(inputId, btn) {
  const el = document.getElementById(inputId);
  if (!el) return;
  const showing = el.type === 'text';
  el.type = showing ? 'password' : 'text';
  if (btn) btn.textContent = showing ? 'Show' : 'Hide';
}

async function handleSocialMediaSubmit() {
  const brandName  = document.getElementById('sm-brand').value.trim();
  const aboutBrand = document.getElementById('sm-about').value.trim();
  const fbUsername = document.getElementById('sm-fb-user').value.trim();
  const fbPassword = document.getElementById('sm-fb-pass').value;
  const igUsername = document.getElementById('sm-ig-user').value.trim();
  const igPassword = document.getElementById('sm-ig-pass').value;
  const btn        = document.getElementById('socialSubmitBtn');
  const errEl      = document.getElementById('socialFormError');

  errEl.style.display = 'none';
  if (!brandName)  { errEl.textContent = 'Please enter your brand name.'; errEl.style.display = 'block'; return; }
  if (!aboutBrand) { errEl.textContent = 'Please tell us about your brand.'; errEl.style.display = 'block'; return; }
  if ((fbUsername && !fbPassword) || (!fbUsername && fbPassword)) {
    errEl.textContent = 'Please enter both Facebook username/email/phone and Facebook password.';
    errEl.style.display = 'block';
    return;
  }
  if ((igUsername && !igPassword) || (!igUsername && igPassword)) {
    errEl.textContent = 'Please enter both Instagram username/email/phone and Instagram password.';
    errEl.style.display = 'block';
    return;
  }
  if (!(fbUsername && fbPassword) && !(igUsername && igPassword)) {
    errEl.textContent = 'Please enter at least your Facebook or Instagram login credentials.';
    errEl.style.display = 'block';
    return;
  }

  const user = currentUser || JSON.parse(sessionStorage.getItem('inpixel_user') || '{}');
  btn.innerHTML = '<svg class="spin" viewBox="0 0 24 24" stroke-width="2.5" style="width:16px;fill:none;stroke:currentColor"><path d="M12 2a10 10 0 1 0 10 10" stroke-linecap="round"/></svg> Submitting...';
  btn.disabled = true;

  const { error } = await db.from('social_media_submissions').insert([{
    name:        user.name  || '',
    phone:       user.phone || '',
    brand_name:  brandName,
    about_brand: aboutBrand,
    fb_username: fbUsername,
    fb_password: fbPassword,
    ig_username: igUsername,
    ig_password: igPassword
  }]);

  if (!error) {
    document.getElementById('socialMediaForm').style.display = 'none';
    const greet = document.getElementById('socialGreeting'); if (greet) greet.style.display = 'none';
    document.getElementById('socialSuccess').classList.add('show');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    errEl.textContent = error.message || 'Failed to submit. Please try again.';
    errEl.style.display = 'block';
    resetSocialBtn(btn);
  }
}

function resetSocialBtn(btn) {
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:16px"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Submit Details';
  btn.disabled = false;
}

function resetSocialForm() {
  ['sm-brand', 'sm-about', 'sm-fb-user', 'sm-fb-pass', 'sm-ig-user', 'sm-ig-pass'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });
  document.getElementById('socialFormError').style.display = 'none';
  resetSocialBtn(document.getElementById('socialSubmitBtn'));
  document.getElementById('socialSuccess').classList.remove('show');
  document.getElementById('socialMediaForm').style.display = 'block';
  const greet = document.getElementById('socialGreeting'); if (greet) greet.style.display = 'flex';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
