export const SIZE = 7;

export const CHAPTERS = [
  {
    id: 'forgotten-ruins', name: 'Forgotten Ruins', numeral: 'I', rooms: 10, boss: 'king',
    icon: 'swords', firstClearGems: 50, description: 'Cave Bats swoop between the Slime King’s stone guards.',
    roster: ['slime', 'bat', 'golem'],
    bossHint: 'Step out of the Slime King’s marked slam area.',
  },
  {
    id: 'ashen-foundry', name: 'Ashen Foundry', numeral: 'II', rooms: 8, boss: 'warden',
    icon: 'flame', firstClearGems: 75, description: 'Dodge fireballs and steer the foundry’s brawlers into bombs.',
    bossHint: 'Step out of the Forge Warden’s row and column when they light up.',
    exits: [
      ['battle', 'healing'], ['battle'], ['treasure', 'elite'],
      ['battle', 'healing'], ['elite'], ['healing', 'elite'],
    ],
    roster: ['bomb', 'imp', 'boxer'],
    extraTraps: 1,
  },
  {
    id: 'hollow-crypt', name: 'Hollow Crypt', numeral: 'III', rooms: 10, boss: 'regent',
    icon: 'moon', firstClearGems: 100, description: 'Wraiths slip through walls as the Regent’s priests mend their allies.',
    bossHint: 'Change rows when the Crypt Regent marks the one you’re standing on.',
    exits: [
      ['battle', 'treasure'], ['healing', 'elite'], ['battle', 'treasure'], ['elite'],
      ['healing', 'treasure'], ['battle', 'elite'], ['treasure', 'elite'], ['healing', 'elite'],
    ],
    roster: ['charger', 'wraith', 'priest'],
    extraTraps: 2,
  },
  {
    id: 'briar-keep', name: 'Briar Keep', numeral: 'IV', rooms: 9, boss: 'elder', eliteHp: 1,
    icon: 'regeneration', firstClearGems: 100, music: 'forgotten-ruins', extraTraps: 1,
    description: 'Dodge the Spore Witch’s volleys and lure charging beetles into the briars.',
    bossHint: 'The Elder marks your tile and its diagonals. Step straight out.',
    roster: ['briar', 'beetle', 'witch'],
    exits: [
      ['battle', 'treasure'], ['battle'], ['elite', 'healing'], ['battle', 'elite'],
      ['treasure', 'battle'], ['elite'], ['battle', 'healing'],
    ],
  },
  {
    id: 'frostspire', name: 'Frostspire', numeral: 'V', rooms: 10, boss: 'yeti', eliteHp: 1,
    icon: 'whirlwind', firstClearGems: 110, music: 'hollow-crypt', extraTraps: 2,
    description: 'Snow Owls swoop past the wolves while ice giants shatter the ground.',
    bossHint: 'The Frost Yeti freezes your column. Step left or right.',
    roster: ['owl', 'wolf', 'glacier'],
    exits: [
      ['battle'], ['battle', 'healing'], ['elite', 'treasure'], ['battle'],
      ['elite'], ['battle', 'healing'], ['elite', 'treasure'], ['battle'],
    ],
  },
  {
    id: 'sunken-vault', name: 'Sunken Vault', numeral: 'VI', rooms: 10, boss: 'kraken', eliteHp: 1,
    icon: 'blade', firstClearGems: 120, music: 'forgotten-ruins', extraTraps: 2,
    description: 'Crabs shove you into spikes as drowned sailors walk through stone.',
    bossHint: 'The Kraken floods every other row. Move up or down.',
    roster: ['crab', 'sailor', 'siren'],
    exits: [
      ['battle', 'treasure'], ['battle'], ['elite'], ['healing', 'battle'],
      ['battle', 'elite'], ['battle'], ['elite'], ['treasure', 'healing'],
    ],
  },
  {
    id: 'storm-belfry', name: 'Storm Belfry', numeral: 'VII', rooms: 10, boss: 'gargoyle', eliteHp: 2,
    icon: 'thunder', firstClearGems: 130, music: 'ashen-foundry', extraTraps: 2,
    description: 'Draw the sparks into a chain reaction before the bells strike.',
    bossHint: 'Lightning follows both diagonals through you. Move off the X.',
    roster: ['spark', 'raven', 'bell'],
    exits: [
      ['battle'], ['treasure', 'elite'], ['battle'], ['battle', 'healing'],
      ['elite'], ['battle', 'treasure'], ['elite'], ['battle'],
    ],
  },
  {
    id: 'gilded-tomb', name: 'Gilded Tomb', numeral: 'VIII', rooms: 10, boss: 'pharaoh', eliteHp: 2,
    icon: 'fortune', firstClearGems: 140, music: 'ashen-foundry', extraTraps: 2,
    description: 'Break the Cobra Priest’s healing circle before the scarabs charge.',
    bossHint: 'Dodge the sun rays behind stone or one step diagonally from the Pharaoh.',
    roster: ['mummy', 'scarab', 'cobra'],
    exits: [
      ['battle', 'elite'], ['treasure', 'battle'], ['elite'], ['battle', 'healing'],
      ['battle'], ['elite', 'treasure'], ['healing', 'battle'], ['elite'],
    ],
  },
  {
    id: 'blood-moon-court', name: 'Blood Moon Court', numeral: 'IX', rooms: 10, boss: 'queen', eliteHp: 2,
    icon: 'vampire', firstClearGems: 150, music: 'hollow-crypt', extraTraps: 2,
    description: 'Vampires steal health with each strike under the blood moon.',
    bossHint: 'The Queen drains HP in melee. Step off her marked tiles.',
    roster: ['duelist', 'direwolf', 'siphon'],
    exits: [
      ['battle'], ['battle', 'treasure'], ['elite'], ['healing', 'elite'],
      ['battle'], ['elite'], ['battle', 'treasure'], ['battle', 'healing'],
    ],
  },
  {
    id: 'starless-throne', name: 'Starless Throne', numeral: 'X', rooms: 10, boss: 'emperor', eliteHp: 2,
    icon: 'crown', firstClearGems: 200, music: 'hollow-crypt', extraTraps: 3,
    description: 'Cross the shattered sky and end the Eclipse Emperor’s reign.',
    bossHint: 'The Emperor cycles through three attacks. Watch the marked tiles.',
    roster: ['sentinel', 'eye', 'oracle'],
    exits: [
      ['battle', 'treasure'], ['elite'], ['battle', 'healing'], ['battle'],
      ['elite', 'treasure'], ['elite'], ['battle', 'healing'], ['elite'],
    ],
  },
];
export const chapterFor = id => CHAPTERS.find(chapter => chapter.id === id) ?? CHAPTERS[0];
export const chapterUnlocked = (profile, index) => Boolean(CHAPTERS[index]) && (index === 0 ||
  (profile.settings?.debug && profile.settings.unlockAll) || profile.completedChapters.includes(CHAPTERS[index - 1]?.id));
