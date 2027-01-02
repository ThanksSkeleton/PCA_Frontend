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

## “No CSS” CSS

Think of “no makeup” makeup. Use as much CSS as needed to make the page
feel like natural, ordinary HTML. Judge the result in the browser. A little
extra space between sections, adjusted paragraph margins, or subtly rounded
corners on a box can all fit. If the first thing you notice is a coordinated
theme or a grid of decorated cards, the styling has gone too far.

Start with browser defaults for typography, headings, backgrounds, and form
controls. Keep links underlined, visited links distinct, and keyboard focus
easy to see. Ordinary HTML lists, paragraphs, and tables do most of the work.
Skip retro decorations and the look of an in-universe school portal.

CSS is useful for arranging and viewing the material. Examples include
wrapping a gallery onto more rows on a phone, keeping a large image within
the viewport, comparing artwork side by side, and cropping or enlarging a
reference sheet.

Keep these intentional exceptions to the understated look.

- Use large, bold plus signs between pieces of artwork.
- Show restricted entries in red.
- In the GM view, show the “worst” quote in red and the “best” quote in blue.

## Home page and writing

The home page can be as short as the project title, “A *Masks* game run by
Chris,” and a list of links. Give players a direct route to the students.
As the rules and session guides become available, link them from the same
index.

Chris writes the site copy. AI must not invent copy. Use the supplied titles
and put Lorem Ipsum wherever copy is missing. Preserve Chris’s writing,
including character descriptions, banned playbook explanations, and GM quotes.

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
