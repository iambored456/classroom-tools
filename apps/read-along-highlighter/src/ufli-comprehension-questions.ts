import { ufliTexts } from './ufli-texts'
import { ufliSupplementalTexts } from './ufli-supplemental-texts'

const originalQuestions: Partial<Record<string, readonly string[]>> = {
  '54': [
    'Why did Dale and Jade go into the maze?',
    'What finally opened the gate?',
    'What did Jade say to help Dale keep going?',
  ],
  '55': [
    'How did Mike attach the kites to his bike?',
    'What happened to the kites as Mike rode?',
    'What did the kids do after Mike called out that the kites were for sale?',
  ],
  '56': [
    'What did Hope spot on the way home?',
    'What did Dad do when they found the shop on fire?',
    'How did the fire trucks help save the shop?',
  ],
  '57': [
    'Who asked Chan to go on a hike?',
    'What could Eve and Chan see from the top of the hill?',
    'What did Chan say or do at the end that shows he enjoyed the hike?',
  ],
  '58': [
    'How did June and Luke make music together at lunch?',
    'Why was the last song special to June?',
  ],
  '59': [
    'Why did Niles and Blake want to make a white cake for Tess?',
    'What did they ask Dad to help with?',
    'Why did Blake tell Niles to leave the cake whole?',
  ],
  '60': [
    'How did Grace know she had enough money for the mice?',
    'What did Grace make for the mice when she got home?',
    'What did the mice do when Grace said “GO”?',
  ],
  '61': [
    'Why does Pete lock Steve’s cage?',
    'What can Steve do near the rocks in his cage?',
    'How does Pete feel about Steve even when his skin starts to shed?',
  ],
  '62': [
    'What did Steve and Grace each like about the bike they chose?',
    'How can you tell Steve and Grace were happy when they left the shop?',
  ],
  '63': [
    'Where do the foxes live?',
    'How does Alex treat the foxes when he goes for a walk?',
    'Why doesn’t Alex get to see the foxes as often as he wants to?',
  ],
  '64': [
    'What did Will and his pod find when they reached the cove?',
    'What did the fish do when the whales splashed them?',
    'What were the shrimp doing while the whales and fish played?',
  ],
  '65': [
    'What are two different ways the kids spend time at camp?',
    'How do the kids feel about camp ending?',
  ],
  '66': [
    'What do Jo and Russ do together in the fall and in the spring?',
    'How do they share the work of bringing food and drinks to the lake?',
  ],
  '67a': [
    'What was Mo doing when Grandmom called him for his bath?',
    'Why did Grandmom say Mo needed a bath?',
    'How did Mo feel about the bath after he took it?',
  ],
  '67b': [
    'What did a rocket have to do to win the prize?',
    'How did Denzel and Edwin get ready to watch the contest?',
    'Which rocket won?',
  ],
  '68': [
    'Why does the narrator like music class so much?',
    'What does the narrator pretend during a solo?',
    'What do the narrator’s friends do after the solo?',
  ],
}

