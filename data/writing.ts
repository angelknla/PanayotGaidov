import type { Localized } from './locales';
import { fictionExcerptBg, missionPitchBg } from './writing.bg';

export type SampleRun = { text: string; style?: 'em' | 'sup'; lang?: 'en' };
export type SampleBlock = { kind: 'paragraph' | 'heading'; runs: readonly SampleRun[] };

const ratchetAndClank = { text: 'Ratchet & Clank: Rift Apart', style: 'em' } as const;

export const missionOpening: Localized<readonly SampleRun[]> = {
  en: [
    { text: 'Mission pitch for ' },
    ratchetAndClank,
    { text: ' (2021) in the brand voice of Insomniac Games.' },
  ],
  bg: [
    { text: 'Предложение за мисия в ' },
    { text: 'Рачет и Кланк: Разлом между измеренията', style: 'em' },
    { text: ' (2021) в характерния стил на „Инсомниак Геймс“.' },
  ],
};

const missionPitchEn: readonly SampleBlock[] = [
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'For this pitch, I have considered the IP’s comedic, PG tone of voice, the fast-paced nature of the action, the characters’ primary motivations and game stakes, as well as the studio’s core values, namely, to emphasize ‘themes of friendship, self-sacrifice… and fighting for the greater good.’',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: "Emperor Nefarious is a vain, self-glorifying megalomaniac. I've taken this established character trait to its logical extreme, developing a vanity project for Nefarious, which also creates a genuine threat to Ratchet. Behold the Great Nefarious Revision, the Emperor’s attempt to rewrite history and claim credit for the universe’s greatest achievements.",
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'Ratchet is on planet Savali, en route to the Archives building where he must retrieve the Dimensionator blueprints. The Emperor then deploys from his spaceship a gigantic, 4-legged Imperial Printing Press Machine. The monstrous contraption holds down the Archives building as the Emperor announces The Great Nefarious Revision is now in order. The Printing Press Machine features a blue holographic display which begins to load the project THE NEFARIOUS ENCYCLOPAEDIA OF ALL THERE IS TO KNOW. The machine begins to extract books from the Archives and to reprint them as Nefarious’ encyclopedia. Copies start flying everywhere.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'If the Machine extracts the Dimensionator blueprints, the knowledge Ratchet requires will be lost forever. This kicks off a fast-paced combat sequence that requires Ratchet to reach the Printing Press Machine and disconnect it before it sucks out the books labelled ‘Interdimensional Science.’',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'In the first phase, we see ‘History’ written on the machine’s display - and hear the Emperor yell out: “at last all Savalians will know the true history behind who created the galaxy - me, obviously!” Similar scenarios unfold for the subjects of ‘Art’, ‘Philosophy’ and finally, ‘Interdimensional Science’. Ratchet must defeat the Printing Press Machine before this, or the mission will fail and restart.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'During the ‘History’ phase, the machine 3D prints an army of goons who charge towards Ratchet. They are too many for Ratchet to kill off. However, he notices their generals carry a giant Nefarious Propaganda Banner. If he burns it off before the goons reach him, they will stop their attack.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'After this, begins the ‘Art’ phase. Famous classical sculptures like the David and Venus de Milo start materializing out of the Printing Press Machine, however their heads are replaced with that of Dr Nefarious. Their eyes fire projectiles which Ratchet must avoid, all while blasting off the heads quickly enough to advance before too many lasers cut off his path completely. “Gee, if ',
      },
      { text: 'I', style: 'em' },
      { text: ' had to look at that art for too long, my eyes would burn too!” Ratchet quips.' },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: "During the ‘Philosophy’ phase, Dr Nefarious broadcasts his philosophy, saying things like “I think, therefore I am. And I think I'm magnificent. Therefore, I am magnificent! It's basic philosophy, really.” Meanwhile, Ratchet fights off a wave of bespectacled philosopher-bots coming out of the Printing Press.",
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'Ratchet must also blast off the 4 limbs of the Printing Press Machine to free the Archives from its clutches. As he does this, the Machine becomes vulnerable to damage. When Ratchet destroys it, Emperor Nefarious sulks that the Great Revision has failed. Then Ratchet and KT-7461 reach the Archives and retrieve the Dimensionator blueprints as per the original storyline.',
      },
    ],
  },
];

