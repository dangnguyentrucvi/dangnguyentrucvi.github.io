// TOÀN BỘ NỘI DUNG NẰM Ở FILE NÀY.
// - Ảnh: bỏ vào thư mục images/ rồi ghi tên, ví dụ "images/poster.webp".
// - Chữ đặt giữa hai dấu sao *như này* sẽ có màu nhấn.
// - Mục nào để trống ("" hoặc []) thì trang tự ẩn mục đó.

window.PORTFOLIO = {
  // ── Phần đầu ──────────────────────────────────────────────
  fullName: "Vi Đặng",
  initials: "VD",
  bigName: "VI DANG", // chữ trắng khổ lớn, viết không dấu cho gọn
  bigWord: "DESIGNER",
  headline: ["Graphic Designer", "& Creative Thinker"],
  available: "Available for new projects",
  note: "I craft visuals that inspire & connect.",
  photo: "images/vi-dang-sticker.webp",
  slogan: ["Designing", "*bold ideas.*", "Building", "*real impact.*"],
  tags: ["Poster", "Key visual", "Social media"],

  // ── Sản phẩm ──────────────────────────────────────────────
  // Sản phẩm đầu tiên là dự án nổi bật nhất, hiện khổ lớn. cover: ảnh mockup ngoài trang chính.
  // gallery: mỗi dòng [ ... ] là một hàng ảnh, các ảnh trong hàng tự cao bằng nhau.
  workTitle: "Selected *work*",
  products: [
    {
      name: "The Winter QUANderLAND",
      type: "Event communication set, my final course project",
      seal: ["My top", "project"],
      cover: "images/mockup-quanderland.webp",
      coverAlt: "Banner, poster, standee and phone avatar of The Winter QUANderLAND on a blue and pink stage",
      button: "View the case study",
      flag: "My most outstanding project",
      tagline: "A complete communication set for a mini concert by the artist Hồ Đông Quan. One winter key visual carries every format, from a square avatar to a wide banner.",
      facts: [
        { label: "Project", value: "Final project, Photoshop Basic course" },
        { label: "School", value: "Keyframe Multimedia School" },
        { label: "The set", value: "1 banner, 1 poster, 1 avatar, 1 standee" },
        { label: "Also included", value: "Mockups and a full presentation" },
      ],
      story: [
        {
          title: "The idea",
          text: [
            "The Winter QUANderLAND takes the audience into a winter world of icy blue, silver moonlight and violet-blue bands across a starry sky. It is built on one image: a winter night in Alaska, where the aurora lights up a white forest. Mysterious but not dark, cool but full of feeling.",
            "The goal was one consistent identity that ties the artist to the winter theme and lets people feel the concert before they get there.",
          ],
          words: ["Icy", "Cinematic", "Starry night", "Dreamy", "Elegant", "Reflective"],
        },
        {
          title: "A world inside a name",
          text: ["Every part of the artist's name became part of the picture."],
          pairs: [
            { name: "Hồ", text: "“Lake”: a cold, still surface that mirrors the light." },
            { name: "Đông", text: "“Winter”: snow and ice." },
            { name: "Quan", text: "The artist's own name, kept as the mark of identity." },
            { name: "Wonderland", text: "A magical world and a dreamlike stage." },
          ],
        },
        {
          title: "Logo and type",
          image: { src: "images/quanderland-logo.webp", name: "The Winter QUANderLAND logo" },
          text: [
            "The lettering links winter fantasy, fashion portrait and concert. “THE WINTER” in serif capitals sets a classic, cinematic mood. In “QUANderLAND”, QUAN is larger and heavier, so the artist's name reads first.",
            "Thin strokes, high contrast and sharp endings recall ice crystals, and match the silver-white outfit.",
          ],
        },
        {
          title: "Colour",
          swatches: [
            { hex: "#0B1830", name: "Navy", text: "Night sky and depth" },
            { hex: "#4D92AE", name: "Cyan", text: "Cold light, reflective stage" },
            { hex: "#B9EDFF", name: "Ice blue", text: "Ice and snow" },
            { hex: "#FFFFFF", name: "Ice snow", text: "Highlights" },
          ],
        },
        {
          title: "Key visual",
          pairs: [
            { name: "Hero", text: "The artist stands at the centre and takes the largest area, so people recognise the face at once. The white and silver-grey outfit shares its colours with snow, ice and moonlight." },
            { name: "Environment", text: "Aurora, mountains, frozen lake and starry sky. The mountains build the fantasy, the lake opens up the space and reflects it." },
            { name: "Lighting", text: "The aurora sits behind the artist like a natural spotlight. It lifts the figure off the background and hints at stage light." },
            { name: "Details", text: "Snowflakes, the moon and reflective shards return as small motifs that hold the winter theme together." },
          ],
        },
        {
          title: "One key visual, four formats",
          gallery: [
            [
              { src: "images/quanderland-poster.webp", name: "Poster", text: "Vertical and centred. It reads from top to bottom: artist, figure, event title, information.", spec: "A1, 59.4 × 84.1 cm. CMYK, 300 DPI. Couché 250 gsm, matte laminated." },
              { src: "images/quanderland-standee.webp", name: "Standee", text: "Same vertical layout with more space between the groups. Made for the lobby, check-in and ticket booth.", spec: "80 × 200 cm. CMYK, 150 DPI. Matte PP on 5 mm Formex." },
              { src: "images/quanderland-avatar.webp", name: "Avatar", text: "Cropped closer to the face, with less information and bigger type, so it still reads at a tiny size.", spec: "1080 × 1080 px. RGB, 72 DPI. Facebook, Instagram." },
            ],
            [{ src: "images/quanderland-banner.webp", name: "Banner", text: "The key visual rebuilt as a panorama: the artist on one side, the title on the other. The mountains and lake extend sideways without stretching the picture.", spec: "3 × 1 m or 6 × 2 m. CMYK, 100–150 DPI. Hiflex or backlit film." }],
          ],
        },
        {
          title: "In real places",
          gallery: [
            [
              { src: "images/quanderland-mockup-poster.webp", name: "Poster at a bus stop" },
              { src: "images/quanderland-mockup-avatar.webp", name: "Avatar on Facebook" },
            ],
            [{ src: "images/quanderland-mockup-banner.webp", name: "Outdoor banner" }],
          ],
        },
        {
          title: "Full presentation",
          deck: { file: "files/quanderland-presentation.pdf", cover: "images/quanderland-deck.webp", button: "Open the PDF", note: "15 slides, in Vietnamese: concept, moodboard, brand guideline, layout system, specs and mockups." },
        },
      ],
    },
    {
      name: "Social Media POSM Go-Pro",
      type: "Social media visuals",
      cover: "images/mockup-social.webp",
      coverAlt: "Two phones showing the GoPro and Bose posts on a pink background",
      tagline: "Social media visuals for tech products. Each one puts the product in front of its own oversized name, on a single dominant colour.",
      gallery: [
        [
          { src: "images/posm-gopro.webp", name: "Social Media POSM Go-Pro" },
          { src: "images/posm-headphone.webp", name: "Social Media POSM Headphone" },
        ],
      ],
    },
    {
      name: "Film Poster",
      type: "The Lovely Bones",
      cover: "images/mockup-film.webp",
      coverAlt: "The Lovely Bones poster in a pink cinema light box next to a bucket of popcorn",
      tagline: "A poster for the film The Lovely Bones. The portrait dissolves into a tree and a sunset landscape.",
      gallery: [
        [
          { src: "images/lovely-bones-poster.webp", name: "The Lovely Bones poster" },
          { src: "images/lovely-bones-mockup.webp", name: "The Lovely Bones street mockup" },
        ],
      ],
    },
    {
      name: "Freebies Design",
      type: "Photocards, postcards, magazine page",
      cover: "images/mockup-freebies.webp",
      coverAlt: "Photocards, postcards and a magazine page spread around a pink envelope",
      tagline: "Little gifts for fans: photocards, postcards and a magazine page.",
      gallery: [
        [
          { src: "images/card-dongquan-front.webp", name: "Hồ Đông Quan card, front" },
          { src: "images/card-dongquan-back.webp", name: "Hồ Đông Quan card, back" },
          { src: "images/card-hoangdung-back.webp", name: "Hoàng Dũng card, back" },
          { src: "images/hoangdung-magazine.webp", name: "Hoàng Dũng magazine page" },
        ],
        [
          { src: "images/postcard-front.webp", name: "Đông Quan postcard, front" },
          { src: "images/postcard-back.webp", name: "Đông Quan postcard, back (A6)" },
          { src: "images/postcard-mockup.webp", name: "Đông Quan postcard mockup" },
        ],
      ],
    },
  ],

  // ── Giới thiệu và ứng dụng ────────────────────────────────
  aboutTitle: "Hi, I'm *Vi*",
  about: "I'm a graphic designer in Ho Chi Minh City. I design posters, key visuals and social media visuals, and small gifts such as photocards and postcards.",
  aboutLink: { label: "Email me", url: "mailto:kimnguyen1236@gmail.com" },
  skillsTitle: "Apps I *use*",
  skills: [
    { icon: "Ps", name: "Photoshop CC", text: "Compositing, retouching, posters" },
    { icon: "Af", name: "Affinity", text: "Vector work and page layout" },
    { icon: "Ca", name: "Canva", text: "Quick social posts and slides" },
    { icon: "Lr", name: "Adobe Lightroom", text: "Photo colour and light" },
    { icon: "ib", name: "Ibis Paint", text: "Hand drawing and doodles" },
    { icon: "Cs", name: "Clip Studio Paint", text: "Illustration and line art" },
  ],

  // ── Quy trình ─────────────────────────────────────────────
  // icon: search, bulb, pen, check, rocket
  processTitle: "My design *process*",
  process: [
    { icon: "search", name: "Discover", text: "Research, analyze & define the right problems." },
    { icon: "bulb", name: "Ideate", text: "Brainstorm ideas & design strategic solutions." },
    { icon: "pen", name: "Design", text: "Create clean, functional & beautiful visuals." },
    { icon: "check", name: "Test", text: "Validate with users & refine every detail." },
    { icon: "rocket", name: "Deliver", text: "Ship with precision & ensure lasting impact." },
  ],

  // ── Học vấn và chứng chỉ ──────────────────────────────────
  // project: số thứ tự sản phẩm làm trong khoá học (0 là sản phẩm đầu tiên)
  educationTitle: "Education & *certificates*",
  education: [
    { name: "Photoshop Basic Course", place: "Keyframe Multimedia School, August 2026", image: "images/certificate-photoshop.webp", text: "Layers and masks, compositing, colour correction, type, and finishing a design for print and screen.", project: 0, projectLabel: "See my final project" },
    { name: "Basic Sketching: Character & Storyboard", place: "Keyframe Multimedia School, October 2026", image: "images/certificate-sketch.webp", text: "Drawing characters and planning scenes as storyboards, to work out ideas on paper before moving to the computer." },
  ],

  quote: "Great design is not just what it looks like, but how it *works* and how it makes people *feel.*",

  // ── Liên hệ ───────────────────────────────────────────────
  closing: ["Let's create something", "*extraordinary* together"],
  contact: {
    email: "kimnguyen1236@gmail.com",
    phone: "",
    location: "Binh Thanh, Ho Chi Minh City",
    discord: "@xinloiviquadeptrai1",
    site: "",
    status: "Open for exciting opportunities",
    qr: "https://dangnguyentrucvi.github.io/", // nội dung mã QR: link portfolio
    qrText: "Scan to open my portfolio",
    social: [], // { icon, url }. icon: linkedin, instagram, facebook, behance, youtube
  },
};