// Source pages distinguish supplemental passages that share a lesson number.
const supplementalQuestions: Partial<Record<number, readonly string[]>> = {
  37: [ // 54 — The Lost Case
    'Who does Chase think took his case?',
    'Why did Mom move the case?',
    'How can you tell Chase and Mave made up?',
  ],
  38: [ // 55 — Let’s Go on a Bike Ride
    'Why did Blake and Mike want to ride fast?',
    'How did Blake help Mike after they crashed?',
    'Where did the two friends end up with their kite?',
  ],
  39: [ // 56 — The Bone
    'Why did Mom call Cole?',
    'What did Cole do to get the bone back?',
    'What did Mom say after Cole got the bone?',
  ],
  40: [ // 57 — Make and Take
    'How did Slone decorate her cake in white and pink?',
    'What did they add to the frame to decorate it?',
    'What did Blaze and Slone do with the things they made at the end?',
  ],
  41: [ // 57 — Bash with a Theme
    'What shape did Steve and Cade want to make the cake?',
    'How did Steve plan to invite Mike?',
    'What do you think the party theme was? Which detail gives you a clue?',
  ],
  42: [ // 58 — Dane the Duke
    'What did Dane do that the other dukes did not do?',
    'How did Dane help the duke who fell off his bike?',
    'What did that duke come to understand about Dane?',
  ],
  43: [ // 59 — Shane and Tate Hike
    'Why did Tate want to keep hiking instead of stopping to rest?',
    'What made Shane jump up from the log?',
    'What did the friends do after Shane realized they had sat in a hive?',
  ],
  44: [ // 59 — My Wife, Suze
    'What is one thing the narrator remembers about the wedding party?',
    'Why does riding in the white truck still make the narrator smile?',
  ],
  45: [ // 62 — Dove Love
    'What does the narrator do that helps the doves come close?',
    'Where do the doves go after they finish eating?',
  ],
  46: [ // 63 — Benches for the Shop
    'What did the bosses ask Chase and Kate to make?',
    'How did Chase and Kate work together to make the benches?',
    'What did the bosses ask them to make next?',
  ],
  47: [ // 63 — The Boxes
    'What were Dad and Brice trying to do when they opened the boxes?',
    'Why did Dad want to keep the glasses?',
    'What was funny about how Brice’s sorting turned out?',
  ],
  48: [ // 64 — Brent’s Snacks
    'Why did Dad put two extra snacks in Brent’s bag?',
    'What did Brent do when he saw his friends had no snacks?',
    'What surprised Brent about sharing his snacks?',
  ],
  49: [ // 64 — A Get Well Note
    'Why was Hope away from school?',
    'What did the class plan to send to Hope?',
    'What did Miss Hall want Hope to know from the note?',
  ],
  50: [ // 65 — The Best Job For Me
    'How does the narrator feel about selling plants?',
    'What kind of work does the narrator want to try?',
    'What is the narrator worried might happen in the new job?',
  ],
  51: [ // 65 — Packing for the Trip
    'What did Dad rent for the trip?',
    'Why was Jace looking for a rake and a dip net?',
    'What did Mom notice when she checked the packing list?',
  ],
  52: [ // 66 — Camping in the Grove
    'Which of Luke’s first ideas did Jan want to skip?',
    'How did Luke change the plan so Jan would want to go?',
    'What did the friends do when the sun set?',
  ],
  53: [ // 66 — My Pet Po
    'What would Po rather do than go for a walk?',
    'What does Po do after he stops walking?',
    'Why do you think the narrator decides to sit beside Po?',
  ],
  54: [ // 67a — Sage and Stepmom Pack Lunch
    'How did Sage and Stepmom make the lunch special for Jane?',
    'What did the group do at the pond after lunch?',
    'Why did they leave the pond earlier than usual?',
  ],
  55: [ // 67a — The Big Game
    'Why couldn’t Mom take the narrator to the game?',
    'How did the narrator get to go to the game anyway?',
    'How did the narrator and Stepdad share their trip with Mom?',
  ],
  56: [ // 67b — A Sunset Picnic
    'How did Janet and Robin share the job of packing?',
    'What did Robin say that shows she enjoyed the picnic?',
  ],
  57: [ // 67b — The Game of Tennis
    'What equipment does the passage say you need to play tennis?',
    'What do you use the racket to do?',
    'According to the passage, how many games do you need to win a set?',
  ],
  58: [ // 68 — Fun Moments with Noel and Keke
    'Why did Noel want to visit Levi’s Ranch?',
    'Why did the friends need to get going quickly?',
  ],
  59: [ // 68 — The Pumpkin Place
    'Why did Raven leave the first pumpkin behind?',
    'What made the next pumpkin a good choice for Raven?',
    'What did Raven think about after she put the pumpkin in her truck?',
  ],
}

export const questionsByPassage = new Map<string, readonly string[]>()

for (const passage of ufliTexts) {
  const questions = originalQuestions[passage.id]
  if (questions) questionsByPassage.set(passage.text, questions)
}

for (const passage of ufliSupplementalTexts) {
  const questions = supplementalQuestions[passage.sourcePage]
  if (questions) questionsByPassage.set(passage.text, questions)
}

