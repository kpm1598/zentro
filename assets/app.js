/* Zentro Digital Solutions — shared behaviour for all pages.
   Nav hide-on-scroll, hamburger menu, carousels, booking demo, enquiry form.
   Each feature only runs on pages that contain its elements. */
(function(){
  "use strict";

  /* ---- inject deduplicated images (assets/images.js) ---- */
  var IMGS = window.ZENTRO_IMAGES || {};
  document.querySelectorAll("img[data-img]").forEach(function(img){
    var uri = IMGS[img.getAttribute("data-img")];
    if (uri) img.src = uri;
  });

  var current = document.body.getAttribute("data-page") || "home";
  var menuBtn = document.getElementById("menuBtn");
  var overlay = document.getElementById("menuOverlay");
  var header = document.getElementById("siteHeader");
  var lastScrollY = Math.max(window.scrollY || 0, 0);
  var headerTicking = false;

  function closeMenu(){
    document.body.classList.remove("menu-open");
    overlay.setAttribute("aria-hidden","true");
    menuBtn.setAttribute("aria-expanded","false");
    menuBtn.setAttribute("aria-label","Open menu");
  }
  function updateHeader(){
    var y = Math.max(window.scrollY || 0, 0);
    var solid = current !== "home" || y > window.innerHeight * 0.72;
    header.classList.toggle("solid", solid);
    /* Infosys-style smart header: hide scrolling down, return scrolling up */
    if (document.body.classList.contains("menu-open") || y <= 90) {
      header.classList.remove("nav-hidden");
      lastScrollY = y;
    } else if (y > lastScrollY + 10 && y > 160) {
      header.classList.add("nav-hidden");
      lastScrollY = y;
    } else if (y < lastScrollY - 10) {
      header.classList.remove("nav-hidden");
      lastScrollY = y;
    }
  }
  menuBtn.addEventListener("click", function(){
    var open = document.body.classList.toggle("menu-open");
    if (open) header.classList.remove("nav-hidden");
    overlay.setAttribute("aria-hidden", open ? "false" : "true");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape") closeMenu();
  });
  window.addEventListener("scroll", function(){
    if (!headerTicking) {
      headerTicking = true;
      requestAnimationFrame(function(){ updateHeader(); headerTicking = false; });
    }
  }, {passive:true});
  updateHeader();

  /* ---- hero image rotation (home) ---- */
  var heroImgs = document.querySelectorAll(".hero img.bg");
  if (heroImgs.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var heroIdx = 0;
    setInterval(function(){
      heroImgs[heroIdx].classList.remove("on");
      heroIdx = (heroIdx + 1) % heroImgs.length;
      heroImgs[heroIdx].classList.add("on");
    }, 5200);
  }

  /* ---- top-stories carousel (home) ---- */
  var track = document.getElementById("storyTrack");
  if (track) {
    var prev = document.getElementById("storyPrev");
    var next = document.getElementById("storyNext");
    var count = document.getElementById("storyCount");
    var idx = 0, total = track.children.length;
    document.getElementById("storyTotal").textContent = String(total);
    var renderCarousel = function(){
      var slide = track.children[0];
      var gap = parseFloat(getComputedStyle(track).columnGap) || 28;
      var step = slide.getBoundingClientRect().width + gap;
      var maxShift = track.scrollWidth - track.parentElement.clientWidth;
      var shift = Math.min(idx * step, Math.max(maxShift, 0));
      track.style.transform = "translateX(" + (-shift) + "px)";
      count.textContent = String(idx + 1);
      prev.disabled = idx === 0;
      next.disabled = idx === total - 1;
    };
    prev.addEventListener("click", function(){ if (idx > 0) { idx--; renderCarousel(); } });
    next.addEventListener("click", function(){ if (idx < total - 1) { idx++; renderCarousel(); } });
    window.addEventListener("resize", renderCarousel);
    renderCarousel();
  }

  /* ---- case-study carousel, black section (home) ---- */
  var caseTrack = document.getElementById("caseTrack");
  if (caseTrack) {
    var casePrev = document.getElementById("casePrev");
    var caseNext = document.getElementById("caseNext");
    var caseCount = document.getElementById("caseCount");
    var caseIdx = 0, casePages = 2;
    var renderCase = function(){
      var card = caseTrack.children[0];
      var gap = parseFloat(getComputedStyle(caseTrack).columnGap) || 18;
      var step = card.getBoundingClientRect().width + gap;
      var maxShift = caseTrack.scrollWidth - caseTrack.parentElement.clientWidth;
      var shift = Math.min(caseIdx * step, Math.max(maxShift, 0));
      caseTrack.style.transform = "translateX(" + (-shift) + "px)";
      caseCount.textContent = String(caseIdx + 1);
      casePrev.disabled = caseIdx === 0;
      caseNext.disabled = caseIdx === casePages - 1;
    };
    casePrev.addEventListener("click", function(){ if (caseIdx > 0) { caseIdx--; renderCase(); } });
    caseNext.addEventListener("click", function(){ if (caseIdx < casePages - 1) { caseIdx++; renderCase(); } });
    window.addEventListener("resize", renderCase);
    renderCase();
  }

  /* ---- booking demo (services) ---- */
  var svcWrap = document.getElementById("svcChips");
  if (svcWrap) {
    var services = [
      {name:"Haircut", price:"₹299"},
      {name:"Facial", price:"₹799"},
      {name:"Hair Spa", price:"₹999"},
      {name:"Manicure", price:"₹449"}
    ];
    var times = ["10:30 AM","12:00 PM","4:30 PM","6:00 PM","7:30 PM"];
    var selSvc = 0, selTime = 3;
    var timeWrap = document.getElementById("timeChips");
    var bubble = document.getElementById("waBubble");
    var renderDemo = function(){
      svcWrap.innerHTML = "";
      services.forEach(function(s,i){
        var b = document.createElement("button");
        b.type = "button"; b.className = "chip";
        b.setAttribute("aria-pressed", i===selSvc ? "true" : "false");
        b.innerHTML = s.name + "<small>" + s.price + "</small>";
        b.addEventListener("click", function(){ selSvc = i; renderDemo(); });
        svcWrap.appendChild(b);
      });
      timeWrap.innerHTML = "";
      times.forEach(function(t,i){
        var b = document.createElement("button");
        b.type = "button"; b.className = "chip"; b.textContent = t;
        b.setAttribute("aria-pressed", i===selTime ? "true" : "false");
        b.addEventListener("click", function(){ selTime = i; renderDemo(); });
        timeWrap.appendChild(b);
      });
      var s = services[selSvc];
      bubble.innerHTML = "Hello! I would like to book an appointment.\n" +
        "<b>Service:</b> " + s.name + " (" + s.price + ")\n" +
        "<b>Time:</b> Today, " + times[selTime] + "\n" +
        "Please confirm. Thank you!";
    };
    renderDemo();
  }

  /* ---- enquiry form -> WhatsApp message (contact) ---- */
  var fName = document.getElementById("fName");
  if (fName) {
    var fType = document.getElementById("fType"),
        fPhone = document.getElementById("fPhone"),
        fMsg = document.getElementById("fMsg"),
        preview = document.getElementById("msgPreview"),
        copyBtn = document.getElementById("copyBtn"),
        copyLabel = document.getElementById("copyLabel");
    var buildMessage = function(){
      var name = fName.value.trim(), type = fType.value,
          phone = fPhone.value.trim(), msg = fMsg.value.trim();
      var lines = ["Hello Zentro! I would like my free preview — a website with WhatsApp booking for my business."];
      lines.push("Business: " + (name || "[your business name]") + (type ? " (" + type + ")" : ""));
      if (phone) lines.push("My number: " + phone);
      if (msg) lines.push("Details: " + msg);
      lines.push("Please prepare my free preview and share the next steps. Thank you!");
      return lines.join("\n");
    };
    var renderPreview = function(){ preview.textContent = buildMessage(); };
    [fName, fType, fPhone, fMsg].forEach(function(el){
      el.addEventListener("input", renderPreview);
      el.addEventListener("change", renderPreview);
    });
    renderPreview();
    var copyTimer = null;
    copyBtn.addEventListener("click", function(){
      var text = buildMessage();
      function done(){
        copyLabel.textContent = "Copied — paste it to us";
        clearTimeout(copyTimer);
        copyTimer = setTimeout(function(){ copyLabel.textContent = "Copy Message"; }, 2600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
      } else { fallback(); }
      function fallback(){
        var ta = document.createElement("textarea");
        ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); }
        catch(e){ copyLabel.textContent = "Select the preview & copy"; }
        document.body.removeChild(ta);
      }
    });
  }
})();
