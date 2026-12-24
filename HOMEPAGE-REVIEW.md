# Storefront design review

Use the local `design/corporate-redesign` branch. Run `npm run dev` and open the URL printed by Vite.

## Product showcase references

| Site and recognition                                                                                                    | Design choice for Allen-Bailey                                                                                                                                                                                                                                          |
| ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Cartier, Find Your Love](https://www.csswinner.com/details/cartier-find-your-love/19053), CSS Winner Site of the Day   | [Decimal's guided bracelet configurator](https://decimalstudios.com/projects/cartier-design-your-love-bracelet) puts a personal choice at the center of the experience. Give a visitor a tag to personalize in the tag studio and carry the same design into the quote. |
| [My Little Storybook](https://lusion.co/projects/my_little_story_book/), Lusion, 2022 Webby winner                      | Connect an illustrated object to a larger scene. Here the mountain on the tag echoes the landscape behind it, while the cord anchors its motion.                                                                                                                        |
| [B&O Play x Rapha](https://springsummer.dk/beoplay-rapha), Awwwards Site of the Day                                     | The cycling story connects the headphones to the people using them. Show the printed mountain beside the surrounding landscape, the label on the bottle and the tag against jacket fabric. Keep the quote link in place across all three scenes.                        |
| [Setaprint](https://www.commarts.com/webpicks/setaprint), Communication Arts Webpick                                    | Its ink simulation makes an unfamiliar trade tangible. Let visitors move a loupe across printed details and bring four ink layers into alignment themselves.                                                                                                            |
| [Kanak Naturals](https://www.cssdesignawards.com/sites/kanak-naturals/45795/), CSS Design Awards Website of the Day     | Scrolling reveals the products in three dimensions. Use ordinary page scrolling to bring the ink layers together. Once someone touches the slider, leave the position under their control.                                                                              |
| [Miro Print Brokers](https://cssdesignawards.com/sites/miro-print-brokers/42821/), CSS Design Awards Website of the Day | Its animated color treatment makes printing memorable. Concentrate vivid color in the samples, process inks and actions. Keep the surrounding surfaces quiet.                                                                                                           |

## Homepage

The [Blue Label Packaging homepage](https://www.bluelabelpackaging.com/) inspired the numbered alternating product rows, quotation, market tiles, photograph of a printer, related reading, contact band and grouped footer. Use Allen-Bailey destinations throughout. The Port & Co. brief is fictional and must stay labeled.

The [Adobe poster reference](https://www.adobe.com/products/photoshop/media_1340b3c85ba9534cf6829a526caaabdd7709e6836.png?width=2000&format=webply&optimize=medium) inspired the bold type and overprinted photography. The overlays use the [21 stock colors](src/lib/data/stockColors.ts) in both palettes. Teal stays on interface controls.

Check the homepage hero in both themes against the [Shadcn Space product hero](https://shadcnspace.com/animated-blocks/flavoured-gummy-bottles-hero-90). On desktop, four overlapping photos move from top to bottom beside the headline. On phones, three photos move left to right above a picker that spans the content width. Select each of the six thumbnails by touch or keyboard. Check that the active thumbnail grows and its background matches the photo overlay in both themes. The product name uses the original stock color in both themes. In light mode, check the black shadow at 30% opacity with a 1px vertical offset and 2px blur. Dark mode has no shadow. Check that the product name has no outline or band. During manual selection and autoplay, check that the incoming name slides down from above as the old one exits below. The mask stays in place before, during and after each change. Both names soften in the extra space above and below the line, leaving the resting letters fully visible. The rest of the headline should stay still. Try skipping several products and wrapping back to the first. Confirm the incoming photos grow along the same path and each visible photo remains clickable. Check that the thin bar under the selected thumbnail fills over seven seconds, then advances to the next product. Hover over a photo or the picker for longer than seven seconds and confirm that leaving resumes the remaining countdown. Picking another product starts a fresh interval. Keyboard focus, an open drawer and a hidden tab pause rotation. Reduced motion keeps the picker manual.

Open each photo and check that a drawer slides in from the right with the matching description and destination. Try clicking outside the drawer, pressing Escape and using the close button. Check that focus returns to the product. Check that reduced motion skips the transitions and that the photos still link to product pages with JavaScript disabled.

At desktop widths, check the logo and navigation against the theme background. Scroll down with the pointer below the top quarter of the window. The fixed header should slide away, then return with a solid background when you scroll up, move the mouse into the top quarter or tab into the header. Check the larger desktop logo and header at 1280px. Hover over Search to preview the dropdown, then click or press Enter to focus the field. Escape should return focus to Search. Open Products and hover over Labels to see the shortcuts enter in sequence. Tab into the shortcuts to check focus. Check that buttons stay level on hover. On mobile, look for the heading above the product photos, three initial market tiles with a load-more control and collapsible footer links. Check hover, focus, touch, reduced motion, the header search and the quote link in light and dark mode with each palette.

Check the product, market and Related Articles cards, then the newsroom links, About photos, Work gallery and print inspection areas. At rest, look for a stock-color band over each grayscale photo. Hover or use keyboard focus to fade the band away and restore the original colors. On exit the band and grayscale should return. Check that the market captions stay in place, the carousel repeats the first article with the same stock and reduced motion makes the changes immediate. Enlarge a photo to check that the viewer shows the original image. Keep actual color samples, print proofs, editable designs and order previews free of decorative tints.

The product cutouts, market imagery and illustrative proof-checking photo are in `static/images/landing`. The hero no longer plays the [industrial printing footage by Kuba Grzybek on Pexels](https://www.pexels.com/video/close-up-of-an-industrial-printing-machine-working-11730362/). The pictured equipment and operator do not document Allen-Bailey equipment or staff. The message panel can open an email draft or pass the message to the existing contact form without adding text to the URL. Account ordering stays behind sign-in.

## Work and sample tools

Open `/work` for the interactive examples. The percentage describes the share of U.S. states served, calculated from 50 of 50 states. It is unrelated to shipments or delivery performance.

[Shadcn Space Hero 77](https://shadcnspace.com/animated-blocks/hero-collection-orbiting-card-cloud-hero-section-77) inspired the full-width gallery. Watch 24 photographs enter clockwise, then follow the outer photos to both edges. The inner photos should fade behind the centered headline and its underlined italic phrase. Phones have two loops to keep the quote links clear.

Scroll in both directions, hover to slow the photos and open one with a click or Enter. Escape should return focus to that photo. Check the pause control next to the sample brands stops both loops and the marquee. Enable reduced motion and check the photos remain selectable without moving.

Use the product tiles by keyboard and pointer. Look for fine line patterns over each photo and a clear focus indicator. Follow the finishing link over the full-width image, then scroll to the four figures.

### Illustrative work

The six brand marks, two case studies, three carousel stories and their project figures are fictional. Keep their disclosures visible. Before substituting actual customer work, confirm the names, images and figures with the customer. The historical Kelly Bros. Nurseries account is separate from these examples.

Advance the stories with the arrow buttons and swipe horizontally on a phone. The counter should wrap in both directions. On the Terra and Forma examples, open **Inspect print**, move the lens with a pointer or arrow keys and close with Escape. Try the same interaction on the beverage page.

### Interactive samples

Choose **Personalize this tag**. Try two lines of copy, switch between brass and zinc, and compare black and white elastic. The printed name should appear on both sides. Check that **Flip tag** turns the sample around the eyelet and reduced motion swaps faces immediately. The full photograph stays available when the interactive texture cannot load.

Follow **Get a quote for this tag**. Check the message, email fallback and **Save both sides (PNG)**. The PNG is a visual reference for a conversation with sales. It is not print-ready artwork. The form carries a text description. Visitors can attach the image themselves if they choose to email. The browser keeps choices in history state for Back navigation. Check that a fresh visit to Contact opens a blank form and that the website URL contains no customer copy.

Scroll to **Inside the press** and watch the four ink layers align. Try the slider with Home, End and the arrow keys. Change the design, scroll away and return to check the position holds. Reduced motion starts with the layers aligned. The demonstration approximates color separation for the screen. Use a physical proof to evaluate the actual inks and stock.

- Follow **Request a quote** to the inquiry form. Check the email link when form delivery is unavailable.
- Check the shipping globe on Work and the archive on About.
- Turn JavaScript off and follow the product and quote links. The text and links should remain available.
- On smaller screens, check that the navigation opens and closes and that selecting a product dismisses the menu.

## Inside pages

- Follow a chapter link in the artwork guide. The full text stays visible. On the attachments product page, open a different finish and confirm that the photograph changes with it.
- Switch between the photo concept and the live preview. Change the patch color on the photo and try flat artwork on the beverage page. Verify the previous selection survives a trip back to the photo.
- Use the chapter links on a capability or market page. Try a material, change an ink channel, flip a tag and open the stock sample picker.
- Open a company archive image, read a newsroom preview, and check the directions link on Contact.
- Use the footer's **Appearance** control to check light, dark and device settings. In both palettes, check the black-and-white topic covers against the full-color stock samples, patch picker, print proofs and design tools. Enlarge a stock sample to confirm its color is preserved.
- With demo access enabled locally, sign in, filter previous orders, review a reorder and open the empty cart. The demo does not submit live orders or accept payments.

## Imagery

The [gallery images](src/routes/work/_components/SiteHero/photography.md) and [application studies](src/lib/data/product-studies.md) are generated concepts. Check the examples against available products and replace them with approved production photography where appropriate before publishing. Use physical samples for color matching.

## Tag image checks

Inspect both tag shoulders, the square bottom corners and the reinforcement around the hole in each full-size image. Judge the 2:1 ratio on the paper, excluding the string and the scene. Test the patch picker with red and white on both phone and desktop. The manila paper and blue background should retain their original colors. Check the paper reinforcement under both eyelet finishes on each side of the studio preview and saved PNG.

The stock gallery uses the supplied production paths. Regenerate its 21 examples with `node scripts/composite-stock-photos.mjs`. The legacy tag and label pairing and the illustrative cord reel, centenary and industrial print shop scenes were regenerated alongside the product studies. The historical archive photos are unchanged.