export const latestChapter = profile => CHAPTERS.findLast((_, index) => chapterUnlocked(profile, index));

export const DIRECTIONS = [
  { x: 0, y: -1, name: 'North' },
  { x: 1, y: 0, name: 'East' },
  { x: 0, y: 1, name: 'South' },
  { x: -1, y: 0, name: 'West' },
];

export const EDGES = [
  { x: 3, y: 0 }, { x: 6, y: 3 }, { x: 3, y: 6 }, { x: 0, y: 3 },
];

export const ROOMS = {
  battle: { name: 'Battle', icon: 'swords', description: 'Fight through a standard enemy encounter.' },
  treasure: { name: 'Treasure', icon: 'chest', description: 'Collect extra gold.' },
  healing: { name: 'Healing', icon: 'heart', description: 'Recover health in a quiet room.' },
  elite: { name: 'Elite', icon: 'skull', description: 'Defeat every enemy to unlock the exits and earn extra gold.' },
  boss: { name: 'Boss', icon: 'crown' },
};

export const ENEMIES = {
  slime: { name: 'Slime', hp: 1, attack: 1, xp: 2, gold: 2,
    tip: 'Hops one tile at a time. Strike when it moves next to you.' },
  bat: { name: 'Cave Bat', hp: 1, attack: 1, xp: 2, gold: 2,
    tip: 'Flies diagonally but can only bite from the four adjacent tiles.' },
  golem: { name: 'Moss Golem', hp: 3, attack: 2, xp: 3, gold: 4,
    tip: 'Raises its fists, then smashes the four neighboring tiles.' },
  bomb: { name: 'Bomb Slime', hp: 1, attack: 2, xp: 3, gold: 3,
    tip: 'Explodes around itself when defeated or one turn after its fuse lights.' },
  imp: { name: 'Cinder Imp', hp: 1, attack: 2, xp: 3, gold: 3,
    tip: 'Marks your tile for a fireball. Move away or lure another enemy onto it.' },
  boxer: { name: 'Piston Boxer', hp: 3, attack: 1, xp: 4, gold: 5,
    tip: 'Shoves you back one tile, then rests for a turn. Watch for spikes.' },
  charger: { name: 'Charger', hp: 3, attack: 3, xp: 4, gold: 5,
    tip: 'Rushes down the marked lane, then rests for two turns.' },
  wraith: { name: 'Veil Wraith', hp: 2, attack: 1, xp: 3, gold: 4,
    tip: 'Slips through a wall when the landing tile brings it closer.' },
  priest: { name: 'Lantern Priest', hp: 3, attack: 2, xp: 4, gold: 5,
    tip: 'Restores 1 HP to a wounded ally within three tiles. Needs two turns to recharge.' },
  king: { name: 'Slime King', hp: 18, attack: 2, xp: 12, gold: 20,
    boss: { damage: 3, interval: 4, pattern: 'ring', summons: ['slime', 'slime'] } },
  warden: { name: 'Forge Warden', hp: 23, attack: 3, xp: 15, gold: 28,
    boss: { damage: 4, interval: 3, pattern: 'cross', summons: ['bomb', 'imp'] } },
  regent: { name: 'Crypt Regent', hp: 28, attack: 3, xp: 18, gold: 36,
    boss: { damage: 5, interval: 4, pattern: 'row', summons: ['charger', 'wraith'] } },

  briar: { name: 'Snapthorn', hp: 3, attack: 2, xp: 3, gold: 3,
    tip: 'Bites at close range. Let it come to you.' },
  beetle: { name: 'Stag Beetle', hp: 4, attack: 3, xp: 4, gold: 4, skill: 'charger',
    tip: 'Charges a marked lane. Lure it through another monster.' },
  witch: { name: 'Spore Witch', hp: 3, attack: 3, xp: 4, gold: 5, skill: 'spores',
    tip: 'Marks your tile and the four diagonals for a spore burst.' },
  elder: { name: 'Briar Elder', hp: 32, attack: 3, xp: 18, gold: 38,
    boss: { damage: 5, interval: 3, pattern: 'thicket', summons: ['briar', 'beetle'] } },

  owl: { name: 'Snow Owl', hp: 3, attack: 3, xp: 3, gold: 3, skill: 'bat',
    tip: 'Swoops diagonally. Keep a wall between you and its talons.' },
  wolf: { name: 'Ice Wolf', hp: 4, attack: 3, xp: 4, gold: 4, skill: 'pounce',
    tip: 'Leaps two clear tiles in a straight line to close the gap.' },
  glacier: { name: 'Ice Giant', hp: 5, attack: 4, xp: 5, gold: 6, skill: 'quake',
    tip: 'Shatters all eight surrounding tiles after a warning.' },
  yeti: { name: 'Frost Yeti', hp: 36, attack: 4, xp: 18, gold: 40,
    boss: { damage: 5, interval: 3, pattern: 'column', summons: ['owl', 'wolf'] } },

  crab: { name: 'Coral Crab', hp: 4, attack: 3, xp: 3, gold: 4, skill: 'boxer',
    tip: 'Shoves with a claw, then rests. Keep your back clear of spikes.' },
  sailor: { name: 'Drowned Sailor', hp: 4, attack: 3, xp: 4, gold: 4, skill: 'wraith',
    tip: 'Slips through stone when it can land closer to you.' },
  siren: { name: 'Tidecaller', hp: 5, attack: 4, xp: 5, gold: 6, skill: 'wave',
    tip: 'Sends a wave down your column. Sidestep the marked line.' },
  kraken: { name: 'Vault Kraken', hp: 42, attack: 4, xp: 20, gold: 42,
    boss: { damage: 6, interval: 3, pattern: 'tide', summons: ['crab', 'sailor'] } },

  spark: { name: 'Storm Spark', hp: 3, attack: 4, xp: 3, gold: 3, skill: 'bomb',
    tip: 'Detonates on death or one turn after arming. Catch other foes in the blast.' },
  raven: { name: 'Blade Raven', hp: 5, attack: 4, xp: 4, gold: 5, skill: 'bat',
    tip: 'Flies diagonally and slashes from the four adjacent tiles.' },
  bell: { name: 'Bell Golem', hp: 6, attack: 5, xp: 5, gold: 6, skill: 'toll',
    tip: 'Rings down four lanes when you get close. Stone blocks the sound.' },
  gargoyle: { name: 'Storm Gargoyle', hp: 48, attack: 5, xp: 20, gold: 44,
    boss: { damage: 6, interval: 3, pattern: 'fork', summons: ['spark', 'raven'] } },

  mummy: { name: 'Tomb Guard', hp: 5, attack: 4, xp: 4, gold: 4, skill: 'golem',
    tip: 'Raises its blade, then strikes the four tiles beside it.' },
  scarab: { name: 'Sun Scarab', hp: 5, attack: 5, xp: 4, gold: 5, skill: 'charger',
    tip: 'Charges down a marked lane. Its shell crushes allies too.' },
  cobra: { name: 'Cobra Priest', hp: 6, attack: 4, xp: 5, gold: 6, skill: 'priest',
    tip: 'Heals a wounded ally within three tiles, then recharges for two turns.' },
  pharaoh: { name: 'Sun Pharaoh', hp: 54, attack: 5, xp: 22, gold: 46,
    boss: { damage: 7, interval: 3, pattern: 'sun', summons: ['mummy', 'scarab'] } },

  duelist: { name: 'Night Duelist', hp: 5, attack: 4, xp: 4, gold: 4, skill: 'drain',
    tip: 'Steals 1 HP when its blade hurts you. Block or finish it quickly.' },
  direwolf: { name: 'Dire Wolf', hp: 5, attack: 4, xp: 4, gold: 5, skill: 'pounce',
    tip: 'Leaps two tiles when it has a straight approach.' },
  siphon: { name: 'Blood Mage', hp: 6, attack: 5, xp: 5, gold: 6, skill: 'siphon',
    tip: 'Marks your tile from afar and steals 1 HP if the spell hits you.' },
  queen: { name: 'Crimson Queen', hp: 62, attack: 5, xp: 22, gold: 48, skill: 'drain',
    boss: { damage: 7, interval: 3, pattern: 'moon', summons: ['duelist', 'siphon'] } },

  sentinel: { name: 'Void Sentinel', hp: 6, attack: 5, xp: 4, gold: 4, skill: 'quake',
    tip: 'Strikes all eight surrounding tiles after winding up.' },
  eye: { name: 'Rift Eye', hp: 5, attack: 5, xp: 4, gold: 5, skill: 'wraith',
    tip: 'Phases through stone to close in on you.' },
  oracle: { name: 'Star Oracle', hp: 7, attack: 6, xp: 5, gold: 7, skill: 'fork',
    tip: 'Blasts both diagonals through your position after a warning.' },
  emperor: { name: 'Eclipse Emperor', hp: 70, attack: 6, xp: 25, gold: 55,
    boss: { damage: 8, interval: 3, pattern: ['moon', 'tide', 'sun'], summons: ['sentinel', 'eye'] } },
};

