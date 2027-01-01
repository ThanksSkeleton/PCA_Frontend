# Prime City Academy frontend style guide

## What the site is for

Chris runs the game over Discord. While he talks, players browse the roster,
open a portrait, and ask questions like “Is SuperPosition related to that
other Quasar guy?” A player who hears a name should be able to find the face,
open the character page, and share its link in the call.

The current reference is an old academic personal website. The author has
spent a great deal of time on the subject and very little on decorating the
page. Each hero brings their own palette, silhouette, and personality. Let
the illustrations and writing give the site its character. Using browser
defaults also leaves more time to work on the game.

## The “no CSS” look

Use the browser’s own typography, headings, background, margins, underlined
links, visited colors, focus indicators, and form controls. Ordinary HTML
lists, paragraphs, and tables do most of the work. There’s no need to add
retro decorations or make the site look like an in-universe school portal.

CSS is useful for arranging and viewing the material. Examples include
wrapping a gallery onto more rows on a phone, keeping a large image within
the viewport, comparing artwork side by side, and cropping or enlarging a
reference sheet. Leave the visual treatment of the surrounding page to the
browser.

## Home page and writing

The home page can be as short as the project title, “A *Masks* game run by
Chris,” and a list of links. Give players a direct route to the students.
As the rules and session guides become available, link them from the same
index. Include a straightforward credits and AI usage link explaining how
AI contributed to the art and site.

Write in Chris’s own voice. A personal observation about running the game
belongs here. A promotional pitch, a string of dramatic questions, or a
caption explaining what “Meet the Students” means can be left out. Simple
pages can be short.

## Character select

Use a borderless thumbnail gallery. **The portrait is the tile.**

- Arrange consistently cropped square headshots in a left-aligned grid that
  wraps to fit the screen. Around 128 × 128 pixels is a starting point.
- Put the hero’s name immediately below the portrait, centered and always
  visible. Make the portrait and name one ordinary link to the character’s
  own page. Players can then share that page directly over Discord.
- Add the playbook in plain italics below the name where it helps players
  choose. Leave a small gap between entries and skip card backgrounds,
  frames, shadows, and custom hover effects.
- Use ordinary links or native controls to switch between Playbooks,
  Premades, and NPCs.

## Both frontends and future branding

The AI and non-AI frontends share this presentation. The available artwork
can change what appears on a page and how players inspect it. For example,
one version might show a portrait and visual aids while the other offers
front, side, and back views from a turnaround sheet.

Share semantic HTML and layout CSS where practical. Keep meaningful class
names even when they have no styling today. If paid games bring in players
who encounter the site before meeting Chris, school branding may make sense.
That decision can wait until the audience changes.
