(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const a of document.querySelectorAll('link[rel="modulepreload"]')) n(a);
  new MutationObserver((a) => {
    for (const o of a)
      if (o.type === "childList")
        for (const i of o.addedNodes)
          i.tagName === "LINK" && i.rel === "modulepreload" && n(i);
  }).observe(document, { childList: !0, subtree: !0 });
  function r(a) {
    const o = {};
    return (
      a.integrity && (o.integrity = a.integrity),
      a.referrerPolicy && (o.referrerPolicy = a.referrerPolicy),
      a.crossOrigin === "use-credentials"
        ? (o.credentials = "include")
        : a.crossOrigin === "anonymous"
          ? (o.credentials = "omit")
          : (o.credentials = "same-origin"),
      o
    );
  }
  function n(a) {
    if (a.ep) return;
    a.ep = !0;
    const o = r(a);
    fetch(a.href, o);
  }
})();
class ee {
  constructor(t, r = {}) {
    let n = document.getElementById(t);
    (n ||
      ((n = document.createElement("div")),
      console.warn(
        `Element with id "${t}" not found. Creating a new div as root.`
      ),
      document.body.appendChild(n)),
      (this.root = n),
      (this.routes = []),
      (this.layouts = {}),
      (this.currentRoute = null),
      (this.isAuthenticated = !1),
      (this.loginPath = r.loginPath || "/login"),
      window.addEventListener("popstate", () => this.handleRoute()),
      document.addEventListener("click", (a) => {
        a.target.matches("[data-link]") &&
          (a.preventDefault(), this.navigate(a.target.getAttribute("href")));
      }));
  }
  setAuth(t) {
    this.isAuthenticated = t;
  }
  addLayout(t, r) {
    return ((this.layouts[t] = r), this);
  }
  findLayout(t) {
    let r = null,
      n = 0;
    for (const [a, o] of Object.entries(this.layouts))
      t.startsWith(a) && a.length > n && ((r = o), (n = a.length));
    return r;
  }
  addRoute(t, r, n = {}) {
    const a = this.pathToRegex(t),
      o = this.extractParams(t);
    return (
      this.routes.push({
        path: t,
        regex: a,
        keys: o,
        handler: r,
        requireAuth: n.requireAuth || !1,
        useLayout: n.useLayout !== !1,
      }),
      this
    );
  }
  pathToRegex(t) {
    if (t === "*") return /.*/;
    const r = t
      .replace(/\//g, "\\/")
      .replace(/:(\w+)/g, "([^\\/]+)")
      .replace(/\*/g, ".*");
    return new RegExp("^" + r + "$");
  }
  extractParams(t) {
    const r = [],
      n = t.matchAll(/:(\w+)/g);
    for (const a of n) r.push(a[1]);
    return r;
  }
  getParams(t, r) {
    const n = r.match(t.regex);
    if (!n) return {};
    const a = {};
    return (
      t.keys.forEach((o, i) => {
        a[o] = n[i + 1];
      }),
      a
    );
  }
  navigate(t) {
    (window.history.pushState(null, null, t), this.handleRoute());
  }
  handleRoute() {
    const t = window.location.pathname;
    for (const n of this.routes)
      if (n.regex.test(t)) {
        if (n.requireAuth && !this.isAuthenticated) {
          (sessionStorage.setItem("redirectAfterLogin", t),
            this.navigate(this.loginPath));
          return;
        }
        this.currentRoute = t;
        const a = this.getParams(n, t),
          o = n.handler(a);
        o instanceof Promise
          ? o.then((i) => {
              this.renderContent(i, n, t);
            })
          : this.renderContent(o, n, t);
        return;
      }
    const r = this.routes.find((n) => n.path === "*");
    if (r) {
      const n = r.handler({});
      this.root.innerHTML = n;
    }
  }
  renderContent(t, r, n) {
    const a = t instanceof DocumentFragment;
    if (r.useLayout) {
      const o = this.findLayout(n);
      if (o) {
        const i = o(),
          s = i.querySelector("slot");
        if (s)
          if (a) s.replaceWith(t);
          else {
            const l = document.createElement("template");
            ((l.innerHTML = t), s.replaceWith(l.content));
          }
        else
          console.warn(
            "Layout does not contain a <slot> element. Content will not be inserted."
          );
        ((this.root.innerHTML = ""), this.root.appendChild(i));
      } else
        a
          ? ((this.root.innerHTML = ""), this.root.appendChild(t))
          : (this.root.innerHTML = t);
    } else
      a
        ? ((this.root.innerHTML = ""), this.root.appendChild(t))
        : (this.root.innerHTML = t);
    this.attachEventListeners(n);
  }
  attachEventListeners(t) {
    const r = document.getElementById("loginBtn");
    r &&
      r.addEventListener("click", () => {
        this.login();
      });
    const n = document.getElementById("logoutBtn");
    n &&
      n.addEventListener("click", () => {
        this.logout();
      });
  }
  login() {
    this.setAuth(!0);
    const t = sessionStorage.getItem("redirectAfterLogin");
    (sessionStorage.removeItem("redirectAfterLogin"),
      this.navigate(t || "/profile"));
  }
  logout() {
    (this.setAuth(!1), this.navigate(this.loginPath));
  }
  start() {
    this.handleRoute();
  }
}
const de = `<div class="min-h-screen bg-white">\r
  <!-- Section Hero -->\r
  <section class="w-full">\r
    <div class="relative h-96 bg-black overflow-hidden flex items-center justify-center">\r
      <div class="text-center text-white">\r
        <h1 class="text-6xl font-black tracking-wider mb-4">À PROPOS</h1>\r
        <p class="text-xl font-light tracking-widest">DÉCOUVREZ L'HISTOIRE D'EVISU</p>\r
      </div>\r
    </div>\r
  </section>\r
\r
  <!-- Section Intro - Mission Core d'EVISU -->\r
  <section class="w-full bg-white border-b border-black">\r
    <div class="max-w-6xl mx-auto px-6 py-20">\r
      <div class="text-center mb-16">\r
        <h2 class="text-5xl font-black tracking-wider mb-6">EVISU EST LA MARQUE DE DENIM ORIGINALE</h2>\r
        <p class="text-lg font-light text-gray-700 tracking-widest max-w-4xl mx-auto">\r
          QUI INTRODUIT LE DENIM JAPONAIS SELVAGE DE QUALITÉ SUPÉRIEURE ET LA DÉFORMATION PERSONNALISÉE\r
        </p>\r
      </div>\r
\r
      <div class="grid grid-cols-1 md:grid-cols-2 gap-16">\r
        <!-- Contenu texte -->\r
        <div class="flex flex-col justify-center">\r
          <p class="text-sm font-light text-gray-700 mb-6 leading-relaxed">\r
            EVISU a été fondée à Osaka, Japon en 1991 et porte le nom du Dieu japonais de la prospérité, Ebisu. Initialement, seulement environ 14 paires de jeans par jour étaient créées, chacune peinte à la main avec le célèbre logo mouette.\r
          </p>\r
          <p class="text-sm font-light text-gray-700 mb-6 leading-relaxed">\r
            EVISU a capturé l'imagination de la foule japonaise obsédée par les détails et a déclenché un renouveau d'intérêt pour le denim vintage qui s'est propagé dans le monde entier. Aujourd'hui, EVISU a acquis une reconnaissance critique en tant que l'une des meilleures marques de denim incontournable, est connue internationalement et appréciée par les collectionneurs et les amateurs de mode.\r
          </p>\r
          <p class="text-sm font-light text-gray-700 leading-relaxed">\r
            EVISU était initialement plus une passion qu'une entreprise commerciale. Malgré le succès phénoménal, la mission d'EVISU de créer les produits de plus haute qualité n'a jamais changé. Cette valeur fondamentale définit la position d'EVISU comme une icône dans l'histoire du port du denim.\r
          </p>\r
        </div>\r
\r
        <!-- Image -->\r
        <div class="flex flex-col justify-center">\r
          <img \r
            src="../craftmenship.jfif" \r
            alt="Denim EVISU craftsmanship" \r
            class="w-full h-full object-cover border border-black"\r
          />\r
        </div>\r
      </div>\r
    </div>\r
  </section>\r
\r
  <!-- Section Spirit -->\r
  <section class="w-full bg-gray-50 border-b border-black">\r
    <div class="max-w-6xl mx-auto px-6 py-20">\r
      <div class="grid grid-cols-1 md:grid-cols-2 gap-16">\r
        <!-- Image -->\r
        <div class="flex flex-col justify-center order-2 md:order-1">\r
          <img \r
          
            src="../détailJeanEvisu.webp" \r
            alt="Détails broderie EVISU" \r
            class="w-full h-full object-cover border border-black"\r
          />\r
        </div>\r
\r
        <!-- Contenu -->\r
        <div class="flex flex-col justify-center order-1 md:order-2">\r
          <h3 class="text-xs uppercase tracking-widest font-bold mb-4 border-b border-black pb-4">L'ESPRIT EBISU</h3>\r
          <p class="text-sm font-light text-gray-700 mb-8 leading-relaxed">\r
            Nommée d'après le Dieu japonais de la prospérité et de la bonne fortune, EVISU incarne les valeurs d'artisanat, d'authenticité et d'excellence.\r
          </p>\r
          <ul class="space-y-4">\r
            <li class="flex items-start gap-3">\r
              <span class="text-xs uppercase tracking-widest font-bold mt-1">✓</span>\r
              <span class="text-xs font-light text-gray-700">Logo mouette peint à la main</span>\r
            </li>\r
            <li class="flex items-start gap-3">\r
              <span class="text-xs uppercase tracking-widest font-bold mt-1">✓</span>\r
              <span class="text-xs font-light text-gray-700">Denim japonais selvage premium</span>\r
            </li>\r
            <li class="flex items-start gap-3">\r
              <span class="text-xs uppercase tracking-widest font-bold mt-1">✓</span>\r
              <span class="text-xs font-light text-gray-700">Déformation et détails personnalisés</span>\r
            </li>\r
            <li class="flex items-start gap-3">\r
              <span class="text-xs uppercase tracking-widest font-bold mt-1">✓</span>\r
              <span class="text-xs font-light text-gray-700">Statut iconique dans l'histoire du denim</span>\r
            </li>\r
          </ul>\r
        </div>\r
      </div>\r
    </div>\r
  </section>\r
\r
  <!-- Section Règles EVISU -->\r
  <section class="w-full bg-black text-white">\r
    <div class="max-w-6xl mx-auto px-6 py-20">\r
      <h2 class="text-5xl font-black tracking-wider mb-16 text-center">LES RÈGLES D'EVISU</h2>\r
      \r
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">\r
        <div class="text-center border-t border-white pt-8">\r
          <h3 class="text-2xl font-black tracking-wider mb-4">ARTISANAT</h3>\r
          <p class="text-xs font-light text-gray-300 tracking-widest leading-relaxed">\r
            Chaque pièce est minutieusement confectionnée avec une attention particulière aux détails les plus fins. Nos artisans allient les techniques traditionnelles à l'innovation moderne.\r
          </p>\r
        </div>\r
        \r
        <div class="text-center border-t border-white pt-8">\r
          <h3 class="text-2xl font-black tracking-wider mb-4">AUTHENTICITÉ</h3>\r
          <p class="text-xs font-light text-gray-300 tracking-widest leading-relaxed">\r
            Nous restons fidèles à notre vision originelle - créer du denim premium qui traverse le temps et raconte sa propre histoire.\r
          </p>\r
        </div>\r
        \r
        <div class="text-center border-t border-white pt-8">\r
          <h3 class="text-2xl font-black tracking-wider mb-4">QUALITÉ</h3>\r
          <p class="text-xs font-light text-gray-300 tracking-widest leading-relaxed">\r
            Seuls les meilleurs matériaux et processus sont utilisés. Notre engagement envers l'excellence est inébranlable et nous définit.\r
          </p>\r
        </div>\r
      </div>\r
    </div>\r
  </section>\r
\r
  <!-- Section Patrimoine & Jalon -->\r
  <section class="w-full bg-white">\r
    <div class="max-w-6xl mx-auto px-6 py-20">\r
      <h2 class="text-5xl font-black tracking-wider mb-12">NOTRE PATRIMOINE</h2>\r
      \r
      <div class="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">\r
        <!-- Timeline -->\r
        <div>\r
          <div class="space-y-12">\r
            <div class="border-l-2 border-black pl-8 pb-8">\r
              <h3 class="text-xs uppercase tracking-widest font-bold mb-2">1991</h3>\r
              <p class="text-sm font-light text-gray-700">Fondée à Osaka, Japon avec une passion pour le denim</p>\r
            </div>\r
            \r
            <div class="border-l-2 border-black pl-8 pb-8">\r
              <h3 class="text-xs uppercase tracking-widest font-bold mb-2">Début 2000</h3>\r
              <p class="text-sm font-light text-gray-700">Propagation de la culture du denim mondiale, expansion des collections</p>\r
            </div>\r
            \r
            <div class="border-l-2 border-black pl-8 pb-8">\r
              <h3 class="text-xs uppercase tracking-widest font-bold mb-2">AUJOURD'HUI</h3>\r
              <p class="text-sm font-light text-gray-700">Icône internationale reconnue par les collectionneurs et les leaders de la mode</p>\r
            </div>\r
          </div>\r
        </div>\r
\r
        <!-- Image Japon -->\r
        <div class="flex items-center">\r
          <img \r
            src="../Osaka.jpg" \r
            alt="Osaka Japon EVISU heritage" \r
            class="w-full h-full object-cover border border-black"\r
          />\r
        </div>\r
      </div>\r
\r
      <!-- Statistics -->\r
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">\r
        <div class="border border-black p-6">\r
          <p class="text-4xl font-black tracking-wider mb-2">30+</p>\r
          <h3 class="text-xs uppercase tracking-widest font-bold text-gray-600">ANNÉES D'EXCELLENCE</h3>\r
        </div>\r
        \r
        <div class="border border-black p-6">\r
          <p class="text-4xl font-black tracking-wider mb-2">50+</p>\r
          <h3 class="text-xs uppercase tracking-widest font-bold text-gray-600">PAYS DANS LE MONDE</h3>\r
        </div>\r
        \r
        <div class="border border-black p-6">\r
          <p class="text-4xl font-black tracking-wider mb-2">∞</p>\r
          <h3 class="text-xs uppercase tracking-widest font-bold text-gray-600">QUALITÉ INTEMPORELLE</h3>\r
        </div>\r
      </div>\r
    </div>\r
  </section>\r
\r
  <!-- Section Collections Signature\r
  <section class="w-full bg-gray-50 border-t border-b border-black">\r
    <div class="max-w-6xl mx-auto px-6 py-20">\r
      <h2 class="text-5xl font-black tracking-wider mb-12">NOS COLLECTIONS SIGNATURE</h2>\r
      \r
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8"> -->\r
        <!-- Collection Denim -->\r
        <!-- <div class="border border-black overflow-hidden bg-white">\r
          <img \r
            src="https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=400&fit=crop" \r
            alt="Collection Denim EVISU" \r
            class="w-full h-64 object-cover"\r
          />\r
          <div class="p-8">\r
            <h3 class="text-sm uppercase tracking-widest font-bold mb-4">DENIM PREMIUM</h3>\r
            <p class="text-xs font-light text-gray-700 mb-6">\r
              Notre collection héritage présentant le denim japonais selvage avec déformation personnalisée et le logo mouette peint à la main.\r
            </p>\r
            <a href="/products?category=2" data-link class="inline-block text-xs uppercase tracking-widest border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors">\r
              EXPLORER DENIM\r
            </a>\r
          </div>\r
        </div> -->\r
\r
        <!-- Collection Accessories -->\r
        <!-- <div class="border border-black overflow-hidden bg-white">\r
          <img \r
            src="https://images.unsplash.com/photo-1555989233-e57c1c7b0f4f?w=500&h=400&fit=crop" \r
            alt="Collection Accessoires EVISU" \r
            class="w-full h-64 object-cover"\r
          />\r
          <div class="p-8">\r
            <h3 class="text-sm uppercase tracking-widest font-bold mb-4">ACCESSOIRES</h3>\r
            <p class="text-xs font-light text-gray-700 mb-6">\r
              Sélection soignée d'accessoires premium présentant nos broderies signatures et conceptions de logo.\r
            </p>\r
            <a href="/products?category=1" data-link class="inline-block text-xs uppercase tracking-widest border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors">\r
              EXPLORER ACCESSOIRES\r
            </a>\r
          </div>\r
        </div> -->\r
\r
        <!-- Collection Apparel -->\r
        <!-- <div class="border border-black overflow-hidden bg-white">\r
          <img \r
            src="https://images.unsplash.com/photo-1556821552-3c1e6b0c7a98?w=500&h=400&fit=crop" \r
            alt="Collection Vêtements EVISU" \r
            class="w-full h-64 object-cover"\r
          />\r
          <div class="p-8">\r
            <h3 class="text-sm uppercase tracking-widest font-bold mb-4">VÊTEMENTS</h3>\r
            <p class="text-xs font-light text-gray-700 mb-6">\r
              Streetwear élégant alliant le confort au style. Des sweats aux vestes, chaque pièce porte l'esprit EVISU.\r
            </p>\r
            <a href="/products?category=3" data-link class="inline-block text-xs uppercase tracking-widest border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors">\r
              EXPLORER VÊTEMENTS\r
            </a>\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
  </section> -->\r
\r
  <!-- Section Engagement -->\r
  <section class="w-full bg-white">\r
    <div class="max-w-6xl mx-auto px-6 py-20">\r
      <h2 class="text-5xl font-black tracking-wider mb-12">NOTRE ENGAGEMENT</h2>\r
      \r
      <div class="grid grid-cols-1 md:grid-cols-2 gap-16">\r
        <!-- Contrôle qualité -->\r
        <div class="flex flex-col justify-center">\r
          <h3 class="text-xs uppercase tracking-widest font-bold mb-8 border-b border-black pb-4">ASSURANCE QUALITÉ</h3>\r
          <p class="text-sm font-light text-gray-700 leading-relaxed mb-6">\r
            Chaque pièce EVISU subit un contrôle qualité rigoureux. Nous inspectons chaque détail pour assurer que nos produits répondent aux normes les plus élevées.\r
          </p>\r
          <p class="text-sm font-light text-gray-700 leading-relaxed">\r
            Notre engagement envers l'excellence signifie que votre achat EVISU dure dans le temps et ne s'améliore qu'avec l'âge.\r
          </p>\r
        </div>\r
\r
        <!-- Expérience client -->\r
        <div class="flex flex-col justify-center">\r
          <h3 class="text-xs uppercase tracking-widest font-bold mb-8 border-b border-black pb-4">EXPÉRIENCE CLIENT</h3>\r
          <p class="text-sm font-light text-gray-700 leading-relaxed mb-6">\r
            Nous soutenons chaque produit. Avec notre politique de retour de 14 jours et la livraison gratuite sur les commandes de plus de 100€, l'achat chez nous est sans risque.\r
          </p>\r
          <p class="text-sm font-light text-gray-700 leading-relaxed">\r
            Votre satisfaction est notre priorité, et nous sommes là pour soutenir votre parcours EVISU à chaque étape.\r
          </p>\r
        </div>\r
      </div>\r
    </div>\r
  </section>\r
\r
  <!-- Section CTA -->\r
  <section class="w-full bg-black text-white">\r
    <div class="max-w-4xl mx-auto px-6 py-20 text-center">\r
      <h2 class="text-4xl font-black tracking-wider mb-6">PRÊT À DÉCOUVRIR EVISU ?</h2>\r
      <p class="text-sm font-light text-gray-300 mb-10 tracking-widest">\r
        Explorez notre collection complète et trouvez votre pièce de l'histoire du denim\r
      </p>\r
      <div class="flex flex-col md:flex-row gap-4 justify-center">\r
        <a href="/products" data-link class="inline-block text-xs uppercase tracking-widest border border-white px-8 py-4 hover:bg-white hover:text-black transition-colors">\r
          Explorer la collection\r
        </a>\r
        <a href="mailto:contact@evisu.com" class="inline-block text-xs uppercase tracking-widest border border-white px-8 py-4 hover:bg-white hover:text-black transition-colors">\r
          Nous contacter\r
        </a>\r
      </div>\r
    </div>\r
  </section>\r
\r
  <!-- Section Footer Info -->\r
  <section class="w-full bg-gray-50 border-t border-black">\r
    <div class="max-w-6xl mx-auto px-6 py-16">\r
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">\r
        <div>\r
          <h3 class="text-xs uppercase tracking-widest font-bold mb-4">14 JOURS DE RETOUR</h3>\r
          <p class="text-xs font-light text-gray-600">Retours et échanges sans tracas</p>\r
        </div>\r
        <div>\r
          <h3 class="text-xs uppercase tracking-widest font-bold mb-4">LIVRAISON GRATUITE</h3>\r
          <p class="text-xs font-light text-gray-600">Sur les commandes de plus de 100€</p>\r
        </div>\r
        <div>\r
          <h3 class="text-xs uppercase tracking-widest font-bold mb-4">EMBALLAGE EVISU</h3>\r
          <p class="text-xs font-light text-gray-600">Expérience de déballage exclusive</p>\r
        </div>\r
        <div>\r
          <h3 class="text-xs uppercase tracking-widest font-bold mb-4">QUALITÉ AUTHENTIQUE</h3>\r
          <p class="text-xs font-light text-gray-600">Trois décennies d'excellence</p>\r
        </div>\r
      </div>\r
    </div>\r
  </section>\r
</div>`;
function ue() {
  return de;
}
let R = function (e, t) {
  let r = e;
  for (let n in t) r = r.replaceAll(new RegExp("{{" + n + "}}", "g"), t[n]);
  return r;
};
function g(e) {
  const t = document.createElement("template");
  return ((t.innerHTML = e.trim()), t.content);
}
const pe = [
    {
      id: 8,
      email: "undertale@toby.com",
      password: "$2y$12$Y.mMygShU4Po0dImN2tKEu6b9ejZud/Qq27uQRPo7vUDZjPC7k3ge",
      name: "Toby",
      surname: "Fox",
    },
    {
      id: 9,
      email: "demo@example.com",
      password: "$2y$12$ZgKhLUhTswAcz5bycWJjRuiIk.Rc9uEPcuqII7mPJwToXU2/mfw52",
      name: "Demo",
      surname: "User",
    },
    {
      id: 10,
      email: "demo2@example.com",
      password: "$2y$12$1rkyXs7ErpWXcNubIalxGe2ko.fjnPfPFkrxkm/J7fBADd6JcMG4y",
      name: "Demo2",
      surname: "User",
    },
    {
      id: 11,
      email: "yoshitomo.nara@yahoo.jp",
      password: "$2y$12$dvKYiuzWuFujCO7xQiqpP.SYGRbL.C16TN4mGU9.PYUi3a/xncGBS",
      name: "Nara",
      surname: "Yoshitomo",
    },
    {
      id: 12,
      email: "susannkam241@gmail.fr",
      password: "$2y$12$b9XrzaRoxI00JVA2laMyF.fdDJtYSVP2W7kfg7uwO9XeTrUlXajii",
      name: "Susanna",
      surname: "Kamara",
    },
    {
      id: 13,
      email: "testprofile@example.com",
      password: "$2y$12$4O7JKDaHofdbtzHctY4EHu2tU7MGS2aAqtnWcJoTABJ/M3WoJxkdm",
      name: "TestName",
      surname: "TestSurname",
    },
    {
      id: 14,
      email: "profile@example.com",
      password: "$2y$12$IscgqZwaogHdEfH58521s.1Jeun87cB4ODUrXaCyfx1t9ZWeB3/Xi",
      name: "JohnUpdated",
      surname: "DoeUpdated",
    },
    {
      id: 15,
      email: "bb@gmail.com",
      password: "$2y$12$34tBRZjQETlGVmzUdYHYLu/d73b/VYW8B2Y0PhECA1OkPFvESwfz.",
      name: "bénedicte",
      surname: "Dupont",
    },
    {
      id: 16,
      email: "test@test.fr",
      password: "$2y$12$NCRGUDgz7UIMP9qhw/XdgegtkzAbetvG/yLvVGQ/T5re5glISS31S",
      name: "Prof",
      surname: "Prof",
    },
    {
      id: 17,
      email: "frederic.mora@unilim.fr",
      password: "$2y$12$YJKdJIowOlA4SztuIeIvi.wi65MFsmNEkxoRPP/tE9nnLgoJ9B5IG",
      name: "Frédéric MORA",
      surname: "Mora",
    },
  ],
  me = [
    {
      id: 1,
      name: "Logo Embroidery Camo Hat",
      category: 1,
      collection: "fall/winter collection 2024",
      statut: "",
      price: 89,
      image: "LogoEmbroideryCamoHat",
      description:
        "Cette casquette allie avec brio classique et contemporain, créant un style unique. La broderie emblématique EVISU rehausse son attrait tendance, mêlant camouflage intemporel et signature de la marque pour un look tendance qui sublime toutes vos tenues.  100 % coton",
    },
    {
      id: 2,
      name: "Dotted Logo embroidery Tucker Hat",
      category: 1,
      collection: "fall/winter collection 2024",
      statut: "",
      price: 89,
      image: "DottedLogoembroideryTuckerHat",
      description:
        "Cette casquette Trucker EVISU allie design classique et contemporain, créant un style unique d'inspiration streetwear. La broderie du logo en pointillés complète parfaitement l'élégant coloris noir et blanc, faisant de cette casquette un accessoire polyvalent et tendance pour toutes vos tenues décontractées.  100 % coton",
    },
    {
      id: 3,
      name: "EVISU Multiple Logo Jacquard Long Socks",
      category: 1,
      collection: "fall/winter collection 2024",
      statut: "",
      price: 15,
      image: "EVISUMultipleLogoJacquardLongSocks",
      description:
        "Fabriquées dans un tissu doux et élastique, ces chaussettes longues arborent des couleurs vives et divers motifs jacquard EVISU. Elles mettent en valeur des éléments riches tels que Mouette, Kamon, Divinité, des slogans et de nouveaux motifs thématiques, pour un pas empreint de vitalité et d'individualité.  76 % coton, 22 % polyamide, 2 % élasthanne",
    },
    {
      id: 4,
      name: "Racing Chrome Flame and Kamon Embroidery Cap",
      category: 1,
      collection: "fall/winter 2024 ",
      statut: "",
      price: 115,
      image: "RacingChromeFlameandKamonEmbroideryCap",
      description:
        "Cette casquette s'inspire de la course automobile et arbore un design unique. L'association de la flamme chromée et de la broderie Kamon crée différents motifs distinctifs, tous centrés sur le thème de la course. Avec ses différentes combinaisons de couleurs, elle dégage une allure tendance et élégante.  100 % coton",
    },
    {
      id: 5,
      name: "Weel of Wisdom Jacquard Socks",
      category: 1,
      collection: "fall/winter 2024",
      statut: "",
      price: 18,
      image: "WeelofWisdomJacquardSocks",
      description:
        "EVISU associe des totems d'inspiration indienne, la Roue de la Sagesse, des mouettes et le logo de la marque dans un motif jacquard, illustrant ainsi une touche culturelle et un sens artistique uniques.  Coton, polyester, élasthanne",
    },
    {
      id: 6,
      name: "NYC Godhead Embroidery Cap",
      category: 1,
      collection: "",
      statut: "",
      price: 65,
      image: "NYCGodheadEmbroideryCap",
      description:
        "Le grand sac fourre-tout EVISU est une option pratique pour les escapades du week-end ou les virées shopping improvisées. Confectionné en toile de coton légère, il arbore un imprimé représentant une déesse, un logo et un motif mouette inspirés de New York.  Imprimé déesse, logo et motif mouette de New York Étiquette EVISU Heritage personnalisée Toile de coton",
    },
    {
      id: 7,
      name: "Red Daicock Print Loose Fit Jeans #2038",
      category: 2,
      collection: "",
      statut: "new arrival",
      price: 335,
      image: "RedDaicockPrintLooseFitJeans",
      description:
        "Découvrez le luxe avec la dernière création d'EVISU, confectionnée en denim épais d'une qualité inégalée. L'imprimé Daicock rouge classique s'intègre harmonieusement à ce design moderne, incarnant parfaitement l'esprit de la marque. Même associé à un t-shirt uni, ce modèle affiche sans effort une allure décontractée et élégante.  2038 Coupe ample 100 % coton Imprimé Daicock rouge Braguette boutonnée, 5 poches",
    },
    {
      id: 8,
      name: "Distressed Seagull Print with Irregular Patches Loose Fit Denim Jeans",
      category: 2,
      collection: "",
      statut: "new arrival",
      price: 375,
      image: "DistressedSeagullPrintwithIrregularPatchesLooseFitDenimJeans",
      description:
        "Ce jean en denim arbore un effet délavé et un imprimé Mouette vieilli, associés à un patchwork volontairement irrégulier pour une personnalité et un style uniques. Sa coupe décontractée offre un confort optimal, idéal pour l'automne et l'hiver. Affirmez votre individualité et soyez le centre de l'attention avec n'importe quelle tenue !  Coupe ample 100 % coton Imprimé Mouette vieilli Finition délavée avec empiècements irréguliers Braguette zippée, poches multiples",
    },
    {
      id: 9,
      name: "Washed Distressed Daicock Relax Fit Jeans #2030",
      category: 2,
      collection: "",
      statut: "new arrival",
      price: 505,
      image: "WashedDistressedDaicockRelaxFitJeans",
      description:
        "Affichez votre style streetwear avec ce jean ultra-cool à la coupe décontractée ! Confectionné avec des détails intentionnellement usés, ses motifs déchirés robustes se marient harmonieusement avec un dégradé de bleus profonds et clairs, offrant une touche artistique incomparable. Le dos est rehaussé de l'emblématique motif usé EVISU Daicock, qui sublime instantanément votre individualité et votre attrait artistique.  Coupe décontractée 2030 100 % coton Motif usé Daicock usé Braguette boutonnée, 5 poches Écusson en cuir Godhead",
    },
    {
      id: 10,
      name: "American Ebisu and Seagull Print Relax Fit Hoodie",
      category: 3,
      collection: "",
      statut: "",
      price: 259,
      image: "AmericanEbisuandSeagullPrintRelaxFitHoodie",
      description:
        "Le sweat à capuche EVISU s'inspire des imprimés Ebisu et Mouette américains, affichant un charme unique. Que vous soyez en déplacement ou à la maison, il est indispensable à votre garde-robe.  Coupe décontractée 100 % coton Imprimés Ebisu et Mouette américains Capuche, poches kangourou, bords-côtes Coupe et style : RELAX",
    },
    {
      id: 11,
      name: "Logo Rope Embroidery Regular Fit Knitted Jacket with Hooded",
      category: 3,
      collection: "fall/winter 2025 collection",
      statut: "new arrival",
      price: 299,
      image: "LogoRopeEmbroideryRegularFitKnittedJacketwithHooded",
      description:
        "Détails du produit Cette veste en maille présente un design texturé unique, rehaussé d'une capuche moelleuse, à la fois chaude et élégante. Le logo brodé en cordelette tridimensionnel sur le devant lui confère personnalité et charme. Que ce soit pour une sortie décontractée ou un rendez-vous galant, elle sublimera votre look avec une touche d'élégance et de vitalité, un indispensable de l'hiver.  Coupe standard 100 % coton Logo brodé en cordelette Capuche, fermeture zippée Coupe et style : NORMAL",
    },
    {
      id: 12,
      name: "Washed Multi-Pocket with Lion Dance Print Relax Fit Denim Jacket",
      category: 3,
      collection: "fall/winter 2025 collection",
      statut: "new arrival",
      price: 539,
      image: "WashedMulti-PocketwithLionDancePrintRelaxFitDenimJacket",
      description:
        "Cette veste en jean multipoches emblématique d'EVISU dégage un charme unique, audacieux et sauvage ! Son tissu, traité avec un délavage personnalisé, lui confère un style vintage naturel. Elle est dotée de multiples poches ornées de motifs variés, dont des imprimés Mont Fuji, Kamon, logo et mouettes, débordant de détails culturels. Le dos se distingue par un imprimé vibrant « Danse du Lion Divin », rehaussé par une couture logo pour une profondeur visuelle riche. Les poches sont rehaussées de broderies florales et de temples japonais, ajoutant une touche raffinée d'élégance orientale.  Coupe décontractée 100 % coton Modèle multipoches Imprimés « Danse du Lion », Mont Fuji, Kamon, logo et mouettes Broderie temple japonais, florale et logo Fermeture boutonnée Écusson en cuir « Déesse » Coupe et style : DÉTENTE",
    },
  ],
  ge = [
    {
      id: 1,
      image: "LogoEmbroideryCamoHat1",
      idProd: 1,
      path: "LogoEmbroideryCamoHat",
    },
    {
      id: 2,
      image: "LogoEmbroideryCamoHat2",
      idProd: 1,
      path: "LogoEmbroideryCamoHat",
    },
    {
      id: 3,
      image: "LogoEmbroideryCamoHat3",
      idProd: 1,
      path: "LogoEmbroideryCamoHat",
    },
    {
      id: 4,
      image: "LogoEmbroideryCamoHat4",
      idProd: 1,
      path: "LogoEmbroideryCamoHat",
    },
    {
      id: 5,
      image: "DottedLogoembroideryTuckerHat1",
      idProd: 2,
      path: "DottedLogoembroideryTuckerHat",
    },
    {
      id: 6,
      image: "DottedLogoembroideryTuckerHat2",
      idProd: 2,
      path: "DottedLogoembroideryTuckerHat",
    },
    {
      id: 7,
      image: "DottedLogoembroideryTuckerHat3",
      idProd: 2,
      path: "DottedLogoembroideryTuckerHat",
    },
    {
      id: 8,
      image: "DottedLogoembroideryTuckerHat4",
      idProd: 2,
      path: "DottedLogoembroideryTuckerHat",
    },
    {
      id: 9,
      image: "DottedLogoembroideryTuckerHat5",
      idProd: 2,
      path: "DottedLogoembroideryTuckerHat",
    },
    {
      id: 10,
      image: "DottedLogoembroideryTuckerHat6",
      idProd: 2,
      path: "DottedLogoembroideryTuckerHat",
    },
    {
      id: 11,
      image: "EVISUMultipleLogoJacquardLongSocks1",
      idProd: 3,
      path: "EVISUMultipleLogoJacquardLongSocks",
    },
    {
      id: 12,
      image: "EVISUMultipleLogoJacquardLongSocks2",
      idProd: 3,
      path: "EVISUMultipleLogoJacquardLongSocks",
    },
    {
      id: 13,
      image: "EVISUMultipleLogoJacquardLongSocks1",
      idProd: 3,
      path: "EVISUMultipleLogoJacquardLongSocks",
    },
    {
      id: 14,
      image: "EVISUMultipleLogoJacquardLongSocks2",
      idProd: 3,
      path: "EVISUMultipleLogoJacquardLongSocks",
    },
    {
      id: 15,
      image: "RacingChromeFlameandKamonEmbroideryCap1",
      idProd: 4,
      path: "RacingChromeFlameandKamonEmbroideryCap",
    },
    {
      id: 16,
      image: "RacingChromeFlameandKamonEmbroideryCap2",
      idProd: 4,
      path: "RacingChromeFlameandKamonEmbroideryCap",
    },
    {
      id: 17,
      image: "RacingChromeFlameandKamonEmbroideryCap3",
      idProd: 4,
      path: "RacingChromeFlameandKamonEmbroideryCap",
    },
    {
      id: 18,
      image: "RacingChromeFlameandKamonEmbroideryCap4",
      idProd: 4,
      path: "RacingChromeFlameandKamonEmbroideryCap",
    },
    {
      id: 19,
      image: "RacingChromeFlameandKamonEmbroideryCap5",
      idProd: 4,
      path: "RacingChromeFlameandKamonEmbroideryCap",
    },
    {
      id: 20,
      image: "RacingChromeFlameandKamonEmbroideryCap1",
      idProd: 4,
      path: "RacingChromeFlameandKamonEmbroideryCap",
    },
    {
      id: 21,
      image: "RacingChromeFlameandKamonEmbroideryCap2",
      idProd: 4,
      path: "RacingChromeFlameandKamonEmbroideryCap",
    },
    {
      id: 22,
      image: "RacingChromeFlameandKamonEmbroideryCap3",
      idProd: 4,
      path: "RacingChromeFlameandKamonEmbroideryCap",
    },
    {
      id: 23,
      image: "RacingChromeFlameandKamonEmbroideryCap4",
      idProd: 4,
      path: "RacingChromeFlameandKamonEmbroideryCap",
    },
    {
      id: 24,
      image: "RacingChromeFlameandKamonEmbroideryCap5",
      idProd: 4,
      path: "RacingChromeFlameandKamonEmbroideryCap",
    },
  ],
  fe = [
    { id: 7, idUser: 12, date: "2025-10-24" },
    { id: 8, idUser: 12, date: "2025-10-24" },
    { id: 9, idUser: 16, date: "2025-11-24" },
  ],
  he = [
    { id: 4, idOrder: 7, idProduct: 2, quantity: 1 },
    { id: 5, idOrder: 7, idProduct: 4, quantity: 2 },
    { id: 6, idOrder: 8, idProduct: 2, quantity: 2 },
    { id: 7, idOrder: 8, idProduct: 6, quantity: 1 },
    { id: 8, idOrder: 9, idProduct: 3, quantity: 1 },
    { id: 9, idOrder: 9, idProduct: 8, quantity: 1 },
  ],
  M = {
    users: pe,
    products: me,
    productGallery: ge,
    orders: fe,
    orderItems: he,
  };
let x = {},
  O = M.products;
x.fetch = function (e) {
  let t = O.find((r) => r.id === e);
  return t ? [t] : O.slice(0, 1);
};
x.fetchAll = function () {
  return O;
};
x.fetchByCategory = function (e) {
  return O.filter((t) => t.category === e);
};
x.fetchProductsAmount = function (e) {
  return { count: O.filter((r) => r.category === e).length };
};
const xe = `<div class="min-h-screen bg-white">\r
  <!-- Section Hero -->\r
  <section class="w-full">\r
    <!-- Hero Banner -->\r
    <div class="relative h-96 bg-black overflow-hidden">\r
      <!-- Vidéo Mobile (Masquée en desktop) -->\r
      <video \r
        class="w-full h-full object-cover opacity-50 hidden md:block"\r
        autoplay\r
        muted\r
        loop\r
        playsinline\r
        src="https://evisu.co.uk/cdn/shop/videos/c/vp/eae4b2e75f06457c88ffc7c7689a9655/eae4b2e75f06457c88ffc7c7689a9655.HD-720p-4.5Mbps-60684160.mp4?v=0"\r
      ></video>\r
      \r
      <!-- Vidéo Desktop -->\r
      <video \r
        class="w-full h-full object-cover opacity-50 md:hidden"\r
        autoplay\r
        muted\r
        loop\r
        playsinline\r
        src="https://evisu.co.uk/cdn/shop/videos/c/vp/eae4b2e75f06457c88ffc7c7689a9655/eae4b2e75f06457c88ffc7c7689a9655.HD-720p-4.5Mbps-60684160.mp4?v=0"\r
      ></video>\r
      \r
      <div class="absolute inset-0 flex items-center justify-center">\r
        <div class="text-center text-white">\r
          <h1 class="text-6xl font-black tracking-wider mb-4">COLLECTION</h1>\r
          <p class="text-xl font-light tracking-widest">DÉCOUVREZ NOTRE SÉLECTION</p>\r
        </div>\r
      </div>\r
    </div>\r
  </section>\r
\r
  <!-- Section Accueil Personnalisée -->\r
  <section data-auth-section class="w-full bg-white border-t border-b border-black">\r
    <div class="max-w-7xl mx-auto px-6 py-16">\r
      <div class="grid grid-cols-2 gap-12">\r
        <!-- Colonne Gauche - Bienvenue -->\r
        <div class="flex flex-col justify-center">\r
          <h2 class="text-5xl font-black tracking-wider mb-6">\r
            BIENVENUE,<br/>\r
            <span data-user-name class="text-3xl">utilisateur</span>\r
          </h2>\r
          <p class="text-sm font-light tracking-widest text-gray-600 mb-8">\r
            Retrouvez nos produits exclusifs et profitez d'une expérience d'achat personnalisée\r
          </p>\r
          <div class="space-y-4">\r
            <p class="text-xs uppercase tracking-widest font-medium">\r
              Email: <span data-user-email class="font-light">-</span>\r
            </p>\r
            <p class="text-xs uppercase tracking-widest font-medium">\r
              Compte: <span data-user-fullname class="font-light">Utilisateur</span>\r
            </p>\r
          </div>\r
        </div>\r
\r
        <!-- Colonne Droite - Actions rapides -->\r
        <div class="flex flex-col justify-center space-y-6">\r
          <div class="border border-black p-8">\r
            <h3 class="text-sm uppercase tracking-widest font-bold mb-4">MES RACCOURCIS</h3>\r
            <div class="space-y-3">\r
              <a href="/profile" data-link class="block text-sm uppercase tracking-widest py-2 border-b border-gray-300 hover:border-black transition-colors">\r
                Modifier mon profil\r
              </a>\r
              <a href="/products" data-link class="block text-sm uppercase tracking-widest py-2 border-b border-gray-300 hover:border-black transition-colors">\r
                Voir les produits\r
              </a>\r
              <a href="/about" data-link class="block text-sm uppercase tracking-widest py-2 border-b border-gray-300 hover:border-black transition-colors">\r
                À propos\r
              </a>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
  </section>\r
\r
  <!-- Section Produits en Avant -->\r
  <section class="w-full bg-white">\r
    <div class="max-w-7xl mx-auto px-6 py-20">\r
      <h2 class="text-4xl font-black tracking-wider mb-12">FALL/WINTER 2025 COLLECTION</h2>\r
      \r
      <div data-products-container class="grid grid-cols-3 gap-8">\r
        <!-- Produit 1 -->\r
        <div data-product-0 class="border border-black">\r
          <a href="/products/1/default" data-link class="block bg-gray-100 h-72 overflow-hidden">\r
            <img \r
              data-product-image\r
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=500&fit=crop" \r
              alt="Produit" \r
              class="w-full h-full object-cover"\r
            />\r
          </a>\r
          <div class="p-6">\r
            <h3 data-product-name class="text-xs uppercase tracking-widest font-bold mb-2">Produit</h3>\r
            <p data-product-price class="text-2xl font-black mb-4">€0</p>\r
            <a href="/products/1/default" data-link class="inline-block text-xs uppercase tracking-widest border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors">\r
              Découvrir\r
            </a>\r
          </div>\r
        </div>\r
\r
        <!-- Produit 2 -->\r
        <div data-product-1 class="border border-black">\r
          <a href="/products/2/default" data-link class="block bg-gray-100 h-72 overflow-hidden">\r
            <img \r
              data-product-image\r
              src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=500&fit=crop" \r
              alt="Produit" \r
              class="w-full h-full object-cover"\r
            />\r
          </a>\r
          <div class="p-6">\r
            <h3 data-product-name class="text-xs uppercase tracking-widest font-bold mb-2">Produit</h3>\r
            <p data-product-price class="text-2xl font-black mb-4">€0</p>\r
            <a href="/products/2/default" data-link class="inline-block text-xs uppercase tracking-widest border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors">\r
              Découvrir\r
            </a>\r
          </div>\r
        </div>\r
\r
        <!-- Produit 3 -->\r
        <div data-product-2 class="border border-black">\r
          <a href="/products/3/default" data-link class="block bg-gray-100 h-72 overflow-hidden">\r
            <img \r
              data-product-image\r
              src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=500&fit=crop" \r
              alt="Produit" \r
              class="w-full h-full object-cover"\r
            />\r
          </a>\r
          <div class="p-6">\r
            <h3 data-product-name class="text-xs uppercase tracking-widest font-bold mb-2">Produit</h3>\r
            <p data-product-price class="text-2xl font-black mb-4">€0</p>\r
            <a href="/products/3/default" data-link class="inline-block text-xs uppercase tracking-widest border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors">\r
              Découvrir\r
            </a>\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
  </section>\r
\r
  <!-- Section CTA -->\r
  <section class="w-full bg-black text-white">\r
    <div class="max-w-7xl mx-auto px-6 py-20">\r
      <div class="text-center">\r
        <h2 class="text-5xl font-black tracking-wider mb-6">EXPLOREZ LA COLLECTION</h2>\r
        <p class="text-lg font-light tracking-widest mb-10">\r
          Retrouvez tous nos produits disponibles en Click & Collect\r
        </p>\r
        <a href="/products" data-link class="inline-block text-xs uppercase tracking-widest border border-white px-8 py-4 hover:bg-white hover:text-black transition-colors">\r
          Voir tous les produits\r
        </a>\r
      </div>\r
    </div>\r
  </section>\r
\r
  <!-- Section Info Footer -->\r
  <section class="w-full bg-gray-50 border-t border-black">\r
    <div class="max-w-7xl mx-auto px-6 py-12">\r
      <div class="grid grid-cols-3 gap-12 text-center">\r
        <div>\r
          <h3 class="text-xs uppercase tracking-widest font-bold mb-3">LIVRAISON RAPIDE</h3>\r
          <p class="text-xs font-light text-gray-600">Recevez votre commande en 48h</p>\r
        </div>\r
        <div>\r
          <h3 class="text-xs uppercase tracking-widest font-bold mb-3">PAIEMENT SÉCURISÉ</h3>\r
          <p class="text-xs font-light text-gray-600">Vos données sont protégées</p>\r
        </div>\r
        <div>\r
          <h3 class="text-xs uppercase tracking-widest font-bold mb-3">SERVICE CLIENT</h3>\r
          <p class="text-xs font-light text-gray-600">Disponible 24h/24, 7j/7</p>\r
        </div>\r
      </div>\r
    </div>\r
  </section>\r
</div>\r
`;
let te = {},
  re = {};
te.init = async function () {
  const e = sessionStorage.getItem("user"),
    t = sessionStorage.getItem("isAuthenticated") === "true";
  let r = null;
  if (t && e)
    try {
      r = JSON.parse(e);
    } catch (a) {
      console.error("Erreur parsing user:", a);
    }
  let n = [];
  try {
    n = await x.fetchByCategory(2);
  } catch (a) {
    (console.warn(
      "Erreur récupération catégorie 2, utilisation de tous les produits:",
      a
    ),
      (n = await x.fetchAll()));
  }
  return re.init(r, t, n);
};
re.init = function (e, t, r) {
  const n = g(xe);
  if (t && e) {
    const o = n.querySelector("[data-user-name]");
    o && (o.textContent = e.name || e.surname || "Bienvenue");
    const i = n.querySelector("[data-user-email]");
    i && (i.textContent = e.email || "");
    const s = n.querySelector("[data-user-fullname]");
    if (s) {
      const l = `${e.name || ""} ${e.surname || ""}`.trim();
      s.textContent = l || "Utilisateur";
    }
  } else {
    const o = n.querySelector("[data-auth-section]");
    o && (o.style.display = "none");
  }
  return (
    console.log("Produits reçus:", r),
    n.querySelector("[data-products-container]") && r && r.length > 0
      ? r.slice(0, 3).forEach((i, s) => {
          const l = n.querySelector(`[data-product-${s}]`);
          if (l) {
            const p = l.querySelector("[data-product-name]"),
              c = l.querySelector("[data-product-price]"),
              d = l.querySelector("[data-product-image]"),
              h = l.querySelector("a[data-link]");
            if (
              (p && (p.textContent = i.name || "Produit"),
              c && (c.textContent = `€${parseFloat(i.price || 0).toFixed(2)}`),
              d && i.image)
            ) {
              const L = `../productsImage/${i.image}.jpg`;
              ((d.src = L), (d.alt = i.name || "Produit"));
            }
            h && (h.href = `/products/${i.id}/${i.image}`);
          }
        })
      : console.warn("Aucun produit trouvé pour la catégorie 2"),
    n
  );
};
function be() {
  return te.init();
}
const ve = `<article class="bg-white border border-black overflow-hidden group hover:shadow-lg transition-shadow duration-300">\r
    <!-- Layout responsive: horizontal sur mobile, vertical sur desktop -->\r
    <div class="flex flex-col md:flex-col">\r
        <!-- Image: full width sur desktop, constrained width sur mobile -->\r
        <a href="/products/{{id}}/{{image}}" data-link class="block relative w-full md:w-full aspect-square md:aspect-square overflow-hidden bg-gray-100">\r
            <img \r
                src="../productsImage/{{image}}.jpg"\r
                alt="Photo du produit {{name}}" \r
                class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"\r
            >\r
        </a>\r
        \r
        <!-- Contenu: flexible width sur mobile, full width sur desktop -->\r
        <div class="flex flex-col w-full p-2 xs:p-3 sm:p-4 md:p-6 gap-1.5 xs:gap-2 sm:gap-2.5 md:gap-3">\r
            <!-- Info produit -->\r
            <div class="flex flex-col gap-1 xs:gap-1.5 sm:gap-2">\r
                <!-- Status/Collection -->\r
                <h2 class="text-[10px] xs:text-[11px] sm:text-xs md:text-sm uppercase tracking-widest font-bold text-gray-600 line-clamp-1">{{collection}}</h2>\r
                \r
                <!-- Nom produit -->\r
                <a href="/products/{{id}}/{{image}}" data-link class="block text-xs xs:text-sm sm:text-base md:text-lg uppercase tracking-wider font-light hover:underline line-clamp-2 leading-tight min-h-[1.75rem] xs:min-h-[2rem] sm:min-h-[2.5rem]">\r
                    {{name}}\r
                </a>\r
                \r
                <!-- Prix -->\r
                <p class="text-sm xs:text-base sm:text-lg md:text-xl font-black tracking-wider">{{price}}€</p>\r
            </div>\r
            \r
            <!-- Actions -->\r
            <div class="flex gap-1.5 xs:gap-2 sm:gap-2.5 md:gap-3 mt-1 xs:mt-1.5 sm:mt-2 md:mt-3">\r
                <!-- Lien Détail -->\r
                <a href="/products/{{id}}/{{image}}" data-link class="flex-1 text-[10px] xs:text-[11px] sm:text-xs md:text-sm uppercase tracking-widest border border-black px-1.5 xs:px-2 sm:px-3 md:px-4 py-1.5 xs:py-2 sm:py-2.5 md:py-3 hover:bg-black hover:text-white transition-colors text-center font-medium">\r
                    Détail\r
                </a>\r
                \r
                <!-- Bouton Panier -->\r
                <button \r
                    data-buy="{{id}}"\r
                    class="flex-1 text-[10px] xs:text-[11px] sm:text-xs md:text-sm uppercase tracking-widest border border-black bg-black text-white px-1.5 xs:px-2 sm:px-3 md:px-4 py-1.5 xs:py-2 sm:py-2.5 md:py-3 hover:bg-white hover:text-black transition-colors font-medium"\r
                    title="Ajouter {{name}} au panier"\r
                >\r
                    Ajouter\r
                </button>\r
            </div>\r
        </div>\r
    </div>\r
</article>\r
`,
  u = {
    STORAGE_KEY: "basket",
    observers: [],
    subscribe: function (e) {
      this.observers.push(e);
    },
    notifyObservers: function () {
      this.observers.forEach((e) => {
        try {
          e(this.getBasket());
        } catch (t) {
          console.error("Erreur dans observateur:", t);
        }
      });
    },
    getBasket: function () {
      try {
        const e = localStorage.getItem(this.STORAGE_KEY);
        return e ? JSON.parse(e) : [];
      } catch (e) {
        return (
          console.error("Erreur lors de la récupération du panier:", e),
          []
        );
      }
    },
    saveBasket: function (e) {
      try {
        (localStorage.setItem(this.STORAGE_KEY, JSON.stringify(e)),
          this.notifyObservers());
      } catch (t) {
        console.error("Erreur lors de la sauvegarde du panier:", t);
      }
    },
    addItem: function (e, t = 1) {
      const r = this.getBasket(),
        n = r.find((a) => a.id === e.id);
      return (
        n
          ? (n.quantity += t)
          : r.push({
              id: e.id,
              name: e.name,
              price: parseFloat(e.price) || 0,
              image: e.image,
              collection: e.collection || "Collection",
              statut: e.statut || e.status || "Produit",
              quantity: Math.max(1, parseInt(t) || 1),
            }),
        this.saveBasket(r),
        r
      );
    },
    removeItem: function (e) {
      let t = this.getBasket();
      return ((t = t.filter((r) => r.id !== e)), this.saveBasket(t), t);
    },
    updateQuantity: function (e, t) {
      const r = this.getBasket(),
        n = r.find((a) => a.id === e);
      if (n) {
        if (t <= 0) return this.removeItem(e);
        n.quantity = t;
      }
      return (this.saveBasket(r), r);
    },
    clearBasket: function () {
      return (this.saveBasket([]), []);
    },
    getItemCount: function () {
      return this.getBasket().reduce((t, r) => t + r.quantity, 0);
    },
    getCount: function () {
      return this.getItemCount();
    },
    getTotal: function () {
      return this.getBasket().reduce((t, r) => t + r.price * r.quantity, 0);
    },
  },
  m = {
    show(e, t = "info", r = 3e3) {
      const n = this.getContainer(),
        a = document.createElement("div"),
        o = `toast-${Date.now()}`;
      a.id = o;
      const i =
          "fixed top-4 right-4 px-6 py-4 rounded-lg shadow-lg z-50 animate-slideIn flex items-center gap-3 max-w-sm",
        s = {
          success: "bg-green-500 text-white",
          error: "bg-red-500 text-white",
          info: "bg-blue-500 text-white",
          warning: "bg-yellow-500 text-white",
        },
        l = { success: "✓", error: "✕", info: "ℹ", warning: "⚠" },
        p = s[t] || s.info,
        c = l[t] || l.info;
      return (
        (a.className = `${i} ${p}`),
        (a.innerHTML = `
      <span class="text-xl font-bold">${c}</span>
      <span class="flex-1 text-sm font-medium">${e}</span>
      <button class="text-lg leading-none opacity-75 hover:opacity-100 transition-opacity" onclick="document.getElementById('${o}').remove()">×</button>
    `),
        n.appendChild(a),
        requestAnimationFrame(() => {
          a.style.animation = "slideIn 0.3s ease-out";
        }),
        r > 0 &&
          setTimeout(() => {
            ((a.style.animation = "slideOut 0.3s ease-out"),
              setTimeout(() => {
                a.remove();
              }, 300));
          }, r),
        a
      );
    },
    success(e, t = 3e3) {
      return this.show(e, "success", t);
    },
    error(e, t = 4e3) {
      return this.show(e, "error", t);
    },
    info(e, t = 3e3) {
      return this.show(e, "info", t);
    },
    warning(e, t = 3500) {
      return this.show(e, "warning", t);
    },
    getContainer() {
      let e = document.getElementById("toastContainer");
      return (
        e ||
          ((e = document.createElement("div")),
          (e.id = "toastContainer"),
          (e.className = "fixed top-0 right-0 pointer-events-none z-50"),
          document.body.appendChild(e),
          this.injectStyles()),
        e
      );
    },
    injectStyles() {
      if (document.getElementById("toastStyles")) return;
      const e = document.createElement("style");
      ((e.id = "toastStyles"),
        (e.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(400px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(400px);
          opacity: 0;
        }
      }
      
      #toastContainer {
        pointer-events: none;
      }
      
      #toastContainer > div {
        pointer-events: auto;
      }
    `),
        document.head.appendChild(e));
    },
  };
let H = {
  html: function (e) {
    let t =
      '<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem;">';
    for (let r of e) t += R(ve, r);
    return t + "</div>";
  },
  dom: function (e) {
    const t = g(H.html(e));
    return (
      t.querySelectorAll("[data-buy]").forEach((n) => {
        n.addEventListener("click", async function (a) {
          a.preventDefault();
          const o = parseInt(this.getAttribute("data-buy"));
          try {
            const i = await x.fetch(o);
            if (i && i.length > 0) {
              const s = i[0];
              (u.addItem(s, 1), m.success(`${s.name} ajouté au panier ✓`));
            } else m.error("Produit non trouvé");
          } catch (i) {
            (console.error("Erreur lors de l'ajout au panier:", i),
              m.error("Erreur lors de l'ajout au panier"));
          }
        });
      }),
      t
    );
  },
};
const ye = `<section class="flex flex-row items-center justify-between px-6 py-3 border-b border-gray-200">\r
          <label class="flex flex-row items-center gap-2">\r
            <span class="text-sm text-gray-600">FILTER</span>\r
            <select class="flex items-center gap-1 text-sm text-gray-900 bg-transparent border-none cursor-pointer">\r
              <option></option>\r
            </select>\r
          </label>\r
          <section class="flex flex-row items-center space-x-6">\r
            <p id="counter" class="text-sm text-gray-600"></p>\r
            <div class="border-l border-gray-600 h-[4rem]"></div>\r
            <label class="flex items-center gap-2">\r
              <span class="text-sm text-gray-600">TRI PAR PRIX</span>\r
              <select id="sortByPrice" class="flex items-center gap-1 text-sm text-gray-900 bg-transparent border-none cursor-pointer">\r
                <option value="">TOUS</option>\r
                <option value="asc">CROISSANT (↑)</option>\r
                <option value="desc">DÉCROISSANT (↓)</option>\r
              </select>\r
            </label>\r
          </section>\r
        \r
      </section>\r
<div class="font-sans grid place-items-center py-10 px-5">\r
  <h1 style="font-size: 2rem; font-weight: bold; margin-bottom: 2rem; color: #111;">Tous nos produits !</h1>\r
  <slot name="products"></slot>\r
  \r
</div>\r
`,
  _ = `<header >\r
    <template id="nav"></template>\r
    <!-- <div style="display: flex; justify-content: space-between; align-items: center;">\r
        <h2 style="margin: 0;">Click & Collect</h2>\r
        <nav style="display: flex; gap: 1rem;">\r
            <a href="/" data-link style="color: white; text-decoration: none; padding: 0.5rem 1rem; border-radius: 4px; transition: background 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='transparent'">Accueil</a>\r
            <a href="/products" data-link style="color: white; text-decoration: none; padding: 0.5rem 1rem; border-radius: 4px; transition: background 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='transparent'">Produits</a>\r
            <a href="/about" data-link style="color: white; text-decoration: none; padding: 0.5rem 1rem; border-radius: 4px; transition: background 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='transparent'">À propos</a>\r
        </nav>\r
    </div> -->\r
</header>\r
`;
let f = {};
const q = M.users;
f.create = async function (e) {
  try {
    const t = {
      id: Math.max(...q.map((r) => r.id), 0) + 1,
      name: e.get("name"),
      surname: e.get("surname"),
      email: e.get("email"),
      password: e.get("password"),
    };
    return q.some((r) => r.email === t.email)
      ? { success: !1, error: "Cet email existe déjà" }
      : (q.push(t),
        {
          success: !0,
          user: { id: t.id, name: t.name, surname: t.surname, email: t.email },
        });
  } catch (t) {
    return (
      console.error("Erreur lors de l'inscription:", t),
      { success: !1, error: t.message }
    );
  }
};
f.login = async function (e) {
  console.log("Login local avec données:", e);
  const t = q.find((r) => r.email === e.email);
  return t
    ? t.password !== e.password
      ? { success: !1, error: "Email ou mot de passe incorrect" }
      : (localStorage.setItem("isAuthenticated", "true"),
        localStorage.setItem(
          "user",
          JSON.stringify({
            id: t.id,
            name: t.name,
            surname: t.surname,
            email: t.email,
          })
        ),
        {
          success: !0,
          user: { id: t.id, name: t.name, surname: t.surname, email: t.email },
        })
    : { success: !1, error: "Email ou mot de passe incorrect" };
};
f.logout = function () {
  try {
    return (
      localStorage.removeItem("isAuthenticated"),
      localStorage.removeItem("user"),
      { success: !0 }
    );
  } catch (e) {
    return (
      console.error("Erreur lors de la déconnexion:", e),
      { success: !1, error: e.message }
    );
  }
};
f.regenerateSession = function () {
  try {
    const e = f.getCurrentUser();
    return e ? { session: !0, user: e } : !1;
  } catch (e) {
    return (console.error("Erreur lors de la régénération de session:", e), !1);
  }
};
f.getCurrentUser = function () {
  const e = localStorage.getItem("user");
  return e ? JSON.parse(e) : null;
};
f.fetch = function (e) {
  try {
    const t = q.find((r) => r.id === e);
    return t
      ? { id: t.id, name: t.name, surname: t.surname, email: t.email }
      : !1;
  } catch (t) {
    return (
      console.error("Erreur lors de la récupération de l'utilisateur:", t),
      !1
    );
  }
};
f.checkAuth = function () {
  try {
    return localStorage.getItem("isAuthenticated") === "true";
  } catch (e) {
    return (
      console.error("Erreur lors de la vérification de l'authentification:", e),
      !1
    );
  }
};
f.updateProfile = async function (e) {
  try {
    console.log("UpdateProfile avec données:", e);
    const t = f.getCurrentUser();
    if (!t) return { success: !1, error: "Utilisateur non connecté" };
    const r = q.findIndex((s) => s.id === t.id);
    if (r === -1) return { success: !1, error: "Utilisateur non trouvé" };
    const n = q[r],
      a = e.get("newPassword"),
      o = e.get("currentPassword");
    if (a && n.password !== o)
      return { success: !1, error: "Mot de passe actuel incorrect" };
    ((n.name = e.get("name")),
      (n.surname = e.get("surname")),
      (n.email = e.get("email")),
      a && (n.password = a));
    const i = { id: n.id, name: n.name, surname: n.surname, email: n.email };
    return (
      localStorage.setItem("user", JSON.stringify(i)),
      { success: !0, user: i }
    );
  } catch (t) {
    return (
      console.error("Erreur lors de la mise à jour du profil:", t),
      { success: !1, error: t.message }
    );
  }
};
let w = {},
  F = [...M.orders],
  D = [...M.orderItems];
w.createOrder = async function (e, t) {
  try {
    if (!e || !t || t.length === 0)
      return (
        console.error("Données de commande invalides"),
        { success: !1, error: "Données invalides" }
      );
    const r = new Date().toISOString().split("T")[0],
      n = { id: Math.max(...F.map((a) => a.id), 0) + 1, idUser: e, date: r };
    return (
      console.log("Création de commande avec données:", n),
      F.push(n),
      t.forEach((a) => {
        D.push({
          id: Math.max(...D.map((o) => o.id), 0) + 1,
          idOrder: n.id,
          idProduct: a.idProduct,
          quantity: a.quantity,
        });
      }),
      { success: !0, order: n }
    );
  } catch (r) {
    return (
      console.error("Erreur lors de la création de la commande:", r),
      { success: !1, error: r.message }
    );
  }
};
w.addItem = async function (e, t, r) {
  try {
    if (!e || !t || !r || r <= 0)
      return (
        console.error("Données d'article invalides"),
        { success: !1, error: "Données invalides" }
      );
    const n = {
      id: Math.max(...D.map((a) => a.id), 0) + 1,
      idOrder: e,
      idProduct: t,
      quantity: r,
    };
    return (
      console.log("Ajout d'article avec données:", n),
      D.push(n),
      { success: !0, item: n }
    );
  } catch (n) {
    return (
      console.error("Erreur lors de l'ajout d'article:", n),
      { success: !1, error: n.message }
    );
  }
};
w.fetchUserOrders = async function (e) {
  try {
    if (!e) return (console.error("ID utilisateur manquant"), []);
    const t = F.filter((r) => r.idUser === e);
    return (console.log("Commandes reçues:", t), t.slice(0, 10));
  } catch (t) {
    return (
      console.error("Erreur lors de la récupération des commandes:", t),
      []
    );
  }
};
w.fetch = async function (e) {
  try {
    if (!e) return (console.error("ID commande manquant"), null);
    const t = F.find((r) => r.id === e);
    return (console.log("Commande reçue:", t), t || null);
  } catch (t) {
    return (
      console.error("Erreur lors de la récupération de la commande:", t),
      null
    );
  }
};
w.fetchOrderItems = async function (e) {
  try {
    if (!e) return null;
    const t = D.filter((r) => r.idOrder === e);
    return (console.log("Articles reçus:", t), t || []);
  } catch (t) {
    return (
      console.error("Erreur lors de la récupération des articles:", t),
      []
    );
  }
};
w.fetchAll = async function () {
  try {
    return F;
  } catch (e) {
    return (
      console.error(
        "Erreur lors de la récupération de toutes les commandes:",
        e
      ),
      []
    );
  }
};
w.createOrderFromBasket = async function (e, t) {
  try {
    if (!e || !t || t.length === 0)
      return (
        console.error("Données de panier invalides"),
        { success: !1, error: "Le panier est vide" }
      );
    const r = t.map((a) => ({
        idProduct: a.id,
        quantity: a.quantity,
        price: parseFloat(a.price) || 0,
      })),
      n = await w.createOrder(e, r);
    return n && n.success
      ? (console.log("Commande créée avec succès:", n.order), n)
      : n || {
          success: !1,
          error: "Erreur lors de la création de la commande",
        };
  } catch (r) {
    return (
      console.error(
        "Erreur lors de la création de la commande depuis le panier:",
        r
      ),
      { success: !1, error: r.message }
    );
  }
};
const J = {
    html() {
      return `
      <div id="basketOverlay" class="fixed inset-0 bg-black bg-opacity-50 z-40 hidden" onclick="if(event.target.id === 'basketOverlay') window.BasketOverlay.hide()">
        <div class="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 flex flex-col shadow-2xl" onclick="event.stopPropagation()">
          <!-- Header -->
          <div class="flex justify-between items-center border-b border-gray-200 p-4">
            <h2 class="text-lg font-black uppercase tracking-widest">PANIER</h2>
            <button type="button" class="text-xl font-black text-gray-600 hover:text-black" onclick="window.BasketOverlay.hide()">
              ✕
            </button>
          </div>

          <!-- Items Container -->
          <div class="flex-1 overflow-y-auto p-4" data-overlay-items>
            <!-- Items rendered here -->
          </div>

          <!-- Summary -->
          <div class="border-t border-gray-200 p-4 space-y-3">
            <!-- Subtotal -->
            <div class="flex justify-between text-sm">
              <span class="uppercase tracking-widest">Sous-total</span>
              <span class="font-medium" id="overlaySubtotal">0,00 €</span>
            </div>

            <!-- Shipping -->
            <div class="flex justify-between text-sm pb-3 border-b border-gray-200">
              <span class="uppercase tracking-widest">Livraison</span>
              <span class="font-medium">Gratuite</span>
            </div>

            <!-- Total -->
            <div class="flex justify-between text-lg pb-4 border-b border-gray-200">
              <span class="font-black uppercase tracking-widest">Total</span>
              <span class="font-black" id="overlayTotal">0,00 €</span>
            </div>

            <!-- Buttons -->
            <button id="overlayCheckoutBtn" type="button" class="w-full bg-black text-white py-3 px-4 uppercase tracking-widest font-black text-sm hover:bg-gray-800 transition-colors">
              Passer la commande
            </button>

            <button id="overlayViewFullBtn" type="button" class="w-full border border-black text-black py-3 px-4 uppercase tracking-widest font-black text-sm hover:bg-gray-50 transition-colors">
              Voir le panier complet
            </button>
          </div>
        </div>
      </div>
    `;
    },
    dom() {
      const e = g(this.html());
      return (
        this.attachEvents(e),
        this.render(e),
        (window.BasketOverlay = this),
        u.subscribe(() => {
          (this.updateBadge(), this.updateTotal(e));
        }),
        e
      );
    },
    render(e) {
      const t = u.getBasket(),
        r = e.querySelector("[data-overlay-items]");
      if (r) {
        if (t.length === 0) {
          r.innerHTML = `
        <div class="flex flex-col items-center justify-center py-16 px-6 min-h-80 text-center">
          <h3 class="text-2xl font-black uppercase tracking-wider mb-6">Le panier est vide</h3>
          <button type="button" class="bg-black text-white px-6 py-3 uppercase tracking-widest font-black text-sm hover:bg-gray-800 transition-colors" id="continueShoppingBtn">
            Continuer mes achats
          </button>
        </div>
      `;
          const n = r.querySelector("#continueShoppingBtn");
          n &&
            n.addEventListener("click", () => {
              (this.hide(),
                window.router
                  ? window.router.navigate("/products")
                  : (window.location.href = "/products"));
            });
        } else
          r.innerHTML = t
            .map(
              (n) => `
        <div class="border-b border-gray-200 pb-4 mb-4" data-overlay-item="${n.id}">
          <div class="flex gap-3">
            <!-- Image -->
            <div class="flex-shrink-0">
              <div class="w-16 h-16 bg-gray-200 rounded">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23e5e5e5' width='100' height='100'/%3E%3C/svg%3E" alt="${n.name}" class="w-full h-full object-cover rounded" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
              </div>
            </div>

            <!-- Infos -->
            <div class="flex-1">
              <p class="font-black text-sm mb-1">${n.name}</p>
              <p class="text-xs text-gray-600 mb-2">${(parseFloat(n.price) || 0).toFixed(2)} € × <span data-qty>${n.quantity}</span></p>
              
              <!-- Quantité -->
              <div class="flex items-center gap-2 mb-2">
                <button type="button" class="w-6 h-6 border border-gray-300 text-xs overlayDecreaseQty flex items-center justify-center hover:bg-gray-100" data-product-id="${n.id}">−</button>
                <span class="w-6 text-center text-xs font-medium" data-quantity>${n.quantity}</span>
                <button type="button" class="w-6 h-6 border border-gray-300 text-xs overlayIncreaseQty flex items-center justify-center hover:bg-gray-100" data-product-id="${n.id}">+</button>
              </div>

              <!-- Remove -->
              <button type="button" class="text-xs text-red-600 uppercase tracking-widest font-medium removeOverlayItem hover:underline" data-product-id="${n.id}">
                Supprimer
              </button>
            </div>

            <!-- Subtotal -->
            <div class="text-right flex-shrink-0">
              <p class="text-xs font-black" data-item-total>${(parseFloat(n.price) * n.quantity).toFixed(2)} €</p>
            </div>
          </div>
        </div>
      `
            )
            .join("");
        (this.updateTotal(e), this.attachItemEvents(e));
      }
    },
    attachItemEvents(e) {
      const t = e.querySelector("[data-overlay-items]");
      if (!t) return;
      const r = this,
        n = u.getBasket();
      (t.querySelectorAll(".overlayIncreaseQty").forEach((s) => {
        s.addEventListener("click", (l) => {
          l.preventDefault();
          const p = parseInt(s.dataset.productId),
            c = n.find((d) => d.id === p);
          if (c) {
            ((c.quantity = Math.max(1, parseInt(c.quantity) || 1) + 1),
              u.saveBasket(n));
            const d = e.querySelector(`[data-overlay-item="${p}"]`);
            if (d) {
              ((d.querySelector("[data-quantity]").textContent = c.quantity),
                (d.querySelector("[data-qty]").textContent = c.quantity));
              const h = parseFloat(c.price);
              d.querySelector("[data-item-total]").textContent =
                (h * c.quantity).toFixed(2) + " €";
            }
            (r.updateTotal(e), r.updateBadge());
          }
        });
      }),
        t.querySelectorAll(".overlayDecreaseQty").forEach((s) => {
          s.addEventListener("click", (l) => {
            l.preventDefault();
            const p = parseInt(s.dataset.productId),
              c = n.find((d) => d.id === p);
            if (c) {
              const d = Math.max(1, parseInt(c.quantity) || 1) - 1;
              if (d > 0) {
                ((c.quantity = d), u.saveBasket(n));
                const h = e.querySelector(`[data-overlay-item="${p}"]`);
                if (h) {
                  ((h.querySelector("[data-quantity]").textContent =
                    c.quantity),
                    (h.querySelector("[data-qty]").textContent = c.quantity));
                  const L = parseFloat(c.price);
                  h.querySelector("[data-item-total]").textContent =
                    (L * c.quantity).toFixed(2) + " €";
                }
                (r.updateTotal(e), r.updateBadge());
              } else (u.removeItem(p), r.render(e), r.updateBadge());
            }
          });
        }),
        t.querySelectorAll(".removeOverlayItem").forEach((s) => {
          s.addEventListener("click", (l) => {
            l.preventDefault();
            const p = parseInt(s.dataset.productId);
            (u.removeItem(p), r.render(e), r.updateBadge());
          });
        }));
    },
    updateTotal(e) {
      const t = e.querySelector("#overlaySubtotal"),
        r = e.querySelector("#overlayTotal"),
        a = u.getTotal().toFixed(2).replace(".", ",") + " €";
      (t && (t.textContent = a), r && (r.textContent = a));
    },
    updateBadge() {
      const e = document.querySelector("[data-basket-count]");
      if (e) {
        const t = u.getCount();
        ((e.textContent = t), (e.style.display = t > 0 ? "flex" : "none"));
      }
    },
    attachEvents(e) {
      const t = e.querySelector("#overlayCheckoutBtn"),
        r = e.querySelector("#overlayViewFullBtn");
      (t && t.addEventListener("click", () => this.handleCheckout(e)),
        r &&
          r.addEventListener("click", () => {
            (window.router
              ? window.router.navigate("/basket")
              : (window.location.href = "/basket"),
              this.hide());
          }));
    },
    handleCheckout: async function (e) {
      const t = u.getBasket();
      if (t.length === 0) {
        m.warning("Le panier est vide");
        return;
      }
      const r = f.getCurrentUser();
      if (!r) {
        (m.error("Vous devez être connecté pour commander"),
          window.router
            ? window.router.navigate("/login")
            : (window.location.href = "/login"),
          this.hide());
        return;
      }
      const n = document.querySelector("#overlayCheckoutBtn"),
        a = n ? n.textContent : "Passer la commande";
      n && ((n.disabled = !0), (n.textContent = "Traitement..."));
      try {
        const o = await w.createOrderFromBasket(r.id, t);
        o && o.success
          ? (console.log("Commande créée avec succès:", o.order),
            u.clearBasket(),
            this.updateBadge(),
            m.success("Commande créée avec succès!"),
            window.router
              ? window.router.navigate("/profile")
              : (window.location.href = "/profile"),
            this.hide())
          : m.error("Erreur: " + (o?.error || "Erreur inconnue"));
      } catch (o) {
        (console.error("Erreur checkout:", o),
          m.error("Une erreur s'est produite"));
      } finally {
        n && ((n.disabled = !1), (n.textContent = a));
      }
    },
    show() {
      let e = document.getElementById("basketOverlay");
      (e ||
        ((e = g(this.html()).querySelector("#basketOverlay")),
        document.body.appendChild(e)),
        e.classList.remove("hidden"),
        this.render(e));
    },
    hide() {
      const e = document.getElementById("basketOverlay");
      e && e.classList.add("hidden");
    },
    toggle() {
      const e = document.getElementById("basketOverlay");
      e && e.classList.contains("hidden") ? this.show() : this.hide();
    },
  },
  Y = `<nav class="flex w-full h-[120px] justify-between items-center bg-white relative">\r
    <!-- Left section - Navigation links -->\r
    <div class="hidden lg:flex-1 lg:flex lg:justify-start lg:pl-[37px]">\r
        <ul class="flex space-x-8 text-sm uppercase tracking-wider text-black" >\r
            <li><a href="/products" data-id="1" data-category data-link class="hover:text-gray-600 transition-colors">TOUT</a></li>\r
            <li><a href="/category/1/accessoires" data-id="2" data-category data-link class="hover:text-gray-600 transition-colors">ACCESSOIRES</a></li>\r
            <li><a href="/category/2/bas" data-id="3" data-category data-link class="hover:text-gray-600 transition-colors">BAS</a></li>\r
            <li><a href="/category/3/haut" data-id="4" data-category data-link class="hover:text-gray-600 transition-colors">HAUT</a></li>\r
        </ul>\r
    </div>\r
\r
    <!-- Center - Logo -->\r
     <a href="/">\r
    <div class="absolute left-1/2 transform -translate-x-1/2 p-1">\r
        \r
            <img src="../Design.svg" alt="EVISU" class="w-[227px] h-[46px]">\r
        \r
    </div></a>\r
\r
    <!-- Right section - User Profile & Basket -->\r
    <div class="flex-1 flex justify-end pr-[37px] gap-4 relative items-center">\r
        <!-- Bouton du panier -->\r
        <button id="basketBtn" class="hover:text-gray-600 transition-colors focus:outline-none relative">\r
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">\r
  <path d="M5 4.5C5 4.5 5 1.5 8 1.5C11 1.5 11 4.5 11 4.5M2.5 4.5V14.5H13.5V4.5H2.5Z" stroke="black" stroke-linecap="round" stroke-linejoin="round"/>\r
</svg>\r
            <span id="basketCount" data-basket-count class="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">0</span>\r
        </button>\r
\r
        <!-- État authentifié : Bouton avec dropdown -->\r
        <div id="authState" class="hidden">\r
            <button id="profileBtn" class="hover:text-gray-600 transition-colors focus:outline-none">\r
                <div class="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center">\r
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6">\r
                        <circle cx="12" cy="7" r="4" stroke="black" stroke-width="2" fill="none"/>\r
                        <path d="M5 19v-2a4 4 0 014-4h6a4 4 0 014 4v2" stroke="black" stroke-width="2" fill="none"/>\r
                    </svg>\r
                </div>\r
            </button>\r
\r
            <!-- Dropdown Menu -->\r
            <div id="profileDropdown" class="absolute top-full right-0 mt-2 w-48 bg-white border border-black rounded shadow-lg hidden z-50">\r
                <a href="/profile" data-link class="block px-4 py-2 text-sm text-black hover:bg-gray-100 transition-colors border-b border-gray-200">\r
                    MON PROFIL\r
                </a>\r
                <button id="logoutDropdownBtn" class="w-full text-left px-4 py-2 text-sm text-black hover:bg-gray-100 transition-colors">\r
                    DÉCONNEXION\r
                </button>\r
            </div>\r
        </div>\r
\r
        <!-- État non-authentifié : Lien vers login -->\r
        <a id="loginLink" href="/login" data-link class="hidden hover:text-gray-600 transition-colors">\r
            <div class="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center">\r
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6">\r
                    <circle cx="12" cy="7" r="4" stroke="black" stroke-width="2" fill="none"/>\r
                    <path d="M5 19v-2a4 4 0 014-4h6a4 4 0 014 4v2" stroke="black" stroke-width="2" fill="none"/>\r
                </svg>\r
            </div>\r
        </a>\r
    </div>\r
\r
    <!-- Menu mobile -->\r
    <button id="menuBtn" class="lg:hidden absolute left-4 flex flex-col justify-center items-center w-8 h-8 space-y-1.5 z-20">\r
        <span class="w-6 h-0.5 bg-black transition-all duration-300"></span>\r
        <span class="w-6 h-0.5 bg-black transition-all duration-300"></span>\r
        <span class="w-6 h-0.5 bg-black transition-all duration-300"></span>\r
    </button>\r
\r
    <!-- Mobile menu -->\r
    <div id="menuItems" class="lg:hidden fixed inset-0 bg-white transform translate-x-[-100%] transition-transform duration-300 z-10">\r
        <ul class="flex flex-col items-center justify-center h-full space-y-8 text-black text-sm uppercase tracking-wider">\r
            <li><a href="/products" data-id="1" data-category data-link class="hover:text-gray-600 transition-colors">TOUT</a></li>\r
            <li><a href="/category/1/accessoires" data-id="2" data-category data-link class="hover:text-gray-600 transition-colors">ACCESSOIRES</a></li>\r
            <li><a href="/category/2/bas" data-id="3" data-category data-link class="hover:text-gray-600 transition-colors">BAS</a></li>\r
            <li><a href="/category/3/haut" data-id="4" data-category data-link class="hover:text-gray-600 transition-colors">HAUT</a></li>\r
        </ul>\r
    </div>\r
</nav>\r
<script>\r
    \r
<\/script>\r
\r
\r
`;
let ne = {
    html: function () {
      return Y;
    },
    dom: function () {
      const e = g(Y),
        t = e.querySelector("#menuBtn");
      t && t.addEventListener("click", V.handleMenuToggle);
      const r = sessionStorage.getItem("isAuthenticated") === "true",
        n = e.querySelector("#authState"),
        a = e.querySelector("#loginLink");
      r && n && a
        ? (n.classList.remove("hidden"), a.classList.add("hidden"))
        : !r &&
          n &&
          a &&
          (n.classList.add("hidden"), a.classList.remove("hidden"));
      const o = e.querySelector("#profileBtn"),
        i = e.querySelector("#profileDropdown"),
        s = e.querySelector("#logoutDropdownBtn");
      (o &&
        r &&
        o.addEventListener("click", (p) => {
          (p.stopPropagation(), i.classList.toggle("hidden"));
        }),
        s &&
          s.addEventListener("click", async (p) => {
            (p.preventDefault(), p.stopPropagation(), await V.handleLogout());
          }));
      const l = e.querySelector("#basketBtn");
      return (
        l &&
          l.addEventListener("click", () => {
            J.show();
          }),
        e
      );
    },
  },
  V = {};
V.handleMenuToggle = function (e) {
  console.log("Menu button clicked");
  let t = document.getElementById("menuItems");
  const n = document.getElementById("menuBtn").getElementsByTagName("span");
  (t.classList.toggle("translate-x-[-100%]"),
    t.classList.toggle("translate-x-0"),
    t.classList.contains("translate-x-0")
      ? ((n[0].style.transform = "rotate(45deg) translate(0.31rem, 0.31rem)"),
        (n[1].style.opacity = "0"),
        (n[2].style.transform = "rotate(-45deg) translate(0.31rem, -0.31rem)"))
      : ((n[0].style.transform = "none"),
        (n[1].style.opacity = "1"),
        (n[2].style.transform = "none")));
};
V.handleLogout = async function () {
  console.log("Logout handler called");
  try {
    await f.logout();
  } catch (e) {
    console.error("Erreur lors de la déconnexion serveur:", e);
  }
  (sessionStorage.removeItem("user"),
    sessionStorage.setItem("isAuthenticated", "false"),
    window.router &&
      typeof window.router.setAuth == "function" &&
      window.router.setAuth(!1),
    (window.location.href = "/login"));
};
let we = ne.html(),
  ae = {
    html: function () {
      let e = _.replace("{{nav}}", we);
      return (console.log(e), e);
    },
    dom: function () {
      let e = g(_);
      return (e.querySelector("template#nav").replaceWith(ne.dom()), e);
    },
  },
  k = { products: [] },
  E = {};
k.getProductAmount = async function (e) {
  k.products = await x.fetchProductsAmount(e);
};
E.renderAmount = function (e) {
  let t = document.querySelector("#counter");
  t && (t.textContent = `${e.length} PRODUITS`);
};
k.productsByCategory = async function (e) {
  return (
    e === 1
      ? (k.products = await x.fetchAll())
      : (k.products = await x.fetchByCategory(e)),
    k.products
  );
};
let v = {};
v.handler_addToBasket = function (e) {
  if (e.target.dataset.addToBasket !== void 0) {
    let t = parseInt(e.target.dataset.addToBasket),
      r = k.products.find((n) => n.id === t);
    r &&
      (u.addItem(
        {
          id: r.id,
          name: r.name,
          price: parseFloat(r.price) || 0,
          image: r.image || "",
          collection: r.collection || "Collection",
          statut: r.statut || r.status || "Produit",
        },
        1
      ),
      m.success(`${r.name} ajouté au panier !`));
  }
};
v.sortProductsByPrice = function (e, t) {
  if (!e || e.length === 0) return e;
  const r = [...e];
  return (
    t === "asc"
      ? r.sort((n, a) => parseFloat(n.price) - parseFloat(a.price))
      : t === "desc" &&
        r.sort((n, a) => parseFloat(a.price) - parseFloat(n.price)),
    r
  );
};
v.handler_sortByPrice = function (e) {
  const t = e.target.value,
    r = v.sortProductsByPrice(k.products, t),
    n = document.querySelector("[data-products-container]");
  if (n) {
    const a = H.dom(r),
      o =
        n.querySelector('slot[name="products"]') ||
        n.querySelector("[data-products-slot]");
    if (o) o.replaceWith(a);
    else {
      const i = n.lastElementChild;
      i && i.replaceWith(a);
    }
    (E.renderAmount(r), E.attachEvents(n));
  }
};
v.handler_clickOnProduct = function (e) {
  if (e.target.dataset.buy !== void 0) {
    let t = e.target.dataset.buy;
    m.info(`Produit ${t} - Excellent choix !`);
  }
};
v.init = async function () {
  return ((k.products = await x.fetchAll()), E.init(k.products));
};
E.init = function (e) {
  let t = E.createPageFragment(e);
  return (E.attachEvents(t), E.renderAmount(e), t);
};
E.createPageFragment = function (e) {
  let t = g(ye);
  const r = t.querySelector(".font-sans");
  r && r.setAttribute("data-products-container", "");
  let n = H.dom(e);
  return (t.querySelector('slot[name="products"]').replaceWith(n), t);
};
E.attachEvents = function (e) {
  let t = e.firstElementChild || e;
  (t.addEventListener("click", (a) => {
    a.target.dataset.addToBasket !== void 0 && v.handler_addToBasket(a);
  }),
    t.addEventListener("click", v.handler_clickOnProduct),
    t.addEventListener("click", v.handler_clickOnCategory));
  const r = t.querySelector("#sortByPrice");
  return (
    r && r.addEventListener("change", v.handler_sortByPrice),
    u.subscribe(() => {
      J.updateBadge();
    }),
    ae.dom().addEventListener("click", v.handler_clickOnCategory),
    e
  );
};
function ke(e) {
  return (console.log("ProductsPage", e), v.init(e));
}
let U = {},
  N = M.productGallery;
U.fetch = function (e) {
  let t = N.find((r) => r.id === e);
  return t ? [t] : N.slice(0, 1);
};
U.fetchAll = function () {
  return N;
};
U.fetchGall = function (e) {
  return N.filter((t) => t.idProd === e);
};
const Ee = `<div class="flex flex-col gap-12 items-start w-full  lg:max-w-[1227px] mx-auto p-4 lg:p-0  lg:pt-[88px]">\r
    <!-- Bouton Retour -->\r
    <a href="/" data-link class="flex items-center gap-3 group">\r
        <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 rotate-90 group-hover:-translate-y-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">\r
            <path d="M12 19V5M5 12l7-7 7 7"/>\r
        </svg>\r
        <span class="font-light text-sm tracking-wider hover:font-black">RETURN TO THE HOME PAGE</span>\r
    </a>\r
\r
    <!-- Container principal -->\r
    <div class="flex flex-col items-center gap-9 lg:gap-[38px]  w-full">\r
        <!-- Container image principale et miniatures -->\r
        <div class="flex flex-col lg:flex-row gap-9 w-full lg:w-auto">\r
            <!-- Container image + info mobile -->\r
            <div class="flex gap-2.5 w-full lg:w-auto">\r
                <!-- Image principale -->\r
                <div class="overflow-hidden w-auto aspect-square lg:w-auto h-[523px] lg:h-[523px] bg-gray-200">\r
                    <img class="object-cover w-full h-full" id="mainImage" src="../productsImage/{{image}}.jpg" alt="{{name}}">\r
                </div>\r
\r
                <!-- Informations produit (mobile) -->\r
                <div class="w-1/2 lg:w-2/5border s border-black p-2 flex flex-col gap-2.5 h-[406px]">\r
                    <h1 class="font-light text-sm tracking-[0.84px] text-black">{{name}}</h1>\r
                    <p class="font-bold text-base tracking-[-0.8px] leading-[15px]">€ {{price}}</p>\r
                    <div class="h-[308px] overflow-y-auto scrollbar-hide">\r
                        <p class="font-medium text-base tracking-[1.12px] leading-4 h-full">{{description}}</p>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <!-- Conteneur des miniatures avec navigation -->\r
            <div class=" relative w-full h-[86px] lg:h-[523px] lg:w-auto">\r
                <div class="flex flex-row lg:flex-col gap-4 w-full h-full overflow-x-hidden lg:overflow-x-hidden lg:overflow-y-auto scrollbar-hide lg:scrollbar-hide" id="migniatureContainer">\r
                    <!-- Les miniatures seront injectées ici -->\r
                </div>\r
                <!-- Boutons de navigation -->\r
                <div class="flex justify-between lg:flex-col absolute inset-0 pointer-events-none">\r
                    <button class="pointer-events-auto w-[21px] lg:w-full h-full lg:h-[21px] bg-[#777777] flex items-center justify-center" id="prevButton">\r
                        <svg class="w-4 h-4 -rotate-90 lg:rotate-0" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">\r
                            <path d="M12 19V5M5 12l7-7 7 7"/>\r
                        </svg>\r
                    </button>\r
                    <button class="pointer-events-auto w-[21px] lg:w-full h-full lg:h-[21px] bg-[#777777] flex items-center justify-center" id="nextButton">\r
                        <svg class="w-4 h-4 rotate-90 lg:rotate-180" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">\r
                            <path d="M12 19V5M5 12l7-7 7 7"/>\r
                        </svg>\r
                    </button>\r
                </div>\r
            </div>\r
        </div>\r
\r
            <div class="flex items-center gap-4 mt-4 w-full max-w-md">\r
                <!-- Sélection de quantité -->\r
                <div class="flex items-center ">\r
                    <button type="button" class="gap-2 border border-black w-10 h-10 flex items-center justify-center hover:bg-gray-100" id="decreaseQtyBtn">−</button>\r
                    <input type="number"  id="quantityInput" value="1" min="1" max="999" class="w-12 text-center items-center outline-none " />\r
                    <button type="button" class="gap-2 border border-black w-10 h-10 flex items-center justify-center hover:bg-gray-100" id="increaseQtyBtn">+</button>\r
                </div>\r
                \r
                <!-- Bouton ajouter au panier -->\r
                <button class="flex-1 bg-black text-white py-3 px-8 uppercase tracking-widest font-black text-sm hover:bg-gray-800 transition-colors" data-buy="{{id}}">\r
                    AJOUTER\r
                </button>\r
            </div>\r
        </div>\r
    </div>\r
</div>\r
`;
let oe = {
  html: function (e) {
    return R(Ee, e);
  },
  dom: function (e) {
    return g(oe.html(e));
  },
};
const Ce = `<div class="flex overflow-clip aspect-square w-[86px] lg:w-full h-[86px] lg:h-auto">\r
<img class="object-cover" data-id="{{id}}" class="aspect-square bg-gray-200 w-full cursor-pointer hover:opacity-80 transition-opacity" src="../productsImage/{{path}}/{{image}}.webp" alt="{{image}}"></div>`;
let W = {
  html: function (e) {
    return R(Ce, e);
  },
  dom: function (e) {
    return g(W.html(e));
  },
};
const Se = `<div>\r
<!-- <h1 style="font-size: 2rem; font-weight: bold; margin-bottom: 2rem; color: #111; text-align: center;">Allez, click click ! On achète !</h1> -->\r
   <slot name="detail"></slot>\r
</div>\r
`;
let y = { products: [], Gall: [] };
y.getProductById = function (e) {
  return y.products.find((t) => t.id == e);
};
y.getProdGall = async function (e) {
  y.Gall = await U.fetchGall(e);
};
y.filterGallById = function (e) {
  const t = parseInt(e, 10),
    r = y.Gall.filter((n) => n.id == t);
  return r.length > 0 ? r[0] : null;
};
let T = {};
T.handler_clickOnProduct = function (e) {
  if (e.target.dataset.buy !== void 0) {
    let t = parseInt(e.target.dataset.buy),
      r = y.getProductById(t);
    if (r) {
      const n = document.querySelector("#quantityInput");
      let a = 1;
      (n && (a = Math.max(1, parseInt(n.value) || 1)),
        u.addItem(
          {
            id: r.id,
            name: r.name,
            price: parseFloat(r.price) || 0,
            image: r.image || "",
            collection: r.collection || "Collection",
            statut: r.statut || r.status || "Produit",
          },
          a
        ),
        J.updateBadge(),
        n && (n.value = 1),
        m.success(`${a}x ${r.name} ajouté au panier!`));
    }
  }
};
T.init = async function (e) {
  const t = e.id;
  ((y.products = await x.fetchAll()), (y.Gall = await U.fetchGall(t)));
  let r = y.getProductById(t),
    n = "";
  for (let a of y.Gall) n += W.html(a);
  return C.init(r, g(n));
};
T.handler_clickOnGallery = function (e) {
  const t = e.target.closest("[data-id]");
  if (!t) {
    console.log("No element with data-id found");
    return;
  }
  const r = t.dataset.id;
  console.log("Clicked image ID:", r);
  const n = y.filterGallById(r);
  if ((console.log("Gallery item found:", n), !n)) {
    console.error("No gallery item found for ID:", r);
    return;
  }
  const a = document.querySelector("#mainImage");
  if (!a) {
    console.error("Main image element not found");
    return;
  }
  try {
    ((a.src = `../productsImage/${n.path}/${n.image}.webp`),
      console.log("Updated main image src:", a.src));
  } catch (o) {
    console.error("Error updating image:", o);
  }
};
let C = {};
C.init = function (e, t) {
  let r = C.createPageFragment(e),
    n = r.querySelector("#migniatureContainer");
  return (
    r.querySelector("#migniatureContainerMobile"),
    n.appendChild(t),
    C.initMobileNavigation(r),
    C.attachEvents(r),
    r
  );
};
C.initMobileNavigation = function (e) {
  const t = e.querySelector("#migniatureContainer"),
    r = e.querySelector("#prevButton"),
    n = e.querySelector("#nextButton");
  if (!t || !r || !n) return;
  const a = () => window.innerWidth >= 1024,
    o = () => {
      const s = t.firstElementChild;
      return s
        ? a()
          ? s.offsetHeight + parseInt(getComputedStyle(s).marginBottom, 10)
          : s.offsetWidth + parseInt(getComputedStyle(s).marginRight, 10)
        : 0;
    };
  (r.addEventListener("click", () => {
    const s = o();
    s &&
      (a()
        ? t.scrollBy({ top: -s, behavior: "smooth" })
        : t.scrollBy({ left: -s, behavior: "smooth" }));
  }),
    n.addEventListener("click", () => {
      const s = o();
      s &&
        (a()
          ? t.scrollBy({ top: s, behavior: "smooth" })
          : t.scrollBy({ left: s, behavior: "smooth" }));
    }));
  const i = () => {
    if (a()) {
      const s = t.scrollTop <= 0,
        l = t.scrollTop + t.clientHeight >= t.scrollHeight;
      ((r.style.opacity = s ? "0.5" : "1"),
        (n.style.opacity = l ? "0.5" : "1"));
    } else {
      const s = t.scrollLeft <= 0,
        l = t.scrollLeft + t.clientWidth >= t.scrollWidth;
      ((r.style.opacity = s ? "0.5" : "1"),
        (n.style.opacity = l ? "0.5" : "1"));
    }
  };
  (t.addEventListener("scroll", i),
    window.addEventListener("resize", () => {
      ((t.scrollTop = 0), (t.scrollLeft = 0), i());
    }),
    i());
};
C.createPageFragment = function (e) {
  let t = g(Se),
    r = oe.dom(e);
  return (t.querySelector('slot[name="detail"]').replaceWith(r), t);
};
C.attachEvents = function (e) {
  e.querySelector("[data-buy]").addEventListener(
    "click",
    T.handler_clickOnProduct
  );
  const r = e.querySelector("#quantityInput"),
    n = e.querySelector("#increaseQtyBtn"),
    a = e.querySelector("#decreaseQtyBtn");
  return (
    n &&
      n.addEventListener("click", (i) => {
        if ((i.preventDefault(), r)) {
          let s = parseInt(r.value) || 1;
          r.value = s + 1;
        }
      }),
    a &&
      a.addEventListener("click", (i) => {
        if ((i.preventDefault(), r)) {
          let s = parseInt(r.value) || 1;
          s > 1 && (r.value = s - 1);
        }
      }),
    r &&
      r.addEventListener("change", (i) => {
        let s = parseInt(i.target.value);
        isNaN(s) || s < 1
          ? (i.target.value = 1)
          : s > 999 && (i.target.value = 999);
      }),
    e
      .querySelector("#migniatureContainer")
      .addEventListener("click", T.handler_clickOnGallery),
    e
  );
};
C.renderMignature = function (e) {
  return W.html(e);
};
function Ie(e) {
  return (console.log("ProductDetailPage", e), T.init(e));
}
const Le = `<section class="flex flex-row items-center justify-between px-6 py-3 border-b border-gray-200">\r
          <label class="flex flex-row items-center gap-2">\r
            <span class="text-sm text-gray-600">FILTER</span>\r
            <select class="flex items-center gap-1 text-sm text-gray-900 bg-transparent border-none cursor-pointer">\r
              <option></option>\r
            </select>\r
          </label>\r
          <section class="flex flex-row items-center space-x-6">\r
            <p id="counter" class="text-sm text-gray-600"></p>\r
            <div class="border-l border-gray-600 h-[4rem]"></div>\r
            <label class="flex items-center gap-2">\r
              <span class="text-sm text-gray-600">SORT BY</span>\r
              <select class="flex items-center gap-1 text-sm text-gray-900 bg-transparent border-none cursor-pointer">\r
                <option>SORT BY</option>\r
              </select>\r
            </label>\r
          </section>\r
        \r
      </section>\r
<div class="font-sans grid place-items-center py-10 px-5">\r
  <h1 style="font-size: 2rem; font-weight: bold; margin-bottom: 2rem; color: #111;">Tous nos produits !</h1>\r
  <slot name="products"></slot>\r
  \r
</div>\r
`;
let $ = { products: [] };
$.products = async function () {
  await x.fetchAll();
};
let z = {};
z.handler_clickOnProduct = function (e) {
  if (e.target.dataset.buy !== void 0) {
    let t = e.target.dataset.buy;
    m.info(`Produit ${t} - Excellent choix !`);
  }
};
z.init = async function (e) {
  $.products = await x.fetchAll();
  let t = [];
  if (e.id !== "0") {
    for (let r = 1; r < $.products.length; r++) {
      let n = $.products[r];
      n.category.toString() == e.id && t.push(n);
    }
    return S.init(t);
  }
};
let S = {};
S.renderAmount = function (e, t) {
  const r = e.querySelector("#counter");
  r && (r.textContent = `${t.length} ITEMS`);
};
S.init = function (e) {
  let t = S.createPageFragment(e);
  return (S.attachEvents(t), S.renderAmount(t, e), t);
};
S.createPageFragment = function (e) {
  let t = g(Le),
    r = H.dom(e);
  return (t.querySelector('slot[name="products"]').replaceWith(r), t);
};
S.attachEvents = function (e) {
  return (
    e.firstElementChild.addEventListener("click", z.handler_clickOnProduct),
    e
  );
};
function qe(e) {
  return (console.log("ProductsCategoryPage", e), z.init(e));
}
const Pe = `<div style="min-height: 100vh; display: flex; flex-direction: column;">\r
    <slot name="header"></slot>\r
    <main style="flex: 1; ">\r
        <slot></slot>\r
    </main>\r
    <slot name="footer"></slot>\r
    <slot name="basket"></slot>\r
</div>\r
    `,
  X = `<footer class="bg-black text-white border-t border-white">\r
    <div class="max-w-7xl mx-auto px-6 py-16">\r
        <!-- Contenu Principal -->\r
        <div class="grid grid-cols-4 gap-8 mb-12">\r
            <!-- Colonne 1 - Brand -->\r
            <div>\r
                <h3 class="text-xs uppercase tracking-widest font-bold mb-4">EVISU</h3>\r
                <p class="text-xs font-light text-gray-300 leading-relaxed">\r
                    Le streetwear japonais réinventé avec une touche contemporaine. Découvrez nos collections uniques alliant tradition et modernité.\r
                </p>\r
            </div>\r
\r
            <!-- Colonne 2 - Navigation -->\r
            <div>\r
                <h3 class="text-xs uppercase tracking-widest font-bold mb-4">NAVIGATION</h3>\r
                <nav class="space-y-3">\r
                    <a href="/" data-link class="block text-xs font-light hover:text-gray-300 transition-colors">Accueil</a>\r
                    <a href="/products" data-link class="block text-xs font-light hover:text-gray-300 transition-colors">Produits</a>\r
                    <a href="/about" data-link class="block text-xs font-light hover:text-gray-300 transition-colors">À propos</a>\r
                    <a href="/profile" data-link class="block text-xs font-light hover:text-gray-300 transition-colors">Mon compte</a>\r
                </nav>\r
            </div>\r
\r
            <!-- Colonne 3 - Support -->\r
            <!-- <div>\r
                <h3 class="text-xs uppercase tracking-widest font-bold mb-4">SUPPORT</h3>\r
                <nav class="space-y-3">\r
                    <a href="#" class="block text-xs font-light hover:text-gray-300 transition-colors">Contact</a>\r
                    <a href="#" class="block text-xs font-light hover:text-gray-300 transition-colors">FAQ</a>\r
                    <a href="#" class="block text-xs font-light hover:text-gray-300 transition-colors">Conditions</a>\r
                    <a href="#" class="block text-xs font-light hover:text-gray-300 transition-colors">Mentions légales</a>\r
                </nav>\r
            </div> -->\r
\r
            <!-- Colonne 4 - Réseaux -->\r
            <div>\r
                <h3 class="text-xs uppercase tracking-widest font-bold mb-4">SUIVEZ-NOUS</h3>\r
                <nav class="space-y-3">\r
                    <a href="http://instagram.com/evisu1991" class="block text-xs font-light hover:text-gray-300 transition-colors">Instagram</a>\r
                    <a href="https://www.weibo.com/hyevisu" class="block text-xs font-light hover:text-gray-300 transition-colors">Weibo</a>\r
                    <a href="https://www.facebook.com/evisu" class="block text-xs font-light hover:text-gray-300 transition-colors">Facebook</a>\r
                    <a href="https://www.youtube.com/channel/UCQuvOqW0zekht5yDAPKduGA" class="block text-xs font-light hover:text-gray-300 transition-colors">Youtube</a>\r
                </nav>\r
            </div>\r
        </div>\r
\r
        <!-- Séparateur -->\r
        <div class="border-t border-gray-700 py-8"></div>\r
\r
        <!-- Footer Bas -->\r
        <div class="flex justify-between items-center">\r
            <svg width="228" height="46" viewBox="0 0 228 46" fill="currentColor" xmlns="http://www.w3.org/2000/svg">\r
<path fill-rule="evenodd" clip-rule="evenodd" d="M123.719 2.35456V43.6467C123.719 44.9404 122.635 46 121.307 46H112.823C111.493 46 110.414 44.9283 110.414 43.643V2.35456C110.414 1.05348 111.493 0 112.823 0H121.307C122.635 0 123.719 1.05348 123.719 2.35456ZM58.6863 45.9587H29.9154C28.1494 45.9587 25.9571 44.7159 25.0364 43.1952L0.893543 2.78299C-0.0135427 1.27073 0.703232 0.0169949 2.47044 0.0169949H31.2402C33.0135 0.0169949 35.191 1.27073 36.0882 2.79269L39.6647 8.84778C40.5582 10.3697 39.8229 11.6138 38.0692 11.6138H25.5196C23.7487 11.6138 22.9738 12.7401 23.8104 14.1285C24.6347 15.5304 26.3624 16.0899 28.1444 16.0899H40.6274C42.3909 16.0899 44.5758 17.3278 45.4693 18.8352L49.4795 25.5154C50.3767 27.0313 49.6636 28.2571 47.8853 28.2571H35.4456C33.6735 28.2571 32.9567 29.4963 33.8675 31.0037L33.9268 31.1093C34.824 32.5972 37.004 33.8473 38.7761 33.8473H51.6273C53.4044 33.8473 55.5696 35.0829 56.4507 36.6073L60.3188 43.1757C61.1876 44.705 60.477 45.9587 58.6863 45.9587ZM136.134 25.9769V2.35492C136.134 1.05263 137.214 0.000359726 138.54 0.000359726H147.028H171.768C173.092 0.000359726 174.167 1.05263 174.167 2.36099V6.95358C174.167 8.26194 173.092 9.30815 171.768 9.30815L152.407 9.27052C150.806 9.27052 149.522 10.5364 149.522 12.113V13.4966C149.522 15.0683 150.806 16.3342 152.407 16.3342L168.636 16.3136C169.973 16.3136 171.042 17.3852 171.042 18.6814V43.647C171.042 44.9396 169.973 45.9992 168.636 45.9992H136.674C135.377 45.9992 134.283 44.9445 134.283 43.647V36.3443C134.283 35.0565 135.377 33.9946 136.674 33.9946H154.86C156.448 33.9946 157.755 32.7165 157.755 31.1509C157.755 29.5828 156.448 28.2975 154.86 28.2975L138.54 28.3327C137.214 28.3327 136.134 27.2732 136.134 25.9769ZM68.5359 2.35456L77.5993 23.5176C77.8613 23.8939 78.2975 24.1475 78.7906 24.1475C79.4011 24.1475 79.9103 23.7883 80.1352 23.287L87.1361 2.35456C87.6168 1.05348 89.0812 0 90.4097 0H102.166C103.487 0 104.168 1.05348 103.693 2.35456L88.2903 43.643C87.8083 44.9283 86.3291 46 85.0043 46H76.0014C74.6729 46 73.0577 44.9283 72.4324 43.643L51.976 2.35456C51.3272 1.05348 51.8734 0 53.1945 0H64.973C66.2879 0 67.8957 1.05348 68.5359 2.35456ZM203.35 28.3942L212.977 2.35456C213.446 1.05348 214.92 0 216.224 0H225.812C227.136 0 227.823 1.05348 227.351 2.35456L212.152 43.6467C211.674 44.9404 210.207 46 208.886 46H177.815C176.485 46 175.69 44.9404 176.044 43.6467L187.298 2.35456C187.664 1.05348 189.021 0 190.34 0H198.831C200.152 0 200.947 1.05348 200.596 2.35456C200.596 2.35456 193.769 27.9998 193.674 28.3942C193.182 30.4247 194.832 32.7939 197.443 32.7939C200.934 32.7939 202.703 30.2002 203.35 28.3942Z" fill="#231F20"/>\r
</svg>\r
\r
            <p class="text-xs font-light text-gray-400">\r
                © 2025 - Evisu. Tous droits réservés.\r
            </p>\r
            <p class="text-xs font-light text-gray-400">\r
                MMI - SAE 3.01\r
            </p>\r
        </div>\r
    </div>\r
</footer>\r
`;
let Be = {
  html: function () {
    return X;
  },
  dom: function () {
    return g(X);
  },
};
function Ae() {
  let e = g(Pe),
    t = ae.dom(),
    r = Be.dom(),
    n = J.dom();
  return (
    e.querySelector('slot[name="header"]').replaceWith(t),
    e.querySelector('slot[name="footer"]').replaceWith(r),
    e.querySelector('slot[name="basket"]').replaceWith(n),
    e
  );
}
const Te = ` <section>\r
    <h1>404 - Page non trouvée</h1>\r
        <p>Cette page n'existe pas</p>\r
    <nav>\r
        <a href="/" data-link>Retour à l'accueil</a>\r
    </nav>\r
</section>`;
function Re() {
  return Te;
}
const Oe = `\r
        <!-- Formulaire principal -->\r
        <form class="p-4 lg:p-8">\r
            <!-- Champs du formulaire -->\r
            <div class="space-y-4">\r
                <div class="flex flex-col lg:flex-row lg:items-center gap-2">\r
                    <label for="email" class="w-full lg:w-[82px] text-xs uppercase tracking-wide font-medium text-right">Email</label>\r
                    <input type="email" id="email" name="email" placeholder="mon.email@exemple.com" required \r
                           class="flex-1 p-2 border border-slate-300 focus:border-slate-500 outline-none text-sm">\r
                </div>\r
\r
                <div class="flex flex-col lg:flex-row lg:items-center gap-2">\r
                    <label for="password" class="w-full lg:w-[82px] text-xs uppercase tracking-wide font-medium text-right">Mot de passe</label>\r
                    <input type="password" id="password" name="password" placeholder="••••••••" required \r
                           class="flex-1 p-2 border border-slate-300 focus:border-slate-500 outline-none text-sm tracking-widest">\r
                </div>\r
            </div>\r
            \r
            <!-- Bouton de connexion -->\r
            <div class="mt-8 flex justify-center">\r
                <button type="submit" class="bg-slate-900 text-white px-4 py-2 uppercase text-xs tracking-wider font-bold hover:bg-slate-800 transition-colors">\r
                    Se connecter\r
                </button>\r
            </div>\r
\r
            <!-- Message d'erreur -->\r
            <div id="error-message" class="mt-4 text-red-500 text-center hidden"></div>\r
        </form>\r
\r
        <!-- Lien de redirection -->\r
        <p class="text-sm mb-6 text-center">\r
            <a href="/signup" class="hover:text-slate-600 underline" data-link>Vous n'avez pas de compte ? Inscrivez-vous</a>\r
        </p>\r
\r
       `;
let se = {
    html: function (e) {
      return R(Oe, e);
    },
    dom: function (e) {
      return g(se.html(e));
    },
  },
  B = {},
  G = {};
G.handler_submit = async function (e) {
  if ((console.log("Handler submit called"), !e.target.matches("form"))) {
    console.log("Target is not a form:", e.target);
    return;
  }
  (e.preventDefault(), e.stopPropagation());
  let t = new FormData(e.target);
  (t.append("action", "login"),
    t.append("email", e.target.querySelector('input[name="email"]').value),
    t.append(
      "password",
      e.target.querySelector('input[name="password"]').value
    ),
    console.log("Données du formulaire:", Object.fromEntries(t)));
  try {
    const r = await f.login(Object.fromEntries(t));
    console.log("Résultat de la connexion:", r);
    const n = document.querySelector("#error-message");
    r && r.success !== !1
      ? (console.log("Connexion réussie !"),
        sessionStorage.setItem("isAuthenticated", "true"),
        sessionStorage.setItem("user", JSON.stringify(r)),
        window.router &&
          typeof window.router.setAuth == "function" &&
          window.router.setAuth(!0),
        n && n.classList.add("hidden"),
        (window.location.href = "/"))
      : r && r.success === !1
        ? (console.log("Connexion échouée:", r.error || "Erreur inconnue"),
          n &&
            ((n.textContent = r.error || "Erreur inconnue"),
            n.classList.remove("hidden")))
        : (console.log("Format de réponse inattendu:", r),
          n &&
            ((n.textContent = "Erreur lors de la connexion"),
            n.classList.remove("hidden")));
  } catch (r) {
    console.error("Erreur lors de la connexion:", r);
    const n = document.querySelector("#error-message");
    n &&
      ((n.textContent = "Erreur lors de la connexion"),
      n.classList.remove("hidden"));
  }
};
let Fe = sessionStorage.getItem("user");
console.log("UserInfo au chargement de la page :", Fe);
G.init = async function () {
  return B.init();
};
B.init = function () {
  let e = B.createPageFragment();
  return (B.attachEvents(e), e);
};
B.createPageFragment = function () {
  let e = se.dom();
  return (
    console.log("Fragment créé avec formulaire:", e.querySelector("form")),
    e
  );
};
B.attachEvents = function (e) {
  const t = e.querySelector("form");
  return (
    console.log("Form trouvé:", t),
    t
      ? (console.log("Ajout du listener submit"),
        t.addEventListener("submit", function (r) {
          return (console.log("Form submitted!"), G.handler_submit(r));
        }))
      : console.error("Formulaire non trouvé dans le fragment"),
    e
  );
};
function De() {
  return (console.log("LoginPage"), G.init());
}
const Me = `\r
        <!-- Formulaire principal -->\r
        <form class="p-4 lg:p-8">\r
            <!-- Champs du formulaire -->\r
            <div class="space-y-4">\r
                <div class="flex flex-col lg:flex-row lg:items-center gap-2">\r
                    <label for="name" class="w-full lg:w-[82px] text-xs uppercase tracking-wide font-medium text-right">Prénom</label>\r
                    <input type="text" id="name" name="name" placeholder="Mon prénom" required \r
                           class="flex-1 p-2 border border-slate-300 focus:border-slate-500 outline-none text-sm">\r
                </div>\r
\r
                <div class="flex flex-col lg:flex-row lg:items-center gap-2">\r
                    <label for="surname" class="w-full lg:w-[82px] text-xs uppercase tracking-wide font-medium text-right">Nom</label>\r
                    <input type="text" id="surname" name="surname" placeholder="Mon nom" required \r
                           class="flex-1 p-2 border border-slate-300 focus:border-slate-500 outline-none text-sm">\r
                </div>\r
\r
                <div class="flex flex-col lg:flex-row lg:items-center gap-2">\r
                    <label for="email" class="w-full lg:w-[82px] text-xs uppercase tracking-wide font-medium text-right">Email</label>\r
                    <input type="email" id="email" name="email" placeholder="mon.email@exemple.com" required \r
                           class="flex-1 p-2 border border-slate-300 focus:border-slate-500 outline-none text-sm">\r
                </div>\r
\r
                <div class="flex flex-col lg:flex-row lg:items-center gap-2">\r
                    <label for="password" class="w-full lg:w-[82px] text-xs uppercase tracking-wide font-medium text-right">Mot de passe</label>\r
                    <input type="password" id="password" name="password" placeholder="••••••••" required \r
                           class="flex-1 p-2 border border-slate-300 focus:border-slate-500 outline-none text-sm tracking-widest">\r
                </div>\r
            </div>\r
\r
            <!-- Bouton d'inscription -->\r
            <div class="mt-8 flex justify-center">\r
                <button type="submit" class="bg-slate-900 text-white px-4 py-2 uppercase text-xs tracking-wider font-bold hover:bg-slate-800 transition-colors">\r
                    S'inscrire\r
                </button>\r
            </div>\r
\r
            <!-- Message d'erreur -->\r
            <div id="error-message" class="mt-4 text-red-500 text-center hidden"></div>\r
        </form>\r
\r
        <!-- Lien de redirection -->\r
        <p class="text-sm mb-6 text-center">\r
            <a href="/login" class="hover:text-slate-600 underline" data-link>Vous avez déjà un compte ? Connectez-vous</a>\r
        </p>\r
\r
            `;
let ie = {
  html: function (e) {
    return R(Me, e);
  },
  dom: function (e) {
    return g(ie.html(e));
  },
};
const Ue = `<main class="flex justify-center items-center min-h-screen bg-gray-50 p-4">\r
    <div class="w-full max-w-[375px] lg:max-w-[480px] bg-white rounded-lg shadow-lg">\r
         <header class="text-center mb-8">\r
                <h1 class="text-lg font-medium text-slate-900 mb-2">Créer un compte</h1>\r
            </header>\r
\r
            <slot name="signup"></slot>\r
           </div>\r
</main>`;
let A = {},
  K = {};
K.handler_submit = async function (e) {
  if ((console.log("Handler submit called"), !e.target.matches("form"))) {
    console.log("Target is not a form:", e.target);
    return;
  }
  (e.preventDefault(), e.stopPropagation());
  let t = new FormData(e.target);
  (t.append("action", "register"),
    console.log("Données du formulaire:", Object.fromEntries(t)));
  try {
    const r = await f.create(t);
    (console.log("Résultat de l'inscription:", r),
      r && r.success
        ? (console.log("Inscription réussie - Redirection..."),
          m.success("Inscription réussie ! Redirection..."),
          (window.location.href = "/login"))
        : (console.log("Inscription échouée:", r?.error || "Erreur inconnue"),
          m.error(r?.error || "L'inscription a échoué. Veuillez réessayer.")));
  } catch (r) {
    (console.error("Erreur lors de l'inscription:", r),
      m.error(
        "Une erreur est survenue lors de l'inscription. Veuillez réessayer."
      ));
  }
};
K.init = async function () {
  return A.init();
};
A.init = function () {
  let e = A.createPageFragment();
  return (A.attachEvents(e), e);
};
A.createPageFragment = function () {
  let e = g(Ue),
    t = ie.dom();
  return (e.replaceChildren(t), e);
};
A.attachEvents = function (e) {
  const t = e.querySelector("form");
  return (
    console.log("Form trouvé:", t),
    t.addEventListener("submit", K.handler_submit),
    e
  );
};
function je() {
  return (console.log("SignupsPage"), K.init());
}
const $e = `\r
\r
\r
<div class="space-y-8">\r
    <!-- Section 1: Formulaire de modification du profil -->\r
    <div class="bg-white shadow w-full">\r
        <div class="p-10">\r
            <h2 class="text-lg font-medium text-[#0F172A] mb-2">Modifier mes Informations personnelles</h2>\r
            <div class="mb-6 p-4 bg-blue-50 border border-blue-200 rounded">\r
                <p class="text-xs text-gray-700 mb-2">\r
                    <span class="text-red-500 font-bold">*</span> Les champs marqués avec sont obligatoires\r
                </p>\r
                <p class="text-xs text-gray-600 italic">\r
                    <strong>Important :</strong> Pour mettre à jour vos informations, vous devez modifier au minimum deux champs dont le mot de passe actuel qui est obligatoire.\r
                </p>\r
            </div>\r
            \r
            <form method="post">\r
                <fieldset class="space-y-6">\r
                    <legend class="sr-only">Informations personnelles</legend>\r
                    \r
                    <!-- Champ Name -->\r
                    <div class="flex items-center">\r
                        <label for="name" class="w-[180px] text-xs uppercase tracking-[0.91px] text-right font-medium text-[#0F172A]">\r
                            Prénom \r
                        </label>\r
                        <div class="flex-1 ml-4">\r
                            <input type="text" \r
                                   id="name" \r
                                   name="name" \r
                                   value="{{name}}" \r
                                   class="w-full h-12 px-4 border border-[#E2E8F0] text-sm text-[#0F172A] focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"\r
                                   required>\r
                        </div>\r
                    </div>\r
\r
                    <!-- Champ Surname -->\r
                    <div class="flex items-center">\r
                        <label for="surname" class="w-[180px] text-xs uppercase tracking-[0.91px] text-right font-medium text-[#0F172A]">\r
                            Nom\r
                        </label>\r
                        <div class="flex-1 ml-4">\r
                            <input type="text" \r
                                   id="surname" \r
                                   name="surname" \r
                                   value="{{surname}}" \r
                                   class="w-full h-12 px-4 border border-[#E2E8F0] text-sm text-[#0F172A] focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"\r
                                   required>\r
                        </div>\r
                    </div>\r
\r
                    <!-- Champ Email -->\r
                    <div class="flex items-center">\r
                        <label for="email" class="w-[180px] text-xs uppercase tracking-[0.91px] text-right font-medium text-[#0F172A]">\r
                            Email \r
                        </label>\r
                        <div class="flex-1 ml-4">\r
                            <input type="email" \r
                                   id="email" \r
                                   name="email" \r
                                   value="{{email}}" \r
                                   class="w-full h-12 px-4 border border-[#E2E8F0] text-sm text-[#0F172A] focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"\r
                                   required>\r
                        </div>\r
                    </div>\r
\r
                    <!-- Champ Password (mot de passe actuel) -->\r
                    <div class="flex items-center">\r
                        <label for="password" class="w-[180px] text-xs uppercase tracking-[0.91px] text-right font-medium text-[#0F172A]">\r
                            Mot de passe actuel <span class="text-red-500">*</span>\r
                        </label>\r
                        <div class="flex-1 ml-4">\r
                            <input type="password" \r
                                   id="password" \r
                                   name="currentPassword" \r
                                   placeholder="••••••••" \r
                                   class="w-full h-12 px-4 border border-[#E2E8F0] text-sm text-[#0F172A] focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"\r
                                   required>\r
                        </div>\r
                    </div>\r
\r
                    <!-- Champ New Password -->\r
                    <div class="flex items-center">\r
                        <label for="newPassword" class="w-[180px] text-xs uppercase tracking-[0.91px] text-right font-medium text-[#0F172A]">\r
                            Nouveau mot de passe\r
                        </label>\r
                        <div class="flex-1 ml-4">\r
                            <input type="password" \r
                                   id="newPassword" \r
                                   name="newPassword" \r
                                   placeholder="••••••••" \r
                                   class="w-full h-12 px-4 border border-[#E2E8F0] text-sm text-[#0F172A] focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none">\r
                            <p class="text-xs text-gray-500 mt-1">Laissez vide si vous ne voulez pas changer</p>\r
                        </div>\r
                    </div>\r
                </fieldset>\r
\r
                <!-- Boutons d'action -->\r
                <div class="flex justify-end items-center gap-4 mt-8">\r
                    <button id="logoutBtnProfile" type="button" \r
                            class="h-12 px-8 text-xs uppercase tracking-[0.91px] font-bold border border-[#0F172A] text-[#0F172A] hover:bg-gray-50 transition-colors">\r
                        Se Déconnecter\r
                    </button>\r
                    <button id="updateButton" type="submit" \r
                            class="h-12 px-8 text-xs uppercase tracking-[0.91px] font-bold bg-[#0F172A] text-white hover:bg-gray-800 transition-colors">\r
                        Enregistrer les modifications\r
                    </button>\r
                </div>\r
            </form>\r
        </div>\r
    </div>\r
\r
    <!-- Section 2: Commandes récentes -->\r
    <div class="bg-white shadow w-full">\r
        <div class="p-10">\r
            <h2 class="text-lg font-medium text-[#0F172A] mb-6">Mes Commandes Récentes</h2>\r
            \r
            <div id="ordersContainer" data-orders-container class="space-y-4">\r
                <!-- Les commandes seront remplies dynamiquement ici -->\r
                <p class="text-sm text-gray-500">Chargement de vos commandes...</p>\r
            </div>\r
\r
            <div class="mt-6 pt-6 border-t border-gray-200">\r
                <a href="/products" data-link class="text-xs uppercase tracking-[0.91px] font-bold text-[#0F172A] hover:text-gray-600 transition-colors">\r
                    Voir tous les produits →\r
                </a>\r
            </div>\r
        </div>\r
    </div>\r
</div>    \r
\r
`;
let le = {
  html: function (e) {
    return R($e, e);
  },
  dom: function (e) {
    return g(le.html(e));
  },
};
const Ve = `<div class="mx-auto max-w-4xl p-6">\r
  <h1 class="mb-6 text-4xl font-bold text-gray-900">Mon profil</h1>\r
  \r
<!-- <img \r
    src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&h=400&fit=crop" \r
    alt="Image d'accueil - Shopping" \r
    class="mb-6 rounded-lg shadow-lg w-full h-64 object-cover"\r
    style="filter: grayscale(1);"\r
  /> -->\r
\r
 <slot name="profiles"></slot>\r
</div>\r
`;
let ce = { profiles: [] };
ce.getCurrentUser = function () {
  return f.getCurrentUser();
};
let P = {};
P.handler_auth = async function () {
  ee.setAuth === !0 &&
    ((authStatus = sessionStorage.getItem("isAuthenticated")),
    authStatus === "true" &&
      (console.log("Utilisateur déjà authentifié."),
      (window.location.href = "/profile")));
};
P.handler_logout = async function () {
  console.log("Logout handler called");
  try {
    await f.logout();
  } catch (e) {
    console.error("Erreur lors de la déconnexion:", e);
  }
  (window.router &&
    typeof window.router.setAuth == "function" &&
    window.router.setAuth(!1),
    (window.location.href = "/login"));
};
P.handler_updateProfile = async function (e) {
  (console.log("Handler update profile called"), e.preventDefault());
  let t = e.target;
  if (!t || t.tagName !== "FORM") {
    console.error("Form not found");
    return;
  }
  let r = new FormData(t);
  console.log("FormData collected:", Array.from(r.entries()));
  try {
    const n = await f.updateProfile(r);
    n && n.success
      ? (console.log("Profil mis à jour avec succès:", n.user),
        m.success("Profil mis à jour avec succès"))
      : (console.error("Erreur lors de la mise à jour:", n?.error),
        m.error(
          "Erreur lors de la mise à jour du profil: " +
            (n?.error || "Erreur inconnue")
        ));
  } catch (n) {
    console.error("Erreur:", n);
  }
};
P.init = async function () {
  let e = f.checkAuth();
  if ((console.log("Auth Status:", e), e)) {
    console.log("Utilisateur déjà authentifié.");
    let t = ce.getCurrentUser(),
      r = await w.fetchUserOrders(t.id);
    return I.init(t, r);
  }
  window.location.href = "/login";
};
let I = {};
I.createPageFragment = function (e) {
  let t = g(Ve),
    r = le.dom(e);
  return (t.querySelector('slot[name="profiles"]').replaceWith(r), t);
};
I.renderOrders = function (e, t) {
  let r = e.querySelector("[data-orders-container]");
  if (!r) return;
  if (!t || t.length === 0) {
    r.innerHTML = `<p class="text-sm text-gray-500">Vous n'avez pas de commandes récentes.</p>`;
    return;
  }
  let n = t
    .map(
      (a) => `
        <div class="border border-gray-200 p-4">
            <div class="flex justify-between items-start">
                <div>
                    <p class="text-sm font-medium text-[#0F172A]">Commande #${a.id || "N/A"}</p>
                    <p class="text-xs text-gray-500 mt-1">Date: ${a.date ? new Date(a.date).toLocaleDateString("fr-FR") : "N/A"}</p>
                </div>
                <div class="text-right">
                    <p class="text-sm font-medium text-[#0F172A]">${a.total ? a.total.toFixed(2) : "0.00"} €</p>
                    <p class="text-xs uppercase tracking-widest ${a.status === "completed" ? "text-green-600" : a.status === "pending" ? "text-yellow-600" : "text-gray-500"} mt-1">
                        ${a.status || "En attente"}
                    </p>
                </div>
            </div>
        </div>
    `
    )
    .join("");
  r.innerHTML = n;
};
I.attachEvents = function (e) {
  let t = e.querySelector("#logoutBtnProfile");
  t && t.addEventListener("click", P.handler_logout);
  let r = e.querySelector("form");
  return (r && r.addEventListener("submit", P.handler_updateProfile), e);
};
I.init = function (e, t = []) {
  let r = I.createPageFragment(e);
  return (I.attachEvents(r), I.renderOrders(r, t), r);
};
function Ne() {
  return (console.log("ProfilePage"), P.init());
}
const He = ` <section>\r
    <h1>Connection réussie</h1>\r
        <p>Vous êtes maintenant connecté.</p>\r
    <nav>\r
        <a href="/" data-link>Retour à l'accueil</a>\r
    </nav>\r
</section>`;
function Je() {
  return He;
}
const Z = `<div class="min-h-screen bg-white">\r
  <!-- Hero Section -->\r
  <section class="border-b border-black px-4 py-12 sm:px-6 lg:px-8">\r
    <div class="max-w-7xl mx-auto">\r
      <h1 class="text-4xl sm:text-5xl font-black uppercase tracking-widest mb-2">PANIER</h1>\r
      <p class="text-sm uppercase tracking-widest text-gray-600">Votre sélection de produits</p>\r
    </div>\r
  </section>\r
\r
  <!-- Main Content -->\r
  <section class="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">\r
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">\r
      \r
      <!-- Items List -->\r
      <div class="lg:col-span-2">\r
        <div data-basket-items class="space-y-4">\r
          <!-- Items will be rendered here -->\r
        </div>\r
      </div>\r
\r
      <!-- Summary Sidebar -->\r
      <div class="lg:col-span-1">\r
        <div class="border border-black p-6 sticky top-6">\r
          <h2 class="text-lg font-black uppercase tracking-widest mb-6">RÉSUMÉ</h2>\r
          \r
          <!-- Subtotal -->\r
          <div class="flex justify-between mb-4 pb-4 border-b border-gray-200">\r
            <span class="text-sm uppercase tracking-widest">Sous-total</span>\r
            <span class="text-sm font-medium" id="basketSubtotal">0,00 €</span>\r
          </div>\r
\r
          <!-- Shipping -->\r
          <div class="flex justify-between mb-4 pb-4 border-b border-gray-200">\r
            <span class="text-sm uppercase tracking-widest">Livraison</span>\r
            <span class="text-sm font-medium">Gratuite</span>\r
          </div>\r
\r
          <!-- Total -->\r
          <div class="flex justify-between mb-6">\r
            <span class="text-sm font-black uppercase tracking-widest">Total</span>\r
            <span class="text-lg font-black" id="basketTotal">{{basketTotal}}</span>\r
          </div>\r
\r
          <!-- Checkout Button -->\r
          <button id="checkoutBtn" type="button" class="w-full bg-black text-white py-3 px-4 uppercase tracking-widest font-black text-sm hover:bg-gray-800 transition-colors mb-3">\r
            Passer la commande\r
          </button>\r
\r
          <!-- Continue Shopping -->\r
          <button id="continueShopping" type="button" class="w-full border border-black text-black py-3 px-4 uppercase tracking-widest font-black text-sm hover:bg-gray-50 transition-colors">\r
            Continuer mes achats\r
          </button>\r
        </div>\r
      </div>\r
    </div>\r
  </section>\r
</div>\r
`,
  ze = {
    html() {
      return Z;
    },
    dom() {
      const e = g(Z);
      return (this.attachEvents(e), this.render(e), e);
    },
    render(e) {
      const t = u.getBasket(),
        r = e.querySelector("[data-basket-items]");
      if (r) {
        if (t.length === 0) {
          r.innerHTML = `
        <div class="flex flex-col items-center justify-center py-16">
          <p class="text-lg uppercase tracking-widest font-medium text-gray-600 mb-4">Le panier est vide</p>
          <button id="emptyBasketBtn" type="button" class="border border-black px-6 py-3 uppercase tracking-widest font-black text-sm hover:bg-gray-50 transition-colors">
            Découvrez nos produits
          </button>
        </div>
      `;
          const n = r.querySelector("#emptyBasketBtn");
          n &&
            n.addEventListener("click", () => {
              window.router
                ? window.router.navigate("/products")
                : (window.location.href = "/products");
            });
        } else
          r.innerHTML = t
            .map(
              (n) => `
        <div class="border border-gray-200 p-4 flex gap-4" data-basket-item="${n.id}">
          <!-- Image -->
          <div class="flex-shrink-0">
            <div class="w-24 h-24 bg-gray-200">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23e5e5e5' width='100' height='100'/%3E%3Ctext x='50' y='50' font-size='10' text-anchor='middle' dy='.3em' fill='%23999'%3EImage%3C/text%3E%3C/svg%3E" alt="${n.name}" class="w-full h-full object-cover" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
            </div>
          </div>

          <!-- Infos produit -->
          <div class="flex-1">
            <p class="text-xs uppercase tracking-widest font-medium text-gray-600">${n.statut || n.status || "Produit"}</p>
            <p class="text-xs uppercase tracking-widest font-medium text-gray-600 mb-2">${n.collection || "Collection"}</p>
            <p class="font-black text-lg mb-2">${n.name}</p>
            <p class="text-sm font-black mb-4">${(parseFloat(n.price) || 0).toFixed(2)} €</p>

            <!-- Quantité -->
            <div class="flex items-center gap-3 mb-4">
              <button type="button" class="w-8 h-8 border border-gray-300 text-xs decreaseQty flex items-center justify-center hover:bg-gray-100" data-product-id="${n.id}">−</button>
              <span class="w-8 text-center text-sm font-medium" data-quantity>${n.quantity}</span>
              <button type="button" class="w-8 h-8 border border-gray-300 text-xs increaseQty flex items-center justify-center hover:bg-gray-100" data-product-id="${n.id}">+</button>
            </div>

            <!-- Actions -->
            <div class="flex gap-4">
              <span class="text-xs uppercase tracking-widest font-medium">Sous-total: <span class="font-black">${(parseFloat(n.price) * n.quantity).toFixed(2)} €</span></span>
              <button type="button" class="text-xs text-red-600 uppercase tracking-widest font-medium removeItem hover:underline" data-product-id="${n.id}">
                Supprimer
              </button>
            </div>
          </div>
        </div>
      `
            )
            .join("");
        (this.updateTotal(e), this.attachItemEvents(e));
      }
    },
    attachItemEvents(e) {
      const t = e.querySelector("[data-basket-items]");
      if (!t) return;
      const r = this,
        n = t.querySelectorAll(".increaseQty"),
        a = t.querySelectorAll(".decreaseQty"),
        o = t.querySelectorAll(".removeItem");
      (n.forEach((i) => {
        i.addEventListener("click", (s) => {
          s.preventDefault();
          const l = parseInt(i.dataset.productId),
            p = u.getBasket(),
            c = p.find((d) => d.id === l);
          if (c) {
            ((c.quantity = Math.max(1, parseInt(c.quantity) || 1) + 1),
              u.saveBasket(p));
            const d = e.querySelector(`[data-basket-item="${l}"]`);
            if (d) {
              d.querySelector("[data-quantity]").textContent = c.quantity;
              const h = d.querySelector(".font-black"),
                L = parseFloat(h.textContent),
                j = d.querySelector(".font-black:last-of-type");
              j && (j.textContent = (L * c.quantity).toFixed(2) + " €");
            }
            r.updateTotal(e);
          }
        });
      }),
        a.forEach((i) => {
          i.addEventListener("click", (s) => {
            s.preventDefault();
            const l = parseInt(i.dataset.productId),
              p = u.getBasket(),
              c = p.find((d) => d.id === l);
            if (c) {
              const d = Math.max(1, parseInt(c.quantity) || 1) - 1;
              if (d > 0) {
                ((c.quantity = d), u.saveBasket(p));
                const h = e.querySelector(`[data-basket-item="${l}"]`);
                if (h) {
                  h.querySelector("[data-quantity]").textContent = c.quantity;
                  const L = h.querySelector(".font-black"),
                    j = parseFloat(L.textContent),
                    Q = h.querySelector(".font-black:last-of-type");
                  Q && (Q.textContent = (j * c.quantity).toFixed(2) + " €");
                }
                r.updateTotal(e);
              } else (u.removeItem(l), r.render(e));
            }
          });
        }),
        o.forEach((i) => {
          i.addEventListener("click", (s) => {
            s.preventDefault();
            const l = parseInt(i.dataset.productId);
            (u.removeItem(l), r.render(e));
          });
        }));
    },
    updateTotal(e) {
      const t = e.querySelector("#basketSubtotal"),
        r = e.querySelector("#basketTotal");
      if (t || r) {
        const a = u.getTotal().toFixed(2).replace(".", ",") + " €";
        (t && (t.textContent = a), r && (r.textContent = a));
      }
    },
    attachEvents(e) {
      const t = e.querySelector("#checkoutBtn"),
        r = e.querySelector("#continueShopping");
      (t && t.addEventListener("click", () => this.handleCheckout(e)),
        r &&
          r.addEventListener("click", () => {
            window.router
              ? window.router.navigate("/products")
              : (window.location.href = "/products");
          }));
    },
    handleCheckout: async function (e) {
      const t = u.getBasket();
      if (t.length === 0) {
        m.warning("Le panier est vide");
        return;
      }
      const r = f.getCurrentUser();
      if (!r) {
        (m.error("Vous devez être connecté pour commander"),
          (window.location.href = "/login"));
        return;
      }
      const n = e.querySelector("#checkoutBtn"),
        a = n.textContent;
      ((n.disabled = !0), (n.textContent = "Traitement..."));
      try {
        const o = await w.createOrderFromBasket(r.id, t);
        o && o.success
          ? (console.log("Commande créée avec succès:", o.order),
            u.clearBasket(),
            m.success("Commande créée avec succès!"),
            window.router
              ? window.router.navigate("/profile")
              : (window.location.href = "/profile"))
          : m.error(
              "Erreur lors de la création de la commande: " +
                (o?.error || "Erreur inconnue")
            );
      } catch (o) {
        (console.error("Erreur lors du checkout:", o),
          m.error(
            "Une erreur s'est produite lors de la création de la commande"
          ));
      } finally {
        ((n.disabled = !1), (n.textContent = a));
      }
    },
  };
function Ge() {
  return ze.dom();
}
const b = new ee("app", { loginPath: "/login" });
b.addLayout("/", Ae);
b.addRoute("/", be);
b.addRoute("/about", ue);
b.addRoute("/products", ke);
b.addRoute("/products/:id/:slug", Ie);
b.addRoute("/category/:id/:category", qe);
b.addRoute("/basket", Ge);
b.addRoute("/login", De);
b.addRoute("/signup", je);
b.addRoute("/profile", Ne, { authRequired: !0 });
b.addRoute("/success", Je);
b.addRoute("*", Re);
window.router = b;
b.start();
