/**
 * Soundtrack playlist keyed by scene name. Each entry lists the tracks that
 * may be played while the scene is on screen.
 *
 * Two providers are supported:
 *
 * - `youtube`: `id` is the video id.
 * - `audio-file`: `id` is the folder of the song, relative to `public/audio`.
 *   The folder must contain a `data.json` with the song metadata (see
 *   `public/audio/music_metadata.mjs`), which is where the file name lives.
 *
 * @example
 * { id: 'dQw4w9WgXcQ', type: 'youtube' }
 * { id: 'jasmindreasond/music/play-again', type: 'audio-file' }
 *
 * A playlist is either a plain track list or an object that describes how its
 * tracks should be drawn. Every option is optional, so the plain list keeps
 * working exactly as before.
 *
 * @example
 * // Plain list: every track has the same chance, no repeat before the end.
 * storyCfg.playlist = {
 *   battle: [
 *     { id: 'VMziMXYkVS0', type: 'youtube' },
 *     { id: 'rjRn9lYguV0', type: 'youtube' },
 *   ],
 * };
 *
 * @example
 * // Full configuration.
 * storyCfg.playlist = {
 *   battle: {
 *     // The battle always opens with the theme, then the raffle takes over.
 *     first: 'VMziMXYkVS0',
 *     // A seeded playlist always plays in the same order (useful to debug).
 *     seed: 1234,
 *     // A track may not repeat before the whole playlist plays.
 *     unique: true,
 *     // A played track stays out of the next 3 draws.
 *     cooldown: 3,
 *     // Only the tracks of these groups are played.
 *     groups: ['battle'],
 *     // ...and these are never played.
 *     excludeGroups: ['calm'],
 *     tracks: [
 *       { id: 'VMziMXYkVS0', type: 'youtube', weight: 3, groups: ['battle'] },
 *       { id: 'rjRn9YguV0', type: 'youtube', groups: ['battle'] },
 *       { id: 'calm-song', type: 'youtube', groups: ['calm'] },
 *     ],
 *   },
 * };
 *
 * @module chapters/sound
 */

import storyCfg from './config.mjs';

