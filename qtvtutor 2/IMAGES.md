# QTV Tutor: images and video

Every slot already works: until a file exists, a branded gradient placeholder shows with the file name it expects.
Drop files into `public/` with **exactly** these names. Use JPG/WebP for photos and MP4 (H.264) for video.

General rules for every image
- Modest dress, hijab for women and girls, no music instruments, no faces of real people you don't have permission for.
- Warm, natural light. Leave space so the caption chip in the bottom-left corner doesn't cover the main subject.
- Never show Quranic text that is AI-generated: models garble Arabic. Use real photos of a Mushaf, or crop so text is unreadable/out of focus.
- Export at about 2000px wide and under 400 KB (squoosh.app).

## Photo gallery: `public/images/`

| File | Shape | Higgsfield prompt | Stock search (Unsplash/Pexels) |
|---|---|---|---|
| `kid-learning.jpg` | 4:3 large | "8-year-old Muslim boy in a kufi smiling at a tablet on a wooden desk at home, headphones on, soft window light, shallow depth of field, cinematic, warm emerald and gold tones" | "muslim child online class", "kid tablet headphones learning" |
| `female-tutor.jpg` | 1:1 | "Muslim woman teacher in a dark green hijab wearing a headset, teaching on a laptop video call, bright tidy room, bookshelf behind, warm smile, photorealistic" | "hijab teacher laptop", "woman headset online teaching" |
| `mushaf.jpg` | 1:1 | Use a REAL photo: an open Mushaf on a wooden rehal with golden-hour light, text out of focus | "quran rehal", "open quran light" |
| `family.jpg` | 1:1 | "Mother in hijab and daughter sitting together on a sofa looking at a tablet, cozy living room, evening lamp light, candid, photorealistic" | "mother daughter tablet hijab" |
| `app-phone.jpg` | 1:1 | Use a REAL screenshot of the QTV app placed in a phone mockup (mockuphone.com) | — |

## Video loops: `public/video/`

| File | Where | Higgsfield prompt (6–10 s, seamless loop, no text, no people) |
|---|---|---|
| `hero.mp4` | Hero background, 25% opacity | "slow dolly through a dark emerald Islamic geometric lattice, gold light rays passing through mashrabiya, floating dust particles, violet rim light, cinematic, seamless loop" |
| `classroom.mp4` (optional) | Behind the classroom demo | "abstract liquid glass blobs in emerald, violet and rose slowly merging on a pale background, soft caustics, 4k, seamless loop" |
| `cta.mp4` (optional) | Final free-trial section | "soft dawn light over a quiet mosque courtyard with geometric tiles, gentle camera drift, warm gold haze" |

Encode: `ffmpeg -i in.mp4 -an -vf scale=1920:-2 -c:v libx264 -preset veryfast -crf 26 -movflags +faststart hero.mp4` (target under 4 MB).

## Your own photos (best option)
Real tutors and students always convert better than AI images. Ask families for written permission, and prefer shots from behind or from the side for children.