export const UPGRADES = {
  dash: { name: 'Knife Dash', icon: 'dash', max: 3, text: 'Dash through your target onto clear floor and deal +1 damage per rank. Otherwise attack normally.' },
  thorns: { name: 'Thorn Armor', icon: 'thorns', max: 3, text: 'Reflect 1 damage per rank back at enemies that hit you in melee.' },
  whirlwind: { name: 'Whirlwind', icon: 'whirlwind', max: 3, text: 'Every third attack hits all eight tiles around your starting position for 1 extra damage per rank.' },
  power: { name: 'Power Strike', icon: 'power', max: 5, text: '+1 attack damage per level.' },
  vitality: { name: 'Vitality', icon: 'vitality', max: 5, text: '+2 maximum and current HP per level.' },
  iron: { name: 'Iron Skin', icon: 'iron', max: 3, text: '+1 defense per level.' },
  thunder: { name: 'Thunderstep', icon: 'thunder', max: 3, text: 'Every fourth move deals 1 damage per level to enemies on adjacent tiles.' },
  fire: { name: 'Fire Trail', icon: 'fire', max: 3, text: 'Every fifth move leaves fire for three turns. Enemies in the fire take 1 damage per level each turn.' },
  explosive: { name: 'Explosive Kill', icon: 'explosive', max: 3, text: 'Every third kill deals 1 damage per level to all eight surrounding tiles.' },
  regeneration: { name: 'Regeneration', icon: 'regeneration', max: 3, text: 'Recover 1 HP per level after clearing a combat room.' },
  knockback: { name: 'Knockback', icon: 'knockback', max: 1, text: 'Every third attack pushes a surviving enemy back one tile if the space is free.' },
  fortune: { name: 'Fortune', icon: 'fortune', max: 5, text: '+10% gold rewards per level.' },
  vampire: { name: 'Vampire Blade', icon: 'vampire', max: 3, text: 'Recover 1 HP per level for every five enemies defeated.' },
};

