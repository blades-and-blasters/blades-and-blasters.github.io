import { makeOperation, makeRecord, makeClock, uid, type Kind, type Operation } from './operationPlanner';

export const WALKTHROUGH_NAME = 'How to use the Operation Planner';

/** An editable reference operation, using exactly the same fields as a real operation. */
export function walkthroughOperation(): Operation {
  const op = makeOperation();
  op.name = WALKTHROUGH_NAME;
  op.customType = 'Instructional walkthrough (not a mission)';
  op.types = ['Custom'];
  op.premise = 'The premise is the situation the GM prepares, not a predetermined story. This operation is a guide to the planner itself. Switch between the section tabs and expand each record to read what its fields do. Use Operation False Flag for a worked mission example.';
  op.briefing = 'This field is the player-facing mission briefing. Only explicitly shared text enters a player export. The premise, private GM notes, hidden information and ordinary record descriptions stay private.';
  op.patron = 'Who requests, funds or authorizes the operation? Leave blank if there is no patron.';
  op.opposition = 'Who or what opposes the party? Include organizations, independent NPCs or environmental threats.';
  op.setting = 'Where the operation takes place: a planet, facility, district, ship or other area.';
  op.circumstances = 'Describe what is already happening when the party arrives. The players decide how to respond.';
  op.complications = 'Note pressures that could change the situation: deadlines, rival groups or shifting security. Use Events and Clocks for details if useful.';
  op.notes = 'All planning fields are optional. Use New operation to start from scratch, Duplicate operation to make a copy, or mark an operation as a reusable template and use it later. Edits save in this browser. Backup library exports all operations as JSON; Import JSON adds copies rather than replacing your work. Delete removes the selected operation after confirmation. Export offers a complete JSON backup, GM dossier or player briefing; review the preview and select categories, individual records and clock visibility before sharing. GM exports can include overview, clocks and complete statblocks. Markdown/text downloads, Copy and Print / save as PDF are available. Use the Encounter Calculator for party EP budgets; this planner totals opposition but does not run combat.';

  function add(kind: Kind, name: string, description: string, data: Record<string, string>) {
    const r = makeRecord(kind);
    Object.assign(r, { name, description, tags: 'walkthrough, reference', data: { ...r.data, ...data } });
    op.records[kind].push(r);
    return r;
  }
  const objective = add('objectives', 'How to define objectives',
    'Objectives describe what the party is trying to accomplish, not how. Set Priority (Primary, Secondary or Optional), Discovery status (who knows about it), and Status (Available, Completed, Failed or Unavailable). Expand this record for the remaining fields.', {
      priority: 'Primary', visibility: 'Known', status: 'Available',
      success: 'What must actually happen for the objective to count as complete?',
      failure: 'What would make success impossible or count as a failure?',
      requirements: 'What must be true before this objective can be attempted?',
      benefits: 'What is gained by completing it? Link to a reward record when useful.',
      consequences: 'What changes in the world if this objective succeeds, fails or is ignored?',
    });
  const opportunity = add('encounters', 'How to build an encounter or opportunity',
    'An opportunity is a situation the party can engage with, avoid or resolve in another way. It need not involve combat. Select multiple encounter types if appropriate. Discovery status tracks whether the party knows about it; Availability tracks whether it can be attempted or has been resolved. Expand this record for tradeoffs, alternatives, rosters and clock effects.', {
      visibility: 'Known', status: 'Available', discovery: 'How could the players learn this opportunity exists?',
      requirements: 'What access, tools, information or prior events are needed?',
      costs: 'What might the attempt consume: time, credits, favors, supplies or combat resources?',
      benefits: 'What could the party gain?', risks: 'What might go wrong, even if the party succeeds?',
      consequences: 'What changes after resolution or failure?', resolution: 'Suggested checks, DCs or adjudication. Do not lock the party into one approach.',
      alternatives: 'Other plausible approaches, including negotiation, avoidance or retreat.',
      repeatability: 'At GM discretion', deployment: 'Where opposition starts, sight lines, cover, hazards and routes.',
      tactics: 'Enemy priorities, coordination, morale, surrender and retreat conditions.',
    });
  opportunity.types = ['Combat', 'Social'];
  const location = add('locations', 'How to describe a location',
    'Create a location record for any useful place. Link encounters, NPCs and objectives to it rather than duplicating the same description.', {
      access: 'Who can enter, and under what conditions?', routes: 'Entrances, exits, shortcuts and alternative routes.',
      terrain: 'Cover, elevation, obstacles and battlefield layout.', hazards: 'Environmental threats, traps or destructive terrain.',
      security: 'Guards, surveillance, locks and alarms.', interest: 'Useful objects, clues or interactions.', secrets: 'Information the GM knows but players have not discovered.',
    });
  const npc = add('npcs', 'How to prepare an NPC',
    'Describe people by what they want and what they can offer. An NPC does not have to be an enemy. An optional Bestiary statblock supplies combat statistics if necessary.', {
      role: 'Why this person matters.', allegiance: 'Their loyalty or affiliation; faction buttons are shortcuts.', disposition: 'How they initially feel about the party.',
      motivation: 'What they want.', fears: 'What they want to avoid.', knowledge: 'What information they possess.',
      assets: 'Resources, contacts, access or equipment they control.', leverage: 'What might persuade them to cooperate.',
      relationships: 'Important personal and political connections.', reactions: 'How they might respond to different player choices.',
    });
  const faction = add('factions', 'How to describe a faction',
    'Factions are organizations or groups with goals of their own. They can be allies, enemies or neutral parties, and may respond to the operation independently.', {
      allegiance: 'Affiliation or insignia; use a faction button when applicable.', goals: 'What the faction is trying to accomplish.', assets: 'Personnel, equipment, information or money.',
      influence: 'Where and over whom it has power.', partyRelationship: 'How the faction currently regards the party.', relationships: 'Allies, rivals and connections.', reactions: 'How it responds to player actions or changes in circumstances.',
    });
  const event = add('events', 'How to prepare events and complications',
    'Events are conditional changes to the situation, not a mandatory sequence of scenes. Update Status to Occurred or Averted when appropriate.', {
      trigger: 'What causes this event: a choice, deadline, failed check or clock threshold?', consequences: 'What changes when it happens?',
      availability: 'Which opportunities become available or disappear?', status: 'Potential',
    });
  const reward = add('rewards', 'How to prepare rewards and consequences',
    'Record what the party gains or loses through its decisions. These need not be credits or equipment: access, reputation, allies and obligations all matter.', {
      category: 'Both', trigger: 'Which outcome or objective causes this reward or consequence?', benefits: 'What the party gains.',
      costs: 'What the party loses or must deal with afterward.', partial: 'What happens if the party only partly succeeds?',
    });
  const intel = add('dossier', 'How to record intelligence',
    'Prepare the truth and GM assessment separately from what the party learns. Undiscovered entries are withheld even if player-facing text is already written.', {
      visibility: 'Undiscovered', intelType: 'Lead', source: 'The example encounter',
      reliability: 'GM-only explanation of how reliable or misleading the information is.',
      publicTitle: 'Example lead', publicSource: 'An informant', publicAssessment: 'Unverified',
    });
  intel.playerText = 'Example: a contact reports that an alternative entrance may exist. The party must decide whether to investigate.';
  intel.links = [location.id,npc.id,faction.id];
  intel.notes = 'Use Reveal to party after the party discovers this information. Encounters can create or link entries and award them individually. Preview / share dossier exports only discovered player-facing information across the selected operations. Copy into a Roll20 handout, download Markdown or text, or print to PDF.';
  opportunity.informationRewards = [intel.id];
  const global = { ...makeClock(), name: 'Practice: operation-wide clock', type: 'Threat', segments: 6, start: 1, progress: 1,
    visibility: 'Public' as const, publicName: 'Example public progress', repeatable: true,
    advance: 'Advance when a stated trigger occurs. Use +1 or a linked adjustment; the GM decides when.',
    reduce: 'Reduce when the fiction warrants it. Undo clock change reverses the last applicable clock action, not events in the world.',
    completion: 'At the final segment, resolve the stated consequence manually. Thresholds and completion are reminders, not automatic events.',
    thresholds: [{ id: uid(), at: 3, text: 'Example intermediate threshold: review the situation.' }], links: [event.id] };
  const local = { ...makeClock(opportunity.id), name: 'Practice: encounter clock', type: 'Progress', segments: 4,
    advance: 'An encounter clock tracks a local situation and appears on its encounter card. Add it using + Clock on an encounter.',
    reduce: 'Adjust as appropriate; clocks are optional.', completion: 'The local task is complete. The GM resolves the result.', links: [opportunity.id] };
  op.clocks.push(global, local);
  objective.links = [opportunity.id, reward.id]; opportunity.links = [objective.id, location.id, npc.id, global.id];
  npc.links = [faction.id, location.id]; event.links = [global.id, location.id]; reward.links = [objective.id];
  opportunity.effects = [{ id: uid(), clockId: global.id, action: 'adjust', delta: 1, label: 'Practice: apply an outcome' }];
  opportunity.enemies = [{ id: uid(), enemyId: 'b1-battle-droid', quantity: 2, reinforcement: false, notes: 'Example initial opposition: use Add group, change Quantity, or expand the statblock.' }, { id: uid(), enemyId: 'b1-battle-droid', quantity: 1, reinforcement: true, notes: 'Example conditional reinforcement: not counted in initial EP. Describe when it arrives.' }];
  opportunity.notes = 'Combat opposition is optional. Filter/select a Bestiary enemy and Add group; unrated enemies are shown separately. Use + Adjustment to link an outcome to a clock: adjust segments, pause, resume, retire or reset. Apply effect is manual; it never runs just because an encounter is opened or resolved. Use the Clocks tab for full clock settings.';
  objective.notes = 'Every record can be renamed, tagged, edited, duplicated, reordered or deleted. Search matches record contents; filter by type, status, discovery or related record; group by name, type, location, objective or NPC. Related records are clickable links; Referenced by shows incoming links. Deleting a record also removes associated encounter clocks and references. Deleting a clock removes linked adjustments.';
  objective.playerText = 'Example shared objective text: this line appears in a player briefing; the private notes above do not.';
  event.notes = 'Clocks can be Threat, Progress, Countdown, Suspicion or Custom, with 2–24 segments. Starting progress is used by Reset. Pause stops adjustments; Resume reactivates; Retire takes it out of play. Repeatable is a GM reminder. GM-only clocks are never in player exports; Public clocks with a player-facing name show progress; Partial clocks with a player-facing name hide progress. Add thresholds and related records in clock settings. The operation-wide panel can be compact, expanded or minimized, and remembers your preference.';
  return op;
}
