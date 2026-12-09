/* The RGSG Exchange: builds each page from catalogue.js.
   You shouldn't need to edit this file. To add an activity, edit catalogue.js. */
(function () {
  var X = window.EXCHANGE;
  var body = document.body;
  var page = body.dataset.page;
  var subj = body.dataset.subject;
  var themeN = +body.dataset.theme;
  var WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
    "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function acts(s, t, sec) {
    return X.activities.filter(function (a) {
      return a.subject === s && (t == null || a.theme === t) && (sec == null || a.section === sec);
    });
  }
  function revs(s) {
    return (X.revision || []).filter(function (r) { return r.subject === s; });
  }
  function nRes(n) { return n === 1 ? "1 resource" : n + " resources"; }
  function nActs(n) { return n === 1 ? "1 activity" : n + " activities"; }
  function word(n) { return WORDS[n] || String(n); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function id(code) { return "s" + code.replace(".", "-"); }
  var $main = document.getElementById("main");

  // ---------- masthead ----------
  var crumbs = [];
  if (page !== "home") crumbs.push('<li><a href="index.html">Home</a></li>');
  if (page === "subject") crumbs.push("<li>" + esc(X.subjects[subj].name) + "</li>");
  if (page === "revision") {
    crumbs.push('<li><a href="' + subj + '.html">' + esc(X.subjects[subj].name) + "</a></li>");
    crumbs.push("<li>Revision resources</li>");
  }
  if (page === "about") crumbs.push("<li>About us</li>");
  if (page === "theme") {
    crumbs.push('<li><a href="' + subj + '.html">' + esc(X.subjects[subj].name) + "</a></li>");
    crumbs.push("<li>Theme " + themeN + "</li>");
  }
  document.getElementById("mast").innerHTML =
    '<div class="rules"><div class="wrap"><a class="brand" href="index.html">The RGSG Exchange</a>' +
    (crumbs.length ? '<nav aria-label="Breadcrumb"><ol class="crumbs">' + crumbs.join("") + "</ol></nav>" : "") +
    (page === "about" ? "" : '<nav class="topnav" aria-label="Site"><a href="about.html">About us</a>' +
    (X.feedback ? '<a href="' + esc(X.feedback) + '">Suggest an activity</a>' : "") + "</nav>") +
    "</div></div>";

  document.getElementById("foot").innerHTML =
    '<div class="wrap"><b>The RGSG Exchange</b><span>Interactive revision tools for A Level Economics and Business</span>' +
    "<span>Edexcel A Level Economics A (9EC0) · Edexcel A Level Business (9BS0)</span>" +
    '<span><a href="about.html">About us</a>' + (X.feedback ? ' · <a href="' + esc(X.feedback) + '">Suggest an activity</a>' : "") + "</span></div>";

  // ---------- home ----------
  if (page === "home") {
    var e = acts("economics").length, b = acts("business").length;
    var html =
      '<section class="hero"><div class="wrap">' +
      '<p class="eyebrow">Royal Grammar School, Guildford</p>' +
      "<h1>The RGSG <em>Exchange</em></h1>" +
      '<p class="lede">Interactive revision tools for A Level Economics and Business</p>' +
      '<p class="made">Built by the Economics department at RGS Guildford, free for every student and teacher. <a href="about.html">About us →</a></p>' +
      '<div class="ornament" aria-hidden="true">§</div>' +
      '<dl class="board">' +
      "<div><dt>Activities</dt><dd>" + (e + b) + "</dd></div>" +
      "<div><dt>Economics</dt><dd>" + e + "</dd></div>" +
      "<div><dt>Business</dt><dd>" + b + "</dd></div>" +
      "</dl></div></section>" +
      '<div class="wrap"><div class="tiles two">';
    ["economics", "business"].forEach(function (k) {
      var S = X.subjects[k], n = acts(k).length;
      html +=
        '<a class="tile ' + k + '" href="' + k + '.html">' +
        '<span class="code">' + esc(S.qual) + " · " + S.code + "</span>" +
        "<h2>" + S.name + "</h2>" +
        "<ol>" + S.themes.map(function (t) {
          return "<li><b>Theme " + t.n + "</b><span>" + esc(t.title) + "</span></li>";
        }).join("") + "</ol>" +
        '<span class="foot"><span class="count">' + cap(word(n)) + (n === 1 ? " activity" : " activities") +
        '</span><span class="go">Open ' + S.name + " →</span></span></a>";
    });
    html += "</div>" +
      '<div class="rev-band"><h2 class="rev-title">Revision resources</h2>' +
      '<p class="rev-sub">Tools that cover the whole course, for revising across every theme.</p>' +
      '<div class="tiles two">';
    ["economics", "business"].forEach(function (k) {
      var S = X.subjects[k], n = revs(k).length;
      html +=
        '<a class="tile rev ' + k + '" href="' + k + '-revision.html">' +
        '<span class="code">' + esc(S.name) + "</span>" +
        "<h3>" + S.name + " Revision Resources</h3>" +
        "<p>" + (n ? revs(k).map(function (r) { return esc(r.title); }).join(" · ") : "Coming soon.") + "</p>" +
        '<span class="foot"><span class="count">' + (n ? cap(nRes(n)) : "Coming soon") + '</span>' +
        '<span class="go">Open →</span></span></a>';
    });
    $main.innerHTML = html + "</div></div></div>";
    return;
  }

  // ---------- about ----------
  if (page === "about") {
    $main.innerHTML =
      '<header class="pagehead"><div class="wrap">' +
      '<p class="eyebrow">Royal Grammar School, Guildford</p>' +
      "<h1>About us</h1>" +
      '<p class="lede">Interactive revision tools, free for every student and teacher.</p>' +
      '</div></header><div class="wrap"><div class="about">' +
      "<section><h2>Who we are</h2><p>The RGSG Exchange was built by the Economics department at the Royal Grammar School, Guildford.</p></section>" +
      "<section><h2>What it is for</h2><p>It hosts the interactive activities we use in our lessons, and gives our students a place to revise whenever they like. " +
      "Every activity can be used again and again, so students can come back, try again and improve.</p></section>" +
      "<section><h2>Free for everyone</h2><p>Everything here is free for any student or teacher to use. If you find something useful, please share it with your class or your department.</p></section>" +
      "<section><h2>The courses</h2><p>The activities follow the Edexcel A Level Economics A (9EC0) and Edexcel A Level Business (9BS0) specifications.</p></section>" +
      "<section><h2>Feedback and suggestions</h2>" +
      "<p>We are constantly updating the site with new activities that teachers and students will find useful. " +
      "If you have an idea for something you would like to see added, please let us know and we will do our best to make it happen.</p>" +
      (X.feedback
        ? '<p><a class="btn-link" href="' + esc(X.feedback) + '">Send us your suggestion →</a></p>'
        : "<p><i>The suggestion form is coming soon.</i></p>") +
      "</section></div></div>";
    document.title = "About us · The RGSG Exchange";
    return;
  }

  var S = X.subjects[subj];
  body.classList.add(subj);

  // ---------- subject ----------
  if (page === "subject") {
    var h =
      '<header class="pagehead"><div class="wrap">' +
      '<p class="eyebrow">' + esc(S.qual) + " · " + S.code + "</p>" +
      "<h1>" + S.name + "</h1>" +
      '<p class="lede">Choose a theme. Each one lists every section of the specification, with its activities beneath.</p>' +
      '</div></header><div class="wrap"><div class="tiles two">';
    S.themes.forEach(function (t) {
      var n = acts(subj, t.n).length;
      h +=
        '<a class="tile" href="' + subj + "-theme-" + t.n + '.html">' +
        '<span class="theme-head"><span class="theme-num">' + t.n + '</span><span class="code">Theme ' + word(t.n) + "</span></span>" +
        "<h3>" + esc(t.title) + "</h3>" +
        "<p>" + t.sections.map(function (s) { return s[1]; }).join(" · ") + "</p>" +
        '<span class="foot"><span class="count">' + (n ? cap(word(n)) + (n === 1 ? " activity" : " activities") : "Coming soon") + "</span>" +
        '<span class="go">Open theme →</span></span></a>';
    });
    var nr = revs(subj).length;
    h +=
      '<a class="tile rev wide" href="' + subj + '-revision.html">' +
      '<span class="code">Whole course</span>' +
      "<h3>" + S.name + " Revision Resources</h3>" +
      "<p>" + (nr ? revs(subj).map(function (r) { return esc(r.title); }).join(" · ") : "Tools for revising across all four themes. Coming soon.") + "</p>" +
      '<span class="foot"><span class="count">' + (nr ? cap(nRes(nr)) : "Coming soon") + '</span><span class="go">Open →</span></span></a>';
    $main.innerHTML = h + "</div></div>";
    document.title = S.name + " · The RGSG Exchange";
    return;
  }

  // ---------- revision resources ----------
  if (page === "revision") {
    var list = revs(subj);
    var r =
      '<header class="pagehead"><div class="wrap">' +
      '<p class="eyebrow">' + esc(S.qual) + " · " + S.code + "</p>" +
      "<h1>" + S.name + " Revision Resources</h1>" +
      '<p class="lede">Tools that cover the whole course. Choose the themes you want, then test yourself across them.</p>' +
      '</div></header><div class="wrap"><div class="sections"><section class="section">';
    if (list.length) {
      r += '<div class="acts">' + list.map(function (a) {
        return '<a class="act" href="' + esc(a.file) + '">' +
          '<span class="type">' + esc(a.type) + "</span>" +
          "<h3>" + esc(a.title) + "</h3>" +
          "<p>" + esc(a.desc) + "</p>" +
          '<span class="open">Open →</span></a>';
      }).join("") + "</div>";
    } else {
      r += '<p class="soon">Revision resources for ' + esc(S.name) + " are on their way.</p>";
    }
    r += '</section><p class="back-themes"><a href="' + subj + '.html">← Back to the ' + esc(S.name) + " themes</a></p></div></div>";
    $main.innerHTML = r;
    document.title = S.name + " Revision Resources · The RGSG Exchange";
    return;
  }

  // ---------- theme ----------
  if (page === "theme") {
    var T = S.themes.filter(function (t) { return t.n === themeN; })[0];
    var total = acts(subj, themeN).length;
    var out =
      '<header class="pagehead"><div class="wrap">' +
      '<p class="eyebrow">' + esc(S.name) + " · Theme " + T.n + "</p>" +
      "<h1>" + esc(T.title) + "</h1>" +
      '<p class="lede">' + (total ? cap(word(total)) + (total === 1 ? " activity" : " activities") + " so far. Choose a section, or scroll down." : "Activities for this theme are on their way. Here is what it covers.") + "</p>" +
      '<nav class="contents" aria-label="Sections"><h2>Contents</h2><ol>' + T.sections.map(function (s) {
        var n = acts(subj, themeN, s[0]).length;
        return '<li><a href="#' + id(s[0]) + '"><span class="no">' + s[0] + '</span><span class="t">' + esc(s[1]) +
          '</span><span class="lead"></span><span class="k">' + (n ? nActs(n) : "coming soon") + "</span></a></li>";
      }).join("") + "</ol></nav>" +
      '</div></header><div class="wrap"><div class="sections">';
    T.sections.forEach(function (s) {
      var list = acts(subj, themeN, s[0]);
      out +=
        '<section class="section" id="' + id(s[0]) + '" aria-labelledby="h' + id(s[0]) + '">' +
        '<div class="section-head"><span class="sc">§ ' + s[0] + '</span><h2 id="h' + id(s[0]) + '">' + esc(s[1]) + "</h2>" +
        (list.length ? '<span class="n">' + nActs(list.length) + "</span>" : "") + "</div>";
      if (list.length) {
        out += '<div class="acts">' + list.map(function (a) {
          return '<a class="act" href="' + esc(a.file) + '">' +
            '<span class="type">' + esc(a.type) + "</span>" +
            "<h3>" + esc(a.title) + "</h3>" +
            "<p>" + esc(a.desc) + "</p>" +
            '<span class="open">Open activity →</span></a>';
        }).join("") + "</div>";
      } else {
        out += '<p class="soon">Coming soon.</p>';
      }
      out += "</section>";
    });
    $main.innerHTML = out + "</div></div>";
    document.title = S.name + " Theme " + T.n + " · The RGSG Exchange";
  }
})();
