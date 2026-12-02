(function () {
  "use strict";
  var S = window.STUDIO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- helpers ---------- */
  function money(n) { return "$" + Number(n).toLocaleString("en-CA"); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function ymd(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parseYmd(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function niceDate(s) { return parseYmd(s).toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric", year: "numeric" }); }
  function niceTime(t) {
    var h = +t.split(":")[0], m = t.split(":")[1];
    return (h % 12 || 12) + ":" + m + " " + (h < 12 ? "am" : "pm");
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function lessonById(id) { return S.lessons.filter(function (l) { return l.id === id; })[0]; }
  function priceLabel(l) {
    if (l.hidePrice) return l.priceNote || "Price to be announced";
    if (l.id === "gift") return "from " + money(l.price);
    return money(l.price) + (l.unit === "lesson" ? "" : " / " + l.unit);
  }

  /* ---------- nav ---------- */
  var burger = $("#burger"), nav = $("#nav");
  burger.addEventListener("click", function () {
    var open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", open);
    nav.classList.toggle("is-open", open);
  });
  $$("#nav a").forEach(function (a) { a.addEventListener("click", function () { burger.setAttribute("aria-expanded", "false"); nav.classList.remove("is-open"); }); });

  /* ---------- footer contact + year ---------- */
  $("#yr").textContent = new Date().getFullYear();
  var fc = $("#footContact");
  if (S.phone) fc.insertAdjacentHTML("afterbegin", '<a href="tel:' + S.phone.replace(/[^\d+]/g, "") + '">' + esc(S.phone) + "</a>");
  if (S.email) fc.insertAdjacentHTML("afterbegin", '<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>");

  /* ---------- lesson cards ---------- */
  var groupLater = S.groupStart && new Date() < parseYmd(S.groupStart);
  $("#lessonGrid").innerHTML = S.lessons.map(function (l, i, all) {
    var wide = i === all.length - 1 && all.length % 3 === 1;
    var soon = l.group && groupLater;
    return '<article class="lesson' + (i === 0 ? " lesson-feature" : "") + (wide ? " lesson-wide" : "") + '">' +
      '<div class="lesson-a"><span class="lesson-tag">' + esc(soon ? "From " + S.groupStartLabel.split(" ")[0] : l.tag) + "</span>" +
      "<h3>" + esc(l.name) + "</h3>" +
      '<div class="lesson-meta">' + esc(l.duration) + "</div>" +
      '<div class="lesson-price">' + priceLabel(l).replace(/ \/ (.+)$/, " <small>/ $1</small>") + "</div></div>" +
      '<div class="lesson-b"><p>' + esc(l.blurb) + "</p>" +
      (soon ? '<p class="lesson-soon">Not running yet. Starts ' + esc(S.groupStartLabel) + ". Reserve your place now.</p>" : "") +
      "<ul>" + l.includes.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
      '<a class="btn" href="#book" data-book="' + l.id + '">' + (l.id === "gift" ? "Request a certificate" : soon ? "Reserve for February" : "Book this") + "</a>" +
      "</article>";
  }).join("");

  /* ---------- booking state ---------- */
  var form = $("#booker");
  var state = {};
  var step = 1;

  function reset() {
    state = { lesson: null, location: null, people: 1, course: null, date: null, time: null, level: null };
    form.reset();
    $("#people").value = 1;
    $$(".chip, .pick").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
    go(1);
  }

  /* step 1: lesson picker */
  $("#pickLesson").innerHTML = S.lessons.map(function (l) {
    return '<button type="button" class="pick" data-id="' + l.id + '" aria-pressed="false"><strong>' + esc(l.name) +
      "</strong><span>" + esc(l.duration) + " · " + esc(l.tag) + "</span><em>" + priceLabel(l) + "</em></button>";
  }).join("");

  function chooseLesson(id, advance) {
    state.lesson = lessonById(id);
    state.location = null; state.course = null; state.date = null; state.time = null;
    $$("#pickLesson .pick").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.id === id)); });
    var l = state.lesson;
    var mn = l.minHours || l.minPeople || 1, mx = l.maxHours || l.maxPeople || 1;
    state.people = (l.perPerson || l.perHour) ? mn : 1;
    $("#people").value = state.people;
    $("#people").min = mn;
    $("#people").max = mx;
    buildStep2();
    if (advance) go(2);
  }
  $("#pickLesson").addEventListener("click", function (e) {
    var b = e.target.closest(".pick"); if (!b) return;
    chooseLesson(b.dataset.id, true);
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-book]"); if (!a) return;
    reset();
    chooseLesson(a.dataset.book, true);
  });

  /* step 2: where / who / when */
  function show(el, on) { el.hidden = !on; }

  function scheduleFor(l) {
    return { private: S.privateHours, group: S.groupHours }[l.schedule] || {};
  }

  function buildStep2() {
    var l = state.lesson;
    var gift = l.schedule === "none", course = l.schedule === "course";
    var later = l.group && S.groupStart && new Date() < parseYmd(S.groupStart);
    $("#step2Legend").textContent = gift ? "Tell me about the gift" : course ? "Choose your course" + (later ? " (starts " + S.groupStartLabel + ")" : "")
      : later ? "Group classes start in " + S.groupStartLabel + ". Pick your first class." : "When would you like to come?";

    // locations
    var locs = l.locations || [];
    show($("#locField"), locs.length > 1);
    if (locs.length === 1) state.location = locs[0];
    $("#pickLocation").innerHTML = locs.map(function (k) {
      return '<button type="button" class="chip" data-v="' + k + '" aria-pressed="false">' + esc(S.locationLabels[k]) + "</button>";
    }).join("");

    // people
    show($("#peopleField"), !!(l.perPerson || l.perHour));
    $("#peopleField .label").textContent = l.perHour ? "How many hours? (minimum " + l.minHours + ")" : l.id === "duo" ? "How many people?" : "How many seats?";

    // course
    show($("#courseField"), course);
    $("#pickCourse").innerHTML = (S.courses || []).map(function (c, i) {
      return '<button type="button" class="chip" data-i="' + i + '" aria-pressed="false">' + esc(c.label) + " · " + niceTime(c.time) + "</button>";
    }).join("");

    // date + time
    show($("#dateField"), !gift && !course);
    show($("#timeField"), !gift && !course);
    show($("#giftField"), gift);
    if (!gift && !course) buildDays();

    // details step tweaks
    show($("#addrField"), locs.indexOf("home") > -1);
    show($("#levelField"), !gift);
  }

  function buildDays() {
    var hours = scheduleFor(state.lesson);
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var first = new Date(today); first.setDate(first.getDate() + S.minNoticeDays);
    if (state.lesson.group && S.groupStart && parseYmd(S.groupStart) > first) first = parseYmd(S.groupStart);
    var last = new Date(first); last.setDate(last.getDate() + S.horizonDays - S.minNoticeDays);
    var start = new Date(first); start.setDate(start.getDate() - ((start.getDay() + 6) % 7)); // Monday
    var html = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(function (d) { return '<span class="hint" style="text-align:center;margin:0">' + d + "</span>"; }).join("");
    var lastMonth = -1;
    for (var d = new Date(start); d <= last; d.setDate(d.getDate() + 1)) {
      var key = ymd(d);
      var ok = d >= first && (hours[d.getDay()] || []).length && S.closedDates.indexOf(key) < 0;
      var mon = d.getMonth() !== lastMonth && d >= first ? d.toLocaleDateString("en-CA", { month: "short" }) : "";
      if (d >= first) lastMonth = d.getMonth();
      html += '<button type="button" class="day" role="option" aria-selected="false" data-d="' + key + '"' + (ok ? "" : " disabled") +
        ' aria-label="' + d.toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric" }) + (ok ? "" : ", unavailable") + '">' +
        "<small>" + (mon || "&nbsp;") + "</small><b>" + d.getDate() + "</b></button>";
    }
    $("#pickDay").innerHTML = html;
    $("#pickTime").innerHTML = "";
    $("#timeHint").hidden = false;
  }

  $("#pickDay").addEventListener("click", function (e) {
    var b = e.target.closest(".day"); if (!b || b.disabled) return;
    $$("#pickDay .day").forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); });
    state.date = b.dataset.d; state.time = null;
    var times = scheduleFor(state.lesson)[parseYmd(state.date).getDay()] || [];
    $("#pickTime").innerHTML = times.map(function (t) {
      return '<button type="button" class="chip" data-v="' + t + '" aria-pressed="false">' + niceTime(t) + "</button>";
    }).join("");
    $("#timeHint").hidden = true;
    if (times.length === 1) { state.time = times[0]; $("#pickTime .chip").setAttribute("aria-pressed", "true"); }
  });

  function chipGroup(sel, cb) {
    $(sel).addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      $$(sel + " .chip").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      cb(b);
    });
  }
  chipGroup("#pickTime", function (b) { state.time = b.dataset.v; });
  chipGroup("#pickLocation", function (b) { state.location = b.dataset.v; });
  chipGroup("#pickCourse", function (b) { state.course = S.courses[+b.dataset.i]; });
  chipGroup("#pickLevel", function (b) { state.level = b.dataset.v; });

  $$(".stepper button").forEach(function (b) {
    b.addEventListener("click", function () {
      var inp = $("#people");
      inp.value = Math.min(+inp.max, Math.max(+inp.min, (+inp.value || 0) + +b.dataset.d));
      state.people = +inp.value;
    });
  });
  $("#people").addEventListener("change", function () {
    var inp = this;
    inp.value = Math.min(+inp.max, Math.max(+inp.min, Math.round(+inp.value) || +inp.min));
    state.people = +inp.value;
  });

  /* ---------- validation ---------- */
  function err(msg, el) {
    $("#bookErr").textContent = msg || "";
    $$(".is-bad", form).forEach(function (x) { x.classList.remove("is-bad"); });
    if (el) { el.classList.add("is-bad"); el.focus(); }
    return !msg;
  }

  function validate(n) {
    var l = state.lesson;
    if (n === 1) return l ? err() : err("Please choose a lesson.");
    if (n === 2) {
      if (l.schedule === "none") return err();
      if ((l.locations || []).length > 1 && !state.location) return err("Please choose where you'd like the lesson.");
      if (l.schedule === "course") return state.course ? err() : err("Please choose a course start date.");
      if (!state.date) return err("Please choose a day.");
      if (!state.time) return err("Please choose a start time.");
      return err();
    }
    if (n === 3) {
      var name = $("#name"), email = $("#email");
      if (!name.value.trim()) return err("Please enter your name.", name);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) return err("Please enter a valid email so Olga can confirm.", email);
      if (l.schedule === "none" && !$("#giftTo").value.trim()) { go(2); return err("Please add the recipient's name.", $("#giftTo")); }
      return err();
    }
    return true;
  }

  /* ---------- summary ---------- */
  function total() {
    var l = state.lesson;
    if (l.schedule === "none") {
      var m = $("#giftFor").value.match(/\$(\d+)/);
      return m ? +m[1] : null;
    }
    if (l.hidePrice) return null;
    return (l.perPerson || l.perHour) ? l.price * state.people : l.price;
  }

  function rows() {
    var l = state.lesson, r = [["Lesson", l.name + " (" + l.duration + ")"]];
    if (l.schedule === "none") {
      r.push(["Certificate for", $("#giftFor").value], ["Recipient", $("#giftTo").value.trim()]);
    } else if (l.schedule === "course") {
      r.push(["Course", state.course.label + ", " + niceTime(state.course.time)], ["First class", niceDate(state.course.start)]);
    } else {
      r.push(["Date", niceDate(state.date)], ["Time", niceTime(state.time)]);
    }
    if (state.location) r.push(["Where", S.locationLabels[state.location]]);
    if (l.perHour) r.push(["Hours", String(state.people)]);
    if (l.perPerson) r.push(["People", String(state.people)]);
    r.push(["Name", $("#name").value.trim()], ["Email", $("#email").value.trim()]);
    if ($("#phone").value.trim()) r.push(["Phone", $("#phone").value.trim()]);
    if (!$("#addrField").hidden && $("#area").value.trim()) r.push(["Area", $("#area").value.trim()]);
    if (state.level) r.push(["Experience", state.level]);
    if ($("#notes").value.trim()) r.push(["Notes", $("#notes").value.trim()]);
    var t = total();
    r.push(["Total (pay after confirmation)", t ? money(t) + " CAD" : "To be confirmed"]);
    return r;
  }

  function renderSummary() {
    var r = rows();
    $("#summary").innerHTML = r.map(function (x, i) {
      return "<dt>" + esc(x[0]) + "</dt><dd" + (i === r.length - 1 ? ' class="total"' : "") + ">" + esc(x[1]) + "</dd>";
    }).join("");
  }

  /* ---------- step navigation ---------- */
  function go(n) {
    step = n;
    $$(".bstep").forEach(function (f) { f.classList.toggle("is-on", +f.dataset.step === n); });
    $$(".booker-progress li").forEach(function (li) {
      var p = +li.dataset.p;
      li.classList.toggle("is-on", p === n);
      li.classList.toggle("is-done", p < n);
    });
    $("#back").hidden = n === 1;
    $("#next").hidden = n === 4;
    $("#send").hidden = n !== 4;
    if (n === 4) renderSummary();
  }

  $("#next").addEventListener("click", function () {
    if (!validate(step)) return;
    go(step + 1);
    var legend = $('.bstep[data-step="' + step + '"] legend');
    if (legend) form.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#back").addEventListener("click", function () { err(); go(step - 1); });
  $("#again").addEventListener("click", function () { form.classList.remove("is-done"); $("#done").hidden = true; reset(); });

  /* ---------- submit ---------- */
  function makeRef() {
    var d = new Date(), abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", s = "";
    for (var i = 0; i < 4; i++) s += abc[Math.floor(Math.random() * abc.length)];
    return "OK-" + pad(d.getMonth() + 1) + pad(d.getDate()) + "-" + s;
  }

  function finish(ref, viaEmail) {
    $("#doneRef").textContent = ref;
    $("#doneText").textContent = viaEmail
      ? "Your email app has opened with the request filled in. Please press Send. Olga will reply within 24 hours to confirm and send the payment link."
      : "Olga will reply to " + $("#email").value.trim() + " within 24 hours to confirm your lesson and send the payment link. Nothing has been charged.";
    form.classList.add("is-done");
    $("#done").hidden = false;
    $("#done").focus();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validate(3)) return;
    var ref = makeRef(), r = rows();
    var text = "Booking request " + ref + "\n\n" + r.map(function (x) { return x[0] + ": " + x[1]; }).join("\n");
    var subject = "Lesson request " + ref + ": " + state.lesson.name + " (" + $("#name").value.trim() + ")";

    var web3 = S.formEndpoint === "web3forms";
    var endpoint = S.formEndpoint === "formsubmit"
      ? (S.email ? "https://formsubmit.co/ajax/" + S.email.trim() : "")
      : web3 ? (S.web3formsKey ? "https://api.web3forms.com/submit" : "")
      : S.formEndpoint;

    if (!endpoint) {
      window.location.href = "mailto:" + encodeURIComponent(S.email || "") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
      finish(ref, true);
      return;
    }

    var payload = { _subject: subject, _replyto: $("#email").value.trim(), _template: "table", reference: ref, lessonId: state.lesson.id };
    r.forEach(function (x) { payload[x[0]] = x[1]; });
    if (web3) {
      payload.access_key = S.web3formsKey;
      payload.subject = subject;
      payload.replyto = payload._replyto;
      payload.from_name = "OKart booking form";
    }
    var btn = $("#send"); btn.disabled = true; btn.textContent = "Sending…";
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = ctrl && setTimeout(function () { ctrl.abort(); }, 20000);
    fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload), signal: ctrl ? ctrl.signal : undefined })
      .then(function (res) {
        if (!res.ok) throw new Error(res.status);
        return res.json().catch(function () { return {}; });
      })
      .then(function (data) {
        // FormSubmit answers 200 with success:"false" until the form is activated
        if (data && (data.success === false || data.success === "false")) throw new Error(data.message || "not sent");
        finish(ref, false);
      })
      .catch(function (e) {
        var why = String((e && e.message) || "");
        if (window.console) console.warn("Booking request not sent:", why);
        if (location.protocol === "file:") {
          err("This page is opened as a file on your computer, so it can't send requests. Upload the site to your web host (or open it from a web address) and try again.");
        } else if (/activat/i.test(why)) {
          err("Almost there: this booking form hasn't been activated yet. " + (S.email ? "Check " + S.email + " (and spam) for the FormSubmit \"Activate Form\" email, click it, then send again." : ""));
        } else {
          err("Sorry, the request didn't go through. Please try again" + (S.email ? ", or email " + S.email : "") + ".");
        }
      })
      .then(function () { if (timer) clearTimeout(timer); btn.disabled = false; btn.textContent = "Send request"; });
  });

  reset();
})();
