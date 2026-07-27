// guides.js — Single source of truth for all guide data

export const GUIDES = [
  {
    title: "The Ultimate Audio Buying Guide",
    slug: "audio",
    description: "Find the perfect headphones, earbuds, or speakers for your budget and lifestyle.",
    category: "Audio",
    emoji: "🎧",
    readingTime: "12 min read",
    difficulty: "Beginner",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800&auto=format&fit=crop",
    sections: [
      {
        heading: "Understanding Audio Quality",
        content: "<p>When shopping for audio gear, the most important factor is how the headphones or speakers reproduce sound. Frequency response, impedance, and driver size all play a role in the final listening experience.</p><p>For casual listeners, a balanced sound profile is often the safest choice. Audiophiles may prefer neutral or reference tuning, while bass lovers should look for models with emphasized low-end response.</p>"
      },
      {
        heading: "Wired vs. Wireless",
        content: "<p>Wired headphones offer zero latency, unlimited battery life, and often better sound quality for the price. Wireless headphones provide freedom of movement and modern features like active noise cancellation (ANC).</p><p>If you're a gamer or audio professional, wired is the better choice. For commuters and casual listeners, wireless is the way to go.</p>"
      },
      {
        heading: "Noise Cancellation Explained",
        content: "<p>Active Noise Cancellation (ANC) uses microphones and digital processing to cancel out ambient noise. This is ideal for flights, open offices, and noisy commutes.</p><p>Passive noise isolation relies on the physical design of the headphones to block sound. ANC is generally more effective, but it consumes more battery.</p>"
      }
    ],
    recommendedProducts: [
      {
        name: "Sony WH-1000XM5",
        image: "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/47/5796331/1.jpg?2551",
        explanation: "The best noise-canceling headphones on the market with class-leading ANC and 30-hour battery life.",
        rating: 4.6,
        ctaLink: "product-review.html?id=sony-wh-1000xm5"
      },
      {
        name: "Sennheiser HD 600",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMQ1Q17yi9XPGSlnZo9Wqrc5WBjgefcpIad_FbDMnG-g&s=10",
        explanation: "The audiophile's choice — neutral reference sound that has remained unchanged for over 25 years.",
        rating: 4.7,
        ctaLink: "product-review.html?id=sennheiser-hd-600"
      }
    ],
    relatedGuides: [
      { title: "Best Keyboards for Work", slug: "keyboards" },
      { title: "Top Wearables for Fitness", slug: "wearables" },
      { title: "Ultimate Monitor Buying Guide", slug: "monitors" }
    ]
  },
  {
    title: "Best Keyboards for Work and Play",
    slug: "keyboards",
    description: "From mechanical to membrane, find the perfect keyboard for your typing style and gaming needs.",
    category: "Keyboards",
    emoji: "⌨️",
    readingTime: "10 min read",
    difficulty: "Beginner",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=800&auto=format&fit=crop",
    sections: [
      {
        heading: "Mechanical vs. Membrane",
        content: "<p>Mechanical keyboards use individual switches for each key, offering tactile feedback, durability, and customization. Membrane keyboards are quieter, cheaper, and more common in office environments.</p><p>For gaming, mechanical is the clear winner. For typing-heavy work, both can work well — it comes down to personal preference.</p>"
      },
      {
        heading: "Switch Types Explained",
        content: "<p>Linear switches (e.g., Cherry MX Red) offer a smooth keystroke with no tactile bump — ideal for gaming. Tactile switches (e.g., Cherry MX Brown) provide feedback without the click — great for typing. Clicky switches (e.g., Cherry MX Blue) are loud and satisfying but may annoy coworkers.</p>"
      },
      {
        heading: "Size Matters: Full, TKL, and 60%",
        content: "<p>Full-size keyboards include a numpad for data entry. TKL (tenkeyless) removes the numpad for more desk space. 60% keyboards remove the arrow keys and function row for ultimate portability.</p><p>Choose based on your workflow. If you use the numpad daily, go full-size. If you travel frequently, 60% is the best option.</p>"
      }
    ],
    recommendedProducts: [
      {
        name: "Keychron Q1 Pro",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSDHCW4Ou8QQV1L4ltw7eF43RBBGNTrGuu4Yk6JR-jFw&s=10",
        explanation: "Premium wireless mechanical keyboard with gasket-mount design and hot-swappable switches.",
        rating: 4.6,
        ctaLink: "product-review.html?id=keychron-q1-pro"
      },
      {
        name: "Logitech MX Keys S",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf235pQeRz7UtjfFeqv-HYgvsDAuMK-qiAwzOqGtXR-A&s=10",
        explanation: "The best low-profile productivity keyboard with silent scissor switches and multi-device support.",
        rating: 4.6,
        ctaLink: "product-review.html?id=logitech-mx-keys-s"
      }
    ],
    relatedGuides: [
      { title: "Ultimate Audio Buying Guide", slug: "audio" },
      { title: "Top Wearables for Fitness", slug: "wearables" },
      { title: "Best Mice for Productivity", slug: "mice" }
    ]
  },
  {
    title: "Top Wearables for Fitness and Health",
    slug: "wearables",
    description: "Smartwatches, fitness trackers, and health rings to help you track your activity and improve your well-being.",
    category: "Wearables",
    emoji: "⌚",
    readingTime: "11 min read",
    difficulty: "Intermediate",
    image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?q=80&w=800&auto=format&fit=crop",
    sections: [
      {
        heading: "Smartwatches vs. Fitness Trackers",
        content: "<p>Smartwatches offer full smartphone integration, app ecosystems, and larger displays. Fitness trackers are lighter, cheaper, and focus purely on activity and sleep tracking.</p><p>If you want notifications and apps on your wrist, get a smartwatch. If you only care about steps, heart rate, and sleep, a fitness tracker is more cost-effective.</p>"
      },
      {
        heading: "Key Health Sensors to Look For",
        content: "<p>The most important sensors are heart rate monitoring (PPG), blood oxygen (SpO2), and sleep tracking. Some advanced devices include ECG, skin temperature, and stress monitoring.</p><p>For most users, heart rate and sleep tracking are the most useful. ECG and temperature sensors are good to have but not essential.</p>"
      },
      {
        heading: "Battery Life Considerations",
        content: "<p>Apple Watch and Google Pixel Watch offer about 1 day of battery life. Garmin and Amazfit watches can last 7–24 days. Fitbit and Oura devices typically last 5–7 days.</p><p>If you hate charging daily, choose a Garmin or Amazfit. If you want the most advanced features, Apple Watch is the best choice.</p>"
      }
    ],
    recommendedProducts: [
      {
        name: "Apple Watch Series 10",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz2QJ9vkTtYJTNkbv7xCZj3phgrUVHb3ciZiRQTa9ytw&s=10",
        explanation: "The best all-round smartwatch for iPhone users with a thinner design and brighter display.",
        rating: 4.6,
        ctaLink: "product-review.html?id=apple-watch-series-10"
      },
      {
        name: "Oura Ring Gen 3",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuMh8rMLYC434pu-oml0KuvH8S4BFEAzAWbK_dHy0IxA&s=10",
        explanation: "Discreet sleep and health tracking in a comfortable ring form factor with 7-day battery life.",
        rating: 4.5,
        ctaLink: "product-review.html?id=oura-ring-gen-3"
      }
    ],
    relatedGuides: [
      { title: "Ultimate Audio Buying Guide", slug: "audio" },
      { title: "Best Keyboards for Work", slug: "keyboards" },
      { title: "Ultimate Monitor Buying Guide", slug: "monitors" }
    ]
  }
];