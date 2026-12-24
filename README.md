# Starfield Leveling Curve

This page shows how much experience (XP) each Starfield level needs, from level 1 to 1,000. It also explains how the game works that number out and shows the badge the game draws beside your level, for every level up to 326.

**View it here:** https://taosecurity.github.io/starfield-leveling-curve/

For AI assistants: [AGENTS.md](AGENTS.md) describes the files in this repository.

## Example

Say your character just reached level 100 and you want to know how far level 101 is.

1. Open the page, type 100 in the "Jump to level" box under "Every level", and press Enter.
2. The row for level 100 says the next level needs 10,710 XP, that a character has earned 479,365 XP in total on reaching level 100, and that the step from level 99 grew by 145 XP.

The same numbers are in the CSV file. Its header and the row for level 100 read:

    Level,XP to the next level,Total XP on reaching this level,Step from the level before,Seen in the game,Badge
    100,10710,479365,145,,screenshot

## What's on the page

- **Summary.** The key numbers and a short explanation of the curve.
- **The curves.** Two charts, the XP for the next level and the total XP, with range buttons and values on hover.
- **How the game works it out.** The formula and the three game settings it uses (fXPStart, fXPBase and fXPExpMult).
- **How the badge shows your level.** The three badge layers (hundreds, tens and units) and how they stack.
- **Badge gallery.** The badge for every level from 1 to 326.
- **Every level.** A table of levels 1 to 1,000, with a jump box. The CSV download holds the same numbers.

What's new: see the top of the [live page](https://taosecurity.github.io/starfield-leveling-curve/).

## Files

- `index.html` is the whole page, with its CSS and scripts in `assets/`.
- `starfield-xp-curve.csv` holds levels 1 to 1,000.
- `badges/` holds one PNG per level, `level-001.png` to `level-326.png`.
- `layers/` holds the 40 badge layer images (backgrounds, stripes and stars).

## Found a mistake?

Open an issue: https://github.com/taosecurity/starfield-leveling-curve/issues

## Credits

- **The formula** comes from BaronMcChicken's post ["Leveling XP Curve"](https://www.reddit.com/r/Starfield/comments/16hck11/leveling_xp_curve/) on r/Starfield (2023-09-13) and his [Starfield Leveling Curve spreadsheet](https://docs.google.com/spreadsheets/d/19ktBzhGsLIEvrtMXErPUQdTea8aEiF-NfZg-RofVAHs/edit#gid=320373892). The page's numbers are computed from the formula and match his spreadsheet for all 1,000 levels.
- **The badge images for levels 1 to 260** are Darth Vader's screenshots from the Steam guide ["Starfield XP Table"](https://steamcommunity.com/sharedfiles/filedetails/?id=3035744704) (2023-09-14). That guide's XP table is the second check of the numbers.
- **The 40 badge layer images** come from саша's Steam guide ["Starfield Level Badges"](https://steamcommunity.com/sharedfiles/filedetails/?id=3282739560) (2024-07-05). The badges for levels 261 to 326 were built for this page by stacking those layers, and the page quotes that guide's facts about higher levels.
- **The game settings** were read from the game's own files for game version 1.16.244.0.

Richard Bejtlich of [Richard Presents Starfield Essentials](https://www.youtube.com/@RichardBejtlich) made this page with Claude, Anthropic's AI model. More tools and references are on the [Richard Presents Development Hub](https://taosecurity.github.io/).

## License

This is an unofficial page, not made or endorsed by Bethesda. Starfield is a trademark of ZeniMax Media. The badge art belongs to Bethesda, and the badge screenshots and layer images are credited to the guide authors above. They are not covered by this repository's license.

The page's own code (layout, charts, menu and table) and the computed numbers in the CSV are under the MIT license; see [LICENSE](LICENSE). Starfield and its names, text and data belong to their owners.
