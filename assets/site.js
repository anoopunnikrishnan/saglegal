/* =====================================================================
   SITE SETTINGS — edit the values below and they update on every page
   ===================================================================== */
window.FIRM = {
  name: 'SAG LEGAL ASSOCIATES',
  tagline: 'ADVOCACY. INTEGRITY. RESULTS',
  // WhatsApp number: country code + number, digits only (no +, spaces or dashes)
  whatsapp: '919895805022',
  whatsappMessage: 'Hello, I would like to discuss a legal matter with your firm.',
  phoneDisplay: '+91 9895805022',
  phoneLink: '+919895805022',
  email: 'sag.legal.connect@gmail.com',
  address: ['Pure Court Side Building, K K Padmanabhan Road, Kacheripady, Kochi, Ernakulam, Kerala, Kerala 682 018'],
  hours: ['Mon – Fri: 10:30 AM – 6:00 PM', 'Saturday: 10:00 AM – 2:00 PM']
};

(function () {
  var F = window.FIRM;
  var page = document.body.getAttribute('data-page') || 'home';
  var waLink = 'https://wa.me/' + F.whatsapp + '?text=' + encodeURIComponent(F.whatsappMessage);
  window.FIRM.waLink = waLink;

  var nav = [
    ['home', 'index.html', 'Home'],
    ['about', 'about.html', 'About Us'],
    ['cases', 'cases.html', 'Cases'],
    ['contact', 'contact.html', 'Contact Us']
  ];

  var logo = function (light) {
    return '<a href="index.html" class="flex items-center gap-3" aria-label="' + F.name + ' home">' +
      '<img src="assets/logo.png" alt="" class="h-11 w-11 rounded-lg">' +
      '<span class="leading-tight">' +
      '<span class="block font-serif text-lg font-bold ' + (light ? 'text-white' : 'text-navy-800') + '">' + F.name + '</span>' +
      '<span class="block text-[10px] tracking-[.18em] uppercase ' + (light ? 'text-gold' : 'text-gold-dark') + '">' + F.tagline + '</span>' +
      '</span></a>';
  };

  var header =
    '<div class="bg-navy-900 text-white/80 text-xs hidden md:block">' +
    '<div class="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between">' +
    '<span class="flex items-center gap-2"><i data-lucide="map-pin" class="h-3.5 w-3.5 text-gold"></i>Kochi, Kerala &nbsp;·&nbsp; Mediation · Arbitration · Litigation</span>' +
    '<span class="flex items-center gap-5">' +
    '<a href="tel:' + F.phoneLink + '" class="flex items-center gap-2 hover:text-white"><i data-lucide="phone" class="h-3.5 w-3.5 text-gold"></i>' + F.phoneDisplay + '</a>' +
    '<a href="mailto:' + F.email + '" class="flex items-center gap-2 hover:text-white"><i data-lucide="mail" class="h-3.5 w-3.5 text-gold"></i>' + F.email + '</a>' +
    '</span></div></div>' +
    '<header class="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">' +
    '<div class="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">' +
    logo(false) +
    '<nav class="hidden md:flex items-center gap-9" aria-label="Main">' +
    nav.map(function (n) { return '<a href="' + n[1] + '" class="nav-link ' + (page === n[0] ? 'active' : '') + '">' + n[2] + '</a>'; }).join('') +
    '</nav>' +
    '<div class="flex items-center gap-3">' +
    '<a href="contact.html" class="btn btn-navy !py-2.5 hidden sm:inline-flex">Book Consultation</a>' +
    '<button id="menuBtn" class="md:hidden h-11 w-11 grid place-items-center rounded-lg border border-slate-200 text-navy-800" aria-label="Open menu" aria-expanded="false"><i data-lucide="menu" class="h-5 w-5"></i></button>' +
    '</div></div>' +
    '<div id="mobileMenu" class="hidden md:hidden border-t border-slate-200 bg-white">' +
    '<div class="px-6 py-3 flex flex-col">' +
    nav.map(function (n) { return '<a href="' + n[1] + '" class="py-3.5 border-b border-slate-100 text-[15px] ' + (page === n[0] ? 'font-semibold text-navy-800' : 'text-slate-600') + '">' + n[2] + '</a>'; }).join('') +
    '<a href="contact.html" class="btn btn-navy my-4">Book Consultation</a>' +
    '</div></div></header>';

  var areas = ['Mediation & Conciliation', 'Arbitration', 'Civil Litigation', 'Criminal Defence', 'Family & Matrimonial', 'Motor Accident Claims (MACT)', 'Property & Real Estate'];

  var footer =
    '<footer class="bg-navy-900 text-white/70">' +
    '<div class="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">' +
    '<div>' + logo(true) +
    '<p class="mt-5 text-sm leading-relaxed">A Kochi-based law firm representing individuals, families and corporates before the High Court of Kerala, district courts, tribunals and arbitral forums.</p></div>' +
    '<div><h4 class="text-white font-semibold mb-5 text-sm tracking-wide">Quick Links</h4><ul class="space-y-3 text-sm">' +
    nav.map(function (n) { return '<li><a href="' + n[1] + '" class="hover:text-gold">' + n[2] + '</a></li>'; }).join('') +
    '</ul></div>' +
    '<div><h4 class="text-white font-semibold mb-5 text-sm tracking-wide">Practice Areas</h4><ul class="space-y-3 text-sm">' +
    areas.map(function (a) { return '<li>' + a + '</li>'; }).join('') +
    '</ul></div>' +
    '<div><h4 class="text-white font-semibold mb-5 text-sm tracking-wide">Contact</h4><ul class="space-y-4 text-sm">' +
    '<li class="flex gap-3"><i data-lucide="map-pin" class="h-4 w-4 mt-0.5 text-gold shrink-0"></i><span>' + F.address.join('<br>') + '</span></li>' +
    '<li class="flex gap-3"><i data-lucide="phone" class="h-4 w-4 mt-0.5 text-gold shrink-0"></i><a href="tel:' + F.phoneLink + '" class="hover:text-gold">' + F.phoneDisplay + '</a></li>' +
    '<li class="flex gap-3"><i data-lucide="mail" class="h-4 w-4 mt-0.5 text-gold shrink-0"></i><a href="mailto:' + F.email + '" class="hover:text-gold break-all">' + F.email + '</a></li>' +
    '</ul></div></div>' +
    '<div class="border-t border-white/10"><div class="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row gap-3 justify-between text-xs text-white/50">' +
    '<p>&copy; ' + new Date().getFullYear() + ' ' + F.name + '. All rights reserved.</p>' +
    '<p class="max-w-2xl md:text-right">Disclaimer: As per Bar Council of India rules, this website is for information only and is not advertising or solicitation. Nothing here is legal advice.</p>' +
    '</div></div></footer>';

  var wa =
    '<div class="wa-float">' +
    '<span class="wa-label">Chat on WhatsApp</span>' +
    '<a href="' + waLink + '" target="_blank" rel="noopener" class="wa-btn" aria-label="Chat with us on WhatsApp">' +
    '<svg viewBox="0 0 24 24" class="h-8 w-8" fill="#fff" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>' +
    '</a></div>';

  document.getElementById('site-header').innerHTML = header;
  document.getElementById('site-footer').innerHTML = footer;
  document.body.insertAdjacentHTML('beforeend', wa);

  // Any element with data-wa opens WhatsApp chat
  Array.prototype.forEach.call(document.querySelectorAll('[data-wa]'), function (el) {
    el.setAttribute('href', waLink);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });
  // Fill contact placeholders
  Array.prototype.forEach.call(document.querySelectorAll('[data-fill]'), function (el) {
    var k = el.getAttribute('data-fill');
    var v = F[k];
    if (Array.isArray(v)) v = v.join('<br>');
    if (k === 'phoneLink') { el.setAttribute('href', 'tel:' + F.phoneLink); return; }
    if (k === 'emailLink') { el.setAttribute('href', 'mailto:' + F.email); return; }
    el.innerHTML = v;
  });

  // Mobile menu
  var btn = document.getElementById('menuBtn'), menu = document.getElementById('mobileMenu');
  btn.addEventListener('click', function () {
    var open = menu.classList.toggle('hidden') === false;
    btn.setAttribute('aria-expanded', open);
  });

  // Reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('in'); }); }

  if (window.lucide) window.lucide.createIcons();
})();
