# NOIRÉ — The Art of Coffee

## Quick start

Extract the entire ZIP before opening index.html. For editing, open the noire-coffee folder in VS Code and choose Open with Live Server. Alternatively, from the directory containing index.html, start Python on Windows with

    py -m http.server 8000

On macOS or Linux use

    python3 -m http.server 8000

Visit http://localhost:8000 in Chrome, Edge, Safari or Firefox. The site has no install step. Local fonts, JavaScript, images and frames are bundled. If a browser restricts local file access, use the HTTP option.

The direct file preview uses assets/vendor/noire.local.js. The HTTP version reads the source modules in js/ directly. After editing JavaScript, refresh the local file preview bundle from the project root with

    npx --yes esbuild@0.25.11 js/main.js --bundle --format=iife --minify --outfile=assets/vendor/noire.local.js

## Page guide

- index.html contains the hero, manifesto, coffee selector, 3D viewer, origins, four-step timeline, sensory wheel, brewing guide, gallery, journal, closing invitation and footer.
- collection.html filters by roast. Switch back to All to browse with the arrows or swipe. Open the detail dialog for a related roast and a link to the matching brewing guide.
- about.html includes the story, process, interactive seed study and principles.
- origins.html shows regional examples on a world map. Each example links to an independent Sucafina lot description for process and altitude. These are educational examples, with no supply relationship implied.
- ritual.html includes a dose calculator, equipment, steps and timer. Espresso uses a beverage yield ratio. The filter and press settings use water ratios. Selecting another method resets the clock.
- gallery.html includes filters and a lightbox. Use swipe, arrow buttons, keyboard arrows and Escape.
- journal.html contains five essays with topic filtering and search. Each essay has a shareable URL such as journal.html?read=2.
- contact.html includes FAQ, inquiry validation and newsletter validation. All forms are local demonstrations. Nothing is submitted or saved.

## Animation and rendering

The homepage uses a canvas with GSAP ScrollTrigger. FrameSequence in js/frame-sequence.js decodes four starter images and maintains a moving window of up to 18 desktop, 13 portrait or 7 low-memory decoded images, with additional requests in flight. Low-memory or data-saving devices sample every third frame. CSS provides the initial frame during decoding. Missing frames fall back to the nearest decoded neighbor. Reduced motion uses the final composition without scroll pinning. Reload after changing the system motion setting.

The separate WebGL2 study initializes near the viewport. Drag it or focus it and use the left and right keys. It pauses while offscreen and uses campaign imagery without WebGL2. js/studio.js contains shared procedural geometry and materials. The empty assets/models folder is reserved for optional 3D imports.

### Rebuild the sequences

1. Start the HTTP server. In desktop Chrome or Edge with WebGL2 enabled, open http://localhost:8000/tools/frame-generator.html.
2. Pick desktop or mobile. Drag the slider to preview a frame. Download frame saves one WebP. Export to folder uses the browser directory picker. Choose a fresh empty directory for each size. Existing matching filenames are overwritten.
3. Wait for Done. Confirm 180 files per size. Copy them into assets/frames/desktop and assets/frames/mobile respectively. Do not combine the two folders.
4. The deterministic scene in tools/generator.js uses stylized 3D materials, a modeled espresso stream and animated crema. It is not recorded product footage or a physical fluid simulation.
5. To substitute a professionally filmed sequence, export frame_0001.webp through frame_0180.webp in both directories. Use 1600 × 960 for desktop with the subject on the right and 720 × 1280 for portrait with the subject below the text. Preserve the four 45-frame beats of beans, grounds, extraction and reveal. Match exposure between shots. No script changes are needed for the same frame count and file names.

## Deployment checklist

- Publish the whole site directory on a static HTTP host. Replace https://noire.example in all Open Graph tags, sitemap.xml and robots.txt with the actual base URL. Confirm the host serves JS modules and WebP images with appropriate MIME types.
- Replace hello@noire.example with the real contact. No verified brand social URLs were supplied. Add them only when available.
- Connect the forms to a server and implement consent, error handling and confirmed responses before collecting messages or subscriptions.
- Review all product art before publication. The generated pouch fine print uses illustrative tasting notes. The website text follows the supplied roast profiles. Confirm actual origin and packaging details with the business.
- Test performance and keyboard navigation on your deployment. The scroll artwork is pre-rendered, so no WebGL is needed for the opening sequence.

## Assets and credits

- Fazenda Da Lagoa by Knase, Wikimedia Commons, resized and converted to WebP with display cropping and color treatment. https://commons.wikimedia.org/wiki/File:Fazenda_Da_Lagoa.jpg — CC BY 3.0 DE https://creativecommons.org/licenses/by/3.0/de/
- Remaining coffee scenes and packaging are AI-generated concept artwork made for this site. Gallery and product panels are exported as separate WebP images.
- Map outlines from Natural Earth public domain land geometry via world-atlas 2.0.2, converted with topojson-client 3.1.0 to an equirectangular SVG. https://www.naturalearthdata.com/
- Three.js 0.170.0 and Lenis 1.3.11 (MIT). GSAP and ScrollTrigger 3.13.0 under the GSAP standard license at https://gsap.com/standard-license/
- Fontsource Latin WOFF2 subsets of Bodoni Moda 5.3.1, Manrope 5.3.2 and Cormorant Garamond Italic 5.3.1. Font licenses are included in assets/vendor.
