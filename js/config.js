/* =====================================================================
   HAYDAR E KARRAR — SITE CONFIG
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to change the website.
   Rules:
   - Keep text inside "quotes". If your text has a " inside it, use \"
   - Every item ends with a comma
   - Leave a link as "" to hide its button
   - Images go in the assets/img folder. Then write the path here
===================================================================== */

window.SITE = {

  /* ---------- IDENTITY ---------- */
  name: "Haydar E Karrar",
  tagline: ["Fights.", "Hacks.", "Writes."],
  subline: "Everything he puts on the page, he has lived first.",
  origin: "Punjab, Pakistan",
  photo: "assets/img/author.jpg",

  /* ---------- BIO (shown in the Dossier) ---------- */
  bio: [
    "Haydar E Karrar fights, hacks and writes.",
    "He's a mixed martial artist and trained in firearms. He's also an ethical hacker and OSINT specialist who knows how people leave traces and how to find them. A debater and a poet as well."
  ],
  skills: ["Mixed Martial Arts", "Firearms Trained", "Ethical Hacking", "OSINT", "Debate", "Poetry", "Certified Fitness Trainer"],

  /* ---------- LATEST RELEASE ----------
     Which published book comes right after the first screen.
     1 = first book in the list below, 2 = second book and so on.
     The other books follow it in the order of the list. */
  latestBook: 2,

  /* ---------- PUBLISHED BOOKS ----------
     Every book here gets its own 3D section. Add more books below
     by copying one { ... } block. */
  books: [
    {
      title: "When Love Meets Duty",
      kicker: "A novel of love and intelligence",
      tagline: "Her watch kept time. His counted it down.",
      genre: "Fiction · Romantic suspense",
      isbn: "979-8140103590",
      front: "assets/img/wlmd-front.jpg",
      back: "assets/img/wlmd-back.jpg",
      spineColor: "#120f0d",
      hook: "She fell for the man. She never met the soldier.",
      blurb: [
        "2:07 a.m. Islamabad. A friend request with no face and no name.",
        "Sehar should have deleted it. She codes for a Dubai company through the night. Her salary is late and her rent is due Friday. She has no time for strangers.",
        "But this one says he works in insurance. Yet he knows her tea has gone cold before she does. He calls a minute before she signs a contract that would have ruined her. And when four shipping containers at her company don't add up, he already knows why.",
        "She thinks she found him by chance. She didn't.",
        "Her name was in a file long before his first message. Forty names. Hers was marked lonely and easy to reach. Now a tall man in a pale cap is watching them both and someone inside his own world is selling secrets.",
        "She was his assignment. Then she became the one thing he couldn't let them take."
      ],
      closer: "And far from Islamabad a clock has already started ticking.",
      excerpt: ["“Was I a file?”", "“Yes,” he said.", "It was the plainest word he had spoken in a week."],
      sample: "read.html",     /* opening chapters page. "" hides the button */
      links: {
        amazon: "https://www.amazon.com/dp/B0HRSV76YX",
        goodreads: "https://www.goodreads.com/book/show/265886431-when-love-meets-duty",
        hoc: "https://hocpublications.com/book/when-love-meets-duty-by-haydar-e-karrar/",   /* HOC Publications, Pakistan */
        daastan: "https://daastan.com/book/2771"   /* Daastan ebook */
      }
    },
    {
      title: "Goodbye Canvas",
      kicker: "A military thriller and a love story",
      tagline: "Some portraits get finished. Some love stories don't.",
      genre: "Fiction · Military thriller",
      isbn: "979-8157588540",
      front: "assets/img/goodbye-canvas-front.jpg",
      back: "assets/img/goodbye-canvas-back.jpg",
      spineColor: "#050505",
      hook: "She painted his face before she ever heard his voice.",
      time: "0114",            /* the INTERCEPT number above the quote */
      blurb: [
        "He sent one photograph.",
        "It's 1:14 a.m. in Bahria Town, Islamabad when the order lands on Zimal Mustafa's phone. An Army captain wants his portrait painted in uniform. He pays in full and gives her one instruction. Don't post it.",
        "She paints it. He goes quiet.",
        "Two months later Captain Unaiz Kayani walks into an Islamabad exhibition and stops at a sketch with no name card. He knows it's hers from the signature in the corner.",
        "He's cold, moody and hard to talk to. He calls every night from Kashmir anyway. Zimal knows he was Special Forces. She doesn't know what he does now or why his phone can go dead for weeks.",
        "Ten days of leave change everything. Then a burst of fire from across the river almost ends it.",
        "He survives. There are Friday drives from Nowshera, a swan boat stuck in the reeds at Lake View and a promise to send his mother to her door."
      ],
      closer: "Then his orders come for Waziristan.",
      excerpt: ["“Why didn't you answer?”", "“I didn't know what to say.”", "“You could have said yes.”"],
      sample: "",
      links: {
        amazon: "https://www.amazon.com/dp/B0HXZLH52C",
        goodreads: "https://www.goodreads.com/book/show/270886144-goodbye-canvas",
        hoc: "",
        daastan: "https://daastan.com/book/2770"   /* Daastan ebook */
      }
    }
  ],

  /* ---------- UPCOMING BOOKS (the Vault) ----------
     "teaser" is the blurred art shown while a book is still sealed.
     When the real cover is ready, put the image in assets/img and fill in:
     cover: "assets/img/your-file.jpg",   (it replaces the teaser)
     When it's out, move it up into "books" above. */
  upcoming: [
    { title: "Mubarizun", note: "Martial doctrine", status: "Release pending", teaser: "assets/img/vault-1.svg", cover: "" },
    { title: "The Orphan Who Adopted the World", note: "Biography of the Prophet ﷺ", status: "Release pending", teaser: "assets/img/vault-2.svg", cover: "" },
    { title: "Straight Out of a Novel", note: "Charisma, taken from the field", status: "Release pending", teaser: "assets/img/vault-3.svg", cover: "" }
  ],

  /* ---------- CONTACT ----------
     Leave "" to hide. Email is scrambled on the page so bots can't scrape it. */
  contact: {
    email: "haydarekarrar@proton.me",
    goodreads: "https://www.goodreads.com/author/show/49148265.Haydar_E_Karrar_",   /* author profile */
    instagram: "",
    x: "",
    facebook: "",
    tiktok: "",
    youtube: ""
  },

  /* ---------- SECURITY ----------
     If you buy a domain later, put it here, e.g. "haydarekarrar.com".
     The site refuses to run inside someone else's page (clickjacking guard). */
  domain: "haydar-e-karrar.github.io",

  /* ---------- EFFECTS ---------- */
  bootSequence: true,     /* hacker intro on first visit */
  codeRain: true          /* falling code in the background */
};