const fictionExcerptEn: readonly SampleBlock[] = [
  { kind: 'heading', runs: [{ text: 'The Myth of Earth' }] },
  {
    kind: 'paragraph',
    runs: [
      {
        text: '‘We don’t see a boy,’ the sonographers said. Rita eyed the blurry picture. A boy is solid stuff then, visible and self-assertive from the womb – the idea echoed through Rita’s body as her nineteen years on earth played in her head, gaining weight until it amassed to a conclusion. A girl is haze.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'The blond hairs of her arms rose. The more Rita thought about it, the more consoled she became. Maybe girls just aren’t made to be seen – maybe she wasn’t missing out on anything after all.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'She gulped down this idea, and it scraped her heart, and smeared her lungs and her spleen, and reached her uterus. It poked through the membrane and seeped into the embryo. A girl is haze. Message delivered.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'Four months later, on July 29, two women in their forties brought a sweaty woman in labour through the rusty hospital doors. It was the nineties, and though people waxed lyrical about how Bulgaria was being born anew, how with the defeat of the red parasite of Communism opportunity now sprouted ubiquitous, this was all still an idea. As she was ushered in, Rita took in the mid-century facilities and imagined the things she would do with them to carry them and this entire institution into the new era, if only she didn’t have her hands full of belly.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: '‘Oh, I expect she’ll have your big hazel eyes, Rita!’ said Yana, gazing at her daughter’s belly.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'Petra said nothing. She was consumed by numbers. She knew that babies born on the 18 or 29 of a month are doomed to a life of misfortune; that numerologists claim they are the martyrs of the world. Petra, born August 18, already worried for her granddaughter.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'But neither the fate nor the sex of Rita’s child was a done deal. For hours, the baby stretched and kicked as though a war had broken inside. And indeed, it had. In the weeks following the sonogram, Rita’s thoughts had sent ripples through her belly, infusing it with what seemed to be her wish. To make a dent in the dying world and leave the new one a better place. She wanted earth, not mist. This had split the unborn soul into two, each half struggling to fill the belly with its glowing, blooming self. A half-sun and a half-moon. Who would the baby be — he or I?',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [{ text: 'The body pulled back into its maker, riveting its audience.' }],
  },
  {
    kind: 'paragraph',
    runs: [
      { text: 'Occasionally, the grandmothers clamoured, ' },
      { text: 'it’s time! the baby’s coming', style: 'em' },
      {
        text: '! as if they knew anything, and Rita pushed and pushed and then groaned upon discovering she’d been lied to. But until the question of identity was resolved, the baby remained lodged in place. There was but one body, and this family only had space for one of us.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'The grandmothers’ eyes watched the swelling galaxy, expecting their little girl any minute. I, the Moon waxing, full of premonition, pulled them all in like a tide.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'With every mention, I grew plumper and heavier. I knew exactly who I was going to be – bold and determined, like mom, devoted as grandma Petra was, and free like grandma Yana.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'They drew closer. Another minute inside, I thought, another minute of holding their gaze through my mother’s rapid breaths. Then I’ll come out. It is through concealment, after all, that we get a reveal, and what is more satisfying than that? Like a vampire, I drained the women’s lifeforce as night drew on, but my act was vital, it kept them on their toes. Am I too eager (this is my first story), being at once a moon, a cloud of haze, a vampire, a lifeforce, and a daughter? This isn’t how ',
      },
      { text: 'they', style: 'em' },
      { text: ' tell these stories. It is my way.' },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'The wait came to feel like an opening act refusing to cede the stage. Suddenly, Rita grew tired. The eyes of the grandmothers, Yana’s grey and Petra’s reddish-brown, still orbited her belly. Rita noticed this and groaned. Who would look at her with this much want after she gave birth? A stage made to be danced on and deserted, ­was this her fate?',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'Since the pregnancy, she hadn’t thought of the future, not of her own anyway, not of things other than cots and baby clothes, she hadn’t allowed herself to, but now she called to mind the years to come, exhaling knowing all that would be swept away, and grabbing hold of a new hope, for which all would be built.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'Rita declared herself in need of rest and closed the curtain. I had come this far. In almost full bloom, I pressed inside my mother. ',
      },
      { text: 'My', style: 'em' },
      {
        text: ' mother. I pushed. She breathed. Being cut off from my audience and the night sky, my energy started to fizzle. The Sun retaliated. He fired his dying spark at the mucky tube that bound our body to Rita, and the big bang that had created this universe of two, the mother’s thought that had pitted boy against girl, fate against will, echoed once again like an incantation. ',
      },
      { text: 'A boy is solid stuff. A girl is haze.', style: 'em' },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'Poof. A parent’s thoughts are their children’s laws. And this one blew the Moon into grey mist. In my place, under the fluorescent light lay the newborn baby boy.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'The two had conspired against the feminine. The sun had wormed his rays into the mother. She had sent the moon’s champions, the grandmothers, away on purpose. She had chosen the boy – radiant, malleable. Her second chance at life.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'This agreement hardened into stone, and the stone became a part of nature, to be etched with the terms of their contract.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'The first law the boy would learn from his stroller. It said that the boy lived under the sky and that above was mom, with eyes stretching behind and beyond it, watching him like God.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'The second law commanded that the world be not a circle or a sphere or a universe but a peephole. It was located behind the arch of mom’s neck, over her shoulder, right where she held her little one.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'The third law would come when the soles of the son’s feet first landed on solid ground, and trotting about, it addressed the matter of destinations. The little explorer could run from any sort of place – a bench, a tree, even the sea – straight into his God’s arms. Like other laws, this too would be in force indefinitely.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'The fourth would be to remain a rock erected higher than where mist could ever cast its shroud.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'In the early hours of the morning, the boy came out of his screaming mistress, red with the knowledge of their crime, I’m sure.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'When they got the call, the grandmothers rushed back to the hospital, and fireworks erupted except, to their surprise, they were blue, not pink. They watched the pale boy who had jumped over the 29',
      },
      { text: 'th', style: 'sup' },
      { text: ', avoiding his grandmother’s forebodings. Petra crossed herself, grateful.' },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'But though their predictions hadn’t realised, to the grandmothers this baby was still uncharted land. Who would lay claim to the boy?',
      },
    ],
  },
  { kind: 'paragraph', runs: [{ text: '‘What will we call him?’ they asked.' }] },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'Stefan had waited at home as husbands did, but Rita wondered for him. What if he was Teodor, like Stefan’s dad, she said.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'Petra’s eyes filled with tears. Though she had vowed to never impose her convictions on her son’s family, about anything, but especially on what they call their children — not after falling victim to such an interference herself back when — she just ',
      },
      { text: 'couldn’t not agree', style: 'em' },
      {
        text: ' when the mother herself had suggested it. ‘I know it would have meant the world to Tedi,’ she professed.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'Yana sighed at this quick demise, but the idea was within reason. After all, it is customary for boys to take the name of their paternal grandfather. Then, awakening some ancient verve for life, as if to tug a final time before letting go, she exclaimed: ‘What about Doroteyo, which is like Tedi, only inverted?',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'Even if not everything these women wished for came true, that day two things did. This child would be a boy — Teo, — and he would be ordained to ascend the stairway to his hazel-eyed God’s heaven.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'Contained within his skin, the girl that didn’t come to be lived on. Silent, nameless. Haze.',
      },
    ],
  },
  { kind: 'heading', runs: [{ text: 'The Myth of the Many Eyes' }] },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'Teo infused his speech and posture with Petra’s actorly bravado and, being four and a half now, he sighed, ready to be picked from the audience of the children’s TV show ',
      },
      { text: 'Mr. and Mrs. Best', style: 'em' },
      {
        text: ' and see himself shine. He hoped to perform a song about the famous Vulchan Vojvoda, his great-grandfather.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'There it was. The star-studded stump-stage in the centre of the room; the spotlight; the scale that lit up a number from one to seven and crowned a victor; and the jester, a human-sized yellow frog with a crocodile mouth, the show’s infamous tease.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      { text: 'And there ' },
      { text: 'he', style: 'em' },
      {
        text: ' was, the host. Dimpled Uncle Encho with two flaps of hair hanging over his ears like the wings of a battered crow and a spotted bowtie which matched his amphibian co-star. He was the chief devotee to the cause of selecting potential wunderkinds to compete for the title until two favourites emerge who would be honoured with a pretend marriage and crowned Mr. and Mrs. Best. Uncle Encho proceeded to choose the first round of contestants. Teo bared his pink mouth his widest.',
      },
    ],
  },
  { kind: 'paragraph', runs: [{ text: '‘You’ve got this, darling,’ said Rita.' }] },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'Uncle Encho pointed in Teo’s direction but landed on the girl beside him, then jumped his finger two rows behind to a curly-haired boy to join her. Petra patted her grandson’s head.',
      },
    ],
  },
  { kind: 'paragraph', runs: [{ text: '‘He’ll pick you in the next round!’ she whispered.' }] },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'Mumbling toddlers and tousled football players who wore beige shirts and croaked banal tunes about candy and vegetables — if the first round was any indicator, that was what Teo could expect from the day. He was different. His eyes soaked in the deep green of his vest; his song was his grandmother’s, an original, and a special surprise for mom. So far, he was displeased.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'The couple sang a song each, then Uncle Encho squinted at the room and waved children over to the podium again. He looked as though he had the eye of an eagle — an eagle in a mustard blazer and an appetite for gifted children — but he was a pretender, for he did not see Teo. The commercial break started. They announced to the audience the next round would be the last.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      { text: '‘You have prepared well, honey. They should pick ' },
      { text: 'you', style: 'em' },
      { text: ' now.’' },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      { text: 'They ' },
      { text: 'should,', style: 'em' },
      {
        text: ' but what if they didn’t? The sun’s light does not depend on the luck of the day. Come rain or clouds, he must shine. Teo could not risk going home without a story. He shuddered at the image of them sat at the dinner table with the Madinovi, his mother quiet while Martin’s reports excitedly that ',
      },
      { text: 'her', style: 'em' },
      {
        text: ' son had made a fire by himself using only twigs; Teo could see the glint in her eye — and the earthquake in Rita’s — as she declares that at four years old to make a spark is basically to discover fire. Teo had to win and marry a pretty Ms.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'His toes itched now, and while the light was dimmed during commercials, he ran towards the host and hopped onto the stage.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: '‘Who do we have here? Someone wants the spotlight. What is your name?’ Uncle Encho handed him the microphone.',
      },
    ],
  },
  { kind: 'paragraph', runs: [{ text: '‘Doroteyo. But you can call me Teo.’' }] },
  { kind: 'paragraph', runs: [{ text: '‘How unusual. How old are you, Teo?’' }] },
  { kind: 'paragraph', runs: [{ text: '‘Five in July.’' }] },
  { kind: 'paragraph', runs: [{ text: '‘And what do you want to perform for us, Teo?’' }] },
  { kind: 'paragraph', runs: [{ text: '‘To some he is Vulchan the Scary Hajduk' }] },
  { kind: 'paragraph', runs: [{ text: 'who burgles houses and calls for trouble.’' }] },
  {
    kind: 'paragraph',
    runs: [
      {
        text: '‘We are still running commercials, dear boy! Wait another minute, so people at home will see you, too! Tell me, who did you come with today?’',
      },
    ],
  },
  { kind: 'paragraph', runs: [{ text: '‘Mommy. And gran.’' }] },
  {
    kind: 'paragraph',
    runs: [
      { text: '‘Mommy and gran, give us a wave! Ladies and gents, here we are back at ' },
      { text: 'Mr. and Mrs. Best!', style: 'em' },
      {
        text: ' Doroteyo — Greek for a Gift for God, I believe — will recite something for us. The mic is yours: speak loud and clear, so your grandmother can hear you in the back.’',
      },
    ],
  },
  { kind: 'paragraph', runs: [{ text: '‘I can hear just fine. Break a leg, Teo!’' }] },
  { kind: 'paragraph', runs: [{ text: '‘Some think Vulchan the Scary Hajduk' }] },
  { kind: 'paragraph', runs: [{ text: 'burgles houses and calls for trouble.' }] },
  { kind: 'paragraph', runs: [{ text: 'Careful, unbeliever, ‘lest you run out of luck' }] },
  { kind: 'paragraph', runs: [{ text: 'for forts of doubt Vulchan turns into rubble.’' }] },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'Teo began with conviction, but on the way to finding mom’s encouraging smile, he met many eyes that stared quizzically. One man was laughing, though Teo’s song was patriotic, not comedic. It was not amusing. A girl was glaring, and her gaze reminded Teo of his grandma Yana’s, especially that time the bus driver had told her how Teo had soiled himself at kindergarten and, to his peers’ revulsion, had traveled unwashed the whole way, carrying the earthy smell through the bus. Was the girl judging his courage? A third person was speaking to his son, not even paying attention. Teo started to wonder what it was he was saying, if anyone cared about Vulchan. And what even was a hajduk? A high duck. Were people laughing at him? What would mom think — was he embarrassing her? Teo blanked on the rest of the verse. He felt pale under the spotlight, and a cold sweat crawled down his arms.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'But while a sun needed to please others and, when in doubt, could find itself in a stupor, a moon sought only her own pleasure. I gathered around him as a cloud and hid him from all the scary eyes',
      },
      { text: '.', style: 'em' },
      {
        text: ' In the calm of my cloak, he felt the stage under his feet again. Doing away with the poem, he let the mist inside him stir his body into a beloved dance. Emboldened by my presence, he felt light again, and he waved and crossed his hands, dispersing the cloud with his movement, revealing himself. He broke into the Asereje routine like he did at home to Rita’s thunderous applause, knees shaking and bumping into each other the Las Ketchup way. The beat felt just right and something religious snaked through his tiny hips and added little movements that were just Teo’s. In his time of need, the Asereje had become a sun and moon duet. Three rotations built up to spin him into the famous chorus, one on each phrase: y la baila, y la goza, y la cantaaa, his hip lingering at the long aa to swivel powerfully into the chorus. He betted the Spanish girls wished they had come up with that transition.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'Our rhythm and song resounded loud and clear. Uncle Encho was bewitched; an eagle of true taste was being hatched under that crow hair.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: '‘Everybody, please give a round of applause for Teo! Wow, you really wanted to show us some moves today, didn’t you?’',
      },
    ],
  },
  { kind: 'paragraph', runs: [{ text: '‘I forgot my poem.’' }] },
  {
    kind: 'paragraph',
    runs: [
      {
        text: '‘Well, you made up for it! Tell me then, what do you want to be when you grow up?’',
      },
    ],
  },
  { kind: 'paragraph', runs: [{ text: 'Exhaling heat, brain off, he said: ‘Ballerina.’' }] },
  {
    kind: 'paragraph',
    runs: [{ text: '‘Ballerina? Do you mean that you want to dance in a ballet?’' }],
  },
  { kind: 'paragraph', runs: [{ text: '‘I want to be a ballerina.’' }] },
  { kind: 'paragraph', runs: [{ text: 'A father in the audience scoffed.' }] },
  {
    kind: 'paragraph',
    runs: [
      {
        text: '‘And I want to be a prince!’ The costumed frog shouted. ‘Are you the princess who might kiss me…?’',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'The amphibian jester was usually given airtime to tease the contestants, but hearing this, Uncle Encho quickly interrupted, saying ‘I should tell you, Teo, anything is possible these days,’ before rushing him off stage and continuing to the audience, ‘Now please welcome the next contestant. What is your name?’',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'The audience clapped for Teo’s dance, raising the scale of seven up to a four. Then came the results. Sevens for Kristina, the girl who sang the nursery rhyme ‘Mommy Dearest’, and George, the blue-eyed future fireman. Teo overheard the whispers about him and figured some of the parents had just been tough on him for switching his act mid-way.',
      },
    ],
  },
  {
    kind: 'paragraph',
    runs: [
      {
        text: 'After his pirouette, the win had felt so certain that his failure now embarrassed him. Teo concluded that the bigger the hands the louder the clap the higher the score. He had mostly only got small hand claps from some of the girls. ',
      },
      { text: 'There is always a next time', style: 'em' },
      { text: ', ' },
      { text: 'darling', style: 'em' },
      {
        text: ', Rita had told him, but he had seen the tension in her eyes and how they were brimming with some new knowledge of the world, and he had decided to make it up to her. He needed to please big hands.',
      },
    ],
  },
];

export const missionPitch: Localized<readonly SampleBlock[]> = {
  en: missionPitchEn,
  bg: missionPitchBg,
};

export const fictionExcerpt: Localized<readonly SampleBlock[]> = {
  en: fictionExcerptEn,
  bg: fictionExcerptBg,
};
