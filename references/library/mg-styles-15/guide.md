# MG Styles 15

## Choose a style

- Ask the user to pick one style by number when they have not named one.

- Read the matching prompt file in `source/prompts/` before you describe that style in detail.

- Keep the style name and the prompt file name together so the user can check the source.

- Offer the 15 styles as a short list with number, English name and Chinese name.

- The 15 styles are 01 Frame-by-Frame / Line Boil, 02 Isometric 2.5D, 03 Flat Vector, 04 Line Art, 05 3D Render, 06 Shape Morph, 07 Sticker Explainer, 08 Cyberpunk HUD / FUI, 09 Collage / Cut-out, 10 Aurora and Glassmorphism, 11 Geometric Bauhaus, 12 80s Synthwave / VHS, 13 Pixel Art, 14 Liquid Motion and 15 Variety Captions.

- WARNING — two different numbering systems: the numbers 01–15 above are the catalog / display numbers (the same numbers the MG 风格目录 artifact and the user's pick phrases use). The prompt filenames use the original repo's own numbers, which do NOT match. Never pick a prompt file by matching its numeric prefix to the display number — e.g. display 03 Flat Vector is file `01-flat-vector.md`, not `03-isometric.md`, and display 12 Synthwave is file `10-synthwave.md`, not `12-aurora-glass.md`. Always match by style name using this table, and when the user gives only a number, confirm the style name with them before reading a file:

| Display no. | Style | Prompt file |
|---|---|---|
| 01 | 逐帧手绘 · 线条沸腾 / Frame-by-Frame / Line Boil | `05-cel-boil.md` |
| 02 | 等距 2.5D / Isometric 2.5D | `03-isometric.md` |
| 03 | 扁平矢量 / Flat Vector | `01-flat-vector.md` |
| 04 | 线条艺术 / Line Art | `02-line-art.md` |
| 05 | 3D 渲染 / 3D Render | `04-3d-render.md` |
| 06 | 形状变形 / Shape Morph | `08-morph.md` |
| 07 | 贴纸解说 / Sticker Explainer | `19-paperclip.md` |
| 08 | 赛博朋克 HUD / Cyberpunk HUD / FUI | `22-hud.md` |
| 09 | 拼贴剪纸 / Collage / Cut-out | `06-collage.md` |
| 10 | 极光玻璃 / Aurora and Glassmorphism | `12-aurora-glass.md` |
| 11 | 几何包豪斯 / Geometric Bauhaus | `09-bauhaus.md` |
| 12 | 合成波 · VHS / 80s Synthwave / VHS | `10-synthwave.md` |
| 13 | 像素风 / Pixel Art | `20-pixel.md` |
| 14 | 液态流动 / Liquid Motion | `07-liquid.md` |
| 15 | 综艺字幕 / Variety Captions | `18-hanazi.md` |

- The example films are HAND MADE, ISOPOLIS Let the City Grow, popwise One Dot, ATELIER LINEA One Line, soft Soft Landing, morphe One Shape Every Story, How Many Elements Hide in a Phone, KESTREL-9 Target Acquired, NOGGIN Quarterly, Aurora Think in Light, KONSTRUKTION 20 Beats, NEON DRIVE Midnight 1986, PIXEL QUEST, drop It All Starts with a Drop and Miaowu Diary EP.07 in the same order as the list above.

- Style 15 is vertical 9 to 16 and the other styles are horizontal unless the user asks for a different size.

## Use a style for a Muse video

- Use the chosen style only as a visual guide for a Muse native video when the user wants a quick short video.

- Tell the user that a Muse native video will follow the look and mood of the style but will not copy the coded film frame by frame.

- Keep the video short and use the style name in the video prompt.

- Ask the user for the topic, the words on screen and the mood before you generate the video.

## Use a style for a coded film

- Use the coded route only when the user asks for an exact code built film or a product film that needs precise control.

- Read `source/template.md` and `source/rubric.md` before you start a coded film.

- Read the full prompt file for the chosen style and follow its output spec, technical route, creative seed and signature features.

- Keep the signature features unchanged because they make the style recognisable at a glance.

- Replace only the story, brand name, copy and colours with the user version.

- Tell the user that the coded route needs Node.js, Chrome and ffmpeg, and that the 3D style also needs Blender.

- Tell the user that the same prompt gives a different film on each run and that one run usually does not reach the finish of the original film.

- Do not claim that a coded film is ready until you have rendered it and checked the output.

## Source and limits

- The source is Vincentwei1021/mg-styles-15 at https://github.com/Vincentwei1021/mg-styles-15 and the code, prompts, docs and films are under the MIT License.

- The original films use code for the picture and the sound and use no image or video generation.

- The font files are not in the repository, so lettering can differ from the original films without those fonts.

- The showcase page is https://vincentwei1021.github.io/mg-styles-15/ for watching all 15 films with sound.
