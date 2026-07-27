// reviews.js — TechReview catalog: data-driven rendering + search/filter + pagination
// Images: real Unsplash photos

// reviews.js — TechReview catalog: data-driven rendering + search/filter + pagination
// Images: real Unsplash photos

const products = [
  /* ---------------- AUDIO (1-20) ---------------- */
{ id:"sony-wh-1000xm5", category:"audio", title:"Sony WH-1000XM5", desc:"The wireless active noise-canceling benchmark for long commutes.", img:"https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/47/5796331/1.jpg?2551" },
{ id:"apple-airpods-max", category:"audio", title:"Apple AirPods Max", desc:"Heavyweight industrial aluminum layout matched with pristine acoustic transparency blocks.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoF0-w_qqBWS425-IuQpPY3b9tqdPLiOjKiN_jGEsQmw&s=10" },
{ id:"bose-quietcomfort-ultra", category:"audio", title:"Bose QuietComfort Ultra", desc:"Immersive specialized positional tracking spatial rendering audio combined with comfortable fit.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr6o6I67bmxsOKlWdGVu5l4oJiDi8wY0xen0ScF-LQyw&s=10" },
{ id:"sennheiser-hd-600", category:"audio", title:"Sennheiser HD 600", desc:"Open-back audiophile studio reference monitoring standards with completely transparent soundstages.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMQ1Q17yi9XPGSlnZo9Wqrc5WBjgefcpIad_FbDMnG-g&s=10" },
{ id:"shure-sm7b-microphone", category:"audio", title:"Shure SM7B Microphone", desc:"The broadcast industry icon choice for vocal filtering, podcasts, and tracking.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrApMeSFmBg8rGN-Pp8FbjW2T8CUgnNJoFoYHAexZ4Ld_ijMhJb5rufs2E&s=10" },
{ id:"audio-technica-ath-m50x", category:"audio", title:"Audio-Technica ATH-M50x", desc:"Classic closed back recording studio utility headphones loved by monitors around the world.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrvW-iFIXb1P9knbcWiBSkeVUGVjPamyBZhUO_g-xrrA&s=10" },
{ id:"sony-wf-1000xm5-earbuds", category:"audio", title:"Sony WF-1000XM5 Earbuds", desc:"Ultra-miniature specialized components yielding elite audio performance and fit tracking profiles.", img:"https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/62/3644104/1.jpg?9763" },
{ id:"beats-studio-pro", category:"audio", title:"Beats Studio Pro", desc:"Re-engineered audio driver configurations prioritizing custom adaptive transparency arrays.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQygj4bc8oc0S9r167qKhN33EyzeRcXGa_Bzk44P4RlRigZS8gzzxw0fZI&s=10" },
{ id:"jbl-flip-6", category:"audio", title:"JBL Flip 6", desc:"Rugged outdoor portable waterproofing structural layout blasting sound signatures effortlessly.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0ikhrgKEYzceB37S2FmM8zkYM45VRchK7K4W5ioLrjA&s" },
{ id:"sonos-era-300", category:"audio", title:"Sonos Era 300", desc:"The smart home room scaling audio champion integrating spatial acoustics natively.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa_6y0ETVA2ZIf-MnpQFRmK1uzzYsTflZ9V5qVdgNnnQ&s=10" },
{ id:"oraimo-freepods-4", category:"audio", title:"Oraimo FreePods 4", desc:"Excellent active noise cancellation matching dynamic bass response tailored for everyday African commutes.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFaEnJeaqmRrlchaC96lYlzk2U4EOLUh1fqFAJCZdmvg&s=10" },
{ id:"oraimo-boompop-2", category:"audio", title:"Oraimo BoomPop 2", desc:"Heavy bass over-ear configuration delivering extreme battery mileage and stable Bluetooth tracking layout.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHVXW4VB4kH_W_b0vb0QAb_lSuhBkfK_1TOSrrkD8yJg&s=10" },
{ id:"jbl-tune-510bt", category:"audio", title:"JBL Tune 510BT", desc:"Lightweight on-ear wireless setup delivering signature pure bass performance for multiple days.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgHxyNbGlnRGfJp9q_3WbH8D7dszSd03yo3U0ojEjRpQ&s=10" },

{ id:"xiaomi-redmi-buds-5", category:"audio", title:"Xiaomi Redmi Buds 5", desc:"Budget conscious hybrid ANC implementation bringing flagship level acoustic transparency parameters down.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnzqdxDufGpjapYmSEAgdwQbkeEGN0AfeJbDPERkpVDw&s=10" },
{ id:"sony-wh-ch520", category:"audio", title:"Sony WH-CH520", desc:"Comfortable long endurance entry tier on-ear design packing customized DSEE audio scale modifiers.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjggOdZq9tCuQZDaHZziCLQES_ZnOH-F13pY8J9aYwZA&s=10" },
{ id:"anker-soundcore-life-q30", category:"audio", title:"Anker Soundcore Life Q30", desc:"Incredible structural sound staging featuring customized multi-mode active isolation algorithms built perfectly.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC3WutNCMqahE3z4V9SWdjSIGLgH_6eSZHqHf76uZufQ&s=10" },
{ id:"oraimo-freepods-lite", category:"audio", title:"Oraimo FreePods Lite", desc:"Ultra budget true wireless execution pairing massive playback hours with AniFast fast charging support.", img:"https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/99/6866252/1.jpg?0495" },
{ id:"zealot-s32-speaker", category:"audio", title:"Zealot S32 Speaker", desc:"Compact cylindrical portable travel design projecting intense volume thresholds out across outdoor spaces.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNfvReHCLDf0fapYIGcw5qCyl2oUiGElKDZaLkmsQqow&s=10" },
{ id:"oraimo-necklace-4", category:"audio", title:"Oraimo Necklace 4", desc:"Ergonomic sport tracking neckband profile ensuring quick magnetic locks and stable workout acoustics.", img:"https://static.wixstatic.com/media/c719ab_782032ccf3244c589c6553500037ea06~mv2.png/v1/fill/w_560,h_560,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c719ab_782032ccf3244c589c6553500037ea06~mv2.png" },
{ id:"samsung-galaxy-buds2-pro", category:"audio", title:"Samsung Galaxy Buds2 Pro", desc:"Premium discrete matrix architectural layout prioritizing 24-bit studio sound transparency pipelines flawlessly.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQD2O99d97rLS9ZF2leRzmqkhcxcHDu_U1CNfjJxAPpaA&s=10" },

  /* ---------------- KEYBOARDS (21-40) ---------------- */
{ id: "keychron-q1-pro", category: "keyboards", title: "Keychron Q1 Pro", desc: "Full heavy metal custom chassis supporting elegant gasket mounting assemblies.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSDHCW4Ou8QQV1L4ltw7eF43RBBGNTrGuu4Yk6JR-jFw&s=10" },
  { id: "nuphy-air75-v2", category: "keyboards", title: "NuPhy Air75 V2", desc: "Ultra low profile highly portable custom switch integration tailored for notebook platforms.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQZED41eECoWsTVfGFCbKTeNLmd9DUVe1a2oxRgfw43Q&s=10" },
  { id: "wooting-60he", category: "keyboards", title: "Wooting 60HE", desc: "Analog magnetic hall effect precision input tracking systems customized for professional esports.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi-9s5olEiUZJB1VQOR8OvIQDu6TOLSQSqxUwUVsF74Q&s=10" },
  { id: "logitech-mx-keys-s", category: "keyboards", title: "Logitech MX Keys S", desc: "Low profile workspace key tracking engineering delivering completely silent key strikes.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf235pQeRz7UtjfFeqv-HYgvsDAuMK-qiAwzOqGtXR-A&s=10" },
  { id: "razer-huntsman-v3-pro", category: "keyboards", title: "Razer Huntsman V3 Pro", desc: "Rapid actuation optical configuration switches setting industry benchmarking metric lines.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSKD6bA5Z-aunPIMSLh4fxnU6eBzGw1j_3n_H0XX6xPw&s=10" },
  { id: "asus-rog-azoth", category: "keyboards", title: "Asus ROG Azoth", desc: "75 percent form factor enthusiast mechanical modular mounting system with organic OLED display.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTERkj7nAzYVLN4EDq2DqG-U4N_9Sx2qQE4bhdaj5YvbQ&s=10" },
  { id: "glorious-gmmk-pro", category: "keyboards", title: "Glorious GMMK Pro", desc: "Bespoke custom modular platform supporting rapid hot swapping modification routes.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrmo2OlIhKgQmKnqNNa6d4PAKaVz69DavuN3mOZYgEqQ&s=10" },
  { id: "epomaker-th80-pro", category: "keyboards", title: "EPOMAKER TH80 Pro", desc: "Budget conscious mechanical construction packing robust custom stabilization assemblies.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSATeo3E-lMiRno5ujQZUHcwMvRql-BzUwmLSa7exdt-g&s=10" },
  { id: "drop-alt-high-profile", category: "keyboards", title: "Drop ALT High Profile", desc: "Heavy tall form factor solid block housing providing distinct acoustic resonance responses.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHU92-LOzvL5wiUQf7t5NogYzDe1ge5q1DIB82x4y-Vw&s=10" },
  { id: "steelseries-apex-pro", category: "keyboards", title: "SteelSeries Apex Pro", desc: "OmniPoint fully adjustable modular point actuation logic matrices changing gaming setups completely.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLPHRwThjKj1UHvFIbXX7DL_2nm01r4qNbipEMl3rmEg&s" },
  { id: "logitech-k120", category: "keyboards", title: "Logitech K120", desc: "The ultimate indestructible industry baseline office typing layout offering spill resistant safety margins.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGqwGf8kir8xrL5h4wkZWaEj7xXBcngb0UOV2Ivw71fg&s=10" },
  { id: "redragon-k552-rgb", category: "keyboards", title: "Redragon K552 RGB", desc: "Robust metal backplated compact tenkeyless structural build integrating loud mechanical click switches.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo-8-Rh52FNRZEv-W6z4U_BAouSKaIbQhMlJV4t0egRg&s=10" },{ id:"fantech-mk853", category:"keyboards", title:"Fantech MK853", desc:"Full scale gaming orientation board featuring ergonomic wrist rests and custom lighting modules.", img:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=600&auto=format&fit=crop" },
{ id: "fantech-mk853", category: "keyboards", title: "Fantech MK853", desc: "Full scale gaming orientation board featuring ergonomic wrist rests and custom lighting modules.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTprG6h0UpAaL46TJdxYk8Xie2g--JhSf-n_sQcPLLKEg&s=10" },
  { id: "dell-kb216", category: "keyboards", title: "Dell KB216", desc: "Standard office workspace layout utilizing short stroke silent chicklet style configuration matrix.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6PT2YPdL1i5Zgof0Q-ydK8rt6_e1MRr8B3XW7tYTDdA&s=10" },
  { id: "hp-cs10-wireless-combo", category: "keyboards", title: "HP CS10 Wireless Combo", desc: "Minimalist structural workspace companion matching clean layout engineering with long wireless life cycles.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2sjPHurqC3h_ngDESaHJNcIvOPnVjQt1BSbuvHcATxg&s=10" },
  { id: "aula-f75", category: "keyboards", title: "Aula F75", desc: "Enthusiast grading gasket implementation offering legendary out of the box internal foam acoustics.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCKWJlh111VS1gGBJwO5J5cTTdVMVGtnQFiC86VBf7gQ&s=10" },
  { id: "royal-kludge-rk61", category: "keyboards", title: "Royal Kludge RK61", desc: "The gateway 60 percent mechanical blueprint incorporating flexible multi host hot swap tracking routes.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFKZko7fj6f56m6lyZ2NqgKeooPUk7_-HE3-Nb9FZPog&s=10" },
  { id: "logitech-mk295", category: "keyboards", title: "Logitech MK295", desc: "SilentTouch framework structural modifications removing typing noise signatures completely for quiet offices.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYfL76u8I2xBaSpTUMSURYbBMkq4wEAGzqmYO6weeXOQ&s=10" },
  { id: "ajazz-ak33", category: "keyboards", title: "Ajazz AK33", desc: "Compact budget mechanical orientation layout prioritizing clean backlit key tracking matrices cleanly.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl2uKGWWsJUXUgqj96aFKI_CvXbpInt_u3siXXBihdRA&s=10" },
  { id: "oraimo-wireless-keyboard-combo", category: "keyboards", title: "Oraimo Wireless Keyboard Combo", desc: "Ergonomic slim desktop layout matching unified single receiver layout pipelines perfectly.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDWp7ZH6_Wt6xNUw1rOwRABQgcWx-gwQCnDA0ocAaMTA&s=10" },

  /* ---------------- WEARABLES (41-60) ---------------- */

  { id: "apple-watch-series-10", category: "wearables", title: "Apple Watch Series 10", desc: "Thinner framework matching bright custom digital wide angle readout profiles.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz2QJ9vkTtYJTNkbv7xCZj3phgrUVHb3ciZiRQTa9ytw&s=10" },
  { id: "samsung-galaxy-watch-7", category: "wearables", title: "Samsung Galaxy Watch 7", desc: "The complete tracking ecosystem choice for Android phone synchronization patterns.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDxZroy6UZujOyP997S9k76cDlI_kMzKIsaXP4XPsRtA&s=10" },
  { id: "garmin-fenix-7-pro", category: "wearables", title: "Garmin Fenix 7 Pro", desc: "Endurance multisport tracking computing systems incorporating solar replenishing logic layouts.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaeXhrWmzFyhk6wNgoQHXuMhWcJL3appeHBQ17RK5aUw&s=10" },
  { id: "oura-ring-gen-3", category: "wearables", title: "Oura Ring Gen 3", desc: "Discreet structural ring form factor checking sleep health analytics silently.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuMh8rMLYC434pu-oml0KuvH8S4BFEAzAWbK_dHy0IxA&s=10" },
  { id: "whoop-strap-40", category: "wearables", title: "Whoop Strap 4.0", desc: "Screenless physical strain monitoring architecture focused completely on physical system recoveries.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg6ueHH7HHhjMjpJ5z4bq_YgMa4z3Ds2FB7e4kec6KPw&s=10" },
  { id: "fitbit-charge-6", category: "wearables", title: "Fitbit Charge 6", desc: "Streamlined horizontal dynamic layout tracker monitoring pulse metrics cleanly.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZkjGaMqI5PfNS6-WgbNcYW7TWX0WEAwyp5xlQaYFT3g&s=10" },
  { id: "google-pixel-watch-3", category: "wearables", title: "Google Pixel Watch 3", desc: "Curved fluid modern glass dome engineering integration with deep assistant software tools.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjZjuqfXonacQ0COoIs8YjqIxCg_BTXx7ICfoxHul2Yw&s=10" },
  { id: "apple-watch-ultra-2", category: "wearables", title: "Apple Watch Ultra 2", desc: "Hardened solid grade titanium housing with deep diving utility tracking instrumentation.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnxrnqVPyyqE5zKtdqy-Xym6rJwV71smDdI3RZ26egkg&s=10" },
  { id: "amazfit-t-rex-2", category: "wearables", title: "Amazfit T-Rex 2", desc: "Rugged military grade external shock protection built for long off-grid exploration.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-eM970F8t8KrvUptfC6Vizman_6RMf5oIXmb4oi11hQ&s=10" },
  { id: "casio-g-shock-gbd-200", category: "wearables", title: "Casio G-Shock GBD-200", desc: "MIP high contrast processing readouts framing classic bulletproof shock absorption casings.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1uAGAvpPraUsVz0kPY4k4m66rBlAZrrcTtKHCsYODIQ&s=10" },
  { id: "oraimo-watch-4-plus", category: "wearables", title: "Oraimo Watch 4 Plus", desc: "Massive vibrant operational display matching bluetooth calling matrices and strong battery limits.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjJztCrlGDLh0nkSrfx1HnS08V0Zg2MA7XGzT8XBmppQ&s=10" },
  { id: "xiaomi-redmi-watch-4", category: "wearables", title: "Xiaomi Redmi Watch 4", desc: "Aluminum alloy chassis integration wrapping high speed refreshing modern panel layouts seamlessly.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0Gh3fakBPWP7QhzqrhiGaGtTmCHr_y5CdbEdZXIrDlg&s" },
  { id: "huawei-band-9", category: "wearables", title: "Huawei Band 9", desc: "Ultra lightweight smart health tracking framework executing detailed sleep telemetry tracking blocks.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgbmvjn_zE04shwHm9mKQD2RIfY-2_x-2eLA5auJS2sQ&s" },
  { id: "samsung-galaxy-fit3", category: "wearables", title: "Samsung Galaxy Fit3", desc: "Sleek workout logging profile syncing structural sport details cleanly with Samsung ecosystem rules.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSltI1QXWD2k1S5Nv4-ilL22rtVerqgYmO3SYdMb32Kuw&s=10" },
  { id: "oraimo-watch-er", category: "wearables", title: "Oraimo Watch ER", desc: "Circular sporty structural execution framing clear organic contrast configurations on a budget.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfL_qSkiUqYH_wvEyaZTxFh24EZJa_dUlWWmPqY0gvNQ&s=10" },
  { id: "itel-smartwatch-2-ultra", category: "wearables", title: "Itel Smartwatch 2 Ultra", desc: "Highly accessible robust housing mimicking classic premium industrial designs with deep batteries.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYDoTSUuqKxu5WqybyIRwP9Ra0drLqE74zJpRKQ_QIwQ&s" },
  { id: "colmi-p71", category: "wearables", title: "Colmi P71", desc: "Super entry tier utility monitoring layout delivering voice assistant connections effortlessly.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSv6I9uNxKFJ-GF1T1q2iYr1LGqgRLfYeLHODPYg76Nw&s=10" },
  { id: "kieslect-ks-pro", category: "wearables", title: "Kieslect Ks Pro", desc: "Crisp dynamic UI rendering layout featuring custom structural multi functional alert systems.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyY124O3a1Q2rTxKRnbwak8Os84o6GpN5CKQ3fs0f_5A&s" },
  { id: "amazfit-bip-5", category: "wearables", title: "Amazfit Bip 5", desc: "Extra large readability mapping system backing rich tracking algorithms and long battery lifespan.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLx7uvVm0OckyL9xN4b_BwPBXFAubEtc-ZQzUSTs9Eow&s=10" },
  { id: "oraimo-tempo-2c", category: "wearables", title: "Oraimo Tempo 2C", desc: "Slim direct wrist tracking solution recording step metrics and notification layers cleanly.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBNN_OYR4xUd06cTiN-IwOuCPrE50hGfSxeulRV4v1wQ&s=10" },

  /* ---------------- MONITORS (61-80) ---------------- */

  { id: "espresso-display-15", category: "monitors", title: "Espresso Display 15", desc: "Ultra slim sheet engineering creating the thinnest mobile multi screen workspace array.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZUaHnXnX1mIGcZAArS0S3SpsgX4yIfgUTPYIrpNERbw&s=10" },
  { id: "dell-ultrasharp-32-4k", category: "monitors", title: "Dell UltraSharp 32 4K", desc: "Color accurate panel standard layout serving digital creators and software engineering teams.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlIKGIjO6zkOg9dhDq5IlB1KtjqIjbAiDMRP6JGnrOsA&s=10" },
  { id: "lg-ultragear-oled-27", category: "monitors", title: "LG UltraGear OLED 27", desc: "Blazing sub millisecond pixel updates backed by 240Hz vertical refreshing fluid panels.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR4nQL88Q8pK--wiA7xx2xQuPqhqYk0E5jP0VDg79lVQ&s=10" },
  { id: "asus-proart-pa278cv", category: "monitors", title: "ASUS ProArt PA278CV", desc: "Factory calibrated out-of-the-box color consistency targeted directly at design fields.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmHMCxq9Wg0AfId0c44VqPYOX1nRuZEvOGeB_Fpomj2w&s=10" },
  { id: "samsung-odyssey-neo-g9", category: "monitors", title: "Samsung Odyssey Neo G9", desc: "Massive panoramic mini LED panel wrapping field-of-view arrays cleanly.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkKCNKnFConml_InAL6arAt7sUlIwPZt7I1lbvWyoeFw&s=10" },
  { id: "gigabyte-m27q", category: "monitors", title: "Gigabyte M27Q", desc: "The value integration champion blending high crisp rendering speed with integrated system KVM modules.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlEiSU7Q0l0gZXh1mqmqyhuXfdFkEK782towGluNgX6w&s=10" },
  { id: "benq-pd3220u", category: "monitors", title: "BenQ PD3220U", desc: "Thunderbolt connectivity pipeline structural layouts designed explicitly around macOS workspaces.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAupBA4oJLIkZ8N1uSjm9gQSN1T_AyfD8nqO9SoHuoPg&s=10" },
  { id: "msi-optix-mag274qrf-qd", category: "monitors", title: "MSI Optix MAG274QRF-QD", desc: "Quantum dot structural tuning generating wider accurate color gamut tracking loops.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa-AlyRrB-e19opoNYPBibyXSNOlMD0H8uUqrpfeA1nQ&s=10" },
  { id: "alienware-aw3423dwf", category: "monitors", title: "Alienware AW3423DWF", desc: "Enthusiast level infinite depth color contrasting curves driven by hybrid QD-OLED modules.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ0szbXCXRIponeC7EUsTN3Lia4dkvsepx2xnniaULWQ&s=10" },
  { id: "viewsonic-colorpro-27", category: "monitors", title: "ViewSonic ColorPro 27", desc: "Hardware validation tracking systems making color uniform across panel intersections.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEMMVXSpqUrI1x5SNQUY_-PX0uiRJ5QDQvS0TUyKKxOA&s=10" },
  { id: "lg-24mp400", category: "monitors", title: "LG 24MP400", desc: "The foundational 1080p structural desktop workspace IPS layout supporting smooth office routines.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw4ywqKtNc-hdGRKqFB5f-idue9g6V8p9JCcn3R6gZjw&s=10" },
  { id: "samsung-odyssey-g3", category: "monitors", title: "Samsung Odyssey G3", desc: "High speed entry gaming display framing rapid motion parameters and ergonomic tracking options.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPB5hjPNmXK0kypQ-bedl0WZgu_z-Jg13IGJbBJIdX8w&s=10" },
  { id: "dell-se2422h", category: "monitors", title: "Dell SE2422H", desc: "Reliable daily structural panel engineered specifically for engineering tasks and school assignments.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK_ABEdnTML5OTwMOtu3rTh_V9UmEEYZJ6n7xcxFx4YA&s=10" },
  { id: "hp-p24v-g5", category: "monitors", title: "HP P24v G5", desc: "Budget conscious business orientation layout keeping text renderings exceptionally crisp and bright.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdDVKoXKfAoHYSCivfzNu6lkx72WYFIA3emZHdiSjOdg&s=10" },
  { id: "asus-vp228he", category: "monitors", title: "ASUS VP228HE", desc: "Fast filtering blue light implementation designed for long coding loops and study safety.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0b4OGBt70XHsllw98-GfCV7Ky-URTbckVwGiLO7vlfg&s=10" },
  { id: "viewsonic-va2432", category: "monitors", title: "ViewSonic VA2432", desc: "Frameless edge architecture making multi display side layout transitions look exceptionally uniform.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT22j5q90CPPd-A3j6iG9j1r43HjYkF2CgnmIFhHeGWAA&s=10" },
  { id: "xiaomi-mi-desktop-27", category: "monitors", title: "Xiaomi Mi Desktop 27", desc: "Minimalist sleek aesthetic mapping wide wide viewing angles with elegant profile bases.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8lIfJdDk_weYbO2u8GY-ZysGr1PI6MbWxwciQdQzTKA&s=10" },
  { id: "acer-nitro-vg240y", category: "monitors", title: "Acer Nitro VG240Y", desc: "Fluid gaming response paired with clean IPS fidelity for budget gaming spaces.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcdPP9OSFXcbvnqz4cvyP3FnSTsxpLW_dNrzZTZMLbvQ&s=10" },
  { id: "lenovo-thinkvision-s22e", category: "monitors", title: "Lenovo ThinkVision S22e", desc: "Compact enterprise productivity platform built around clean power configurations and sharp lines.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLq7Km9hSLa8gQAf17JiCyU2vtdG7LnKtvdkLmHEf-BQ&s=10" },
  { id: "philips-221v8", category: "monitors", title: "Philips 221V8", desc: "High adaptive contrast tuning mechanics delivering deep dark performance profiles for movie playback.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReTG_3RsdZg60FufWDAOou0YhGLLEsi9Yyu_-DaAoCzg&s=10" },

  /* ---------------- MICE & WORKSTATION (81-100) ---------------- */

  { id: "logitech-mx-master-3s", category: "mice", title: "Logitech MX Master 3S", desc: "Silent high feedback click assemblies paired with electromagnetic scroll wheels.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt_y13Srpz2WfCVc3VGwDeIvAo97n_1pXHkLcXcqpw5g&s=10" },
  { id: "razer-deathadder-v3-pro", category: "mice", title: "Razer DeathAdder V3 Pro", desc: "Featherweight structural shell containing 8K polling tracking engine systems.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM-cNuFgQDTd91DfNXuhIVx-_RZfPc06zk9TpcnoQyVw&s=10" },
  { id: "logitech-g-pro-x-superlight-2", category: "mice", title: "Logitech G Pro X Superlight 2", desc: "The absolute competitive FPS weapon choice of global professional circuits.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXOJeT-zHBOjic2cGFcIzTb7z8xcDNAtr-IDw1jM9T6A&s=10" },
  { id: "apple-magic-trackpad", category: "mice", title: "Apple Magic Trackpad", desc: "Broad smooth glass surface supporting deep customizable system gesture controls seamlessly.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIyCanBD3TfLv6O7n2c-sw5rCaidwOC_JUbcIag_tLJQ&s=10" },
  { id: "anker-3-in-1-charging-cube", category: "mice", title: "Anker 3-in-1 Charging Cube", desc: "Compact weighted power delivery block outputting simultaneous fast wireless juice.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoE71Rtg_qzQrSB4ZLCZQgyNKaquBSxxs-h2vS7hQACg&s=10" },
  { id: "elgato-stream-deck-mk2", category: "mice", title: "Elgato Stream Deck MK.2", desc: "Customizable macroscopic app launching tactile control decks shortcutting tasks instantly.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpfzrVFgbbyD8fxfXftDNhePkJ_MRbjnAqMXGUMf9LWA&s" },
  { id: "satechi-aluminum-laptop-stand", category: "mice", title: "Satechi Aluminum Laptop Stand", desc: "Solid premium lift structures aligning notebook screens perfectly to eye level limits.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNmBlGwaMT-cu_O7nqpQ74_SB6qI6_lonn6XtTWgp4iA&s=10" },
  { id: "nomad-base-one-max", category: "mice", title: "Nomad Base One Max", desc: "High mass glass and metal structure delivering certified magnetic high speed alignment.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt08zSCqLw6h96OgbDC4GDmR_T8W-f-KvQkpAdnhqLYQ&s=10" },
  { id: "rodecaster-pro-ii", category: "mice", title: "Rodecaster Pro II", desc: "The complete master command audio workstation deck for professional studio environments.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW9mbKe6VDr0ggJBYFQngTwGITL1zfrBlsz6qOYYEcMA&s=10" },
  { id: "orbitkey-desk-mat", category: "mice", title: "Orbitkey Desk Mat", desc: "Premium structural vegan leather lining managing loose paperwork layers cleanly below.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpEltl0bGOJbXktr1jNndwKN6aThDouqRx4tLGXwCnOw&s=10" },
  { id: "anker-nebula-projector", category: "mice", title: "Anker Nebula Projector", desc: "A pocketable 1080p home projector that turns any blank wall into a movie night.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKW8X2ghLebzDZRfl23koe2HZE6Mcz00_oQkHhlji6PQ&s=10" },
  { id: "logitech-m185", category: "mice", title: "Logitech M185", desc: "The ubiquitous plug-and-play mobile mouse built tracking reliably across years on one cell.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJwxmL8w2gYdr0BkXz5TSMP374PYgL7iibOyZKqqIvdw&s=10" },
  { id: "oraimo-wireless-mouse", category: "mice", title: "Oraimo Wireless Mouse", desc: "Ergonomic entry navigation tracking structure packing adjustable precise DPI switches instantly.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZrXxgkuS-ms4JpVR3pSGSkmL6JMnt1hV9KKJHsSLSEA&s=10" },
  { id: "anker-powerbank-20k", category: "mice", title: "Anker PowerBank 20K", desc: "The foundational heavy duty power delivery standard ensuring continuous backup power safety parameters.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnepeMT8GAbCiGZMQ2mhlEgVn8KV-2KJBj5K39l_j9Mg&s=10" },
  { id: "oraimo-toast-10-flash", category: "mice", title: "Oraimo Toast 10 Flash", desc: "Ultra slim pocketable backup charge sheet utilizing high efficiency smart matching charging logic.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQliA5Nix8hGKfiL3j51LVrCHu0dA_5LCEHudr8gs6xWQ&s=10" },
  { id: "logitech-g305-lightspeed", category: "mice", title: "Logitech G305 Lightspeed", desc: "Elite responsive wireless gaming engine profiles packaged within accessible classic shell molds.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF0flGJKQZjW0SjwN3WASBW-dY3wurUGb2mw_Ip3RMvg&s=10" },
  { id: "fantech-crypto-vx7", category: "mice", title: "Fantech Crypto VX7", desc: "Budget macro mapping gaming peripheral introducing macro coding routes to beginner stations.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTONXiNewYq4wzaEfvevjWo991EMBT8GJ3WOR_8lPTa4Q&s" },
  { id: "oraimo-powercube-30w", category: "mice", title: "Oraimo PowerCube 30W", desc: "High efficiency mini wall block pushing rapid power delivery profiles to modern devices.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQotpULDWzbfux7DeSSdKriKImX1_4Rl3BullcHG5jnGA&s" },
  { id: "newbee-headphone-stand", category: "mice", title: "Newbee Headphone Stand", desc: "Minimal stable aluminum base stand organizing audio arrays cleanly off workspaces.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqeGa-RGCk-AjVZqbqLBO9tskXwN_vaZDDwQHr6WOpfg&s=10" },
  { id: "oraimo-hyperfast-cable", category: "mice", title: "Oraimo HyperFast Cable", desc: "Rugged braided internal composition handling massive high wattage power transfer rates smoothly.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqOR5xSi61utvBVKMmKZg18LNjsXlm5gJ2IjWqg_RnkQ&s=10" },

  /* ---------------- SMARTPHONES (101-115) ---------------- */
    { id:"sony-wh-1000xm5", category:"audio", title:"Sony WH-1000XM5", desc:"The wireless active noise-canceling benchmark for long commutes.", img:"https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=600&auto=format&fit=crop" },
  { id:"samsung-galaxy-s25-ultra", category:"smartphones", title:"Samsung Galaxy S25 Ultra", desc:"The ultimate Android flagship with a 200MP camera, S Pen, and a 6.8-inch Dynamic AMOLED display.", img:"https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=600&auto=format&fit=crop" },
{ id: "google-pixel-9-pro-xl", category: "smartphones", title: "Google Pixel 9 Pro XL", desc: "The camera phone champion with Google's AI magic and a beautiful 6.8-inch Super Actua display.", img: "https://images.unsplash.com/photo-1727132528094-117c9dceb047?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
 { id:"oneplus-13", category:"smartphones", title:"OnePlus 13", desc:"The flagship killer returns with a 120Hz AMOLED display, Snapdragon 8 Gen 4, and blazing-fast charging.", img:"https://images.unsplash.com/photo-1773293915418-fb03a80120a7?q=80&w=581&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
 { id:"xiaomi-14-ultra", category:"smartphones", title:"Xiaomi 14 Ultra", desc:"The Leica-tuned camera phone that rivals professional gear with a 1-inch sensor.", img:"https://www.naijatechguide.com/wp-content/uploads/2024/03/xiaomi-14-ultra.jpg" },

  { id:"oppo-find-x7-ultra", category:"smartphones", title:"Oppo Find X7 Ultra", desc:"The Hasselblad-tuned flagship with a periscope zoom lens and a stunning 120Hz AMOLED display.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp0M76Z-3Zri6y_AUH-9YUcr9TbDVGJ-m_lzYeeeOIHA&s=10" },
  { id:"vivo-x100-pro", category:"smartphones", title:"Vivo X100 Pro", desc:"The photography flagship with Zeiss optics and a dedicated telephoto lens for portrait perfection.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR7OWd_YnTkPnfS8gNnIXAZOSxg85JQOCnBp-RDI1CT9CPbFHX2twWUcNR&s=10" },
{ id:"honor-magic-6-pro", category:"smartphones", title:"Honor Magic 6 Pro", desc:"The AI-powered flagship with a 120Hz OLED display, Snapdragon 8 Gen 3, and 80W fast charging.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEJMy12gx85uzl6wwIYUCbfrx_SVv7LAKs1mHTuiZNYg&s=10" },
{ id:"asus-rog-phone-9", category:"smartphones", title:"Asus ROG Phone 9", desc:"The ultimate gaming phone with a 165Hz AMOLED display, air triggers, and a massive battery.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRj1kMhIqlQSxQENcIK0Jygd8HKeBzoKS3IlG6Dpy6BpQ&s=10" },
{ id:"nokia-x30-5g", category:"smartphones", title:"Nokia X30 5G", desc:"The sustainable mid-range phone with a pure Android experience and 3 years of updates.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp4IygN6FYUUDvKjm9KM_7vtC1blHr2Zx5bMnoJ2-eSdBaXqSHfmFsX34&s=10" },
{ id:"motorola-edge-50-ultra", category:"smartphones", title:"Motorola Edge 50 Ultra", desc:"The curved display flagship with a 144Hz OLED panel and 125W turbo charging.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPgcKHvYikTldur1eTzf5hgrFBH3Z6EnWVVShhI04ppw&s=10" },
{ id:"zte-axon-50-ultra", category:"smartphones", title:"ZTE Axon 50 Ultra", desc:"The under-display camera phone that offers a true full-screen experience.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzC2O8aDNWcevY4AGYmoGpqk-fuBYG8aQAfTS47YonSWJ1pKWl-miaKq-t&s=10" },
{ id:"tecno-camon-30-premier", category:"smartphones", title:"Tecno Camon 30 Premier", desc:"The budget flagship with a 120Hz AMOLED display, 50MP camera, and 5,000mAh battery.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpT8Bf7iX8Hba0w-yr1LsN-grDJjNVxuC85PBPyCoZng&s=10" },
{ id:"infinix-zero-40", category:"smartphones", title:"Infinix Zero 40", desc:"The budget gaming phone with a 120Hz AMOLED display and 45W fast charging.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-bhiIu6OSmlyoi4NBGyShmAVS463m9Q9eOZZpHPg5Q8d7j0l38ryjfQ45&s=10" },

  /* ---------------- TABLETS (116-120) ---------------- */
 { id:"apple-ipad-pro-m4", category:"tablets", title:"Apple iPad Pro M4", desc:"The ultimate creative tablet with the M4 chip, Ultra Retina XDR display, and Apple Pencil Pro support.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8F6l9Ofn4j-0rQwjynaYxcKCIw5P-nT5eYVTwEQjhJg&s=10" },
{ id:"samsung-galaxy-tab-s9-ultra", category:"tablets", title:"Samsung Galaxy Tab S9 Ultra", desc:"The Android tablet king with a 14.6-inch Dynamic AMOLED display and S Pen included.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBpWEb5TOLB7XTqswvba9K8neFHsQMi5Vr1sBZ7vZGBQ&s=10" },
{ id:"xiaomi-pad-6-pro", category:"tablets", title:"Xiaomi Pad 6 Pro", desc:"The flagship killer tablet with an 11-inch 144Hz display, Snapdragon 8+ Gen 1, and 67W fast charging.", img:"https://image-cdn.ubuy.com/new-xiaomi-pad-6-pro-tablet-pc-miui-14/400_400_100/65b0fbef5886194be627f2a4.jpg" },
{ id:"huawei-matepad-pro-13.2", category:"tablets", title:"Huawei MatePad Pro 13.2", desc:"The premium OLED tablet with a stunning 13.2-inch display and M-Pencil support.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROWRUBLWLtc8VHF2C_aqFcRzn-gSfXihVeclCPD8kiluo7-dGJ-Q4Kn60&s=10" },
{ id:"amazon-fire-hd-10", category:"tablets", title:"Amazon Fire HD 10", desc:"The affordable entertainment tablet with a 10.1-inch display and long battery life.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH6sF1xY1OnyFhDBMDkM6qj9M14z0q4RV61-ISX_GhS5hTUiAwcRXpIwU&s=10" },

  /* ---------------- LAPTOPS (121-130) ---------------- */
{ id:"apple-macbook-pro-16-m4", category:"laptops", title:"Apple MacBook Pro 16 M4", desc:"The ultimate laptop for creative professionals with the M4 Max chip and a stunning Liquid Retina XDR display.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRTcy23tnVs_-ic8A27l72tNjieLss_6qldiZSyQQd33puAKHIYBy-8JQ&s=10" },
{ id:"dell-xps-16-2025", category:"laptops", title:"Dell XPS 16 2025", desc:"The Windows laptop that rivals the MacBook Pro with a stunning OLED display and Intel Ultra 9 processor.", img:"https://pacific.com.ng/wp-content/uploads/2025/09/Dell-XPS-16-9640-Laptop-Intel-Core-Ultra-9-RTX-4060-front-2.jpg" },
{ id:"asus-rog-zephyrus-g16", category:"laptops", title:"Asus ROG Zephyrus G16", desc:"The ultimate gaming laptop with a 240Hz OLED display and RTX 5090 graphics.", img:"https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/74/6293814/3.jpg?0146" },
{ id:"lenovo-thinkpad-x1-carbon-gen-13", category:"laptops", title:"Lenovo ThinkPad X1 Carbon Gen 13", desc:"The ultimate business laptop with an ultralight carbon fiber body, Intel Ultra 7, and a 14-inch OLED display.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbpb2hRL8X1Uj_adb4YUBxIMn_UUqTaQ8g-cFA5X7pMWQERrpwkErF3Jo&s=10" },
{ id:"hp-spectre-x360-16", category:"laptops", title:"HP Spectre x360 16", desc:"The premium 2-in-1 convertible with a 16-inch OLED display, Intel Ultra 7, and a beautiful gem-cut design.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWEMSjCRoX2Mr3VtHAAfDPAj1YwrRVDtru8g3K3IAu6_dXgNRvoy7JweCp&s=10" },
{ id:"acer-swift-go-14", category:"laptops", title:"Acer Swift Go 14", desc:"The budget ultrabook with a 14-inch OLED display, Intel Ultra 5, and a lightweight design.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToMSa1T0gajcXkpq6AWQl7zsRCQdLUjV2ah3VPNEIKKA&s=10" },
{ id:"microsoft-surface-laptop-7", category:"laptops", title:"Microsoft Surface Laptop 7", desc:"The sleek Windows laptop with a 13.5-inch PixelSense display, Snapdragon X Elite, and premium build quality.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD2_QAD-W9SI1cCk2ne55O3zu_gnqa40EGA2B6VctKLRp0W0o-CrLkvrY&s=10" },
{ id:"google-pixelbook-go", category:"laptops", title:"Google Pixelbook Go", desc:"The premium Chromebook with a 13.3-inch touchscreen, Intel Core i5, and Chrome OS perfection.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDQ62pgRIZmMspMgZPRQjDdX_UiGMMrou2alQJ3h3V6A&s=10" },
{ id:"huawei-matebook-x-pro-2025", category:"laptops", title:"Huawei MateBook X Pro 2025", desc:"The premium Windows ultrabook with a 14.2-inch OLED display and a lightweight magnesium body.", img:"https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/pc/matebook-x-pro/list-blue.png" },
{ id:"razer-blade-16-2025", category:"laptops", title:"Razer Blade 16 2025", desc:"The premium gaming laptop with a 16-inch 240Hz OLED display, RTX 5090, and the iconic Razer design.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP1aqi_DCTcJGAXZP1HVh0L9_QY2jZBn1hBlSq8K2mFRWdMSvgDSGu0XQ&s=10" },


  /* ---------------- SMART HOME (131-140) ---------------- */
  { id:"amazon-echo-dot-5th-gen", category:"smart-home", title:"Amazon Echo Dot 5th Gen", desc:"The smart speaker with Alexa, improved audio, and a temperature sensor.", img:"https://www.oandogadgets.com/wp-content/uploads/2023/12/C2N6L4.jpg" },
{ id:"google-nest-mini-2nd-gen", category:"smart-home", title:"Google Nest Mini 2nd Gen", desc:"The Google Assistant smart speaker with improved sound and a wall-mountable design.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8PmDOaK0aw1iala6qS2o5HpHUxGJ2tLw52emINhsE3g&s=10" },
{ id:"sonos-era-100", category:"smart-home", title:"Sonos Era 100", desc:"The premium smart speaker with room-filling sound, AirPlay 2, and Sonos multi-room audio.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7Y1Nb9_BIMfi4da95YYxBbUUmzzZqXRe4NhoGo9-PwA&s=10" },
{ id:"apple-homepod-mini", category:"smart-home", title:"Apple HomePod mini", desc:"The spherical smart speaker with Siri, Apple ecosystem integration, and impressive sound for its size.", img:"https://www.pointekonline.com/wp-content/uploads/2022/02/apple-homepod.jpg" },
{ id:"philips-hue-starter-kit", category:"smart-home", title:"Philips Hue Starter Kit", desc:"The premium smart lighting system with color-changing bulbs and the Hue Bridge.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS41lLiiPEPgK6muJsVEzkXVZvAZePWaoab9SXcAeXLAw&s=10" },
{ id:"ring-video-doorbell-4", category:"smart-home", title:"Ring Video Doorbell 4", desc:"The smart doorbell with 1080p video, two-way talk, and advanced motion detection.", img:"https://sa-en.ring.com/cdn/shop/products/ring_video_doorbell_4_1500x1500_91e4ba0c-a37e-437d-a474-3ad4b6c8b50f_1024x1024@2x.jpg?v=1632232097" },
{ id:"arlo-pro-5-security-camera", category:"smart-home", title:"Arlo Pro 5 Security Camera", desc:"The wireless security camera with 2K HDR video, color night vision, and a built-in spotlight.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROJnfrEnvbdEM4MPHeu1HFHHreUtQxrM_WWAYwWreqKyxB36zhuUaxVJaX&s=10" },
{ id:"eufy-robovac-11s-max", category:"smart-home", title:"Eufy RoboVac 11S Max", desc:"The budget robot vacuum with strong suction, slim design, and smart navigation.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNNoAWjZr9NuhI87xuhTbTN6CF9XeSBu6nzQYg3byxog&s=10" },
{ id:"irobot-roomba-j9", category:"smart-home", title:"iRobot Roomba J9+", desc:"The premium robot vacuum with auto-dirt disposal, smart mapping, and advanced obstacle avoidance.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSznZ1hKeCsJwAYdyWxm0GIbzbfYGAa1hd6j-YdV_LWdEtc866RTiw0IgI&s=10" },
{ id:"google-nest-learning-thermostat-4th-gen", category:"smart-home", title:"Google Nest Learning Thermostat 4th Gen", desc:"The smart thermostat that learns your schedule and adjusts temperature for comfort and energy savings.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx2f2_6NoCgg3UhjsSVI_3X3CwTcx9HW0h_gUij5zkzQ&s=10" },

  /* ---------------- STREAMING & ENTERTAINMENT (141-143) ---------------- */
{ id:"amazon-fire-tv-stick-4k-max", category:"streaming", title:"Amazon Fire TV Stick 4K Max", desc:"The streaming stick with 4K UHD, HDR10+, and Alexa voice control.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD3lpmEmnV7LSt5zfSyQDgu4i6-Wy8t5H6G4azjT246w&s=10" },
{ id:"nvidia-shield-tv-pro", category:"streaming", title:"NVIDIA Shield TV Pro", desc:"The ultimate streaming box with 4K HDR, AI upscaling, and powerful gaming capabilities.", img:"https://m.media-amazon.com/images/I/51skbQE-3IL._AC_SL1200_.jpg" },
{ id:"roku-streaming-stick-4k-plus", category:"streaming", title:"Roku Streaming Stick 4K Plus", desc:"The streaming stick with a simple interface, 4K HDR, and a voice remote.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWWh_hGp-qYzw2YO_FXgMOdaTfyr9Z7tC83i3c6UgQmFo24OGHdOOb9jw&s=10" },

/* ---------------- OTHER GADGETS (144-150) ---------------- */
{ id:"dji-osmo-mobile-6", category:"gadgets", title:"DJI Osmo Mobile 6", desc:"The smartphone gimbal with 3-axis stabilization, built-in extension rod, and ActiveTrack 5.0.", img:"https://dreamworksdirect.com/cdn/shop/files/Dwac012845.png?v=1740722572" },
{ id:"insta360-x4", category:"gadgets", title:"Insta360 X4", desc:"The 360-degree action camera with 8K video, invisible selfie stick, and waterproof design.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI1opVZDwEKjZMt1_rKbSR1A6beGaJ_-VljtX7FRxImw&s=10" },
{ id:"go-pro-hero-12-black", category:"gadgets", title:"GoPro Hero 12 Black", desc:"The action camera with 5.3K video, HyperSmooth 6.0 stabilization, and a rugged waterproof design.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB3PwtAfv1QM9K5WBF4V0k95qvtZ6V_LwuG2wz_j9RoA&s=10" },
{ id:"samsung-galaxy-buds-3-pro", category:"gadgets", title:"Samsung Galaxy Buds 3 Pro", desc:"The premium earbuds with 24-bit Hi-Fi audio, intelligent ANC, and a comfortable fit.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1laZ_0XugBvNYo0HTM5h3w-uVZ2Rq7HcNKdAXIgVeeiEpiyGd9yEy95vT&s=10" },
{ id:"anker-soundcore-space-a40", category:"gadgets", title:"Anker Soundcore Space A40", desc:"The budget ANC earbuds with adaptive noise cancellation and 50-hour battery life.", img:"https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/88/6384404/1.jpg?1304" },
{ id:"shure-aonic-50", category:"gadgets", title:"Shure AONIC 50", desc:"The premium over-ear headphones with studio-quality sound, ANC, and a comfortable design.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIofn5CCHG5bofnzv-EEC6cX82OewQ8PsgyA87xl0OFkR1JFMXn8JdtkE&s=10" },
{ id:"sony-wh-1000xm6", category:"gadgets", title:"Sony WH-1000XM6", desc:"The ultimate noise-canceling headphones with world-class ANC, LDAC support, and all-day comfort.", img:"https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=600&auto=format&fit=crop" },
{ id:"sennheiser-momentum-4", category:"gadgets", title:"Sennheiser Momentum 4", desc:"The over-ear headphones with exceptional sound quality, ANC, and up to 60 hours of battery life.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRshognW27rBJRNvsOobhlpX1BDVdQGRUCYuz-oAoeqNEKNc2AosHIWxlU&s=10" },
{ id:"logitech-c920-pro-hd", category:"gadgets", title:"Logitech C920 Pro HD", desc:"The best-selling 1080p webcam with excellent video quality and a universal clip.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlvZStlMZT6L6AZsmObBvXf6378oKqpgp2ynnIb_e7Ng&s=10" },
{ id:"razer-seiren-mini", category:"gadgets", title:"Razer Seiren Mini", desc:"The compact USB condenser microphone with a cardioid pickup pattern and a sleek design.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqE9ZiPDvo2IMCuOWcMEkfpHxU3KpqDxJhAe25Y8zJUA&s" },
{ id:"blue-yeti-x", category:"gadgets", title:"Blue Yeti X", desc:"The premium USB microphone with four pickup patterns, Blue Voice software, and a sleek design.", img:"https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/13/0498814/1.jpg?8714" },
{ id:"elgato-cam-link-4k", category:"gadgets", title:"Elgato Cam Link 4K", desc:"The video capture card that turns your DSLR or mirrorless camera into a high-quality webcam.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdRoNCOFIXJbe2ieFRMzCKf-cA8VzfgOYzsrpDzxhj_g&s" },
/* ---------------- POWER BANKS (151-171) ---------------- */
{ id:"anker-powercore-26800", category:"power-banks", title:"Anker PowerCore 26800", desc:"Massive 26,800mAh capacity with dual USB-C PD ports and enough juice for laptops.", img:"https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/35/703954/1.jpg?3033" },
{ id:"anker-737-power-bank", category:"power-banks", title:"Anker 737 Power Bank", desc:"The ultimate power bank with 24,000mAh capacity and 140W two-way fast charging.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7mf5BtxggX-Qdc0ym9SqiVB4GF5kpnwXecAtj9J51sw&s" },
{ id:"oraimo-power-bank-20000mah", category:"power-banks", title:"Oraimo Power Bank 20000mAh", desc:"High-capacity power bank with dual USB ports and fast-charging technology for everyday use.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROolS7s9m1LKXcGRUnhWe0_TZfdVWdPMAOrAGlE2qsxg&s=10" },
{ id:"oraimo-power-bank-10000mah", category:"power-banks", title:"Oraimo Power Bank 10000mAh", desc:"Compact and lightweight 10,000mAh power bank perfect for daily commutes and travel.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUJKIQIM-KjILmX0pWTK8Q6yUJZABwTAF8zw_U6hHN9g&s=10" },
{ id:"anker-powercore-20000", category:"power-banks", title:"Anker PowerCore 20000", desc:"High-capacity power bank with 20,000mAh capacity and PowerIQ fast-charging technology.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTwqApdm0OzUZ66CnDsM9rQlBq5R2aM_M89DZW99XjDA&s" },
{ id:"anker-powercore-slim-10000", category:"power-banks", title:"Anker PowerCore Slim 10000", desc:"Ultra-slim 10,000mAh power bank that fits easily in any pocket or bag.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbWhUw1G4kpaO8yI-cUqDnqfxILalC5zDkqq2-f0CYiA&s=10" },
{ id:"romoss-power-bank-30000", category:"power-banks", title:"Romoss Power Bank 30000mAh", desc:"Massive 30,000mAh capacity with multiple output ports for all your devices.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqZlSPg2MW8ZPXIUYgdBK7NJ0CnH_oYaBT-2avC1cTfg&s=10" },
{ id:"baseus-power-bank-20000", category:"power-banks", title:"Baseus Power Bank 20000mAh", desc:"Sleek 20,000mAh power bank with PD fast-charging and a digital display.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6wCrrZXTPy3K7WPoc4NVT6f2-IXXdbOPWW5yE7x_Nrg&s" },
{ id:"xiaomi-power-bank-20000", category:"power-banks", title:"Xiaomi Power Bank 20000mAh", desc:"Xiaomi's sleek aluminum power bank with 20,000mAh capacity and dual USB ports.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOTQT2BGeV8iaSPuAbhzucBMvVYWPR-325sJshxKGhCA&s" },
{ id:"huawei-power-bank-12000", category:"power-banks", title:"Huawei Power Bank 12000mAh", desc:"Compact 12,000mAh power bank with 40W fast-charging and a premium design.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJyBZT_J7e6qnj3xCx3yAMxrrLdXGRk3e8JGlQWyqoqw&s=10" },
{ id:"green-cell-power-bank-26800", category:"power-banks", title:"Green Cell Power Bank 26800mAh", desc:"Professional-grade 26,800mAh power bank with high-quality cells and advanced safety features.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrk_18d3v-21VmKTIL2mjZuCllHuqBvM-yO2kmTVnoEA&s=10" },
{ id:"oraimo-toast-10-flash", category:"power-banks", title:"Oraimo Toast 10 Flash", desc:"Ultra-slim pocketable power bank with high-efficiency charging and a sleek, modern design.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJhfKJ0MCfEt8GpgfyZiMwonNtqAFQ5moXTs9UyS-EbQ&s" },
{ id:"anker-powerbank-20k", category:"power-banks", title:"Anker PowerBank 20K", desc:"The foundational heavy-duty power bank with 20,000mAh capacity and fast-charging technology.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK0obirSReeMJsKwvZQM_LPyukWG1sdsPkqe9r2wQLqQ&s=10" },
{ id:"oraimo-powercube-30w", category:"power-banks", title:"Oraimo PowerCube 30W", desc:"High-efficiency mini wall charger with 30W Power Delivery for fast charging of phones and tablets.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQotpULDWzbfux7DeSSdKriKImX1_4Rl3BullcHG5jnGA&s" },
{ id:"oraimo-hyperfast-cable", category:"power-banks", title:"Oraimo HyperFast Cable", desc:"Rugged braided cable with high-wattage power transfer capability and durable construction.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPVW9oAnJNmv3ZjRNN05y0hMax-Ij5WAv6lHJzSf1JhA&s=10" },
{ id:"u-green-power-bank-20000", category:"power-banks", title:"Ugreen Power Bank 20000mAh", desc:"High-capacity 20,000mAh power bank with PD 100W output for laptops and smartphones.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4ndooGVHdKF7qObs746a7h5JOKkp00HZ-_vJpQ0gmMA&s" },
{ id:"all-in-one-power-bank-with-cables", category:"power-banks", title:"All-in-One Power Bank with Cables", desc:"Convenient all-in-one power bank with built-in cables for multiple devices.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQG_JKF1O8CqPnwKRGfDVOJ4_V2wtWDECsJwJVS1Wuew&s=10" },
{ id:"anker-621-power-bank", category:"power-banks", title:"Anker 621 Power Bank", desc:"The compact 5,000mAh power bank with a built-in USB-C cable and magnetic alignment.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaLaGvHtwdDQt2fqMFWqkgmhwAPM4-OIKpiRNGQZsY_w&s=10" },
{ id:"oraimo-power-bank-5000", category:"power-banks", title:"Oraimo Power Bank 5000mAh", desc:"Ultra-compact 5,000mAh power bank perfect for emergency charges and daily carry.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSXDxQM2QR1B-AhHeYRLl-uqrs2YP_gJdN5UtndIDFXA&s=10" },
{ id:"belkin-20000mah-power-bank", category:"power-banks", title:"Belkin 20000mAh Power Bank", desc:"Premium 20,000mAh power bank with 2.4A fast-charging and a sleek, compact design.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaAKMqfaQC12FJgd2LX6BEmgdt556D4l3IGyZwGA9lBw&s=10" },
{ id:"oraimo-fast-charge-10000", category:"power-banks", title:"Oraimo Fast Charge 10000mAh", desc:"Fast-charging 10,000mAh power bank with Power Delivery and a compact design.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa8C_m81g0ZzptG2vE0dIcaRnA9JSLk3gBgpM_NVGAQ&s" },
/* ---------------- ADDITIONAL AUDIO (171-180) ---------------- */
{ id:"sony-wh-1000xm6", category:"audio", title:"Sony WH-1000XM6", desc:"The ultimate noise-canceling headphones with world-class ANC, LDAC support, and all-day comfort.", img:"https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=600&auto=format&fit=crop" },
{ id:"sennheiser-momentum-4", category:"audio", title:"Sennheiser Momentum 4", desc:"The over-ear headphones with exceptional sound quality, ANC, and up to 60 hours of battery life.", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRshognW27rBJRNvsOobhlpX1BDVdQGRUCYuz-oAoeqNEKNc2AosHIWxlU&s=10" },
{ id:"oraimo-freepods-3", category:"audio", title:"Oraimo FreePods 3", desc:"Affordable true wireless earbuds with good sound quality and comfortable fit.", img:"https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/52/6188302/1.jpg?5488" },
{ id:"oraimo-freebuds-2", category:"audio", title:"Oraimo FreeBuds 2", desc:"Ultra-budget true wireless earbuds with a lightweight design and long battery life.", img:"https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/10/5484791/1.jpg?5163" },
{ id:"jbl-tune-230nc", category:"audio", title:"JBL Tune 230NC", desc:"Compact TWS earbuds with active noise cancellation and JBL Pure Bass sound.", img:"https://m.media-amazon.com/images/I/61T2E2tBc9L._AC_SL1500_.jpg" },
{ id:"anker-soundcore-life-p2", category:"audio", title:"Anker Soundcore Life P2", desc:"Budget-friendly TWS earbuds with impressive sound quality and long battery life.", img:"https://m.media-amazon.com/images/I/61T2E2tBc9L._AC_SL1500_.jpg" },
{ id:"redmi-earbuds-3-pro", category:"audio", title:"Redmi Earbuds 3 Pro", desc:"Budget TWS earbuds with active noise cancellation and a comfortable fit.", img:"https://m.media-amazon.com/images/I/61D2Q6rVzL._AC_SL1500_.jpg" },
{ id:"oraimo-necklace-pro", category:"audio", title:"Oraimo Necklace Pro", desc:"Sleek neckband earphones with magnetic earbuds and long battery life for active users.", img:"https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/15/8891321/1.jpg?9668" },
{ id:"fiio-fd3-pro", category:"audio", title:"FiiO FD3 Pro", desc:"Premium wired IEMs with a 12mm dynamic driver and detachable cable for audiophiles.", img:"https://m.media-amazon.com/images/I/61T2E2tBc9L._AC_SL1500_.jpg" },
{ id:"sony-wf-c500", category:"audio", title:"Sony WF-C500", desc:"Compact TWS earbuds with Sony's DSEE audio enhancement and a comfortable fit.", img:"https://m.media-amazon.com/images/I/61T2E2tBc9L._AC_SL1500_.jpg" },

/* ---------------- ADDITIONAL KEYBOARDS (181-190) ---------------- */
{ id:"gama-k87", category:"keyboards", title:"Gama K87", desc:"Compact TKL mechanical keyboard with hot-swappable switches and RGB lighting.", img:"https://m.media-amazon.com/images/I/61b8KcLt8QL._AC_SL1500_.jpg" },
{ id:"newmen-gm610", category:"keyboards", title:"Newmen GM610", desc:"Wireless 60% mechanical keyboard with hot-swappable switches and a compact design.", img:"https://m.media-amazon.com/images/I/61b8KcLt8QL._AC_SL1500_.jpg" },
{ id:"tecware-phantom-87", category:"keyboards", title:"Tecware Phantom 87", desc:"TKL mechanical keyboard with Outemu switches and a sturdy metal frame.", img:"https://m.media-amazon.com/images/I/61b8KcLt8QL._AC_SL1500_.jpg" },
{ id:"rk-royal-kludge-rk68", category:"keyboards", title:"Royal Kludge RK68", desc:"Compact 68-key mechanical keyboard with wireless connectivity and hot-swappable switches.", img:"https://m.media-amazon.com/images/I/61b8KcLt8QL._AC_SL1500_.jpg" },
{ id:"akko-3084", category:"keyboards", title:"Akko 3084", desc:"84-key compact mechanical keyboard with Akko's proprietary switches and RGB lighting.", img:"https://m.media-amazon.com/images/I/61b8KcLt8QL._AC_SL1500_.jpg" },
{ id:"skyloong-gk68", category:"keyboards", title:"Skyloong GK68", desc:"Premium 68-key mechanical keyboard with a CNC aluminum case and hot-swappable switches.", img:"https://m.media-amazon.com/images/I/61b8KcLt8QL._AC_SL1500_.jpg" },
{ id:"dareu-a84", category:"keyboards", title:"Dareu A84", desc:"Compact 84-key mechanical keyboard with gasket-mount design and RGB lighting.", img:"https://m.media-amazon.com/images/I/61b8KcLt8QL._AC_SL1500_.jpg" },
{ id:"yunzii-yz75", category:"keyboards", title:"Yunzii YZ75", desc:"75% mechanical keyboard with a premium metal frame and hot-swappable switches.", img:"https://m.media-amazon.com/images/I/61b8KcLt8QL._AC_SL1500_.jpg" },
{ id:"z-88-keyboard", category:"keyboards", title:"Z-88 Keyboard", desc:"Compact 81-key mechanical keyboard with a unique layout and RGB lighting.", img:"https://m.media-amazon.com/images/I/61b8KcLt8QL._AC_SL1500_.jpg" },
{ id:"gama-k61", category:"keyboards", title:"Gama K61", desc:"60% mechanical keyboard with hot-swappable switches and a compact design.", img:"https://m.media-amazon.com/images/I/61b8KcLt8QL._AC_SL1500_.jpg" },
];

// 2. Rendering + filtering + pagination
document.addEventListener('DOMContentLoaded', () => {
  const catalogGrid = document.getElementById('catalogGrid');
  const noResults = document.getElementById('catalogNoResults');
  const tabButtons = document.querySelectorAll('.tab-btn');
  const searchInput = document.getElementById('catalogSearch');
  const clearBtn = document.getElementById('catalogClearBtn');
  const searchbarContainer = document.getElementById('searchbar');

  let activeCategory = 'all';
  let activeQuery = '';
  let currentPage = 1;
  const itemsPerPage = 12;

function categoryLabel(cat) {
  const map = { 
    audio: 'Audio', 
    keyboards: 'Keyboards', 
    wearables: 'Wearables', 
    monitors: 'Monitors', 
    mice: 'Mice & Workstation',
    'power-banks': 'Power Banks'
  };
  return map[cat] || cat;
}

  function render() {
    const filtered = products.filter(p => {
      const matchesCat = (activeCategory === 'all' || p.category === activeCategory);
      const matchesSearch = (p.title + ' ' + p.desc).toLowerCase().includes(activeQuery);
      return matchesCat && matchesSearch;
    });

    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageItems = filtered.slice(startIndex, endIndex);

    catalogGrid.innerHTML = '';

    if (filtered.length === 0) {
      noResults.classList.add('show');
      noResults.style.display = 'block';
    } else {
      noResults.classList.remove('show');
      noResults.style.display = 'none';
      const frag = document.createDocumentFragment();
      pageItems.forEach(p => {
        const article = document.createElement('article');
        article.className = 'card';
        article.dataset.title = p.title;
        article.dataset.category = p.category;
        article.dataset.desc = p.desc;
        article.innerHTML = `
          <div class="thumb"><img src="${p.img}" alt="${p.title}" loading="lazy"></div>
          <div class="card-body">
            <span class="tag">${categoryLabel(p.category)}</span>
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
            <a class="read-link" href="product-review.html?id=${p.id}">Full Review →</a>
          </div>
        `;
        frag.appendChild(article);
      });
      catalogGrid.appendChild(frag);

      // Add pagination controls
      const existingPagination = document.querySelector('.pagination-container');
      if (existingPagination) existingPagination.remove();

      if (totalPages > 1) {
        const paginationContainer = document.createElement('div');
        paginationContainer.className = 'pagination-container';
        
        // Previous button
        if (currentPage > 1) {
          const prevBtn = document.createElement('button');
          prevBtn.className = 'pagination-btn';
          prevBtn.innerHTML = '← Previous';
          prevBtn.addEventListener('click', () => {
            currentPage--;
            render();
            window.scrollTo({ top: document.querySelector('.section').offsetTop - 100, behavior: 'smooth' });
          });
          paginationContainer.appendChild(prevBtn);
        }

        // Page numbers
        const maxVisiblePages = 3;
        let startPage = Math.max(1, currentPage - 1);
        let endPage = Math.min(totalPages, currentPage + 1);
        
        if (currentPage === 1) {
          endPage = Math.min(totalPages, maxVisiblePages);
        } else if (currentPage === totalPages) {
          startPage = Math.max(1, totalPages - maxVisiblePages + 1);
        }

        // Show first page if not in range
        if (startPage > 1) {
          const firstBtn = document.createElement('button');
          firstBtn.className = 'pagination-btn';
          firstBtn.textContent = '1';
          firstBtn.addEventListener('click', () => {
            currentPage = 1;
            render();
            window.scrollTo({ top: document.querySelector('.section').offsetTop - 100, behavior: 'smooth' });
          });
          paginationContainer.appendChild(firstBtn);
          if (startPage > 2) {
            const dots = document.createElement('span');
            dots.className = 'pagination-dots';
            dots.textContent = '...';
            paginationContainer.appendChild(dots);
          }
        }

        for (let i = startPage; i <= endPage; i++) {
          const pageBtn = document.createElement('button');
          pageBtn.className = 'pagination-btn';
          if (i === currentPage) pageBtn.classList.add('active');
          pageBtn.textContent = i;
          pageBtn.addEventListener('click', () => {
            currentPage = i;
            render();
            window.scrollTo({ top: document.querySelector('.section').offsetTop - 100, behavior: 'smooth' });
          });
          paginationContainer.appendChild(pageBtn);
        }

        // Show last page if not in range
        if (endPage < totalPages) {
          if (endPage < totalPages - 1) {
            const dots = document.createElement('span');
            dots.className = 'pagination-dots';
            dots.textContent = '...';
            paginationContainer.appendChild(dots);
          }
          const lastBtn = document.createElement('button');
          lastBtn.className = 'pagination-btn';
          lastBtn.textContent = totalPages;
          lastBtn.addEventListener('click', () => {
            currentPage = totalPages;
            render();
            window.scrollTo({ top: document.querySelector('.section').offsetTop - 100, behavior: 'smooth' });
          });
          paginationContainer.appendChild(lastBtn);
        }

        // Next button
        if (currentPage < totalPages) {
          const nextBtn = document.createElement('button');
          nextBtn.className = 'pagination-btn';
          nextBtn.innerHTML = 'Next →';
          nextBtn.addEventListener('click', () => {
            currentPage++;
            render();
            window.scrollTo({ top: document.querySelector('.section').offsetTop - 100, behavior: 'smooth' });
          });
          paginationContainer.appendChild(nextBtn);
        }

        // Items count info
        const info = document.createElement('span');
        info.className = 'pagination-info';
        info.textContent = `Showing ${startIndex + 1}-${Math.min(endIndex, filtered.length)} of ${filtered.length} products`;
        paginationContainer.insertBefore(info, paginationContainer.firstChild);

        catalogGrid.parentNode.insertBefore(paginationContainer, catalogGrid.nextSibling);
      }
    }
  }

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-category');
      currentPage = 1; // Reset to first page on category change
      render();
    });
  });

  searchInput.addEventListener('input', (e) => {
    activeQuery = e.target.value.trim().toLowerCase();
    searchbarContainer.classList.toggle('has-value', activeQuery.length > 0);
    currentPage = 1; // Reset to first page on search
    render();
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    activeQuery = '';
    searchbarContainer.classList.remove('has-value');
    currentPage = 1;
    render();
    searchInput.focus();
  });

  // Inbound URL query param support
  const urlParams = new URLSearchParams(window.location.search);
  const externalQuery = urlParams.get('q');
  if (externalQuery) {
    searchInput.value = externalQuery;
    activeQuery = externalQuery.toLowerCase();
    searchbarContainer.classList.add('has-value');
  }

  render(); // initial load
});