// Playlist
storyCfg.playlist = {
  'ivy-resurrection': [
    { id: 'ZY1kKMUWgh4', type: 'youtube' },
    { id: '44A0UTwoCsg', type: 'youtube' },
  ],

  'Subway battle - c2': [
    { id: 'EMeOm0-4Ptk', type: 'youtube' },
    { id: 'w0XK0cuaK3A', type: 'youtube' },
  ],

  'Subway battle 2 - c2': [
    { id: 'w0XK0cuaK3A', type: 'youtube' },
    { id: 'gC8bNltkzbA', type: 'youtube' },
  ],

  'madoka-magica-magia【Metal/Male Cover】': [{ id: 'FhhbYF8JANg', type: 'youtube' }],

  'songs-for-an-empty-world': [{ id: 'f1tYe3TkhTc', type: 'youtube' }],

  'an-antagonistic-battle': [{ id: 'AhpvfGJ81n4', type: 'youtube' }],

  dramatic: [
    { id: 'i1IUSdcauC8', type: 'youtube' },
    { id: '1XmMTRD_zys', type: 'youtube' },
  ],

  'suspenseful-ambient': [
    { id: '6_Na6QaG0c4', type: 'youtube' },
    { id: 'fFJHAbeQ0g4', type: 'youtube' },
  ],

  forest: [
    { id: '3yxG4k9uni4', type: 'youtube' },
    { id: 'pI_JSnJMnY4', type: 'youtube' },
    { id: 'gvbvkqpM9C8', type: 'youtube' },
  ],

  'spooky-mysterious': [
    { id: 'm6e_Uz6vlJw', type: 'youtube' },
    { id: 'XUUM0cKcRW0', type: 'youtube' },
    { id: 'eaEbST63kk0', type: 'youtube' },
  ],

  'dark-ambient-melodies': [
    { id: '6r3xpB6Td40', type: 'youtube' },
    { id: 'lAarDAnoXk0', type: 'youtube' },
    { id: 'LptTKfrHSi4', type: 'youtube' },
  ],

  silly: [
    { id: 'ljTfHitG0eA', type: 'youtube' },
    { id: '5Im8S1l3UK0', type: 'youtube' },
  ],

  'relaxing-rpg-song': [{ id: 'l6veMGLpol0', type: 'youtube' }],

  escape: [
    { id: '3jw04mIF3fs', type: 'youtube' },
    { id: '_j8jUUzGqDo', type: 'youtube' },
    { id: 'FaKRXOgasXA', type: 'youtube' },
  ],

  battle: [
    { id: 'VMziMXYkVS0', type: 'youtube' },
    { id: 'rjRn9lYguV0', type: 'youtube' },
    { id: 'yb0-hwJAX3U', type: 'youtube' },
    { id: 'XD72-Y5aB9Q', type: 'youtube' },
  ],

  'Tense Negotiations | D&D/TTRPG Music | 1 Hour': [{ id: 'RPkHu8M_U4c', type: 'youtube' }],

  'drama-battle': [
    { id: '04_v0iVxCHo', type: 'youtube' },
    { id: '9HvVidW5N6w', type: 'youtube' },
    { id: 'GRoIRQEI1W8', type: 'youtube' },
    { id: '2SsRDysiIlk', type: 'youtube' },
  ],

  happyness: [
    { id: 'AVxQSpnR7g8', type: 'youtube' },
    { id: 'uFKo2LYu2Zg', type: 'youtube' },
  ],

  'tech-problem': [{ id: 'bGdD0YVh_kI', type: 'youtube' }],

  'fantasy-village': [
    { id: 'kKObUC_3NDY', type: 'youtube' },
    { id: 'HFoGnJ_w4pQ', type: 'youtube' },
    { id: 'uIbAzScUwec', type: 'youtube' },
  ],

  calm: [
    { id: '6wmRYL5ZdlM', type: 'youtube' },
    { id: 'mxcu9L9j8ww', type: 'youtube' },
    { id: 'dZR7M7gDNSc', type: 'youtube' },
    { id: '7Uyu5BrGMs4', type: 'youtube' },
    { id: 'TOEiLlspdhM', type: 'youtube' },
    { id: '3VoGUhPwagI', type: 'youtube' },
    { id: 'uU4VgCWuAxE', type: 'youtube' },
    { id: 'dx0YwqEue_M', type: 'youtube' },
    { id: 'XYoTrKYkk1w', type: 'youtube' },
    { id: 'nl4zbChDJsM', type: 'youtube' },
    { id: 'roABNwbjZf4', type: 'youtube' },
  ],

  'Darkanger-Ghost-Town': [
    { id: 'Q45IHLOtb9I', type: 'youtube' },
    { id: 'UqDwrQhDQgY', type: 'youtube' },
    { id: 'O1BZ00XboJE', type: 'youtube' },
  ],

  memories: [
    { id: 'c-MCbeEIEfw', type: 'youtube' },
    { id: 'Cste0PD-Xt4', type: 'youtube' },
    { id: 'A7DE3BXdPsA', type: 'youtube' },
    { id: 'B4hVK3TYf7M', type: 'youtube' },
  ],

  'Cursed Lands Ambience': [{ id: '5DOnEnzIO9o', type: 'youtube' }],

  'songs-for-an-dying-world': [{ id: 'f1tYe3TkhTc', type: 'youtube' }],

  'dark-and-mysterious-ambient': [{ id: 'yEYxnJB4jZs', type: 'youtube' }],

  'INFINITY - Epic Futuristic Music Mix | Atmospheric Sci-Fi Music': [
    { id: '4F7sdy2rZws', type: 'youtube' },
  ],

  'tense-find-subway-c2': [
    { id: 'bGdD0YVh_kI', type: 'youtube' },
    { id: 'VQ9230-OoBw', type: 'youtube' },
    { id: 'fFJHAbeQ0g4', type: 'youtube' },
    { id: 'tg7IqHcnVbg', type: 'youtube' },
  ],

  'marlon-battle-1': [
    { id: '4BV4oWmhAyI', type: 'youtube' },
    { id: 'QwPiELmMFXs', type: 'youtube' },
    { id: 'qlamVb0VMmU', type: 'youtube' },
  ],

  'tense-mystery': [
    { id: 'YLrJPBbAQoY', type: 'youtube' },
    { id: 'gzQzViNj5go', type: 'youtube' },
    { id: 'Nziqug75Gn4', type: 'youtube' },
    { id: '7dKxHERhaLE', type: 'youtube' },
    { id: 'QNwjH5EKTTQ', type: 'youtube' },
    { id: '1nBatlpsVj0', type: 'youtube' },
    { id: 'g7x-VUGjnc8', type: 'youtube' },
    { id: 'bE__iQGLxyc', type: 'youtube' },
    { id: 'ai/music/ambient/the-rainbow-horizon', type: 'audio-file' },
  ],

  'vinny-rainbow-queen-ivy': [
    { id: 's2bGUY97o6E', type: 'youtube' },
    { id: 'i5oAc0hHX7M', type: 'youtube' },
    { id: 'vz35kFJErW4', type: 'youtube' },
  ],

  'rainbow-queen-moment': [
    { id: 's2bGUY97o6E', type: 'youtube' },
    { id: 'ai/music/rainbow-queen/the-rainbow-presence', type: 'audio-file' },
    { id: 'ai/music/rainbow-queen/the-rainbow-presence-2', type: 'audio-file' },
  ],

  'rainbow-queen-battle': [
    { id: 'ai/music/rainbow-queen/rainbow-queen-battle-1', type: 'audio-file' },
  ],

  'bad-mystery': [
    { id: 'eeoEQZH-iwg', type: 'youtube' },
    { id: '_x8gYuNUdNA', type: 'youtube' },
    { id: 'DJlgRlhaeME', type: 'youtube' },
    { id: 'VQ9230-OoBw', type: 'youtube' },
    { id: 'vlQvh7IrRPk', type: 'youtube' },
  ],

  'the-true': [
    { id: 'XheH4qClv1Q', type: 'youtube' },
    { id: '_x8gYuNUdNA', type: 'youtube' },
  ],

  sad: [
    { id: 'ai/music/ambient/rooms-we-left', type: 'audio-file' },
    { id: 'cU96ZIGKars', type: 'youtube' },
    { id: 'lIjHZy3aYDA', type: 'youtube' },
    { id: 'eqV2_PDDVr4', type: 'youtube' },
    { id: '5i0N9F--gPU', type: 'youtube' },
    { id: 'bL5xpXvmGiM', type: 'youtube' },
    { id: '2lj9kr1LmQ4', type: 'youtube' },
    { id: 'JKgPqJZm1-I', type: 'youtube' },
    { id: 'FSkYYV62FEk', type: 'youtube' },
    { id: '4VFrTREyIig', type: 'youtube' },
    { id: 'E5I667E4GXw', type: 'youtube' },
    { id: '24QJV6NnFHY', type: 'youtube' },
    { id: 'YhXWzeFJtqM', type: 'youtube' },
    { id: 'ewBkq44wynk', type: 'youtube' },
    { id: 'lmWFVe7e1ko', type: 'youtube' },
    { id: '2tTPzDZWdho', type: 'youtube' },
  ],

  think: [
    { id: 'Y36Rg14JcZE', type: 'youtube' },
    { id: '6oaXQ_JQY64', type: 'youtube' },
    { id: 'ZXNxF7kVW_8', type: 'youtube' },
    { id: 'UDhQ8DarZHQ', type: 'youtube' },
    { id: 'yNACbXekBVQ', type: 'youtube' },
    { id: 'yKwdd2Aja_k', type: 'youtube' },
    { id: 'DVrsjXSpH9o', type: 'youtube' },
    { id: 'BAB7dhJpqes', type: 'youtube' },
    { id: '4c7Juty0RYI', type: 'youtube' },
    { id: 'ncCnW7MKTCU', type: 'youtube' },
    { id: 'TMLnDTkUEgg', type: 'youtube' },
    { id: '6yPivtTKLno', type: 'youtube' },
    { id: 'SzhjAqPF-gM', type: 'youtube' },
    { id: 'k79T3jVvPjw', type: 'youtube' },
    { id: 'oxivFag3Reg', type: 'youtube' },
    { id: 'ni-Q2RCoexg', type: 'youtube' },
    { id: 'wT0lWL_TU7w', type: 'youtube' },
  ],

  'good-think': [{ id: '5Im8S1l3UK0', type: 'youtube' }],

  'nuclear-winter': [{ id: 'cRzQuPvLjdU', type: 'youtube' }],

  'bad-think': [
    { id: 'ai/music/ambient/driland-mysteries', file: 0, type: 'audio-file' },
    { id: 'ai/music/ambient/driland-dramas', type: 'audio-file' },
    { id: 'ai/music/ambient/lingering-shadows', type: 'audio-file' },
    { id: '0ZD3SfS9x8E', type: 'youtube' },
    { id: 'AfkEAnazGMo', type: 'youtube' },
    { id: 'QD5OGfAJIus', type: 'youtube' },
    { id: 'eeeQcvtjV2k', type: 'youtube' },
    { id: 'CAMmIyAA6CY', type: 'youtube' },
    { id: 'Li2v4Afy1H0', type: 'youtube' },
  ],

  'sad-plot-twist': [
    { id: '44A0UTwoCsg', type: 'youtube' },
    { id: 'OCjvJoWrUSM', type: 'youtube' },
  ],

  'new-thing': [
    { id: 'PkIc6TMLfv0', type: 'youtube' },
    { id: 'uV2eI9KBOFs', type: 'youtube' },
    { id: 'E0wknC_56vE', type: 'youtube' },
  ],

  troubles: [
    { id: 'gWNsV8L1DB8', type: 'youtube' },
    { id: 'ACXW__UAC7w', type: 'youtube' },
    { id: 'VMziMXYkVS0', type: 'youtube' },
  ],

  'first-vs-rayane': [{ id: 'WspwWDFr4IM', type: 'youtube' }],

  'aniya-first-time': [
    { id: 'lqXY335eg_U', type: 'youtube' },
    { id: 's2bGUY97o6E', type: 'youtube' },
    { id: 'uV2eI9KBOFs', type: 'youtube' },
    { id: 'qcA0BwRBbKI', type: 'youtube' },
    { id: 'bGdD0YVh_kI', type: 'youtube' },
  ],

  'first-yasmin-night': [
    { id: 'iY4HnkvlQM4', type: 'youtube' },
    { id: '24QJV6NnFHY', type: 'youtube' },
    { id: 'DVrsjXSpH9o', type: 'youtube' },
    { id: 'TOEiLlspdhM', type: 'youtube' },
    { id: 'TMLnDTkUEgg', type: 'youtube' },
    { id: '6yPivtTKLno', type: 'youtube' },
    { id: 'xLD7nFdwYlk', type: 'youtube' },
    { id: '4veUhkwfuXE', type: 'youtube' },
  ],
};

