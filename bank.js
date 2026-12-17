/* Fiche content bank — the app's own material for "Write one for me".
   No textbook page, unit number or exercise is ever invented here. */
(function () {
  'use strict';

  var TOPICS = [
    { id:'shopping', title:'Our Shopping Habits', level:'Common Core', theme:'shopping',
      hook:'Put an empty shopping bag and a receipt on the desk. Hold up the receipt and ask: what did I buy this morning? Then ask who does the shopping in their house.',
      target:'Where can I buy ...? — You can buy it at the ... / It cost me ... dirhams.',
      words:[['butcher','the person who sells meat','The butcher cut the meat for us.'],
             ['baker','the person who makes and sells bread','The baker opens at six in the morning.'],
             ['slippers','soft shoes you wear at home','I need new slippers for the house.'],
             ['clogs','shoes made of wood','In the past farmers wore clogs.'],
             ['tights','thin clothes for the legs','She bought black tights for the winter.'],
             ['cutlets','small pieces of meat','My mother cooks cutlets with onions.'],
             ['department store','a big shop with many sections','We buy clothes at the department store.'],
             ['receipt','the paper you get after you pay','Keep the receipt if you want to change it.']],
      errors:[['I go to the market for buy bread','I go to the market to buy bread'],['I bought a slippers','I bought a pair of slippers']],
      text:'On Saturday my mother and I go to the market in Meknes. First we visit the butcher. He sells good meat and my mother buys cutlets for lunch. Then we stop at the baker for bread. After that we walk to the department store. I want new slippers because my old pair is broken. They cost forty dirhams. My mother pays and the man gives her a receipt. We go home with a full bag and no money left.',
      dialogue:['A: Where can I buy slippers?','B: You can buy them at the department store.','A: How much do they cost?','B: They cost forty dirhams.'] },
    { id:'food', title:'Food and Health', level:'1st Bac', theme:'health',
      hook:'Write three breakfasts on the board: bread and olives, a bag of crisps, a bowl of fruit. Ask which one a footballer eats before a match, and why.',
      target:'You should / You should not ... — It is good for your ... because ...',
      words:[['energy','the power to do things','Rice gives you energy for the day.'],
             ['fibre','the part of food that helps your stomach','Vegetables are full of fibre.'],
             ['protein','food that builds the body, like meat or eggs','Eggs are a cheap source of protein.'],
             ['sugar','the sweet thing in cakes and tea','Too much sugar is bad for your teeth.'],
             ['habit','something you do again and again','Eating late is a bad habit.'],
             ['snack','a small meal between meals','I take an apple as a snack.'],
             ['balanced','with the right mix of everything','A balanced meal has vegetables and protein.'],
             ['portion','the amount you put on your plate','A small portion is enough for a child.']],
      errors:[['I have much sugar in my tea','I have a lot of sugar in my tea'],['He don\u2019t eat vegetables','He does not eat vegetables']],
      text:'Amine is sixteen and he wants to play for the school team. Last year he was always tired. His coach asked about his food. Amine ate crisps and sugar every afternoon and he never ate vegetables. The coach gave him a simple plan: a balanced breakfast, fresh fruit, a small portion of meat at lunch, and no fried food in the evening. Six months later Amine has more energy and he plays every match.',
      dialogue:['A: I am always tired after school.','B: You should eat a balanced breakfast.','A: Is fruit a good snack?','B: Yes, it is. It gives you energy.'] }
    ,{ id:'sport', title:'Sport and Teamwork', level:'Common Core', theme:'sport',
      hook:'Draw a football pitch badly on the board and ask one student to add the players. Then ask: can one player win a match alone?',
      target:'We should ... / Let\u2019s ... — He plays well, doesn\u2019t he?',
      words:[['team','a group that plays or works together','Our team has eleven players.'],
             ['coach','the person who trains a team','The coach is a science teacher.'],
             ['match','a game between two teams','The match starts at four.'],
             ['score','to put the ball in the goal','He scored twice last week.'],
             ['train','to practise for a sport','We train every Wednesday.'],
             ['pass','to give the ball to another player','Pass the ball to Karim.'],
             ['captain','the leader of a team','The captain talks to the referee.'],
             ['support','to help and encourage','The class comes to support the team.']],
      errors:[['We win the match yesterday','We won the match yesterday'],['I am agree with you','I agree with you']],
      text:'Our school team plays every Wednesday. The coach is a young teacher from the science department. He says the team is not the best in the city, but the players help each other. Karim is the captain. He passes the ball to the new players and he never shouts. Last week we lost two to one, but after the match the team sat together and talked about the mistakes. On Saturday we play again, and the whole class will come to support them.',
      dialogue:['A: We should train more this week.','B: Let\u2019s train on Thursday afternoon.','A: Karim plays well, doesn\u2019t he?','B: Yes, he does. He is the captain.'] },
    { id:'media', title:'Media and Screens', level:'1st Bac', theme:'media',
      hook:'Ask everyone to put their phone on the desk, screen down. Count the phones in the room and write the number on the board without comment.',
      target:'I spend ... hours a day on ... — It is ... because ...',
      words:[['screen','the part of a phone you look at','Do not look at the screen in the dark.'],
             ['notification','the little message that appears on your phone','I turn off notifications at night.'],
             ['follower','a person who follows your account','He has three hundred followers.'],
             ['post','to put a photo or text online','She posts a photo every day.'],
             ['share','to send something to other people','Do not share your password.'],
             ['content','what you see or read online','The content of that page is not serious.'],
             ['scroll','to move the page with your finger','I scroll for an hour without noticing.'],
             ['privacy','keeping your personal life private','Privacy settings protect your photos.']],
      errors:[['I am spending two hours yesterday','I spent two hours yesterday'],['I read many informations','I read a lot of information']],
      text:'Yassine has three hundred followers and he checks his phone before breakfast. Last month his teacher asked the class to count the hours they spend on their screens. Yassine was surprised: five hours a day. He decided to try one week without notifications after nine in the evening. The first two days were difficult. On the third day he finished his homework before dinner and he read a book. He still posts photos, but he chooses the time.',
      dialogue:['A: How many hours do you spend on your phone?','B: I spend about four hours a day.','A: That is a lot. Why?','B: Because I scroll before I sleep.'] }
    ,{ id:'work', title:'Work and Jobs', level:'1st Bac', theme:'work',
      hook:'Write three jobs on the board: night guard, hotel receptionist, English teacher. Ask which one they would never do, and why.',
      target:'I would like to ... because ... — I am good at ...',
      words:[['apply','to ask officially for a job','I applied for a job in a hotel.'],
             ['interview','a meeting where they ask you questions for a job','The interview lasted twenty minutes.'],
             ['experience','the work you have done before','She has two years of experience.'],
             ['salary','the money you get every month','The salary is not high but the job is near.'],
             ['shift','the hours you work in a day','He works the night shift.'],
             ['skills','the things you can do well','English is one of my skills.'],
             ['employer','the person or company that pays you','My employer gave me a contract.'],
             ['contract','the paper that says your conditions of work','Read the contract before you sign.']],
      errors:[['I have 20 years old','I am 20 years old'],['I want work in a hotel','I want to work in a hotel']],
      text:'Salma finished school last year. She wants to work in a hotel in Fes. She wrote a short CV with her experience: two summers in a restaurant and one year in a shop. The hotel asked her to come for an interview. The manager asked about her English and about the night shift. Salma said she is good at speaking to people and she is not afraid of hard work. She starts next Monday, and the contract is for one year.',
      dialogue:['A: Why would you like to work here?','B: Because I am good at speaking to people.','A: Can you work the night shift?','B: Yes, I can. I am not afraid of hard work.'] },
    { id:'environment', title:'The Environment in Our Town', level:'2nd Bac', theme:'environment',
      hook:'Hold up a plastic bottle in one hand and a cloth bag in the other. Ask: which one will still be here in four hundred years?',
      target:'We should ... — If we ..., we will ...',
      words:[['waste','things you throw away','There is too much waste in the streets.'],
             ['recycle','to use something again in a new form','We recycle paper and plastic at school.'],
             ['pollution','dirt in the air, water or ground','Pollution is bad for small children.'],
             ['rubbish','things you do not need any more','The bin is full of rubbish.'],
             ['reuse','to use something again, not throw it','Reuse the same bottle every day.'],
             ['damage','to break or harm something','Plastic damages the sea.'],
             ['environment','the world around us','We must protect the environment.'],
             ['bin','the container for rubbish','Put the paper in the bin.']],
      errors:[['If we will recycle, we save money','If we recycle, we will save money'],['There is many pollution','There is a lot of pollution']],
      text:'In our town the market produces mountains of plastic every day. Most of it goes to a hill outside the city. Last year the students of the science club started three simple things. They put two bins in every corridor, one for paper and one for plastic. They asked the shops near the school to use paper bags. And they wrote a letter to the municipality about the rubbish on the road to the market. The letter was answered in March: two more bins arrived.',
      dialogue:['A: What should we do about the rubbish?','B: We should put a bin in every classroom.','A: If we recycle, will it help?','B: Yes, it will. It will keep the school clean.'] }
  ];

  /* How the teacher knows each stage landed, per lesson type (same order as the stages). */
  var CHECKS = {
    vocabulary: [
      'Count how many words the class already gives. If fewer than three, the topic is new: spend one more minute on the pictures.',
      'Point at four pictures at random and ask the class to say the word. Watch for the two words nobody can pronounce; drill them again at the end.',
      'Walk round and look at three notebooks. If two pairs have the same wrong item, stop the class and correct it on the board before moving on.',
      'Ask three pairs to read one sentence. A sentence with a word in the wrong form (a slippers) means the pair needs the word class written next to it.',
      'Dictate five words and mark them yourself while the class writes. Below three out of five for most of the class means the words need one more session.',
      'Ask two students to repeat the task. If they cannot, write it on the board as well as saying it.'
    ],
    reading: [
      'Take three predictions and write them on the board. Do not say if they are right: the text will answer.',
      'Ask for the meaning of four words in their own words, not a translation. A translation means the word is not yet usable.',
      'Look at the answers to the gist question. If more than a third are wrong, the class read for words and not for meaning: read the first paragraph aloud together.',
      'Ask for the line number that proves an answer. Students who cannot point to a line guessed.',
      'Collect the five true/false slips. Two or more wrong for the same statement means the paragraph needs rereading next session.',
      'Ask one student to say the question in their own words before they leave.'
    ],
    grammar: [
      'Ask two students to read the examples aloud. If they read them without noticing the difference, point at the verb ending.',
      'Ask three students to give the rule in their own words. If they can only repeat the board, give one more example and ask again.',
      'Check four notebooks during the pair work. The same mistake twice means the rule is not secure: redo one item together.',
      'Read four personal sentences. Correct only the target structure; leave other mistakes for later.',
      'Mark the five items yourself. Below three correct means the production stage was too early.',
      'Ask for one sentence each from two students before the bell.'
    ],
    functions: [
      'Write the students\u2019 ideas on the board. If nobody produces the target expression, that is expected: the model dialogue brings it.',
      'Drill the two difficult expressions chorally, then ask two pairs to repeat. Listen for the stress, not only the words.',
      'Check three pairs as they complete the dialogue. A pair that fills the gaps but cannot read it aloud has not got the function yet.',
      'Walk round during preparation. A pair that writes nothing after one minute gets a situation card with the first line already written.',
      'Note on paper who used the expressions correctly. If half the class did not, the role-play needs a second round next session.',
      'Ask one pair to act their dialogue again from memory.'
    ],
    listening: [
      'Take three predictions. If they are all the same, ask for one different idea.',
      'Ask for the meaning of three words from the recording before you play it.',
      'Pause after the first listening and ask the gist question. If most cannot answer, play the first thirty seconds again.',
      'Ask which words helped them find the answer. Students who cannot say are guessing from the tone.',
      'Check the four true/false answers. Play the sentence that proves the wrong ones.',
      'Ask one student to summarise the recording in one sentence.'
    ],
    writing: [
      'Ask the class to count the parts of the model text. If they say one, show where the second part starts.',
      'Ask two students to give a sentence with the useful expression. If it comes out wrong, correct it on the board, not on the student.',
      'Read three second paragraphs aloud. A paragraph with no linking word means the plan needs one line more on the board.',
      'Look at four texts during the writing. Stop the class once, at the half-way point, to correct the most common mistake you see.',
      'Read two texts and ask the class what is good about them before what is wrong.',
      'Ask one student to read the correction grid back to you.'
    ],
    review: [
      'Count the points on the board. A low score for both teams means the unit needs a slower review, not more exercises.',
      'Ask the class to list the unit points. Write only what they say, then fill the gaps yourself.',
      'Look at two exercise books. The same wrong item in both means the point was not learned the first time.',
      'Walk round during the pair task. A pair that finishes in one minute gets a harder situation.',
      'Collect the exit check. Two wrong items for most of the class sets the revision for next session.',
      'Ask what they will revise first, and why.'
    ]
  };

  /* Differentiation for a large class, per lesson type. */
  var DIFFS = {
    vocabulary: ['Pairs are mixed ability: the stronger student says the word first, the weaker one repeats it and points at the picture.',
      'For students who finish early: they write one extra sentence with two words from the lesson.',
      'For the weakest group: give them a card with four words and four pictures to match while the others do the full exercise.'],
    reading: ['The text is read in pairs, one paragraph each, so a weak reader is carried by a stronger one.',
      'Give the weakest students the two gist questions only, with the paragraph number written next to each.',
      'For fast finishers: they write one more question about the text for another pair to answer.'],
    grammar: ['Each pair has one student who writes and one who checks the ending of the verb.',
      'The weakest students get the first item of every exercise done for them on the board.',
      'For fast finishers: they write two examples about their own family and read them to the class.'],
    functions: ['Role-play pairs are changed halfway so nobody stays with the same partner.',
      'The weakest pairs get a card with the first line of the dialogue already written.',
      'For fast finishers: they add a third speaker to the situation.'],
    listening: ['The recording is played twice, and the second time the weakest students get the transcript with four gaps.',
      'Seat the students who need quiet at the front, away from the window.',
      'For fast finishers: they write two more true/false questions for the class.'],
    writing: ['The plan stays on the board the whole lesson so nobody has to hold it in their head.',
      'The weakest students write three sentences from a frame with the first words given.',
      'For fast finishers: they write a second paragraph or check another student\u2019s text.'],
    review: ['Teams are mixed so each team has one strong student who explains, not only answers.',
      'The weakest students get the first five items of the review exercise, not all of them.',
      'For fast finishers: they become the correctors for their row.']
  };

  /* Errors the teacher should expect, per lesson type, on top of the topic\u2019s own two. */
  var TYPE_ERRORS = {
    vocabulary: [['I bought a slippers','a pair of slippers'],['He is a baker man','He is a baker']],
    reading: [['The text is speak about','The text speaks about'],['In my opinion I think that','In my opinion, ...']],
    grammar: [['He don\u2019t like','He does not like'],['I am agree','I agree']],
    functions: [['I want to you come','I want you to come'],['Can you to help me','Can you help me']],
    listening: [['I hear that he go','I hear that he goes'],['The audio says about','The audio is about']],
    writing: [['First, then, after, finally used without a comma','First, ... Then, ...'],['Every sentences start with I','Vary the subject']],
    review: [['Mixing the two tenses of the unit','Check the time word first'],['Answering with one word','Answer in a full sentence']]
  };

  window.FICHE_BANK = { TOPICS: TOPICS, CHECKS: CHECKS, DIFFS: DIFFS, TYPE_ERRORS: TYPE_ERRORS };
})();