// 2. Rendering + filtering + pagination
document.addEventListener('DOMContentLoaded', () => {
  const catalogGrid = document.getElementById('catalogGrid');
  const noResults = document.getElementById('catalogNoResults');
  const tabButtons = document.querySelectorAll('.tab-btn');
  const searchInput = document.getElementById('catalogSearch');
  const clearBtn = document.getElementById('catalogClearBtn');
  const searchbarContainer = document.getElementById('searchbar');

  let activeCategory = 'all';
  let activeQuery = '';
  let currentPage = 1;
  const itemsPerPage = 12;

  function categoryLabel(cat) {
    const map = { audio: 'Audio', keyboards: 'Keyboards', wearables: 'Wearables', monitors: 'Monitors', mice: 'Mice & Workstation' };
    return map[cat] || cat;
  }

  function render() {
    const filtered = products.filter(p => {
      const matchesCat = (activeCategory === 'all' || p.category === activeCategory);
      const matchesSearch = (p.title + ' ' + p.desc).toLowerCase().includes(activeQuery);
      return matchesCat && matchesSearch;
    });

    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageItems = filtered.slice(startIndex, endIndex);

    catalogGrid.innerHTML = '';

    if (filtered.length === 0) {
      noResults.classList.add('show');
      noResults.style.display = 'block';
    } else {
      noResults.classList.remove('show');
      noResults.style.display = 'none';
      const frag = document.createDocumentFragment();
      pageItems.forEach(p => {
        const article = document.createElement('article');
        article.className = 'card';
        article.dataset.title = p.title;
        article.dataset.category = p.category;
        article.dataset.desc = p.desc;
        article.innerHTML = `
          <div class="thumb"><img src="${p.img}" alt="${p.title}" loading="lazy"></div>
          <div class="card-body">
            <span class="tag">${categoryLabel(p.category)}</span>
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
            <a class="read-link" href="product-review.html?id=${p.id}">Full Review →</a>
          </div>
        `;
        frag.appendChild(article);
      });
      catalogGrid.appendChild(frag);

      // Add pagination controls
      const existingPagination = document.querySelector('.pagination-container');
      if (existingPagination) existingPagination.remove();

      if (totalPages > 1) {
        const paginationContainer = document.createElement('div');
        paginationContainer.className = 'pagination-container';
        
        // Previous button
        if (currentPage > 1) {
          const prevBtn = document.createElement('button');
          prevBtn.className = 'pagination-btn';
          prevBtn.innerHTML = '← Previous';
          prevBtn.addEventListener('click', () => {
            currentPage--;
            render();
            window.scrollTo({ top: document.querySelector('.section').offsetTop - 100, behavior: 'smooth' });
          });
          paginationContainer.appendChild(prevBtn);
        }

        // Page numbers
        const maxVisiblePages = 3;
        let startPage = Math.max(1, currentPage - 1);
        let endPage = Math.min(totalPages, currentPage + 1);
        
        if (currentPage === 1) {
          endPage = Math.min(totalPages, maxVisiblePages);
        } else if (currentPage === totalPages) {
          startPage = Math.max(1, totalPages - maxVisiblePages + 1);
        }

        // Show first page if not in range
        if (startPage > 1) {
          const firstBtn = document.createElement('button');
          firstBtn.className = 'pagination-btn';
          firstBtn.textContent = '1';
          firstBtn.addEventListener('click', () => {
            currentPage = 1;
            render();
            window.scrollTo({ top: document.querySelector('.section').offsetTop - 100, behavior: 'smooth' });
          });
          paginationContainer.appendChild(firstBtn);
          if (startPage > 2) {
            const dots = document.createElement('span');
            dots.className = 'pagination-dots';
            dots.textContent = '...';
            paginationContainer.appendChild(dots);
          }
        }

        for (let i = startPage; i <= endPage; i++) {
          const pageBtn = document.createElement('button');
          pageBtn.className = 'pagination-btn';
          if (i === currentPage) pageBtn.classList.add('active');
          pageBtn.textContent = i;
          pageBtn.addEventListener('click', () => {
            currentPage = i;
            render();
            window.scrollTo({ top: document.querySelector('.section').offsetTop - 100, behavior: 'smooth' });
          });
          paginationContainer.appendChild(pageBtn);
        }

        // Show last page if not in range
        if (endPage < totalPages) {
          if (endPage < totalPages - 1) {
            const dots = document.createElement('span');
            dots.className = 'pagination-dots';
            dots.textContent = '...';
            paginationContainer.appendChild(dots);
          }
          const lastBtn = document.createElement('button');
          lastBtn.className = 'pagination-btn';
          lastBtn.textContent = totalPages;
          lastBtn.addEventListener('click', () => {
            currentPage = totalPages;
            render();
            window.scrollTo({ top: document.querySelector('.section').offsetTop - 100, behavior: 'smooth' });
          });
          paginationContainer.appendChild(lastBtn);
        }

        // Next button
        if (currentPage < totalPages) {
          const nextBtn = document.createElement('button');
          nextBtn.className = 'pagination-btn';
          nextBtn.innerHTML = 'Next →';
          nextBtn.addEventListener('click', () => {
            currentPage++;
            render();
            window.scrollTo({ top: document.querySelector('.section').offsetTop - 100, behavior: 'smooth' });
          });
          paginationContainer.appendChild(nextBtn);
        }

        // Items count info
        const info = document.createElement('span');
        info.className = 'pagination-info';
        info.textContent = `Showing ${startIndex + 1}-${Math.min(endIndex, filtered.length)} of ${filtered.length} products`;
        paginationContainer.insertBefore(info, paginationContainer.firstChild);

        catalogGrid.parentNode.insertBefore(paginationContainer, catalogGrid.nextSibling);
      }
    }
  }

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-category');
      currentPage = 1; // Reset to first page on category change
      render();
    });
  });

  searchInput.addEventListener('input', (e) => {
    activeQuery = e.target.value.trim().toLowerCase();
    searchbarContainer.classList.toggle('has-value', activeQuery.length > 0);
    currentPage = 1; // Reset to first page on search
    render();
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    activeQuery = '';
    searchbarContainer.classList.remove('has-value');
    currentPage = 1;
    render();
    searchInput.focus();
  });

  // Inbound URL query param support
  const urlParams = new URLSearchParams(window.location.search);
  const externalQuery = urlParams.get('q');
  if (externalQuery) {
    searchInput.value = externalQuery;
    activeQuery = externalQuery.toLowerCase();
    searchbarContainer.classList.add('has-value');
  }

  render(); // initial load
});