// SFX
storyCfg.sfx = {
  'onderwish-emergency': {
    type: 'file',
    module: 'main',
    value: '/audio/random-authors/alert/470504__onderwish__emergency-siren.mp3',
  },

  civildefense: {
    type: 'file',
    module: 'main',
    value: '/audio/guitarguy1985/civildefense.mp3',
  },

  'train-horn-1': {
    type: 'file',
    module: 'main',
    value: '/audio/jasmindreasond/sfx/train/horn-1.mp3',
    loop: false,
  },

  'heavy-rain-little-thunder': {
    type: 'file',
    module: 'main',
    value: '/audio/jasmindreasond/sfx/rain/heavy-rain-little-thunder.mp4',
  },

  'heavy-rain': {
    type: 'file',
    module: 'main',
    value: '/audio/jasmindreasond/sfx/rain/heavy-rain.mp4',
  },

  'ambulance-alarm': {
    type: 'file',
    module: 'main',
    value: '/audio/jasmindreasond/sfx/alarm/ambulance.wav',
  },

  'train-1': {
    type: 'file',
    module: 'main',
    value: '/audio/jasmindreasond/sfx/train/1.mp3',
  },

  'nuke-1': {
    type: 'file',
    module: 'main',
    value: '/audio/jasmindreasond/sfx/explosion/nuke.mp3',
    loop: false,
  },
};