export const BONUS_CHOICES = {
  bonusGold: { name: 'Gold Cache', icon: 'coin', text: 'Gain 10 run gold.' },
  bonusHeal: { name: 'Restoration', icon: 'potion', text: 'Recover 5 HP.' },
  bonusMoreGold: { name: 'Heavy Pouch', icon: 'chest', text: 'Gain 15 run gold.' },
};

export const DAILY_GOLD = 40;
export const ITEMS = {
  tonic: { name: 'Healing Tonic', icon: 'tonic', category: 'Consumables', cost: 30, text: 'Restore up to 4 HP.' },
  ward: { name: 'Ward Stone', icon: 'ward', category: 'Consumables', cost: 25, text: 'Block the next hit, including traps.' },
  fury: { name: 'Battle Oil', icon: 'fury', category: 'Boosts', cost: 45, text: '+1 damage on your next 5 direct attacks.' },
  insight: { name: 'Insight Scroll', icon: 'insight', category: 'Boosts', cost: 35, text: '+1 XP for each of your next 6 kills.' },
  mail: { name: 'Oakheart Mail', icon: 'mail', category: 'Equipment', cost: 320, text: 'Start each run with 3 extra HP and maximum HP.' },
  blade: { name: 'Echo Blade', icon: 'blade', category: 'Equipment', cost: 390, text: 'Every fourth direct attack deals 2 extra damage.' },
};
export const STOCK_LIMIT = 3;

export const TALENTS = {
  strength: { name: 'Strength', icon: 'hammer', max: 5, text: '+1 starting attack per level' },
  vitality: { name: 'Vitality', icon: 'winged-heart', max: 5, text: '+2 starting HP per level' },
  defense: { name: 'Defense', icon: 'lion-shield', max: 3, text: '+1 starting defense per level' },
  fortune: { name: 'Fortune', icon: 'treasure-chest', max: 5, text: '+5% gold rewards per level' },
  wisdom: { name: 'Wisdom', icon: 'tome', max: 5, text: '+5% XP rewards per level' },
};

export const COMBOS = [
  null,
  { name: 'Normal', multiplier: 1 },
  { name: 'Double Kill', multiplier: 1.25 },
  { name: 'Triple Kill', multiplier: 1.5 },
  { name: 'Mega Kill', multiplier: 2 },
  { name: 'CHAOS!', multiplier: 3 },
];

export const GEM_REROLL_COST = 20;
export const EXCHANGES = [
  { gems: 20, gold: 50 }, { gems: 100, gold: 275 }, { gems: 500, gold: 1500 },
];
export const ROOM_CLEAR = { gold: 6, xp: 3 };
export const xpRequired = level => 5 + (level - 1) * 3;
