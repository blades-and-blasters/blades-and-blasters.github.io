// Onboarding for people who have never played a tabletop roleplaying game.
// Reference rules remain authoritative; the examples here teach how to use them.
import { skills } from './skills';

export const beginnerGuideHref = '/getting-started?guide=beginner';
export const beginnerGuideTitle = 'New to Tabletop RPGs?';
// Educational examples only; these do not override actual combat or saving throw rules.
export const beginnerDieSizes = [4, 6, 8, 10, 12, 20] as const;
export function rollBeginnerDie(sides: typeof beginnerDieSizes[number], random = Math.random): number {
  return Math.floor(random() * sides) + 1;
}
export function beginnerCheckResult(die: number, modifier: number, dc: number) {
  const total = die + modifier;
  return { total, success: total >= dc };
}

export const beginnerGuideIntro = 'Never played a tabletop roleplaying game before? Start here. This guide takes you from what a tabletop RPG is, through the dice, character sheets and rules of Blades & Blasters, to preparing for your first session. You do not need to have played another system or know the entire Star Wars setting.';

interface BeginnerTopic {
  id: string;
  title: string;
  body: string;
  supplement?: 'dice' | 'check' | 'advantage' | 'attack' | 'map' | 'checklist' | 'next';
}

const abilityAbbreviations: Record<string, string> = {
  Strength: 'STR', Dexterity: 'DEX', Constitution: 'CON', Intelligence: 'INT', Wisdom: 'WIS', Charisma: 'CHA',
};

const skillExamples: Record<string,string> = {
  Athletics: 'Climbing, swimming, jumping or grappling.',
  Intimidation: 'Coercing someone through threats or a display of force.',
  Piloting: 'Operating a speeder or starship.',
  'Sleight of Hand': 'Planting, concealing or manipulating small objects.',
  Stealth: 'Moving quietly or avoiding detection.',
  Investigation: 'Interpreting evidence and finding connections.',
  Lore: 'Recalling history, cultures or galactic knowledge.',
  Perception: 'Noticing a hidden creature, distant sound or environmental detail.',
  Technology: 'Repairing a droid or slicing (hacking) a computer.',
  'Animal Handling': 'Calming or controlling an animal.',
  Insight: 'Reading intentions and behavior.',
  Medicine: 'Treating injuries or stabilizing the dying.',
  Survival: 'Tracking, navigating wilderness or avoiding environmental danger.',
  Deception: 'Concealing the truth convincingly.',
  Performance: 'Entertaining an audience.',
  Persuasion: 'Convincing someone through negotiation or argument.',
};

// Use the canonical skill-to-ability mapping, especially Perception (INT) and Intimidation (STR).
export const beginnerSkillRows = Object.keys(abilityAbbreviations).flatMap(ability =>
  skills.filter(skill => skill.ability === ability).map(skill => ({
    name: skill.name, ability, abbreviation: abilityAbbreviations[ability], example: skillExamples[skill.name] ?? skill.description,
  }))
);

const skillTable = [
  '| Skill | Ability | Example application |',
  '|---|---|---|',
  ...beginnerSkillRows.map(skill => `| ${skill.name} | ${skill.abbreviation} | ${skill.example} |`),
].join('\n');

export const beginnerChecklist = [
  { title: 'Campaign', items: [
    { id: 'premise', label: "I understand the campaign's premise and starting level." },
    { id: 'cooperate', label: 'I know why my character is working with the party.' },
    { id: 'expectations', label: 'I understand the group’s expectations and boundaries.' },
  ]},
  { title: 'Character sheet', items: [
    { id: 'sheet', label: 'I have a completed character sheet.' },
    { id: 'statistics', label: 'I know where to find my HP, Armor Class, Initiative and movement speed.' },
    { id: 'skills', label: 'I know which skills I am proficient in.' },
    { id: 'features', label: 'I have read the abilities available at my current level.' },
    { id: 'resource', label: 'I understand my class’s primary resource, if it has one.' },
  ]},
  { title: 'Basic mechanics', items: [
    { id: 'check', label: 'I know how to make an ability check or saving throw.' },
    { id: 'attack', label: 'I understand attack rolls and damage rolls.' },
    { id: 'turn', label: 'I understand movement, Actions, Bonus Actions and Reactions.' },
    { id: 'rest', label: 'I understand how resting and Supplies work.' },
  ]},
  { title: 'Equipment and logistics', items: [
    { id: 'gear', label: 'I have recorded my starting equipment, credits and Supplies.' },
    { id: 'dice', label: 'I have dice or access to a digital dice roller.' },
    { id: 'rules', label: 'I can access the rules during play.' },
    { id: 'meeting', label: 'I know when and where the group is meeting.' },
  ]},
];

