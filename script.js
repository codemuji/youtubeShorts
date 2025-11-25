const reelsData = [
  {
    name: "Rajat Pradhan",
    videoLink: "video/1.mp4",
    userProfile:
      "https://images.unsplash.com/photo-1682624039225-8d13229ec14e?q=80&w=691&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Late night grind — building UI components like a beast.",
    liked: true,
  },
  {
    name: "Alex Carter",
    videoLink: "video/2.mp4",
    userProfile:
      "https://images.unsplash.com/photo-1580639724250-5b465205a500?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "How I optimized my MERN stack app for 10x performance.",
    liked: true,
  },
  {
    name: "Mia Sharma",
    videoLink:
      "video/3.mp4",
    userProfile: "https://plus.unsplash.com/premium_photo-1688891564708-9b2247085923?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "A day in my life as a full-stack developer learning system design.",
    liked: true,
  },
  {
    name: "Ethan Walker",
    videoLink:
      "video/4.mp4",
    userProfile: "https://images.unsplash.com/photo-1653071163920-85eb572b5d31?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Building functional UI components—React + Tailwind combo is OP.",
    liked: false,
  },
  {
    name: "Sofia Kim",
    videoLink:
      "video/5.mp4",
    userProfile: "https://images.unsplash.com/photo-1642122515890-afef533a0922?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "From WordPress to MERN — my journey to full-stack engineering.",
    liked: false,
  },
];
let allReels = document.querySelector(".all-reels");
let sum = "";

reelsData.forEach(function (reel) {
  sum =
    sum +
    `<div class="reels">
    <video src="${reel.videoLink}" loop autoplay muted></video>

      <div class="action">
          <p><i class=" ${reel.liked ? "ri-thumb-up-fill" : "ri-thumb-up-line"}"></i></p>
          <p><i class="ri-thumb-down-line"></i></p>
          <p><i class="ri-chat-4-line"></i></p>
          <p><i class="ri-share-forward-line"></i></p>
          <p><i class="ri-recycle-line"></i></p>
          <img
              src="${reel.userProfile}"
              alt="Logo"
          />
      </div>
      <div class="panel">
          <div class="user">
              <img
                  src="${reel.userProfile}"
                  alt="Logo"
              />
              <p>@ ${reel.name}</p>
              <button>Subscribe</button>
          </div>
          <div class="description">
              <p>${reel.description}</p>
          </div>
      </div>
  </div>`;
});

allReels.innerHTML = sum;
