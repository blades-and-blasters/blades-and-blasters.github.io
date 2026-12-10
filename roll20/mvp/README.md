# Blades & Blasters — Roll20 Native MVP

**Rules content:** v0.3.52 (unchanged game mechanics). **Repository update:** v0.3.54. This is a private custom-sheet prototype, not an approved published Roll20 community sheet.

## Install

1. Create a fresh private test game in Roll20. The game creator needs access to the custom character sheet editor (Roll20 Pro/Elite as applicable); players need no Mod access.
2. Open the campaign's Game Settings, choose the Custom character sheet, then paste the entire `sheet.html` into HTML Layout and `sheet.css` into CSS Styling. Save. This is a traditional HTML/CSS sheet with embedded Sheet Workers, using the traditional `sheet-` CSS class convention. No separate JavaScript paste, API sandbox, external compendium, or website account is needed. Use the traditional/legacy sheet rendering option if Roll20 offers a choice.
3. Launch the game and create a **new blank** Journal character with appropriate player permissions. Existing import-alpha character journals are not migrated. Do not install the old `importer.js` or paste any JSON or chat commands.

Reference: https://help.roll20.net/hc/en-us/articles/360037773413-Intro-to-Sheet-Development . Custom sheet installation and public community sheet approval are separate from use by players. Live Roll20 validation is still required.

## Player creation

- On a blank sheet, choose Start player character. Enter the name (rename the Journal entry itself if needed), class and target level. New players should begin at level 1 unless the GM directs otherwise.
- Roll six scores using the native Roll20 dice button, then assign the displayed results. The sheet does not automatically assign rolled scores. GM-approved manual scores are also supported.
- Choose class skills (Agents can choose any real skill), applicable Expertise, stance/style, and starting-package choices. Click **Apply class starting package to draft** to equip the starting loadout; this is free. On first confirmation, the class package and individual Field Kit contents enter inventory, with 1,500 credits and five Supplies. Starting equipment is never granted again on level-up.
- Select Force abilities, Gadget allocation and eligible subclass abilities using the built-in pickers. Choosing a library entry displays its rules; Learn/Select/Equip adds it. Gadgets are class features, not purchasable equipment. At level 3 choose the subclass; at applicable ASIs assign two points and select the relevant talent tier. Only the selected subclass's talent tree is shown.
- Review the statistics and any validation warnings; Confirm & enter play. Incomplete or experimental builds require the explicit GM-approved exceptions checkbox. This is a player-visible acknowledgement, not a permission check enforced by the server.
- Changing setup fields only changes the draft until confirmation. Cancel restores the last committed build. No website import or JSON is exposed.

## Leveling and play

Click **Level up** from the tabs, choose new skills/abilities/talents as appropriate and confirm. Average HP is calculated by default. During a one-level advancement, Roll next-level hit die rolls natively and sets the cumulative adjustment from the prior level; manual adjustments and direct high-level creation also work. HP remains at zero if downed; a positive increase in max HP increases current HP by that same amount, preserving prior damage. Resource pool increases preserve spent capacity; current inventory, credits, custom play rows and notes are preserved. Gadgets with simple fixed use counts retain spent uses when unequipped/re-equipped.

Combat, Abilities, Skills, Gear and Notes/NPC edit tabs retain native attack/damage/critical rolls, check/save rolls, initiative, selected rules, editable current resources and notes. Advantage/disadvantage and a situational modifier are available. Hit Dice, death save successes/failures, HP, exhaustion and Supplies are tracked manually. Resource-only rest buttons refresh explicitly supported pools (e.g. Force Points, Energy Cells, Action Surge and simple fixed Gadget uses); confirm the rest and applicable Supplies yourself. They intentionally do not heal, spend Supplies or automatically reduce Exhaustion. Complex recovery, Focus/Impulse distributions, conditional discounts and extra-use Gadgets are manual.

The Gear tab can add catalogue equipment as already owned or buy it at its listed price. Buying checks credits; equipping gear is not itself a purchase. Equip/configure armor and up to four weapon slots in Character setup. Modification compatibility and slot usage use the shared configuration engine; actual modification acquisition/cost bookkeeping is manual. Inventory quantities and custom rows are editable. Automatic ownership enforcement is outside this MVP. Manual situational bonuses may be entered in skill/save fields or roll queries; use setup to update the permanent build. Generated rows are refreshed on Apply, so permanent custom rules/attacks should be added in separate manual repeating rows rather than editing a generated one. Manually selected conditional abilities require adjudication.

## NPCs and companions

Create a new blank journal and select Open bestiary / companion setup. Choose an enemy and populate it, or create a custom NPC. All 70 canonical enemy packets include stats, actions, traits, EP and tactics. Explicit simple weapon attacks have native rolls; complex or ambiguous effects retain their complete descriptions. NPC statistics, skill training and custom rows can be edited directly. Important: one Journal entry per independently tracked creature; no automated token creation or linking.

The companion selector initializes a Light/Medium/Heavy Companion Droid chassis or Alchemical Horror base at an owner level. It includes relevant owner feature text, but is **not a full companion advancement engine**: HP estimates, movement assumptions, chosen skills, ASIs, plating, weapon attacks, Gadget budgets, mutations and shared two-droid capacity need manual review. Shields on droids are set to zero until combat. The Alchemist owner can select mutations/overloads in character setup; apply the selected effects manually to the creature's separate sheet.

## MVP boundaries / live test checklist

No Mod Scripts, cross-character automation, token placement, automated damage/conditions, runtime website requests, ship/speeder sheets or external compendium. Baseline calculations share the website's engine; situational and some specialized passive effects are not computed. Native character progression does not implement every conditional class feature as executable code. Not a replacement for the GM. This is a traditional custom sheet rather than a Roll20 Charactermancer submission.

Before running a campaign, verify in an actual private Roll20 game: the setup opens, class/subclass visibility follows selection, native roll score/hit die callbacks work, level-up preserves live HP/resources/gear, fixed-cost resource spending/rest buttons, inventory purchases, NPC creation/rolls, and stylesheet rendering at a typical sheet window width. Offline tests do not prove Roll20 sanitization, worker scheduling, actual attribute persistence, chat-template rendering or browser layout. Custom sheet code has not been installed in a real Roll20 game by the developer.

## Maintenance (repository source package)

From the project root with existing TypeScript development dependencies:

```
node scripts/build-roll20-mvp.mjs
node scripts/test-roll20-mvp.mjs
```

The generator compiles the shared TypeScript rules, character calculator and equipment configuration engine into a bundled worker. The NPC/PC row formatter is reused from `client/src/lib/roll20Export.ts`, but its legacy chat command helper is excluded from the generated sheet. Canonical source data are bundled at build time, not retrieved from the website during use. `starting-equipment.mjs` is an explicit ID-based counterpart to the current Character Creation page's package list; update it if the starting packages change. Source versions before v0.3.54 had a literal "Any" Agent skill bug, fixed by the shared `classSkillOptions` function. The older import-based alpha files are legacy only; the website's legacy import buttons have been removed. No changes to the game mechanics.

## Offline verification

- All sixteen class/subclass routes (288 committed levels from 1 to 18) passed without validation overrides.
- All seventy native NPC selections match canonical statistics and row counts.
- Four companion bases and custom NPC creation, starting gear, native dice callbacks (mocked), rolled HP, draft cancellation, credits/stock purchase, custom row preservation, spent resources and Gadget re-equipping, legacy overwrite protection passed.
- Existing Workshop/core smoke and 7,453 encounter-generator tests passed.
- Actual Roll20 runtime and browser layout not tested.