export const beginnerTopics: BeginnerTopic[] = [
  {
    id: 'what-is-a-ttrpg', title: 'What is a tabletop roleplaying game?',
    body: `A tabletop roleplaying game (TTRPG) is a collaborative game in which players assume the roles of characters within a fictional world. Unlike a video game, you are not limited to a predetermined selection of actions, dialogue options or objectives. You describe what your character attempts to do, and the world responds.

In Blades & Blasters, that world is the Star Wars galaxy. You might be a Jedi investigating an ancient ruin, a bounty hunter pursuing a fugitive, a smuggler negotiating passage through a blockade, or a soldier fighting alongside their comrades.

There are two primary roles at the table:

- **Players** control individual characters, deciding what they do, say and attempt to accomplish. Together, their characters form the **party**.
- **The Game Master (GM)** describes the world, controls its inhabitants and opposition, presents challenges, adjudicates the rules and determines how the world responds to the players' actions. Characters controlled by the GM are called non-player characters (NPCs).

A **session** is one meeting of the group. A **campaign** is an ongoing series of sessions in the same fictional world. An **operation** is a connected set of challenges undertaken in pursuit of an objective, which might last one session or several.

The GM is not your opponent. Although they control hostile creatures and present dangerous situations, their role is to provide an engaging world in which the party can operate.

There is no conventional way to win a tabletop roleplaying game. Success might mean completing an operation, achieving a personal goal, surviving overwhelming odds or simply creating a memorable experience with the other players.`,
  },
  {
    id: 'how-play-works', title: 'How the game is played',
    body: `Most gameplay follows a simple process:

1. The GM describes a situation.
2. The players decide what their characters want to do.
3. The GM determines whether their actions succeed automatically, cannot succeed, or require a roll.
4. The outcome changes the situation, and play continues.

### Example

**GM:** You reach the entrance to an abandoned research facility. The blast doors are sealed, but a damaged maintenance terminal is mounted beside them.

**Player:** Can I inspect the terminal and see whether it's still receiving power?

**GM:** Its display is flickering, so it appears to have some power. Make a Technology check to determine whether you can restore its connection to the door.

**Player:** I rolled a 14, and my Technology modifier is +4, so that's an 18.

**GM:** You restore the connection, and the blast doors begin to open.

Another player might have tried to force the doors open, locate another entrance, restore power to the facility or find someone with access credentials. All are potentially valid approaches. Thinking creatively about a situation is an important part of playing.

You do not need to identify the correct game mechanic before attempting something. Describe what you want to accomplish, and the GM will tell you which rules apply. Do not roll until the GM calls for a roll or a rule requires one.`,
  },
  {
    id: 'what-you-need', title: 'What you need to play',
    body: `Before your first session, you will need:

- A GM and a group of players.
- A completed character sheet, either physical or digital.
- Physical polyhedral dice or a digital dice roller.
- Access to the Blades & Blasters rules.
- A means of keeping notes.
- A shared understanding of the campaign's premise.

Games can be played in person or online. A virtual tabletop such as Roll20 provides a shared space for character sheets, maps, tokens and dice rolls, but is not a requirement.

You do not need to purchase physical miniatures, memorize the rulebook or possess extensive knowledge of Star Wars to begin playing. The GM can explain unfamiliar locations, factions and technology as they become relevant.`,
  },
  {
    id: 'dice', title: 'Understanding dice',
    supplement: 'dice',
    body: `Blades & Blasters uses several types of dice. Each is referred to by the letter **d**, followed by the number of sides. A d20 has twenty sides, while a d6 is a familiar six-sided die.

A number before the letter indicates how many of those dice to roll.

| Notation | Meaning |
|---|---|
| 1d20 | Roll one twenty-sided die. |
| 2d6 | Roll two six-sided dice and add them together. |
| 3d8 | Roll three eight-sided dice and add them together. |
| 1d10 + 3 | Roll one ten-sided die and add 3. |
| 4d6 − 2 | Roll four six-sided dice, add them together, then subtract 2. |

The d20 is the primary die used to determine whether an attempted action succeeds. Other dice are frequently used to determine damage, healing and other variable effects.

If an instruction tells you to drop the lowest die, such as the ability score generation roll of 4d6, remove the lowest result and add the remaining dice. For example, 6, 5, 4 and 1 becomes 6 + 5 + 4 = 15. You do not keep all four dice.`,
  },
  {
    id: 'd20-rolls', title: 'The basic d20 roll',
    supplement: 'check',
    body: `Most checks follow the same formula:

**1d20 + relevant bonuses − applicable penalties**

Compare the resulting number to the target number. If the total equals or exceeds the target, the attempt succeeds, unless the relevant rule specifies an exception.

For example, rolling a 12 with a +3 modifier gives a total of 15. If the target is 15, you succeed. The target number may be an Armor Class or a Difficulty Class, depending on the kind of roll.

Not every action requires a roll. Opening an unlocked door, purchasing an available item or walking across an ordinary room generally has no meaningful uncertainty. Rolls are used when the outcome is uncertain and success or failure matters.

A natural roll is the number shown on the die **before** modifiers. Some rules care about that number rather than the total. Attacks and saving throws have specific rules for natural rolls; do not assume a natural 20 automatically succeeds at every possible task.`,
  },
  {
    id: 'character-sheet', title: 'Understanding your character sheet',
    body: `Your character sheet records what your character is capable of doing, their equipment and the resources they have available. You do not need to memorize it, but you should know where to find the numbers you use frequently.

### Ability scores

Every character has six ability scores representing their fundamental physical and mental capabilities.

| Ability | Abbreviation | Represents |
|---|---|---|
| Strength | STR | Physical power, athleticism and intimidation. |
| Dexterity | DEX | Coordination, agility, precision and reflexes. |
| Constitution | CON | Physical endurance, health and resilience. |
| Intelligence | INT | Knowledge, observation, reasoning and technical understanding. |
| Wisdom | WIS | Judgment, intuition and awareness of others' intentions. |
| Charisma | CHA | Persuasiveness, deception and force of personality. |

Your ability scores influence your effectiveness in different situations. A technologically skilled character will generally benefit from high Intelligence, while a character who specializes in physically overpowering opponents will benefit from high Strength.

### Ability modifiers

You will generally use an ability's **modifier**, rather than its full score, when rolling dice. Subtract 10 from the score, divide by two and round down.

| Ability score | Modifier |
|---|---:|
| 3 | −4 |
| 4–5 | −3 |
| 6–7 | −2 |
| 8–9 | −1 |
| 10–11 | +0 |
| 12–13 | +1 |
| 14–15 | +2 |
| 16–17 | +3 |
| 18–19 | +4 |
| 20 | +5 |

For example, a character with 16 Strength has a Strength modifier of +3. The Character Workshop and compatible character sheets calculate these modifiers automatically.

### Proficiency

Proficiency represents training or experience in a particular activity.

Every character has a **Proficiency Bonus (PB)**, which begins at **+2 at level 1** and increases as they gain levels. When you are proficient in a relevant skill, saving throw or weapon, you add your Proficiency Bonus where applicable.

Consider level 1 characters who all have 16 Strength, giving them a Strength modifier of +3. A level 1 character's PB is +2.

| Training | STR modifier | Applicable PB | Athletics modifier |
|---|---:|---:|---:|
| Untrained | +3 | — | +3 |
| Proficient | +3 | +2 | +5 |
| Expertise (if granted) | +3 | +4 | +7 |

All three can attempt to climb a wall, but those with relevant training have a greater chance of succeeding. Expertise is granted by certain character features and allows a character to add twice their Proficiency Bonus to a particular skill. Ordinarily, PB is added only once.

### Other important statistics

- **Hit Points (HP):** Your current health and maximum health.
- **Armor Class (AC):** The number an attacker generally needs to meet or exceed to hit you.
- **Initiative:** The modifier used to determine turn order when combat begins.
- **Movement speed:** How far you can move on your turn.
- **Attacks and saving throws:** The modifiers and dice you use when attacking or resisting effects.
- **Equipment, class features and resources:** What you have, what you can do, and how often you can do it.`,
  },
  {
    id: 'skills', title: 'Skills',
    body: `Skills represent specific areas in which your character can apply their abilities.

${skillTable}

You do not need proficiency in a skill to attempt it. Skills are not a complete list of everything your character can do: they are tools used by the GM to resolve uncertain situations.

The same problem may be approachable in different ways. Perception might reveal a concealed panel, Investigation might establish why it was concealed, and Technology might allow you to operate it. The GM selects a check based on what you actually attempt, rather than simply letting you substitute the skill with your highest modifier.

Notice that Intimidation uses Strength and Perception uses Intelligence. Use the ability shown on your character sheet rather than guessing from the skill's name.`,
  },
  {
    id: 'classes-and-levels', title: 'Classes, subclasses and levels',
    body: `Your class represents your character's training, abilities and general approach to solving problems. Blades & Blasters offers eight classes:

- **Jedi Knight:** Lightsaber combat and Force abilities, building Focus in combat.
- **Jedi Consular:** Greater emphasis on the Force and its applications.
- **Trooper:** Conventional weapons, armor, military tactics and specialized combat training.
- **Bounty Hunter:** Gadgets and specialized combat techniques.
- **Smuggler:** Unconventional approaches, opportunism and resourcefulness.
- **Agent:** Specialized expertise, infiltration and technology.
- **Sith Warrior:** Aggressive martial Force use and Rage.
- **Sith Inquisitor:** Dark Side Force abilities and specialized forms of manipulation or power.

Your class determines much of your mechanical progression but does not dictate your personality, beliefs, background or motivations. Consult the class pages and ask your GM which classes are appropriate for the campaign.

### Subclasses

A subclass further specializes your character's abilities. Two characters of the same class can develop substantially different capabilities. Subclasses are selected at level 3, so you do not need to understand every subclass before creating a level 1 character.

### Levels

Your level represents experience and mechanical progression. Characters progress from level 1 to level 18. Depending on your level and class, advancement may grant additional HP, class features, resource capacity, Force abilities or gadgets.

At levels 4, 8, 12 and 16 you receive both an Ability Score Improvement (an increase to your ability scores) and a Talent Point (a choice in your subclass's talent tree).

You only need to understand the abilities available at your current level. There is no expectation that you memorize the entire class progression in advance.`,
  },
  {
    id: 'types-of-rolls', title: 'Ability checks, saving throws and attack rolls',
    supplement: 'advantage',
    body: `Although many mechanics use a d20, most rolls fall into three categories.

### Ability checks

An ability check determines whether your character successfully performs an uncertain task. The GM establishes a target number known as a **Difficulty Class (DC)**. Roll a d20 and add the relevant ability or skill modifier.

Examples include repairing a malfunctioning droid, persuading a merchant, identifying a concealed passage and climbing a cliff.

If everyone is facing one collective skill check, each participating player rolls; average the results (round down), then compare the average to the DC. This is different from individual saving throws.

### Saving throws

A saving throw (or save) determines whether your character successfully avoids or withstands an effect. Unlike an ability check, you are usually reacting to something happening to your character.

Examples include resisting a toxin, avoiding an explosion or defending against a hostile Force ability. The effect specifies which ability's saving throw to roll (such as a Dexterity save) and the DC. Add your saving throw modifier; if your class grants proficiency in that save, it normally includes your PB.

A natural 1 on an ordinary saving throw automatically fails; a natural 20 automatically succeeds. The effect explains what happens on a successful or failed save. Sometimes you take reduced damage on a success; sometimes you take none. Special rolls, such as death saves, have their own rules.

### Attack rolls

An attack roll determines whether an attack strikes its target. Roll a d20 and add your attack modifier. If you meet or exceed the target's Armor Class (AC), you hit, subject to the natural-roll rules.

Use the relevant attack modifier shown on your character sheet. Weapons do not all use the same ability. For example, High Recoil weapons use Strength. Damage is generally rolled separately after a hit.

### Advantage and disadvantage

Circumstances may make a roll easier or harder.

- **Advantage:** Roll two d20s and use the higher result.
- **Disadvantage:** Roll two d20s and use the lower result.

Apply the normal modifiers after selecting the appropriate die. If you have Advantage and Disadvantage at the same time, they cancel, regardless of how many sources of each you have.`,
  },
  {
    id: 'stakes-of-rolls', title: 'Understanding the stakes of a roll',
    body: `Making an ability check is not necessarily free of consequences. A failed attempt to repair a terminal might consume time, damage a component or alert someone to your presence. Failure to deceive a guard might raise suspicion. A successful check may accomplish the immediate objective without eliminating every associated risk.

Clarify your intent and ask the GM about risks your character would reasonably understand. Decide whether the possible outcome is worth attempting.

A failed check does not automatically mean every other member of the party can roll the same check until someone succeeds. The situation may have changed, the opportunity may have been lost, or another attempt may simply produce the same result. Ask the GM whether a new approach, more time, different equipment or another character's expertise would make a further attempt meaningful.

A failed roll is not a punishment. It changes the situation, and you can respond to that new situation creatively.`,
  },
  {
    id: 'combat', title: 'Combat: turns, attacks and movement',
    supplement: 'attack',
    body: `Outside combat, gameplay generally proceeds as a conversation between the GM and players. During combat, actions are organized into rounds and turns.

### Initiative

When combat begins, participants normally roll 1d20 + their Dexterity modifier to determine Initiative. The GM lists the results from highest to lowest. Each participant takes their turn in that order; once the order has finished, a new round begins. Some special creatures can act more than once per round.

### Your turn

| Resource | Purpose |
|---|---|
| Movement | Move up to your available movement speed. |
| Action | Perform a substantial activity, such as attacking or using certain abilities. |
| Bonus Action | Perform an activity specifically designated as a Bonus Action. |
| Free Action | Perform an activity designated as free or requiring no action, subject to its limits. |
| Reaction | Respond to a specified trigger outside your own turn; refreshes at the start of your next turn. |

You normally have one Action, one Bonus Action and one Reaction. A Bonus Action is not a second Action: an ability must actually permit that type of activation. Not every character has a useful Bonus Action or Reaction available at every moment, and you do not have to use every component of your turn.

Movement can be divided around your actions. For example, a creature with 30ft of movement could move 10ft, attack, then move another 20ft if the path is clear. Difficult Terrain consumes two feet of movement for every foot traversed.

### Attacking an enemy

Attacks commonly involve two separate rolls:

1. Make an attack roll to determine whether you hit.
2. If you hit, roll damage using the weapon or ability's listed dice and any applicable damage modifier.

A natural 1 always misses. A natural roll in your critical-hit range (normally 20) automatically hits regardless of AC; roll all damage dice twice on a critical hit, rather than doubling a flat damage modifier. Do not roll damage when you miss, unless a rule grants an effect on a miss.

Some abilities require the target to make a saving throw rather than an attack roll. Always consult the ability's description. A weapon's listed range and the target's Cover can affect the attack. For example, a blaster with range 150/600ft fires normally up to 150ft, with Disadvantage beyond 150ft up to 600ft, and cannot reach farther than 600ft. Ranged attacks also have Disadvantage when an enemy is able to make melee attacks against you.`,
  },
  {
    id: 'combat-actions', title: 'Common combat actions',
    body: `Your choices in combat are not limited to attacking or using class abilities. The Core Rules provide general options, and the GM can adjudicate creative attempts.

| Option | What it does | When it might help |
|---|---|---|
| Attack | Use your Action to attack with a weapon. Certain classes can make more than one attack. | Neutralizing a hostile opponent. |
| Dash | Use your Action to double your movement speed for the turn. | Reaching a distant ally or escaping danger. |
| Disengage | Use your Action so your movement does not provoke Opportunity Attacks for the rest of your turn. | Leaving melee safely. |
| Help | Use your Action to aid an ally's next relevant check, or distract a target within 5ft to aid an ally's first attack. | Giving a teammate Advantage under the listed conditions. |
| Hide | Use your Action to make a Stealth check when hiding is possible. | Avoiding detection or obtaining a better position. |
| Ready | Declare a trigger and delay an Action; use your Reaction when that trigger occurs. | Waiting for an enemy to enter a particular area. |
| Grapple or Shove | Replace a melee attack with the appropriate contested Athletics check. | Restraining movement, pushing a target or knocking them Prone. |

If you want to play defensively, use Cover, movement, defensive class features or other options available to you.

### Opportunity Attacks

When you are engaged in melee, voluntarily leaving an enemy's melee reach without Disengaging generally allows that enemy to make a melee attack against you using its Reaction. Forced movement does not provoke these attacks.

A Reaction is a limited resource; if you spend yours on a Ready action or defensive ability, you normally cannot use it again before it refreshes. Think about enemy reach and your allies' positioning before committing to movement.`,
  },
  {
    id: 'tactical-maps', title: 'Reading a tactical map',
    supplement: 'map',
    body: `Combat often uses a map to show where creatures, objects and hazards are relative to one another. The GM may also describe encounters verbally when precise positioning is unnecessary.

- **Grid and distance:** A map commonly uses squares representing 5 feet each, but confirm the actual scale with the GM. Count distances according to the map's agreed rules.
- **Tokens:** A token represents your character, an ally, an enemy or another relevant creature. Larger creatures may occupy more than one square.
- **Walls and obstacles:** Those determine where you can move and whether you can see or target something.
- **Difficult Terrain:** Rubble, dense vegetation or other obstacles may consume extra movement.
- **Cover:** Light Cover grants +2 AC and +2 to saves against area effects; Heavy Cover grants +4 to each. Total Cover obstructs line of sight. The GM determines what Cover applies.
- **Line of sight:** You generally cannot directly engage someone you cannot see. A corner, wall or barricade may prevent a shot or grant Cover.
- **Area of effect:** Some attacks affect a radius, cone or line rather than one target. Unless the ability specifically says otherwise, everyone inside the area can be affected, including allies.

### Positioning and exposure

Your position matters considerably in Blades & Blasters. Under the Exposure rules, if you cross an enemy's line of sight during your turn, the enemy can later attack you at a position where you were exposed, even if you end your turn out of sight. Range and Cover are determined from that exposed position; this represents shots taken while you moved through the open.

Consider whether you are exposed to enemy fire, whether your weapon can reach a target, whether allies are in danger, whether an area effect would catch them, and whether you have a way to retreat.

Combat is not simply a contest of who deals more damage. Positioning, preparation and teamwork may be more valuable than a powerful individual attack. You are not required to fight every enemy. Negotiating, bypassing opposition, disabling equipment, creating distractions or retreating may achieve the objective more effectively.`,
  },
  {
    id: 'health-and-recovery', title: 'Health, shields and recovery',
    body: `### Hit Points (HP) and Shields

Hit Points represent your character's ability to withstand injury and remain in combat. Damage normally reduces current HP, and ordinary healing cannot raise it above maximum HP.

Personal Shields are temporary HP. They absorb damage before ordinary HP and normally expire after ten minutes, unless their source specifies another duration. They are not restored by ordinary healing. Starship Shields are separate mechanics.

### Resistance

Resistance reduces each incoming damage instance by a specified flat amount, to a minimum of zero. It applies after save-based damage reduction and before personal Shields or ordinary HP.

For example, Resistance 5 reduces an incoming 12-damage hit to 7 damage. If you have 3 Shields, those absorb 3 of the remaining damage and you lose 4 HP.

### Conditions and Exhaustion

Conditions represent temporary states affecting a creature's capabilities. A creature might be Grappled, Stunned, Blinded, Burning or otherwise impaired. Each condition has specific effects listed in the Core Rules. Track the conditions affecting your character, and ask the GM if you are unclear about when they end.

Exhaustion represents accumulated physical and mental strain. Each stack imposes −2 on the total of every roll. With two stacks, a 4d6 damage roll becomes 4d6 − 4 (subtract from the total, not from each die). This makes continued activity more difficult. Environmental exposure, injuries and other dangerous circumstances can contribute to Exhaustion.

### Resting and Supplies

- **Short Rest:** At least one hour of light activity. If your HP is below half your maximum, recover to half (rounded down). You may also regain certain class resources or ability uses. If you already have more than half HP, a Short Rest does not reduce it.
- **Long Rest:** At least eight hours of sleep or light activity. With the necessary Supplies, you recover full HP, resources and uses to their normal rest values and remove two stacks of Exhaustion. Without Supplies, the Long Rest provides only Short Rest benefits.

Each creature spends one unit of Supplies to receive full Long Rest benefits. Hit Dice are not an expendable healing resource. Ask your GM whether your surroundings permit a safe rest; rest does not make you immune to interruptions or environmental danger.

Supplies, suitable shelter, appropriate equipment and an escape route are especially important on operations far from civilization.`,
  },
  {
    id: 'death-and-replacement', title: 'Character death and replacement',
    body: `At 0 HP, player characters normally fall unconscious and begin making Death Saving Throws rather than dying immediately. On each turn, roll a d20 following the Death rules: 10 or higher is a success, 9 or lower is a failure, a natural 1 counts as two failures, and a natural 20 restores you to 1 HP. Three successes stabilize you; you recover to 1 HP in one hour. Three failures mean death. Taking damage at 0 HP incurs a failed death save. Healing restores consciousness, and regaining consciousness from this state adds a stack of Exhaustion under the normal rules.

Pay attention to the condition of your allies. The party may be able to stabilize or heal a dying character, recover them from a dangerous position or withdraw to safety.

Character death is possible. This does not eliminate the player from the campaign. Speak with the GM about creating a new character and introduce them in a way that makes sense in the fictional world.

Retreat, surrender and abandoning an objective are legitimate decisions. Surviving a failed operation may be much better than dying in an attempt to complete it. A player should not treat the survival of their character as guaranteed, and a GM should explain the stakes of dangerous situations fairly.`,
  },
  {
    id: 'equipment-and-resources', title: 'Equipment and resources',
    body: `Your abilities are only part of what determines your effectiveness. Weapons, armor, consumables, gadgets and environmental equipment can significantly expand the options available to you.

A character carrying a grappling hook may be able to traverse an obstacle that would otherwise require a difficult check. Rebreathers may allow a party to explore an otherwise inaccessible area. Specialized equipment can solve problems more effectively than class abilities alone.

### Credits

Credits are the primary currency used to purchase goods and services. Track your money, and remember that possessing sufficient credits does not guarantee a merchant has a particular item. Availability depends on the location, the merchant and local circumstances.

### Class resources

Many classes have unique resources that determine how frequently they can use abilities. These may include Force Points, Energy, Focus, Heat, Rage, gadget allocations or other mechanics. Read your chosen class's resource section carefully.

Understand how resources are gained or recovered, how abilities spend or generate them, and what happens when you reach a limit. Not all resources behave like a pool you spend; some generate during combat or impose a drawback when they climb too high.

### Equipment modifications

Many weapons, armor sets and vehicles can be customized through modifications and modules. Standard equipment is perfectly suitable for beginning characters. You do not need to design an optimized configuration before your first session; explore more specialized equipment as you progress.`,
  },
  {
    id: 'reading-abilities', title: 'Reading an ability description',
    body: `When you read a class feature, gadget or Force ability, look for the information that tells you **whether** you can use it, **when** you can use it, and **what** happens.

| Component | What it tells you |
|---|---|
| Action cost | Which part of your turn it consumes, or the trigger for a Reaction or Free Action. |
| Resource cost | What you spend, what you generate, or the uses available. |
| Requirements | What equipment, resource threshold, class, condition or other prerequisite must be met. |
| Range | The distance from which you can use the ability. |
| Targets / area | Who or what it affects and whether it can affect allies. |
| Attack or saving throw | Which roll is required, who rolls it, and what happens on success or failure. |
| Duration | How long the effect lasts and when it is resolved. |
| Concentration | Whether you must maintain the ability, and what can end it. |
| Scaling | How damage, range, targets or effects change as specified by the rule. |

For an illustrative Force ability, suppose it costs an Action and 2 Force Points, targets a creature within 30ft and calls for a Strength save. First confirm that you know and are permitted to use the ability, have sufficient Force Points, and have a valid target. Spend the appropriate action and follow the ability's text. The target, not you, makes the saving throw. This is a reading example, not an additional ability in the game.

A usual save DC is 8 + your Proficiency Bonus + the relevant ability modifier. If an ability has a specific DC or a different procedure, follow the ability. A Concentration tag means you may concentrate on only one such ability at a time; taking damage can force a Constitution save to maintain it.

Do not assume that every ability with a similar name works the same way. A more specific rule takes precedence over a general one. Ask the GM when a requirement or interaction is unclear.`,
  },
  {
    id: 'creating-a-character', title: 'Creating your first character',
    body: `Before creating a character, speak with your GM. Ask what kind of story or operations the party will undertake, what level characters will begin at, and whether there are restrictions on classes, equipment, allegiances or backgrounds.

A character suited to a group of Jedi during the Clone Wars may not be suited to criminals trying to establish themselves in the Outer Rim.

### Step 1: Develop a concept

Begin with a broad idea: a former military medic, a disgraced Jedi, a desperate freighter pilot, an investigator pursuing a missing person, or a mercenary trying to escape their past. A short concept is sufficient; you do not need a lengthy written backstory.

### Step 2: Choose a class

Choose a class whose capabilities suit the character you want to play. Consider what you would enjoy doing, rather than simply which class seems most powerful.

### Step 3: Generate ability scores

Follow the Character Creation rules and your GM's instructions. The standard method is to roll 4d6, drop the lowest die, and add the other three; repeat six times and assign the results. Decide which abilities are important for your class, including Constitution for health.

### Step 4: Select skills

Choose your skill proficiencies from the options available to your class. Consider both what your character would reasonably be trained in and what capabilities might complement the party.

### Step 5: Select equipment

Record your class's starting equipment and Field Kit, along with starting credits (normally 1,500 unless the GM specifies otherwise). Remember practical equipment and Supplies alongside weapons and armor.

### Step 6: Record your statistics and abilities

Enter your HP, AC, Initiative, movement, class features, resource pools, attacks, saving throws and other relevant abilities. The Character Workshop provides a guided way to assemble the character and calculate many statistics. Use a physical or compatible digital sheet during play.

### Step 7: Give your character a reason to participate

Decide why your character is working with the other members of the party. What does your character want? Why are they working with the group? What motivates them to take risks? A reason to participate is more important than an elaborate history.

### Pregenerated characters

If creating a character from scratch feels overwhelming, ask your GM whether you can use a pregenerated character. These are completed examples showing how abilities, equipment and character statistics interact. The available pregenerated characters begin at level 5; check whether that suits the campaign's starting level.`,
  },
  {
    id: 'roleplaying', title: 'How to play your character',
    body: `Roleplaying means making decisions from your character's perspective. This does not require acting experience, elaborate voices or speaking in character all the time.

Both of these approaches are valid:

> "Hand over the access codes, and nobody needs to get hurt."

> My character tells the guard that we'll leave peacefully if he hands over the access codes.

The important distinction is that you are deciding what your character does, rather than only what is mechanically optimal.

### Player knowledge and character knowledge

You may hear the GM describe events elsewhere or watch another character discover information while separated from the party. Avoid acting on information your character has not obtained. Using player knowledge your character could not have is commonly called **metagaming**.

If you are unsure whether your character knows something, ask the GM. Characters can legitimately share information when they have an opportunity to communicate.

### Describe your intent

Instead of saying "I roll Investigation," try "I examine the shipping manifests to determine whether these shipments have anything in common."

This gives the GM enough information to decide whether a roll is necessary, which skill applies and what the outcome might reveal.

### Failure is part of the game

Your character will not succeed at everything. A failed roll might introduce a complication, require a new approach or create an unexpected opportunity. Failure is not necessarily the end of an encounter or an operation; some memorable situations arise because the original plan did not work.`,
  },
  {
    id: 'outside-combat', title: 'Playing outside combat',
    body: `Because combat needs precise rules for attacks, damage and movement, it often receives more space in rulebooks. That does not make combat the sole purpose of the game.

- **Exploration:** Discover locations, investigate environments and overcome obstacles. Ask what you can see, hear or interact with.
- **Social interaction:** Negotiate, gather information and develop relationships. People in the world have their own needs, fears and goals.
- **Investigation:** Assemble evidence, evaluate leads, corroborate rumors and draw conclusions.
- **Planning:** Prepare for operations, obtain equipment, assess risk and choose how the party approaches an objective.
- **Downtime:** Pursue personal goals, recover, maintain equipment and manage resources between operations.

These activities do not necessarily have predetermined solutions or require dice rolls. The GM describes the circumstances; players decide how to respond.

Do not wait for the GM to enumerate a list of allowed actions. If you want to speak to a local contact, examine a broken vehicle, buy information, or look for a route around an obstacle, say so. The GM will determine what is possible and what is needed.`,
  },
  {
    id: 'working-as-a-party', title: 'Working as a party',
    body: `Blades & Blasters is fundamentally a cooperative game. Different characters have different strengths and weaknesses. A well-rounded party can overcome situations that would be difficult for any individual.

A technically skilled character may disable a security system while a second character distracts guards and a third prepares an escape route. You are not expected to excel at every possible task.

### Preparation

Before an operation, consider what the party knows about its destination, opposition and objectives:

- What are we actually trying to achieve?
- What information do we have?
- What equipment and Supplies might we need?
- How will we reach the objective?
- How will we leave?
- What will we do if the situation changes?

You do not need to prepare for every conceivable possibility. Making informed decisions about resources, equipment and risks is an important part of Blades & Blasters.

### Information

Information can be as valuable as credits or equipment. A patrol route, faction relationship, trade opportunity, hidden entrance or transport schedule may create opportunities that would otherwise be unavailable.

Keep notes on what the party learns and revisit them when planning future operations. Distinguish confirmed information from assumptions and rumors. Your GM may share an Intelligence Dossier or handout of discovered information; use it as a reference, not an automatic solution.`,
  },
  {
    id: 'good-play', title: 'Being a good player',
    body: `### The game is collaborative

A tabletop roleplaying game is a shared experience. Although you control your own character, you are playing alongside other people who are equally entitled to enjoy the game.

Your character may be selfish, abrasive, ambitious or morally questionable. These characteristics should not come at the expense of the other players' enjoyment. Playing an argumentative character does not require arguing with other players. Playing a criminal does not require stealing from the party. Remaining faithful to your character's personality is not an excuse to repeatedly undermine the group's enjoyment.

Create and play a character who has a reason to participate in the campaign and cooperate with the party.

### Engage with the world

The GM invests time in preparing the world, its inhabitants, opportunities and challenges. Players should make a reasonable effort to engage with the world.

This does not mean following a predetermined story or accepting every mission offered. Feel free to question characters, pursue unexpected opportunities, develop your own objectives and approach situations creatively.

There is a difference between exercising your freedom as a player and deliberately refusing to engage with the game being presented. A party deciding to negotiate with an enemy faction instead of attacking it is exercising its agency. A party refusing to engage with anything the GM presents, purely to frustrate them, is not engaging in good play.

If the campaign's direction does not interest you, discuss that with the GM outside the game.

### Respect the GM's adjudication

Rules provide a consistent foundation for resolving situations, but no ruleset can account for every action a player might attempt.

The GM has final authority over how the rules apply to a particular situation, including whether an action is possible, whether a roll is necessary, which check is appropriate, its difficulty, the consequences of success or failure, and unusual interactions between mechanics.

Ask questions, explain your reasoning and politely point out relevant rules. The GM is not infallible: open discussion can improve the game. Once a ruling is made, however, it is generally best to continue playing. Significant rules disagreements can be revisited after the session. A concern about someone's safety or agreed boundaries may be raised immediately.

The GM's authority comes with a responsibility to adjudicate fairly, consistently and in good faith.

### Share the spotlight

Not every challenge needs to be solved by your character. Allow other characters to make use of their strengths, pursue their interests and contribute to decisions. If another character specializes in Technology, give them a chance to investigate a complicated technical problem.

Being a good player sometimes means supporting someone else rather than taking the lead yourself.

### Take initiative

You are an active participant, not merely an audience member. Ask questions about your surroundings, investigate things that interest you, develop plans, engage with NPCs and pursue objectives.

The GM provides situations, but players determine how those situations develop. A group that actively engages with the world will generally have a more rewarding experience than one that waits for the GM to tell them what to do.

### Respect the fiction

Your character lives within a world whose inhabitants have their own goals, limitations and motivations.

A successful Persuasion check does not necessarily mean a stranger will agree to anything you ask. A powerful weapon does not make you immune to the political consequences of using it. Having sufficient credits does not guarantee that someone possesses the equipment you want to purchase.

The world should respond to your actions in ways that make sense within the fiction. Consider not only whether an action is mechanically possible, but whether it is sensible given the situation.

### Accept consequences

Your decisions may produce unfavorable outcomes even when you succeed at your immediate objective. Threatening a merchant might secure a discount but damage your reputation. Defeating an enemy patrol might attract reinforcements. Completing an operation for one faction might make another hostile.

These consequences are not necessarily punishments imposed by the GM. They are part of interacting with a living world. Failure, setbacks and difficult decisions are opportunities for further gameplay.

### Be prepared, but don't chase perfection

Read your character's abilities, maintain your character sheet and pay attention to what is happening around you. It is reasonable to ask for help when learning; nobody expects a new player to know every rule.

There is nothing wrong with building a mechanically powerful character or developing effective strategies. Character optimization should complement participation in the game rather than replace it.

The objective is not to defeat the GM, exploit every ambiguity in the rules or demonstrate that your character is more powerful than everyone else's.

### Table etiquette and Session Zero

- Give others opportunities to contribute and pay attention when they are acting.
- Avoid making major decisions for another player's character without their consent.
- Communicate disagreements respectfully.
- Respect the group's agreed boundaries regarding sensitive content.
- Notify the group if you cannot attend.
- Ask questions when you do not understand something.

Many groups hold a **Session Zero** before beginning a campaign to establish expectations, discuss characters, agree on tone and address concerns. Ask about the group's approach to rule adjudication, character conflict, and subject matter that anyone wants to avoid.

**Ultimately, good play means contributing to an experience that everyone at the table, including the GM, wants to return to.**`,
  },
  {
    id: 'tracking-your-character', title: 'Keeping your character sheet up to date',
    body: `The GM manages the world, but players should generally manage their own characters. During play, keep track of:

- Current and maximum HP, and temporary personal Shields.
- Remaining class resources, ability uses and gadget uses.
- Conditions and Exhaustion.
- Weapon-specific charges or other expendable resources when required by your equipment.
- Consumables, Supplies, Credits and inventory.
- Temporary effects and when they expire or recur.
- Your Action, Bonus Action, movement and Reaction during combat.

When you spend a resource or use an item, update your sheet immediately. When you receive healing, take damage or gain an effect, record it. Ask the GM when unsure about duration or recovery.

After a session, make sure the sheet reflects what happened and write down useful leads, obligations and plans. At your next session, the party should not have to reconstruct every spent resource or discovered clue from memory.

A virtual tabletop or digital sheet may calculate modifiers or roll dice, but it does not replace knowledge of your abilities or the GM's adjudication.`,
  },
  {
    id: 'first-session', title: 'Preparing for your first session',
    supplement: 'checklist',
    body: `You do not need to know everything before you start playing. The checklist below covers the most useful things to understand beforehand.

Do not worry if you cannot answer every rules question immediately. Learning through play is an ordinary part of tabletop roleplaying; experienced players and GMs should be willing to help you. If you need help completing your character, ask before the first session rather than leaving every decision until play begins.`,
  },
  {
    id: 'where-next', title: 'Where to go next',
    supplement: 'next',
    body: `Once you are familiar with the concepts introduced in this guide, use these pages to prepare for play.

You are not expected to read every page before your first session. Familiarize yourself with your character, understand the fundamentals and learn the remaining rules as they become relevant. The Player Guide focuses on playing Blades & Blasters effectively, while this guide focuses on learning how to play tabletop RPGs in the first place.`,
  },
];

export const beginnerGuideNext = [
  { href: '/getting-started', title: 'Getting Started', description: 'Follow the recommended introduction to Blades & Blasters.' },
  { href: '/character-creation', title: 'Character Creation', description: 'Create a character step by step.' },
  { href: '/classes', title: 'Classes', description: 'Explore the available classes and subclasses.' },
  { href: '/character-workshop', title: 'Character Workshop', description: 'Build and manage your character.' },
  { href: '/pregenerated-characters', title: 'Pregenerated Characters', description: 'Examine completed example characters.' },
  { href: '/rules', title: 'Core Rules', description: 'Consult the detailed mechanical rules.' },
  { href: '/quick-reference', title: 'Quick Reference', description: 'Look up frequently used rules during play.' },
  { href: '/player-guide', title: 'Player Guide', description: 'Learn about tactics, preparation and effective gameplay.' },
];
