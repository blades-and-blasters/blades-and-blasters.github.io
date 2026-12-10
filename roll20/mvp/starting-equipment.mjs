// Structured counterpart to CharacterCreationPage.tsx's starting packages (v0.3.52).
// Entries are canonical catalogue IDs; choices are granted, never charged.
export const fieldKit=['commlink','flashlight','fibercord','bacta-patch','clothes-normal'];
export const starting={
 'jedi-knight':{armor:'mesh-armor',weapons:['lightsaber'],items:[],choices:[['binoculars','medical-kit']]},
 'jedi-consular':{armor:'advanced-combat-suit',weapons:['lightsaber'],items:[],choices:[['portable-holoprojector','medical-kit']]},
 trooper:{armor:'plastoid-armor',weapons:['vibroknife'],items:[],choices:[['blaster-rifle','shard-cannon'],['concussion-grenade','ion-grenade','smoke-grenade']]},
 smuggler:{armor:'',weapons:['blaster-pistol','blaster-pistol','vibroknife'],items:['portable-holoprojector'],choices:[['thiefs-kit','forgery-kit']]},
 agent:{armor:'fiber-armor',weapons:['blaster-pistol','vibroknife'],items:[],choices:[['thiefs-kit','forgery-kit','mechanic-kit']]},
 'bounty-hunter':{armor:'mesh-armor',weapons:['blaster-pistol'],items:['handcuffs','binoculars'],choices:[['blaster-rifle','shard-cannon']]},
 'sith-warrior':{armor:'plastoid-armor',weapons:[],items:[],choices:[['lightsaber','crossguard-saber']]},
 'sith-inquisitor':{armor:'combat-suit',weapons:['lightsaber'],items:[],choices:[['portable-holoprojector','forgery-kit']]},
};
