/*
  FILE CHÍNH ĐỂ THÊM TÁC PHẨM
  1. Bỏ file vào assets/videos/, assets/photography/ hoặc assets/design/.
  2. Sao chép một project bên dưới và thay đường dẫn trong cover / files.
  3. Dùng dấu / trong đường dẫn. Đường dẫn tính từ index.html.
  4. Xóa ba project preview sau khi thêm tác phẩm thật của bạn.
  Chỉ cần chỉnh file này; không cần Studio, tài khoản hay database.
*/
window.PORTFOLIO = {
  profile: {
    name: "Kean Vo",
    tagline: "Videographer / Filmmaker",
    bio: "I'm Kean Vo, a videographer and filmmaker with a love for cinematic photography and visual storytelling. I started using a camera in 2021, and it has become a way for me to explore how the things I see and experience can take shape as images and stories.\n\nI'm drawn to everyday life: the way someone moves through a familiar place, a brief exchange between people, or the atmosphere of a street at a particular time of day. These moments don't always come with an obvious story, and that's part of what interests me. I enjoy finding a perspective that gives people a reason to look closer and feel something in a scene they might otherwise pass by.\n\nFor me, a cinematic image is about more than how it looks. I'm interested in how framing, light, camera movement, and editing work together to express a feeling. I want the photographs and films I make to have a sense of atmosphere while keeping a connection to the people and experiences behind them.\n\nMy direction is toward storytelling, cinematic films, and commercials. I want to bring the same attention to mood and human detail to each of those forms, whether I'm telling a personal story or creating a film around a product or brand. I'm still developing my own visual language, and I enjoy the process of experimenting, making decisions behind the camera, and discovering how a story changes as it comes together.",
    practice: "Directing / Cinematography / Editing / Photography",
    statement: "", // Viết artistic statement của bạn ở đây.
    email: "keanvo0708@gmail.com", // Ví dụ: tenban@example.com
    hero: "assets/photography/selected/photo-18.jpg",
    heroAlt: "Kean Vo in front of red rock formations", // Ví dụ: assets/covers/home.jpg. Để trống sẽ dùng cover dự án đầu.
    portrait: "assets/portraits/kean-white-shirt.jpg", // Ví dụ: assets/photography/portrait.jpg
    showreel: "", // MP4 trong assets/videos/ hoặc link YouTube/Vimeo.
    instagram: "https://www.instagram.com/filmedbykean/",
    linkedin: "https://www.linkedin.com/in/kean-vo-6a0858292/",
    vimeo: "",
    youtube: "",
    github: ""
  },

  projects: [
{
    "id": "juniata-football",
    "title": "Juniata College Football",
    "category": "Video",
    "year": "",
    "role": "Cinematographer",
    "preview": false,
    "cover": "assets/covers/juniata-football.jpg",
    "description": "A collaboration with the Juniata College football team, filmed during a real practice session.",
    "story": "I collaborated with the Juniata College football team to document one of their actual practice sessions. I filmed all of the footage, capturing the players and the training as they unfolded rather than staging scenes for the camera.",
    "process": "The practice footage was captured without a script. I followed the action and responded to what was happening on the field, with interviews as the only scripted portion of the shoot.",
    "credits": "All footage filmed by Kean Vo. In collaboration with the Juniata College football team.",
    "tags": [
        "Sports",
        "Football",
        "Documentary",
        "Collaboration"
    ],
    "files": [
        {
            "type": "embed",
            "src": "https://www.youtube.com/watch?v=wjRHkv_OTgg",
            "name": "Juniata College Football"
        }
    ]
},
    // Life is Movement là tác phẩm thật. Các mục preview còn lại là ví dụ bố cục.
    {
      id: "film-01", // Giữ id để các link dự án cũ vẫn hoạt động.
      title: "Life is Movement",
      category: "Video",
      year: "2023",
      role: "Director / Cinematographer / Editor / Actor",
      preview: false,
      cover: "assets/covers/life-is-movement.png",
      description: "A personal film about moving to the United States alone and the motivation behind that decision.",
      story: "Life is Movement is the first project in which I filmed myself using my own camera. The film tells the story of my move to the United States on my own and explores some of the personal motivation that brought me there.",
      process: "I made this film independently, working both behind and in front of the camera. I directed, filmed, performed in, and edited the project myself.",
      credits: "Directed, filmed, edited, and performed by Kean Vo.",
      tags: ["Film", "Personal story", "Solo production"],
      files: [
        { type: "embed", src: "https://www.youtube.com/watch?v=q3TYTe2ayfk", name: "Life is Movement" }
      ]
    },
    {
      id: "the-knock",
      title: "The Knock",
      category: "Video",
      year: "",
      role: "Director / Cinematographer / Editor / Actor",
      preview: false,
      cover: "assets/covers/the-knock.jpg",
      description: "A short film about solitude, the anticipation of a visitor, and the disappointment of an unanswered knock.",
      story: "The Knock explores how much a small interruption can mean to someone who has grown used to being alone. A knock at the door brings a sudden sense of possibility: the hope of seeing someone after a long time by himself. That excitement gives way to disappointment, leaving the source of the sound unresolved. Was there ever a visitor, or did the moment simply pass? I wanted to leave that question open.",
      process: "I directed, filmed, performed in, and edited The Knock on my own. I deliberately made the room look cluttered to suit the character. Rather than drawing a storyboard, I developed most of the shots while filming, trying different angles within the limited space and lighting. Working on both sides of the camera made it difficult to balance framing and performance; a take could work for one and fall short on the other. The film is not perfect, but making it through my own effort is what makes it personal to me.",
      credits: "Directed, filmed, edited, and performed by Kean Vo.",
      tags: ["Short film", "Solitude", "Solo production"],
      files: [
        { type: "embed", src: "https://www.youtube.com/watch?v=lGgqKdBqxlU", name: "The Knock" }
      ]
    },
    {
      id: "handheld-b-roll",
      title: "Handheld B-roll",
      category: "Video",
      year: "",
      role: "Cinematographer",
      preview: false,
      cover: "https://i.ytimg.com/vi/1-kZCZEc1E4/maxresdefault.jpg",
      description: "A B-roll video filmed with handheld camera movements. Less than a minute on screen, captured over a three-hour shoot with help from one other person.",
      story: "For this project, I worked behind the camera with support from one other person. The video brings together a range of handheld camera movements in a sequence lasting less than a minute.",
      process: "The shoot took around three hours to produce a video under one minute long. I operated the camera, using a variety of handheld movements throughout the shoot, with one other person helping me during production.",
      credits: "Cinematography by Kean Vo, with production support from one other person.",
      tags: ["B-roll", "Handheld", "Camera movement"],
      files: [
        { type: "embed", src: "https://www.youtube.com/watch?v=1-kZCZEc1E4", name: "Handheld B-roll" }
      ]
    },
{
  "id": "selected-photography",
  "title": "Selected Photography",
  "category": "Photography",
  "year": "",
  "role": "Photographer",
  "preview": false,
  "cover": "assets/photography/selected/photo-03.jpg",
  "description": "A collection of photographs spanning everyday life, people, streets, and landscapes.",
  "story": "",
  "process": "",
  "tags": [
    "Photography"
  ],
  "files": [
    {
      "type": "image",
      "src": "assets/photography/selected/photo-03.jpg",
      "name": "Photograph 03",
      "alt": "A child and an adult sharing a moment outside a yellow building"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-01.jpg",
      "name": "Photograph 01",
      "alt": "Selected photograph 01 from Kean Vo's collection"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-02.jpg",
      "name": "Photograph 02",
      "alt": "Selected photograph 02 from Kean Vo's collection"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-04.jpg",
      "name": "Photograph 04",
      "alt": "Selected photograph 04 from Kean Vo's collection"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-05.jpg",
      "name": "Photograph 05",
      "alt": "Selected photograph 05 from Kean Vo's collection"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-06.jpg",
      "name": "Photograph 06",
      "alt": "Selected photograph 06 from Kean Vo's collection"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-07.jpg",
      "name": "Photograph 07",
      "alt": "Selected photograph 07 from Kean Vo's collection"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-08.jpg",
      "name": "Photograph 08",
      "alt": "Selected photograph 08 from Kean Vo's collection"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-09.jpg",
      "name": "Photograph 09",
      "alt": "Selected photograph 09 from Kean Vo's collection"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-10.jpg",
      "name": "Photograph 10",
      "alt": "Selected photograph 10 from Kean Vo's collection"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-11.jpg",
      "name": "Photograph 11",
      "alt": "Selected photograph 11 from Kean Vo's collection"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-12.jpg",
      "name": "Photograph 12",
      "alt": "Selected photograph 12 from Kean Vo's collection"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-13.jpg",
      "name": "Photograph 13",
      "alt": "Selected photograph 13 from Kean Vo's collection"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-14.jpg",
      "name": "Photograph 14",
      "alt": "Selected photograph 14 from Kean Vo's collection"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-15.jpg",
      "name": "Photograph 15",
      "alt": "Selected photograph 15 from Kean Vo's collection"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-16.jpg",
      "name": "Photograph 16",
      "alt": "Selected photograph 16 from Kean Vo's collection"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-17.jpg",
      "name": "Photograph 17",
      "alt": "Selected photograph 17 from Kean Vo's collection"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-18.jpg",
      "name": "Photograph 18",
      "alt": "Portrait in front of red rock formations"
    },
    {
      "type": "image",
      "src": "assets/photography/selected/photo-19.jpg",
      "name": "Photograph 19",
      "alt": "Selected photograph 19 from Kean Vo's collection"
    }
  ],
  "coverAlt": "A child and an adult sharing a moment outside a yellow building"
},
    {
      id: "art74-cup-animation",
      title: "Cup Animation",
      category: "Design",
      year: "",
      role: "Artist",
      preview: false,
      cover: "assets/design/art74-cup.gif",
      coverAlt: "A turquoise illustrated cup on a cream background",
      description: "An animated GIF created for ART 74, featuring an illustrated turquoise cup.",
      story: "Created as part of my coursework in ART 74.",
      process: "",
      tags: ["ART 74", "Animation", "GIF"],
      files: [
        { type: "image", src: "assets/design/art74-cup.gif", name: "Cup Animation", alt: "Animated illustration of a turquoise cup" }
      ]
    },
    {
      id: "art74-keyboard-sticker",
      title: "Keyboard Sticker",
      category: "Design",
      year: "",
      role: "Artist",
      preview: false,
      cover: "assets/design/art74-keyboard-sticker.png",
      coverAlt: "An illustrated numeric keypad viewed at an angle",
      description: "A vector sticker project created for ART 74, depicting a numeric keypad through geometric shapes and muted tones.",
      story: "Created as part of my coursework in ART 74.",
      process: "",
      tags: ["ART 74", "Vector illustration", "Sticker"],
      files: [
        { type: "image", src: "assets/design/art74-keyboard-sticker.png", name: "Keyboard Sticker", alt: "Vector illustration of a numeric keypad with a rotary knob" }
      ]
    }
  ]
};
