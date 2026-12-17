/* Fiche — lesson plan builder. No server, no account. */
(function () {
  'use strict';

  var LS_PLANS = 'fiche.plans.v1';
  var LS_LANG = 'fiche.lang.v1';
  var LS_DRAFT = 'fiche.draft.v1';

  var I18N = {
    en: {
      appName: 'Fiche', appTag: 'Lesson plans for Moroccan classrooms',
      plansTitle: 'Your lesson plans', plansSub: 'Everything is saved on this device. Nothing leaves your phone.',
      newPlan: 'New lesson plan', restore: 'Restore backup', emptyList: 'No plans yet. Tap “New lesson plan” and fill the form once; the plan is written for you.',
      back: '← Back', builderTitle: 'New lesson plan', builderSub: 'Fill what you know. Leave the rest blank and the app will ask inside the plan.',
      secIdentity: 'Class and paper', secLesson: 'The lesson',
      school: 'School', teacher: 'Teacher', year: 'School year', date: 'Date', level: 'Level', stream: 'Stream / section',
      textbook: 'Textbook', unit: 'Unit', page: 'Book page (optional)', classSize: 'Class size',
      duration: 'Lesson length (minutes)', type: 'Lesson type',
      tVocabulary: 'Vocabulary', tReading: 'Reading', tGrammar: 'Grammar', tFunctions: 'Functions / speaking',
      tListening: 'Listening', tWriting: 'Writing', tReview: 'Review / practice',
      lessonTitle: 'Lesson title', objectives: 'Objectives (one per line, optional)', target: 'Target language and structures',
      vocab: 'Key vocabulary (one per line or comma separated)', prereq: 'What they already know (prerequisites)', materials: 'Materials',
      generate: 'Write the lesson plan', generateHint: 'You can change every word after it is written.',
      showSim: 'Simulation', showPlan: 'Lesson plan', simKicker: 'Lesson simulation', simNote: 'How the lesson runs, line by line. Read the left column aloud; the right column is what you expect back.', simSay: 'Teacher says', simExpect: 'Students answer', simChip: 'Simulation',
      editDetails: 'Edit details', print: 'Print / PDF', word: 'Word file', save: 'Save',
      autoTitle: 'Write one for me', autoSub: 'Pick a level and let the app write a complete lesson plan. Surprise me picks the topic and the lesson type.', autoLevel: 'Level', autoTopic: 'Topic', autoType: 'Lesson type', autoWrite: 'Write it', anyLevel: 'Any level', anyTopic: 'Surprise me (topic)', anyType: 'Surprise me (type)',
      addStage: '+ Add stage', rebalance: 'Fit timings to lesson length', rewrite: 'Rewrite the stages from the details',
      footNote: 'Fiche works offline and keeps every plan on this device. Use Restore backup to move to a new phone.',
      saved: 'Saved', deleted: 'Plan deleted', restored: 'Backup restored', badFile: 'That file is not a Fiche backup.',
      open: 'Open', duplicate: 'Duplicate', remove: 'Delete', backup: 'Backup',
      docKicker: 'Lesson plan', factsLevel: 'Level', factsStream: 'Stream', factsBook: 'Textbook', factsUnit: 'Unit',
      factsPage: 'Page', factsDate: 'Date', factsDuration: 'Duration', factsClass: 'Class size', factsType: 'Lesson type', factsMaterials: 'Materials',
      hObjectives: 'Objectives', hPrereq: 'Prerequisites', hTarget: 'Target language and structures', hVocab: 'Key vocabulary',
      hCompetencies: 'Competencies targeted', hVocabTable: 'Key vocabulary and meaning', hText: 'Text for the lesson', hDialogue: 'Model dialogue', hProblems: 'Anticipated problems', hDiff: 'Differentiation (large class)', checkLabel: 'Check:', colWord: 'Word', colMeaning: 'Meaning', colExample: 'Example', colWrong: 'What students say', colFix: 'What to do',
      hStages: 'Lesson stages', hAssessment: 'Assessment', hHomework: 'Homework', hRemarks: 'Teacher’s notes',
      colStage: 'Stage', colTime: 'Time', colTeacher: 'Teacher’s action', colStudents: 'Students’ action', colAids: 'Aids',
      totalOk: '{a} / {b} min', totalBad: '{a} / {b} min — check the timings', minutes: 'min',
      untitled: 'Untitled lesson', askSchool: 'School', askTeacher: 'Teacher', askYear: 'School year',
      askPage: 'page to fill', fillIn: 'to fill in', deleteRow: 'Delete stage', up: 'Move up', down: 'Move down',
      confirmDelete: 'Delete this plan?', minWarn: 'Minutes must be a number.'
    },
    ar: {
      appName: 'فيش', appTag: 'مخطّطات الدروس للصفوف المغربية',
      plansTitle: 'مخطّطاتك', plansSub: 'كل شيء محفوظ على هذا الجهاز. لا شيء يخرج من هاتفك.',
      newPlan: 'مخطّط درس جديد', restore: 'استعادة نسخة احتياطية', emptyList: 'لا توجد مخطّطات بعد. اضغط «مخطّط درس جديد» واملأ الاستمارة مرة واحدة، ويُكتب لك المخطّط.',
      back: '→ رجوع', builderTitle: 'مخطّط درس جديد', builderSub: 'املأ ما تعرفه. اترك الباقي فارغًا وسيسألك التطبيق داخل المخطّط.',
      secIdentity: 'القسم والورقة', secLesson: 'الدرس',
      school: 'الثانوية', teacher: 'الأستاذ', year: 'السنة الدراسية', date: 'التاريخ', level: 'المستوى', stream: 'الشعبة',
      textbook: 'الكتاب المدرسي', unit: 'الوحدة', page: 'صفحة الكتاب (اختياري)', classSize: 'عدد التلاميذ',
      duration: 'مدة الدرس (دقائق)', type: 'نوع الدرس',
      tVocabulary: 'معجم', tReading: 'قراءة', tGrammar: 'قواعد', tFunctions: 'وظائف / تحدث',
      tListening: 'استماع', tWriting: 'كتابة', tReview: 'مراجعة / تدريب',
      lessonTitle: 'عنوان الدرس', objectives: 'الأهداف (هدف في كل سطر، اختياري)', target: 'اللغة والبنى المستهدفة',
      vocab: 'المعجم الأساسي (كلمة في كل سطر أو مفصولة بفاصلة)', prereq: 'المكتسبات السابقة', materials: 'الوسائل',
      generate: 'اكتب المخطّط', generateHint: 'يمكنك تغيير كل كلمة بعد الكتابة.',
      showSim: 'محاكاة الدرس', showPlan: 'مخطّط الدرس', simKicker: 'محاكاة الدرس', simNote: 'سير الدرس سطرًا بسطر. اقرأ العمود الأول بصوت عالٍ، والثاني هو ما تنتظره من التلاميذ.', simSay: 'يقول الأستاذ', simExpect: 'يجيب التلاميذ', simChip: 'محاكاة',
      editDetails: 'تعديل المعطيات', print: 'طباعة / PDF', word: 'ملف وورد', save: 'حفظ',
      autoTitle: 'اكتب لي مخطّطًا', autoSub: 'اختر المستوى ويكتب التطبيق مخطّطًا كاملًا. «فاجئني» يختار الموضوع ونوع الدرس.', autoLevel: 'المستوى', autoTopic: 'الموضوع', autoType: 'نوع الدرس', autoWrite: 'اكتبه', anyLevel: 'أي مستوى', anyTopic: 'فاجئني (الموضوع)', anyType: 'فاجئني (النوع)',
      addStage: '+ إضافة مرحلة', rebalance: 'ضبط التوقيت على مدة الدرس', rewrite: 'إعادة كتابة المراحل من المعطيات',
      footNote: 'يعمل «فيش» دون إنترنت ويحفظ كل مخطّط على هذا الجهاز. استخدم الاستعادة للانتقال إلى هاتف جديد.',
      saved: 'تم الحفظ', deleted: 'تم حذف المخطّط', restored: 'تم استرجاع النسخة', badFile: 'هذا الملف ليس نسخة من فيش.',
      open: 'فتح', duplicate: 'نسخة', remove: 'حذف', backup: 'نسخة احتياطية',
      docKicker: 'مخطّط درس', factsLevel: 'المستوى', factsStream: 'الشعبة', factsBook: 'الكتاب', factsUnit: 'الوحدة',
      factsPage: 'الصفحة', factsDate: 'التاريخ', factsDuration: 'المدة', factsClass: 'عدد التلاميذ', factsType: 'نوع الدرس', factsMaterials: 'الوسائل',
      hObjectives: 'الأهداف', hPrereq: 'المكتسبات السابقة', hTarget: 'اللغة والبنى المستهدفة', hVocab: 'المعجم الأساسي',
      hCompetencies: 'الكفايات المستهدفة', hVocabTable: 'المعجم ومعانيه', hText: 'نص الدرس', hDialogue: 'الحوار النموذجي', hProblems: 'صعوبات متوقعة', hDiff: 'الفروق الفردية (قسم كبير)', checkLabel: 'تحقّق:', colWord: 'الكلمة', colMeaning: 'المعنى', colExample: 'مثال', colWrong: 'ما يقوله التلاميذ', colFix: 'ما يفعله الأستاذ',
      hStages: 'مراحل الدرس', hAssessment: 'التقويم', hHomework: 'العمل المنزلي', hRemarks: 'ملاحظات الأستاذ',
      colStage: 'المرحلة', colTime: 'المدة', colTeacher: 'عمل الأستاذ', colStudents: 'عمل التلاميذ', colAids: 'الوسائل',
      totalOk: '{a} / {b} د', totalBad: '{a} / {b} د — راجع التوقيت', minutes: 'د',
      untitled: 'درس بدون عنوان', askSchool: 'الثانوية', askTeacher: 'الأستاذ', askYear: 'السنة الدراسية',
      askPage: 'الصفحة تُملأ', fillIn: 'يُملأ', deleteRow: 'حذف المرحلة', up: 'أعلى', down: 'أسفل',
      confirmDelete: 'حذف هذا المخطّط؟', minWarn: 'المدة يجب أن تكون رقمًا.'
    }
  };

  var lang = 'en';
  var plans = [];
  var current = null; // plan being viewed/edited
  var viewMode = 'plan'; // 'plan' | 'sim'
  var saveTimer = null;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
  function uid() { return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function todayISO() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function niceDate(iso) {
    if (!iso) return '';
    var p = iso.split('-'); if (p.length !== 3) return iso;
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    return d.toLocaleDateString(lang === 'ar' ? 'ar-MA' : 'en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
  }
  function toast(msg) {
    var el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }

  function splitList(s) {
    return String(s || '').split(/[\n,;]+/).map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function joinWords(arr, max) {
    var a = arr.slice(0, max || 6);
    if (!a.length) return '';
    if (a.length === 1) return a[0];
    return a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  }

  /* ---------- stage templates ---------- */
  function ctxOf(plan) {
    var d = plan.details || {};
    var vocab = splitList(d.vocab);
    var book = d.textbook && d.textbook !== 'Other' ? d.textbook : 'the textbook';
    var unit = d.unit ? d.unit : 'this unit';
    var page = d.page ? (' (page ' + d.page + ')') : '';
    return {
      lesson: d.lesson || 'the lesson',
      vocab: vocab,
      vocabText: vocab.length ? joinWords(vocab, 8) : 'the target words',
      target: d.target || '',
      book: book,
      unit: unit,
      page: page,
      classSize: d.classSize ? String(d.classSize) : 'the class',
      level: d.level || '',
      stream: d.stream || ''
    };
  }

  var STAGES = {
    vocabulary: function (c) {
      return [
        { name: 'Warm-up', w: 9, teacher: 'Write the topic of “' + c.lesson + '” on the board and ask the class to call out any words they already know about it. Accept every answer and write the useful ones in a corner of the board.', students: 'Call out words they know. Listen to each other and add new words to their notebooks.', aids: 'Board, marker' },
        { name: 'Presentation of the key words', w: 20, teacher: 'Present the key words one at a time: ' + c.vocabText + '. For each word show the picture, say it twice, mark the stress, give one short example, and write it on the board.', students: 'Repeat each word after the teacher, copy it, and match it to the picture. Ask about any word they do not understand.', aids: 'Pictures, board, ' + c.book },
        { name: 'Guided practice', w: 27, teacher: 'Set the practice exercises of ' + c.unit + ' in ' + c.book + c.page + '. Do the first item with the whole class, then let pairs work. Walk round, help, and note two errors to correct on the board.', students: 'Do the exercises in pairs. Compare answers with their partner and correct them on the board with the teacher.', aids: c.book + ', notebooks' },
        { name: 'Production', w: 24, teacher: 'Ask each pair to choose five words from the lesson and write five true sentences about their own life, then read two to the class.', students: 'Write five sentences in pairs using the new words, then read two sentences aloud.', aids: 'Notebooks' },
        { name: 'Assessment and wrap-up', w: 12, teacher: 'Dictate five of the key words, then show the correct spelling. Ask three students to use one word in a sentence. Sum up the lesson in one line.', students: 'Write the five words, check their spelling, and give one sentence each when asked.', aids: 'Board, notebooks' },
        { name: 'Homework', w: 5, teacher: 'Set the homework: write a short paragraph of five lines using at least six words from the lesson.', students: 'Write down the homework and ask any question about it.', aids: 'Notebooks' }
      ];
    },
    reading: function (c) {
      return [
        { name: 'Warm-up and prediction', w: 9, teacher: 'Show the title and the picture of the text in ' + c.book + c.page + ' and ask: what do you think this text is about? Write three predictions on the board.', students: 'Look at the title and picture, predict the topic, and give reasons for their guesses.', aids: 'Board, ' + c.book },
        { name: 'Pre-reading: key words', w: 16, teacher: 'Pre-teach four words the text needs: ' + (c.vocab.length ? joinWords(c.vocab, 4) : 'choose four words from the text') + '. Give the meaning, the pronunciation and one example for each.', students: 'Repeat the words, copy them, and use each one in a short sentence.', aids: 'Board, pictures' },
        { name: 'While-reading: gist then detail', w: 30, teacher: 'First reading: one silent reading for the general idea, then one question on the board (what is the text about?). Second reading: the comprehension questions of ' + c.unit + ' in ' + c.book + c.page + ', worked in pairs.', students: 'Read silently for the main idea, answer the gist question, then read again and answer the comprehension questions in pairs.', aids: c.book + ', notebooks' },
        { name: 'Post-reading', w: 24, teacher: 'Check the answers with the class and ask for the line that proves each one. Then ask: do you agree with the writer? Take three opinions.', students: 'Correct their answers, quote the text to justify them, and give their own opinion.', aids: 'Board, ' + c.book },
        { name: 'Assessment and wrap-up', w: 12, teacher: 'Ask five true/false statements about the text. Students answer on a slip of paper. Collect and check two or three aloud.', students: 'Answer the five statements on a slip of paper and check their own answers.', aids: 'Slips of paper' },
        { name: 'Homework', w: 5, teacher: 'Set the homework: write a short paragraph answering the question “what did you learn from this text?” in five lines.', students: 'Note the homework.' , aids: 'Notebooks' }
      ];
    },
    grammar: function (c) {
      var tgt = c.target ? ('“' + c.target + '”') : 'the new structure';
      return [
        { name: 'Warm-up and elicitation', w: 10, teacher: 'Put two short examples of ' + tgt + ' on the board, taken from ' + c.unit + ' of ' + c.book + c.page + '. Ask the class what they notice.', students: 'Read the examples, compare them, and say what is the same and what is different.', aids: 'Board' },
        { name: 'Presentation of the rule', w: 18, teacher: 'Guide the class to state the rule for ' + tgt + '. Write the form on the board in three lines: positive, negative, question. Mark the trap (the most common mistake).', students: 'Help build the rule, copy the form into their notebooks, and give one example of their own.', aids: 'Board, notebooks' },
        { name: 'Guided practice', w: 30, teacher: 'Do the grammar exercises of ' + c.unit + ' in ' + c.book + c.page + ': one item together, then pairs. Correct on the board, asking students to explain each answer.', students: 'Do the exercises in pairs, then correct on the board and explain their answers.', aids: c.book + ', notebooks' },
        { name: 'Production', w: 22, teacher: 'Ask each student to write four true sentences about themselves with ' + tgt + '. Then pairs swap notebooks and check each other.', students: 'Write four personal sentences, swap with a partner, and correct the partner’s sentences.', aids: 'Notebooks' },
        { name: 'Assessment and wrap-up', w: 12, teacher: 'Give five quick transformation items on the board. Students answer individually, then the class corrects.', students: 'Do the five items alone, then correct them with the class.', aids: 'Board, notebooks' },
        { name: 'Homework', w: 5, teacher: 'Set the homework: the remaining exercises of the lesson, plus three sentences of their own with the new structure.', students: 'Note the homework.', aids: 'Notebooks' }
      ];
    },
    functions: function (c) {
      var tgt = c.target ? c.target : 'the target expressions';
      return [
        { name: 'Warm-up: the situation', w: 10, teacher: 'Describe a short everyday situation that needs ' + tgt + '. Ask: what would you say here? Write the students’ ideas on the board.', students: 'Listen to the situation and suggest what they would say.' , aids: 'Board' },
        { name: 'Presentation: the model dialogue', w: 20, teacher: 'Present the model dialogue of ' + c.unit + ' in ' + c.book + c.page + '. Read it once, then focus on ' + tgt + ': meaning, form and pronunciation. Drill the expressions chorally, then in pairs.', students: 'Listen, repeat the expressions, then practise the dialogue in pairs.', aids: c.book + ', board' },
        { name: 'Guided practice', w: 28, teacher: 'Set the completion and matching exercises of the lesson. Do one together, then pairs. Check the answers and drill the difficult lines again.', students: 'Complete the dialogues and match the expressions in pairs, then read their answers aloud.', aids: c.book + ', notebooks' },
        { name: 'Production: role-play', w: 26, teacher: 'Give each pair a new situation card that needs ' + tgt + '. Give two minutes to prepare, then pairs act it out in front of the class.', students: 'Prepare a short dialogue for their situation, then act it out with their partner.', aids: 'Situation cards' },
        { name: 'Assessment and wrap-up', w: 12, teacher: 'Ask three pairs to perform again. Note on paper who used the target expressions correctly and who needs help. Sum up the expressions on the board.', students: 'Perform, then listen and note the expressions they hear.', aids: 'Board, paper' },
        { name: 'Homework', w: 5, teacher: 'Set the homework: write a six-line dialogue using at least four of the target expressions.', students: 'Note the homework.', aids: 'Notebooks' }
      ];
    },
    listening: function (c) {
      return [
        { name: 'Warm-up and prediction', w: 9, teacher: 'Show the picture and the title of the listening in ' + c.book + c.page + '. Ask what the speakers will talk about and write three predictions.', students: 'Predict the topic from the picture and title and give reasons.', aids: c.book + ', board' },
        { name: 'Pre-listening: key words', w: 16, teacher: 'Pre-teach the words the recording needs: ' + (c.vocab.length ? joinWords(c.vocab, 5) : 'five words from the recording') + '. Write them on the board with the meaning.', students: 'Copy the words and say each one after the teacher.', aids: 'Board' },
        { name: 'While-listening: gist then detail', w: 30, teacher: 'Play the recording once for the general idea, with one question on the board. Play it a second time for the detail questions of the lesson. Pause after the difficult parts.', students: 'Listen for the main idea, answer, then listen again and answer the detail questions.', aids: 'Audio, speakers, ' + c.book },
        { name: 'Post-listening', w: 24, teacher: 'Check the answers and replay the lines that prove them. Ask: what would you have said in that situation? Take three answers.', students: 'Correct their answers, listen to the proof, and react to the situation.', aids: 'Audio, board' },
        { name: 'Assessment and wrap-up', w: 12, teacher: 'Play the last part once more and ask four true/false questions. Check with the class.', students: 'Answer the four questions and correct them with the class.', aids: 'Audio' },
        { name: 'Homework', w: 5, teacher: 'Set the homework: write five sentences summarising what the speakers said.', students: 'Note the homework.', aids: 'Notebooks' }
      ];
    },
    writing: function (c) {
      return [
        { name: 'Warm-up: study the model', w: 12, teacher: 'Show the model text of ' + c.unit + ' in ' + c.book + c.page + '. Ask the class to find how it is built: how many parts, what each part does.', students: 'Read the model and identify its parts and its useful expressions.', aids: c.book + ', board' },
        { name: 'Presentation: structure and language', w: 18, teacher: 'Write the plan of the text on the board (introduction, body, conclusion) with the useful expressions' + (c.target ? ' such as ' + c.target : '') + '. Give one example sentence for each part.', students: 'Copy the plan and the expressions into their notebooks.', aids: 'Board, notebooks' },
        { name: 'Guided practice: joint writing', w: 28, teacher: 'Write the first paragraph with the whole class, taking sentences from the students and improving them on the board. Then pairs write the second paragraph.', students: 'Build the first paragraph with the teacher, then write the second one in pairs.', aids: 'Board, notebooks' },
        { name: 'Production: independent writing', w: 28, teacher: 'Ask each student to write their own short text following the plan. Walk round, help with vocabulary, and note two common errors.', students: 'Write their own text following the plan, then read it once to check.', aids: 'Notebooks' },
        { name: 'Assessment and wrap-up', w: 12, teacher: 'Ask two students to read their text. Correct the two common errors on the board. Give the correction grid you will use.', students: 'Read their texts, listen to the correction, and note the grid.', aids: 'Board' },
        { name: 'Homework', w: 5, teacher: 'Set the homework: rewrite the text at home with the corrections and hand it in next session.', students: 'Note the homework.', aids: 'Notebooks' }
      ];
    },
    review: function (c) {
      return [
        { name: 'Warm-up: quick quiz', w: 12, teacher: 'Run a quick board quiz on ' + c.unit + ': ten items from the vocabulary and structures already studied. Two teams, points on the board.', students: 'Play in two teams and answer the items.', aids: 'Board' },
        { name: 'Recall of the key points', w: 16, teacher: 'Ask the class to list what ' + c.unit + ' covered: ' + (c.vocab.length ? joinWords(c.vocab, 8) : 'the main points') + '. Write the list on the board and fill the gaps.', students: 'List what they remember and complete the list with the class.', aids: 'Board, notebooks' },
        { name: 'Practice: mixed exercises', w: 30, teacher: 'Set the review exercises of ' + c.book + c.page + '. Students work alone first, then compare in pairs. Correct on the board.', students: 'Do the exercises alone, compare with a partner, then correct with the class.', aids: c.book + ', notebooks' },
        { name: 'Production: use it', w: 24, teacher: 'Give pairs a short task that uses the unit language together (a mini-dialogue, a description or a short text). Pairs present one example.', students: 'Do the task in pairs and present one example to the class.', aids: 'Notebooks, cards' },
        { name: 'Assessment and wrap-up', w: 12, teacher: 'Give a five-item exit check on paper and collect it. Say what will be revised next session.', students: 'Answer the exit check and hand it in.', aids: 'Paper' },
        { name: 'Homework', w: 5, teacher: 'Set the homework: finish the review exercises and revise the words that came up as difficult today.', students: 'Note the homework.', aids: 'Notebooks' }
      ];
    }
  };

  /* ---------- timing ---------- */
  function allocate(weights, total) {
    var sum = weights.reduce(function (a, b) { return a + b; }, 0);
    var mins = weights.map(function (w) { return Math.max(2, Math.round(w / sum * total)); });
    var diff = total - mins.reduce(function (a, b) { return a + b; }, 0);
    var guard = 0;
    while (diff !== 0 && guard++ < 200) {
      var idx = 0;
      if (diff > 0) {
        for (var i = 1; i < mins.length; i++) if (weights[i] / sum > weights[idx] / sum) idx = i;
        mins[idx]++; diff--;
      } else {
        idx = -1;
        for (var j = 0; j < mins.length; j++) {
          if (mins[j] <= 2) continue;
          if (idx === -1 || mins[j] > mins[idx]) idx = j;
        }
        if (idx === -1) break;
        mins[idx]--; diff++;
      }
    }
    return mins;
  }

  function competencies(type) {
    var base = [
      'Communicative: use the language of the lesson to understand and to speak.',
      'Linguistic: use the target vocabulary and structures correctly.',
      'Methodological: work alone, in pairs and in groups, and use the textbook to find information.',
      'Strategic: guess meaning from context and check their own answers.'
    ];
    if (type === 'reading') base[0] = 'Communicative: read a text for the main idea and for detail, and react to it.';
    if (type === 'writing') base[0] = 'Communicative: write a short, organised text for a clear purpose.';
    if (type === 'listening') base[0] = 'Communicative: understand a short recording and react to what was said.';
    if (type === 'functions') base[0] = 'Communicative: take part in a short exchange using the target expressions.';
    return base;
  }

  function autoObjectives(c, type) {
    var v = c.vocab.length ? joinWords(c.vocab, 6) : 'the key words of the lesson';
    var out = [];
    if (type === 'vocabulary') {
      out.push('By the end of the lesson, students will be able to pronounce and spell the key words of “' + c.lesson + '”, including ' + v + '.');
      out.push('Students will be able to use at least five of these words in short, correct sentences.');
      out.push('Students will be able to take part in a short pair task about “' + c.lesson + '”.');
    } else if (type === 'reading') {
      out.push('By the end of the lesson, students will be able to read the text of “' + c.lesson + '” for the main idea.');
      out.push('Students will be able to answer comprehension questions and justify their answers from the text.');
      out.push('Students will be able to give a short opinion about what they read.');
    } else if (type === 'grammar') {
      out.push('By the end of the lesson, students will be able to state and apply the rule of ' + (c.target || 'the target structure') + '.');
      out.push('Students will be able to use the structure correctly in positive, negative and question forms.');
      out.push('Students will be able to write short personal sentences with the structure.');
    } else if (type === 'functions') {
      out.push('By the end of the lesson, students will be able to use ' + (c.target || 'the target expressions') + ' in a short exchange.');
      out.push('Students will be able to choose the right expression for the situation.');
      out.push('Students will be able to act out a short dialogue of their own.');
    } else if (type === 'listening') {
      out.push('By the end of the lesson, students will be able to understand the main idea of the recording of “' + c.lesson + '”.');
      out.push('Students will be able to answer detail questions while listening.');
      out.push('Students will be able to react to what they heard in a short exchange.');
    } else if (type === 'writing') {
      out.push('By the end of the lesson, students will be able to write a short organised text about “' + c.lesson + '”.');
      out.push('Students will be able to use the plan (introduction, body, conclusion) and the useful expressions.');
      out.push('Students will be able to check and correct their own text.');
    } else {
      out.push('By the end of the lesson, students will be able to use the language of ' + c.unit + ' to complete a short task.');
      out.push('Students will be able to correct their own mistakes in the exercises.');
      out.push('Students will be able to say what they still need to revise.');
    }
    return out;
  }

  function buildPlan(details) {
    var c = ctxOf({ details: details });
    var type = details.type || 'vocabulary';
    var duration = Math.max(20, Math.min(180, Number(details.duration) || 55));
    var tpl = (STAGES[type] || STAGES.vocabulary)(c);
    var mins = allocate(tpl.map(function (s) { return s.w; }), duration);
    var stages = tpl.map(function (s, i) {
      return { id: uid(), name: s.name, minutes: mins[i], teacher: s.teacher, students: s.students, aids: s.aids };
    });
    var objectives = splitList(details.objectives);
    if (!objectives.length) objectives = autoObjectives(c, type);
    return {
      id: uid(),
      updated: Date.now(),
      details: JSON.parse(JSON.stringify(details)),
      objectives: objectives,
      prerequisites: splitList(details.prereq).length ? splitList(details.prereq) : ['The vocabulary and structures of the previous lessons of ' + c.unit + '.'],
      competencies: competencies(type),
      stages: stages,
      assessment: 'Five quick items at the end of the lesson (written on paper) to check the objectives. The teacher notes who still needs help and revises with them next session.',
      homework: 'See the homework stage above.',
      remarks: ''
    };
  }

  /* ---------- model helpers ---------- */
  function setPath(obj, path, value) {
    var parts = path.split('.');
    var cur = obj;
    for (var i = 0; i < parts.length - 1; i++) {
      var k = parts[i];
      if (cur[k] == null) cur[k] = /^\d+$/.test(parts[i + 1]) ? [] : {};
      cur = cur[k];
    }
    cur[parts[parts.length - 1]] = value;
  }
  function stageById(plan, id) {
    for (var i = 0; i < plan.stages.length; i++) if (plan.stages[i].id === id) return plan.stages[i];
    return null;
  }
  function totalMinutes(plan) {
    return plan.stages.reduce(function (a, s) { return a + (Number(s.minutes) || 0); }, 0);
  }

  function persist(silent) {
    try { localStorage.setItem(LS_PLANS, JSON.stringify(plans)); } catch (e) {}
    if (!silent) toast(t('saved'));
  }
  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      if (current) current.updated = Date.now();
      persist(true);
    }, 350);
  }

  function loadPlans() {
    try {
      var raw = localStorage.getItem(LS_PLANS);
      var arr = raw ? JSON.parse(raw) : [];
      plans = Array.isArray(arr) ? arr : [];
    } catch (e) { plans = []; }
  }

  /* ---------- rendering: list ---------- */
  function show(view) {
    ['plans', 'builder', 'plan', 'auto'].forEach(function (v) {
      var el = document.getElementById('view-' + v);
      if (el) el.hidden = (v !== view);
    });
    window.scrollTo(0, 0);
  }

  function renderList() {
    var box = $('#planList');
    box.innerHTML = '';
    var sorted = plans.slice().sort(function (a, b) { return (b.updated || 0) - (a.updated || 0); });
    $('#emptyList').hidden = sorted.length > 0;
    sorted.forEach(function (p) {
      var d = p.details || {};
      var card = document.createElement('div');
      card.className = 'plan-card';
      card.innerHTML =
        '<div class="pc-main">' +
          '<h3>' + esc(d.lesson || t('untitled')) + '</h3>' +
          '<div class="pc-meta">' + [d.level, d.stream].filter(Boolean).map(function (x) { return '<bdi>' + esc(x) + '</bdi>'; }).join(' · ') + '</div>' +
          '<div class="pc-meta">' + [d.unit, d.date ? niceDate(d.date) : ''].filter(Boolean).map(function (x) { return '<bdi>' + esc(x) + '</bdi>'; }).join(' · ') + '</div>' +
          '<button class="pc-open" data-act="open" data-id="' + p.id + '">' + esc(t('open')) + ' →</button>' +
        '</div>' +
        '<div class="pc-tools">' +
          '<button class="icon-btn" data-act="dup" data-id="' + p.id + '" title="' + esc(t('duplicate')) + '">⧉</button>' +
          '<button class="icon-btn" data-act="del" data-id="' + p.id + '" title="' + esc(t('remove')) + '">✕</button>' +
        '</div>';
      box.appendChild(card);
    });
  }

  /* ---------- "Write one for me": plans composed from the content bank ---------- */
  function pickOne(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function bankTopic(prefLevel, topicId) {
    var B = window.FICHE_BANK;
    if (!B) return null;
    if (topicId && topicId !== 'any') {
      var found = B.TOPICS.filter(function (t) { return t.id === topicId; })[0];
      if (found) return found;
    }
    var pool = B.TOPICS.filter(function (t) { return !prefLevel || prefLevel === 'any' || t.level === prefLevel; });
    if (!pool.length) pool = B.TOPICS;
    var last = [];
    try { last = JSON.parse(localStorage.getItem('fiche.lastTopics') || '[]'); } catch (e) { last = []; }
    var fresh = pool.filter(function (t) { return last.indexOf(t.id) < 0; });
    var chosen = pickOne(fresh.length ? fresh : pool);
    try { localStorage.setItem('fiche.lastTopics', JSON.stringify([chosen.id].concat(last).slice(0, 3))); } catch (e) {}
    return chosen;
  }

  function bankObjectives(topic, type) {
    var words = topic.words.map(function (w) { return w[0]; });
    var five = joinWords(words.slice(0, 5), 5);
    if (type === 'vocabulary') return [
      'By the end of the lesson, students will be able to pronounce, spell and explain the eight key words of “' + topic.title + '”, including ' + five + '.',
      'Students will be able to use at least five of these words in correct sentences about their own life.',
      'Students will be able to ask and answer with “' + topic.target.split(' — ')[0] + '”.'
    ];
    if (type === 'reading') return [
      'By the end of the lesson, students will be able to read the text of “' + topic.title + '” and state its main idea in one sentence.',
      'Students will be able to answer comprehension questions and justify each answer with a line from the text.',
      'Students will be able to react to the text and give their own opinion with a reason.'
    ];
    if (type === 'grammar') return [
      'By the end of the lesson, students will be able to state the rule of “' + topic.target + '” and give an example of their own.',
      'Students will be able to use the structure correctly in the positive, negative and question forms.',
      'Students will be able to write four true sentences about their own life with the structure.'
    ];
    if (type === 'functions') return [
      'By the end of the lesson, students will be able to use “' + topic.target + '” in a short exchange.',
      'Students will be able to choose the right expression for the situation and say it with the correct stress.',
      'Students will be able to act out a short dialogue of their own about “' + topic.title + '”.'
    ];
    if (type === 'listening') return [
      'By the end of the lesson, students will be able to understand the main idea of a short recording about “' + topic.title + '”.',
      'Students will be able to answer detail questions while listening and say which words helped them.',
      'Students will be able to react to what they heard in a short exchange.'
    ];
    if (type === 'writing') return [
      'By the end of the lesson, students will be able to write a short, organised text about “' + topic.title + '”.',
      'Students will be able to use the plan (introduction, body, conclusion) and the expressions “' + topic.target + '”.',
      'Students will be able to check their own text against the correction grid.'
    ];
    return [
      'By the end of the lesson, students will be able to use the language of “' + topic.title + '” to complete a short task.',
      'Students will be able to correct their own mistakes in the review exercises.',
      'Students will be able to say which words they still need to revise.'
    ];
  }

  function bankStages(topic, type) {
    var words = topic.words.map(function (w) { return w[0]; });
    var shortTarget = topic.target.split(' \u2014 ')[0];
    var c = { lesson: topic.title, vocab: words, vocabText: joinWords(words, 8), target: shortTarget, book: 'the textbook', unit: 'the unit', page: '', classSize: '' };
    var tpl = (STAGES[type] || STAGES.vocabulary)(c);
    var checks = (window.FICHE_BANK.CHECKS[type] || []);
    tpl.forEach(function (s, i) { s.check = checks[i] || ''; });
    // the warm-up is the topic's own hook, so two plans on different topics never open the same way
    tpl[0].teacher = topic.hook;
    tpl[0].students = 'Answer, guess, and give a reason for the guess. Listen to each other and add ideas.';
    tpl[0].aids = 'Board, marker';
    if (type === 'vocabulary') {
      tpl[1].teacher = 'Present the eight words one at a time: ' + topic.words.map(function (w) { return w[0] + ' (' + w[1] + ')'; }).join('; ') + '. For each one: show the picture, say it twice, mark the stress, give the example, write it on the board.';
      tpl[1].students = 'Repeat each word after the teacher, copy it with its meaning, and match it to the picture. Ask about any word they do not understand.';
    } else if (type === 'functions') {
      tpl[1].teacher = 'Present this model dialogue, then read it again with a student:\n' + topic.dialogue.join('\n') + '\nFocus on “' + topic.target + '”: meaning, form and stress. Drill it chorally, then in pairs.';
      tpl[1].aids = 'Board, model dialogue on the board';
    } else if (type === 'grammar') {
      tpl[0].teacher = topic.hook + ' Then put two examples of “' + topic.target + '” on the board and ask what changes between them.';
    } else if (type === 'reading') {
      tpl[2].teacher = 'First reading: the class reads the text of “' + topic.title + '” silently for the main idea, then answers one question on the board (what is the text about?). Second reading: the comprehension questions, worked in pairs. Every answer must be justified with a line from the text.';
    } else if (type === 'listening') {
      tpl[2].teacher = 'Play the recording of “' + topic.title + '” once for the general idea, with one question on the board. Play it again for the detail questions. Pause after the difficult parts and ask what word they heard.';
    } else if (type === 'writing') {
      tpl[0].teacher = topic.hook + ' Then show the model text and ask the class to find how it is built.';
    }
    return tpl;
  }

  function bankAssessment(topic, type) {
    var five = joinWords(topic.words.slice(0, 5).map(function (w) { return w[0]; }), 5);
    if (type === 'reading') return 'Closing check on paper, five items: the main idea in one sentence, three comprehension questions taken from the lesson, and one line quoted as proof. Three out of five means the objectives are met.';
    if (type === 'listening') return 'Closing check on paper, five items: the main idea, three detail questions and one word that helped. Three out of five means the objectives are met.';
    if (type === 'writing') return 'Closing check: the text itself, marked with the grid on the board (plan respected, useful expressions, linking words, spelling). Two texts are read aloud as models.';
    if (type === 'grammar') return 'Closing check on paper, five items: two transformations, one negative, one question, one sentence of their own with “' + topic.target + '”. Three out of five means the objectives are met.';
    if (type === 'functions') return 'Closing check: each pair performs once. The teacher marks on a slip whether both expressions were used correctly and with the right stress.';
    return 'Closing check: dictation of five words (' + five + '), then one sentence with each of two of them. Three out of five means the objectives are met.';
  }

  function bankHomework(topic, type) {
    if (type === 'reading') return 'Write five lines answering: what did you learn from “' + topic.title + '”, and do you agree with it?';
    if (type === 'listening') return 'Write five sentences about what the speakers said, using three words from the lesson.';
    if (type === 'writing') return 'Rewrite the text at home with the corrections and hand it in next session.';
    if (type === 'grammar') return 'Write six sentences with “' + topic.target + '” about your family, and bring them next session.';
    if (type === 'functions') return 'Write a six-line dialogue using at least four of the expressions of the lesson.';
    if (type === 'review') return 'Finish the review exercises and revise the three words that were difficult today.';
    return 'Write a paragraph of five lines using at least six of the words of “' + topic.title + '”.';
  }

  function bankMaterials(type) {
    var m = { vocabulary: 'Board, pictures of the eight words, textbook', reading: 'Board, textbook, notebooks',
      grammar: 'Board, textbook, notebooks', functions: 'Board, situation cards, textbook',
      listening: 'Board, the recording if the book has one', writing: 'Board, notebooks', review: 'Board, textbook, paper' };
    return m[type] || 'Board, textbook';
  }

  function buildBankPlan(opts) {
    var topic = bankTopic(opts.level, opts.topic);
    var type = (!opts.type || opts.type === 'any') ? pickOne(['vocabulary', 'reading', 'grammar', 'functions', 'writing', 'review']) : opts.type;
    var draft = {};
    try { draft = JSON.parse(localStorage.getItem(LS_DRAFT) || '{}'); } catch (e) { draft = {}; }
    var duration = Math.max(20, Math.min(180, Number(opts.duration) || 55));
    var details = {
      school: opts.school || draft.school || '', teacher: opts.teacher || draft.teacher || '', year: draft.year || '',
      date: todayISO(), level: (opts.level && opts.level !== 'any') ? opts.level : topic.level,
      stream: '', textbook: '', unit: '', page: '',
      classSize: opts.classSize || draft.classSize || '', duration: String(duration), type: type,
      lesson: topic.title, objectives: '', target: topic.target,
      vocab: topic.words.map(function (w) { return w[0]; }).join(', '),
      prereq: '', materials: bankMaterials(type)
    };
    var plan = buildPlan(details);
    plan.auto = true;
    plan.topicId = topic.id;
    plan.objectives = bankObjectives(topic, type);
    plan.stages = bankStages(topic, type).map(function (s) {
      return { id: uid(), name: s.name, minutes: 0, teacher: s.teacher, students: s.students, aids: s.aids, check: s.check };
    });
    var mins = allocate(plan.stages.map(function (s, i) { return [9, 20, 27, 24, 12, 5][i] || 10; }), duration);
    plan.stages.forEach(function (s, i) { s.minutes = mins[i]; });
    plan.vocabTable = topic.words;
    plan.problems = topic.errors.concat((window.FICHE_BANK.TYPE_ERRORS[type] || []));
    plan.differentiation = (window.FICHE_BANK.DIFFS[type] || []).slice();
    if (type === 'reading') plan.textBlock = topic.text;
    if (type === 'functions') plan.dialogueBlock = topic.dialogue;
    plan.assessment = bankAssessment(topic, type);
    plan.homework = bankHomework(topic, type);
    return plan;
  }

  /* ---------- lesson simulation: the plan played out, line by line ---------- */
  function wordsOf(plan) {
    if (plan.vocabTable && plan.vocabTable.length) return plan.vocabTable.map(function (w) { return w[0]; });
    return splitList((plan.details || {}).vocab);
  }
  function stageKind(name) {
    var n = (name || '').toLowerCase();
    if (n.indexOf('warm') === 0 || n.indexOf('warm-up') > -1) return 'warm';
    if (n.indexOf('presentation') > -1 || n.indexOf('pre-reading') > -1 || n.indexOf('pre-listening') > -1 || n.indexOf('recall') > -1) return 'present';
    if (n.indexOf('guided') > -1 || n.indexOf('while') > -1 || n.indexOf('practice') > -1) return 'guided';
    if (n.indexOf('production') > -1 || n.indexOf('post') > -1) return 'prod';
    if (n.indexOf('assessment') > -1) return 'assess';
    if (n.indexOf('homework') > -1) return 'home';
    return 'guided';
  }

  function buildSimulation(plan) {
    var d = plan.details || {};
    var words = wordsOf(plan);
    var four = words.slice(0, 4);
    var target = d.target || '';
    var lesson = d.lesson || 'the lesson';
    var stages = plan.stages.map(function (s, idx) {
      var kind = stageKind(s.name);
      var lines = [];
      if (kind === 'warm') {
        lines.push({ say: 'Good morning. Sit down, please. Look at the board. What can you see?', expect: 'Students look and answer with what they see: a photo, a word, a question.', check: '' });
        lines.push({ say: 'Yes. Today we are going to talk about ' + lesson.toLowerCase() + '. Who can tell me one word about this?', expect: 'Two or three students give a word; the teacher writes the useful ones on the board.', check: 'If nobody answers in ten seconds, give one example yourself and ask for a second.' });
      } else if (kind === 'present') {
        (four.length ? four : ['the first word']).forEach(function (w) {
          lines.push({ say: 'Look at this picture. What is this? … Yes, this is ' + w + '. Listen: ' + w + '. Repeat: ' + w + '.', expect: 'The class repeats the word; one student gives a sentence if they can.', check: '' });
        });
        lines.push({ say: 'Copy the four words in your notebook with the meaning. You have one minute.', expect: 'Students copy; some ask "how do you spell it?".', check: 'Point at two pictures at random and ask the class to say the word.' });
        if (target) lines.push({ say: 'Now listen to this sentence: “' + target.split(' — ')[0] + '”. What do you notice?', expect: 'Students notice the form and try to repeat the sentence.', check: '' });
      } else if (kind === 'guided') {
        lines.push({ say: 'Open your book at the exercise. Read the example, please.', expect: 'One student reads the example aloud.', check: '' });
        lines.push({ say: 'Do the first one with me. … Good. Now work in pairs. You have five minutes.', expect: 'Pairs work; the teacher walks round and helps.', check: 'Look at three notebooks. If two pairs have the same wrong answer, stop the class and correct it on the board.' });
        lines.push({ say: 'Time is up. Who wants to give the answer for number two?', expect: 'A student answers; the others correct or agree.', check: '' });
      } else if (kind === 'prod') {
        lines.push({ say: 'Now work with your partner. Use ' + (words.length ? joinWords(words.slice(0, 5), 5) : 'the new words') + '. Write five sentences about your own life.', expect: 'Pairs write; weaker students ask for a word.', check: 'Walk round. A pair that has written nothing after one minute needs a first sentence given to them.' });
        lines.push({ say: 'Who wants to read one sentence? … Thank you. Any question about the words?', expect: 'Two or three pairs read; the class listens.', check: '' });
      } else if (kind === 'assess') {
        lines.push({ say: 'Take a small paper. I will dictate five words. Ready?', expect: 'Students take paper and write.', check: '' });
        lines.push({ say: 'Number one: … Number two: … (five words). Now open your notebook and check your spelling.', expect: 'Students check and correct their own paper.', check: 'Collect the papers. Three out of five or more means the objectives are met; below that, revise the words next session.' });
      } else {
        lines.push({ say: 'For next time: write a short paragraph using at least five of the words we learned today. Any question?', expect: 'Students write the homework in their notebooks; one or two ask a question.', check: 'Ask one student to repeat the task in their own words before the bell.' });
        lines.push({ say: 'That is all for today. Thank you. See you next session.', expect: 'Students pack their things and leave quietly.', check: '' });
      }
      return { id: s.id, name: s.name, minutes: s.minutes, lines: lines };
    });
    return { generated: Date.now(), stages: stages };
  }

  function simFor(plan) {
    if (!plan.simulation || !plan.simulation.stages || !plan.simulation.stages.length) plan.simulation = buildSimulation(plan);
    return plan.simulation;
  }

  function renderSimulation(plan) {
    var d = plan.details || {};
    var sim = simFor(plan);
    var sheet = $('#sheet');
    var h = '';
    h += '<div class="doc-head">';
    h += '<div><div class="school">' + esc(d.school || '') + '</div>';
    h += '<div class="sub">' + esc(t('teacher')) + ': ' + esc(d.teacher || '') + '</div></div>';
    h += '<div class="sub" style="text-align:end">' + esc(t('year')) + ': ' + esc(d.year || '') + '</div>';
    h += '</div>';
    h += '<div class="doc-title"><div class="kicker">' + esc(t('simKicker')) + '</div><h2>' + esc(d.lesson || t('untitled')) + '</h2></div>';
    h += '<div class="facts">' +
      '<div><b>' + esc(t('factsLevel')) + ':</b> ' + esc([d.level, d.stream].filter(Boolean).join(' — ')) + '</div>' +
      '<div><b>' + esc(t('factsDuration')) + ':</b> ' + esc((Number(d.duration) || 55) + ' ' + t('minutes')) + '</div>' +
      '<div><b>' + esc(t('factsDate')) + ':</b> ' + esc(d.date ? niceDate(d.date) : '') + '</div>' +
      '<div><b>' + esc(t('factsClass')) + ':</b> ' + esc(d.classSize || '') + '</div>' +
      '</div>';
    h += '<p class="line simnote">' + esc(t('simNote')) + '</p>';
    sim.stages.forEach(function (st, i) {
      h += '<section class="simstage"><h3>' + esc((i + 1) + '. ' + st.name) + ' — ' + esc(st.minutes) + ' ' + esc(t('minutes')) + '</h3>';
      h += '<table class="simtable"><thead><tr><th>' + esc(t('simSay')) + '</th><th>' + esc(t('simExpect')) + '</th></tr></thead><tbody>';
      st.lines.forEach(function (ln, j) {
        h += '<tr><td contenteditable="true" data-edit="sim:' + st.id + ':' + j + ':say">' + esc(ln.say) + '</td>' +
             '<td contenteditable="true" data-edit="sim:' + st.id + ':' + j + ':expect">' + esc(ln.expect) + '</td></tr>';
        if (ln.check) {
          h += '<tr class="checkrow"><td colspan="2"><span class="lbl">' + esc(t('checkLabel')) + '</span> <span contenteditable="true" data-edit="sim:' + st.id + ':' + j + ':check">' + esc(ln.check) + '</span></td></tr>';
        }
      });
      h += '</tbody></table></section>';
    });
    h += '<div class="foot-note"><span>' + esc([d.school, d.teacher].filter(Boolean).join(' · ')) + '</span><span>' + esc(totalMinutes(plan)) + ' / ' + esc(Number(d.duration) || 55) + ' ' + esc(t('minutes')) + '</span></div>';
    sheet.innerHTML = h;
    var chip = $('#totalChip');
    chip.textContent = t('simChip');
    chip.className = 'total';
  }

  /* ---------- rendering: sheet ---------- */
  function facts(plan) {
    var d = plan.details || {};
    var rows = [];
    function add(label, val) { if (val) rows.push('<div><b>' + esc(label) + ':</b> <span contenteditable="true" data-edit="' + '' + '">' + esc(val) + '</span></div>'); }
    var out = '';
    var pairs = [
      [t('factsLevel'), [d.level, d.stream].filter(Boolean).join(' — ')],
      [t('factsBook'), [d.textbook, d.unit].filter(Boolean).join(' — ')],
      [t('factsPage'), d.page || ''],
      [t('factsDate'), d.date ? niceDate(d.date) : ''],
      [t('factsDuration'), (Number(d.duration) || 55) + ' ' + t('minutes')],
      [t('factsClass'), d.classSize ? d.classSize : ''],
      [t('factsType'), t('t' + (d.type || 'vocabulary').charAt(0).toUpperCase() + (d.type || 'vocabulary').slice(1))],
      [t('factsMaterials'), d.materials || '']
    ];
    pairs.forEach(function (p) {
      if (!p[1]) return;
      out += '<div><b>' + esc(p[0]) + ':</b> ' + esc(p[1]) + '</div>';
    });
    return out;
  }

  function renderSheet(plan) {
    if (viewMode === 'sim') { renderSimulation(plan); return; }
    var d = plan.details || {};
    var sheet = $('#sheet');
    var total = totalMinutes(plan);
    var want = Number(d.duration) || 55;
    var ok = total === want;
    var h = '';

    h += '<div class="doc-head">';
    h += '<div><div class="school" contenteditable="true" data-edit="details.school">' + esc(d.school || '') + '</div>';
    h += '<div class="sub">' + esc(t('teacher')) + ': <span contenteditable="true" data-edit="details.teacher">' + esc(d.teacher || '') + '</span></div></div>';
    h += '<div class="sub" style="text-align:end">' + esc(t('year')) + ': <span contenteditable="true" data-edit="details.year">' + esc(d.year || '') + '</span></div>';
    h += '</div>';

    h += '<div class="doc-title"><div class="kicker">' + esc(t('docKicker')) + '</div>';
    h += '<h2 contenteditable="true" data-edit="details.lesson">' + esc(d.lesson || t('untitled')) + '</h2></div>';

    h += '<div class="facts">' + facts(plan) + '</div>';

    h += '<section><h3>' + esc(t('hObjectives')) + '</h3><ol>';
    plan.objectives.forEach(function (o, i) {
      h += '<li contenteditable="true" data-edit="objectives.' + i + '">' + esc(o) + '</li>';
    });
    h += '</ol><div class="row-tools no-print"><button data-act="addObjective" type="button">+ ' + esc(t('hObjectives')) + '</button></div></section>';

    h += '<section><h3>' + esc(t('hPrereq')) + '</h3><ul>';
    plan.prerequisites.forEach(function (o, i) {
      h += '<li contenteditable="true" data-edit="prerequisites.' + i + '">' + esc(o) + '</li>';
    });
    h += '</ul></section>';

    if (d.target) {
      h += '<section><h3>' + esc(t('hTarget')) + '</h3><p class="line" contenteditable="true" data-edit="details.target">' + esc(d.target) + '</p></section>';
    }

    h += '<section><h3>' + esc(t('hVocab')) + '</h3><p class="line" contenteditable="true" data-edit="details.vocab">' + esc(d.vocab || '—') + '</p></section>';

    h += '<section><h3>' + esc(t('hCompetencies')) + '</h3><ul>';
    plan.competencies.forEach(function (o, i) {
      h += '<li contenteditable="true" data-edit="competencies.' + i + '">' + esc(o) + '</li>';
    });
    h += '</ul></section>';

    if (plan.vocabTable && plan.vocabTable.length) {
      h += '<section><h3>' + esc(t('hVocabTable')) + '</h3><table><thead><tr><th>' + esc(t('colWord')) + '</th><th>' + esc(t('colMeaning')) + '</th><th>' + esc(t('colExample')) + '</th></tr></thead><tbody>';
      plan.vocabTable.forEach(function (w) {
        h += '<tr><td class="stage-name">' + esc(w[0]) + '</td><td>' + esc(w[1]) + '</td><td>' + esc(w[2]) + '</td></tr>';
      });
      h += '</tbody></table></section>';
    }

    if (plan.textBlock) {
      h += '<section><h3>' + esc(t('hText')) + '</h3><p class="line">' + esc(plan.textBlock) + '</p></section>';
    }
    if (plan.dialogueBlock) {
      h += '<section><h3>' + esc(t('hDialogue')) + '</h3><p class="line">' + esc(plan.dialogueBlock.join('\n')) + '</p></section>';
    }

    h += '<section><h3>' + esc(t('hStages')) + '</h3><table><thead><tr>' +
      '<th>' + esc(t('colStage')) + '</th><th>' + esc(t('colTime')) + '</th><th>' + esc(t('colTeacher')) + '</th><th>' + esc(t('colStudents')) + '</th><th>' + esc(t('colAids')) + '</th>' +
      '</tr></thead><tbody>';
    plan.stages.forEach(function (s) {
      h += '<tr data-stage="' + s.id + '">' +
        '<td class="stage-name" data-label="' + esc(t('colStage')) + '" contenteditable="true" data-edit="stage:' + s.id + ':name">' + esc(s.name) + '</td>' +
        '<td class="time" data-label="' + esc(t('colTime')) + '"><span contenteditable="true" inputmode="numeric" data-edit="stage:' + s.id + ':minutes">' + esc(s.minutes) + '</span> ' + esc(t('minutes')) +
        '<span class="row-tools no-print"><button data-act="delStage" data-id="' + s.id + '" type="button" title="' + esc(t('deleteRow')) + '">✕</button></span></td>' +
        '<td data-label="' + esc(t('colTeacher')) + '"><div contenteditable="true" data-edit="stage:' + s.id + ':teacher">' + esc(s.teacher) + '</div>' + (s.check ? '<div class="check"><span class="lbl">' + esc(t('checkLabel')) + '</span> <span contenteditable="true" data-edit="stage:' + s.id + ':check">' + esc(s.check) + '</span></div>' : '') + '</td>' +
        '<td data-label="' + esc(t('colStudents')) + '" contenteditable="true" data-edit="stage:' + s.id + ':students">' + esc(s.students) + '</td>' +
        '<td data-label="' + esc(t('colAids')) + '" contenteditable="true" data-edit="stage:' + s.id + ':aids">' + esc(s.aids) + '</td>' +
        '</tr>';
    });
    h += '</tbody></table></section>';

    if (plan.problems && plan.problems.length) {
      h += '<section><h3>' + esc(t('hProblems')) + '</h3><table><thead><tr><th>' + esc(t('colWrong')) + '</th><th>' + esc(t('colFix')) + '</th></tr></thead><tbody>';
      plan.problems.forEach(function (p) {
        h += '<tr><td>' + esc(p[0]) + '</td><td>' + esc(p[1]) + '</td></tr>';
      });
      h += '</tbody></table></section>';
    }
    if (plan.differentiation && plan.differentiation.length) {
      h += '<section><h3>' + esc(t('hDiff')) + '</h3><ul>';
      plan.differentiation.forEach(function (o, i) {
        h += '<li contenteditable="true" data-edit="differentiation.' + i + '">' + esc(o) + '</li>';
      });
      h += '</ul></section>';
    }

    h += '<section><h3>' + esc(t('hAssessment')) + '</h3><p class="line" contenteditable="true" data-edit="assessment">' + esc(plan.assessment) + '</p></section>';
    h += '<section><h3>' + esc(t('hHomework')) + '</h3><p class="line" contenteditable="true" data-edit="homework">' + esc(plan.homework) + '</p></section>';
    h += '<section><h3>' + esc(t('hRemarks')) + '</h3><p class="line" contenteditable="true" data-edit="remarks">' + esc(plan.remarks || '—') + '</p></section>';

    h += '<div class="foot-note"><span>' + esc([d.school, d.teacher].filter(Boolean).join(' · ')) + '</span><span>' + esc(total) + ' / ' + esc(want) + ' ' + esc(t('minutes')) + '</span></div>';

    sheet.innerHTML = h;
    var chip = $('#totalChip');
    chip.textContent = (ok ? t('totalOk') : t('totalBad')).replace('{a}', total).replace('{b}', want);
    chip.className = 'total' + (ok ? '' : ' warn');
  }

  /* ---------- plan actions ---------- */
  function openPlan(plan) {
    current = plan;
    viewMode = 'plan';
    show('plan');
    $('#stageTools').hidden = false;
    renderSheet(plan);
  }

  function readForm(form) {
    var fd = new FormData(form);
    var details = {};
    ['school', 'teacher', 'year', 'date', 'level', 'stream', 'textbook', 'unit', 'page', 'classSize', 'duration', 'type', 'lesson', 'objectives', 'target', 'vocab', 'prereq', 'materials'].forEach(function (k) {
      details[k] = (fd.get(k) || '').toString().trim();
    });
    if (!details.duration) details.duration = '55';
    if (!details.date) details.date = todayISO();
    return details;
  }

  function newPlanFromForm(form) {
    var details = readForm(form);
    var editingId = form.dataset.editing || '';
    if (editingId) {
      var existing = plans.filter(function (p) { return p.id === editingId; })[0];
      if (existing) {
        var oldDuration = Number(existing.details.duration) || 55;
        existing.details = details;
        var obj = splitList(details.objectives);
        if (obj.length) existing.objectives = obj;
        existing.updated = Date.now();
        if ((Number(details.duration) || 55) !== oldDuration) {
          var mins = allocate(existing.stages.map(function (s) { return Math.max(1, Number(s.minutes) || 1); }), Number(details.duration) || 55);
          existing.stages.forEach(function (s, i) { s.minutes = mins[i]; });
        }
        delete form.dataset.editing;
        persist(true);
        openPlan(existing);
        toast(t('saved'));
        return;
      }
    }
    var plan = buildPlan(details);
    plans.push(plan);
    persist(true);
    try { localStorage.setItem(LS_DRAFT, JSON.stringify(details)); } catch (e) {}
    openPlan(plan);
    toast(t('saved'));
  }

  function fillForm(details) {
    var form = $('#planForm');
    Object.keys(details || {}).forEach(function (k) {
      var el = form.elements[k];
      if (el) el.value = details[k];
    });
  }

  /* ---------- in-place editing ---------- */
  function applyEdit(el) {
    if (!current) return;
    var path = el.getAttribute('data-edit');
    if (!path) return;
    var value = el.innerText.replace(/\u00a0/g, ' ').replace(/\n+$/, '');
    if (path.indexOf('sim:') === 0) {
      var sp = path.split(':');
      var sim = simFor(current);
      var stg = sim.stages.filter(function (x) { return x.id === sp[1]; })[0];
      if (!stg) return;
      var ln = stg.lines[Number(sp[2])];
      if (!ln) return;
      ln[sp[3]] = value;
      current.updated = Date.now();
      scheduleSave();
      return;
    }
    if (path.indexOf('stage:') === 0) {
      var parts = path.split(':');
      var st = stageById(current, parts[1]);
      if (!st) return;
      if (parts[2] === 'minutes') {
        var n = parseInt(value.replace(/[^\d]/g, ''), 10);
        if (isNaN(n)) { el.textContent = st.minutes; toast(t('minWarn')); return; }
        st.minutes = Math.max(1, Math.min(180, n));
      } else {
        st[parts[2]] = value;
      }
      updateTotal();
    } else {
      setPath(current, path, value);
    }
    current.updated = Date.now();
    scheduleSave();
  }

  function updateTotal() {
    var want = Number(current.details.duration) || 55;
    var total = totalMinutes(current);
    var chip = $('#totalChip');
    var ok = total === want;
    chip.textContent = (ok ? t('totalOk') : t('totalBad')).replace('{a}', total).replace('{b}', want);
    chip.className = 'total' + (ok ? '' : ' warn');
  }

  function rebalance() {
    if (!current) return;
    var want = Number(current.details.duration) || 55;
    var weights = current.stages.map(function (s) { return Math.max(1, Number(s.minutes) || 1); });
    var mins = allocate(weights, want);
    current.stages.forEach(function (s, i) { s.minutes = mins[i]; });
    renderSheet(current);
    scheduleSave();
  }

  /* ---------- export ---------- */
  function slug(s) {
    return String(s || 'lesson-plan').toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'lesson-plan';
  }

  function cleanSheetHTML() {
    var clone = $('#sheet').cloneNode(true);
    $$('.no-print', clone).forEach(function (n) { n.remove(); });
    $$('[contenteditable]', clone).forEach(function (n) { n.removeAttribute('contenteditable'); n.removeAttribute('data-edit'); n.removeAttribute('inputmode'); });
    $$('table', clone).forEach(function (tb) {
      tb.setAttribute('border', '1');
      tb.setAttribute('cellspacing', '0');
      tb.setAttribute('cellpadding', '5');
      $$('th,td', tb).forEach(function (c) { c.setAttribute('style', 'border:1px solid #666;padding:5px;vertical-align:top;font-family:Arial,sans-serif;font-size:9.5pt'); });
    });
    $$('th', clone).forEach(function (c) { c.setAttribute('style', 'border:1px solid #666;padding:5px;background:#eeeeee;font-family:Arial,sans-serif;font-size:9pt'); });
    return clone.innerHTML;
  }

  function exportWord() {
    if (!current) return;
    var d = current.details || {};
    var title = esc(d.lesson || 'Lesson plan');
    var css = 'body{font-family:Arial,sans-serif;font-size:10.5pt;color:#000}' +
      'h2{font-family:Georgia,serif;font-size:14pt;margin:6pt 0}' +
      'h3{font-size:9pt;text-transform:uppercase;letter-spacing:1pt;margin:10pt 0 3pt;border-bottom:1px solid #999}' +
      '.doc-head{width:100%;border-bottom:2px solid #000;padding-bottom:4pt;margin-bottom:8pt}' +
      '.facts{font-size:9.5pt}.facts div{margin:1pt 0}' +
      'ul,ol{margin:2pt 0 2pt 16pt;padding:0}li{font-size:10pt;margin:1pt 0}' +
      '.doc-title{text-align:center;margin:6pt 0}.kicker{font-size:8pt;letter-spacing:2pt;text-transform:uppercase}' +
      '.foot-note{border-top:1px solid #999;margin-top:12pt;padding-top:3pt;font-size:8pt;color:#555}' +
      '@page{size:A4;margin:1.5cm}';
    var html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">' +
      '<head><meta charset="utf-8"><title>' + title + '</title>' +
      '<!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom></w:WordDocument></xml><![endif]-->' +
      '<style>' + css + '</style></head><body>' + cleanSheetHTML() + '</body></html>';
    var blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = slug(d.lesson) + '-lesson-plan.doc';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  function exportBackup() {
    var data = { app: 'fiche', version: 1, exported: new Date().toISOString(), plans: plans };
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'fiche-backup-' + todayISO() + '.json';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  function importBackup(file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(reader.result);
        var incoming = Array.isArray(data) ? data : (data && data.plans);
        if (!Array.isArray(incoming)) throw new Error('bad');
        var known = {};
        plans.forEach(function (p) { known[p.id] = true; });
        var added = 0;
        incoming.forEach(function (p) {
          if (!p || !p.id || !p.stages) return;
          if (known[p.id]) p.id = uid();
          plans.push(p); added++;
        });
        persist(true);
        renderList(); show('plans');
        toast(t('restored') + ' · ' + added);
      } catch (e) { toast(t('badFile')); }
    };
    reader.readAsText(file);
  }

  /* ---------- i18n ---------- */
  function applyLang(next) {
    lang = next === 'ar' ? 'ar' : 'en';
    try { localStorage.setItem(LS_LANG, lang); } catch (e) {}
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $('#langLabel').textContent = lang === 'ar' ? 'English' : 'العربية';
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-opt]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n-opt')); });
    if (current) { renderSheet(current); }
    var sb = document.getElementById('simBtn'); if (sb) sb.textContent = viewMode === 'sim' ? t('showPlan') : t('showSim');
    renderList();
  }

  /* ---------- events ---------- */
  function wire() {
    $('#newPlanBtn').addEventListener('click', function () {
      current = null; fillForm({ duration: '55', date: todayISO() }); show('builder');
    });
    $('#brandBtn').addEventListener('click', function () { show('plans'); renderList(); });
    $('#builderBack').addEventListener('click', function () { show('plans'); renderList(); });
    $('#planBack').addEventListener('click', function () { persist(true); current = null; show('plans'); renderList(); });
    $('#langBtn').addEventListener('click', function () { applyLang(lang === 'ar' ? 'en' : 'ar'); });

    $('#autoBtn').addEventListener('click', function () { show('auto'); });
    $('#autoFromBuilder').addEventListener('click', function () { show('auto'); });
    $('#autoFromForm').addEventListener('click', function () { show('builder'); });
    $('#autoBack').addEventListener('click', function () { show('plans'); renderList(); });
    $('#autoForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(e.target);
      var opts = { level: (fd.get('level') || 'any').toString(), topic: (fd.get('topic') || 'any').toString(), type: (fd.get('type') || 'any').toString(), duration: (fd.get('duration') || '55').toString(), classSize: (fd.get('classSize') || '').toString(), school: (fd.get('school') || '').toString().trim(), teacher: (fd.get('teacher') || '').toString().trim() };
      try {
        var d = JSON.parse(localStorage.getItem(LS_DRAFT) || '{}');
        d.school = opts.school || d.school || '';
        d.teacher = opts.teacher || d.teacher || '';
        d.classSize = opts.classSize || d.classSize || '';
        localStorage.setItem(LS_DRAFT, JSON.stringify(d));
      } catch (err) {}
      var plan = buildBankPlan(opts);
      plans.push(plan);
      persist(true);
      openPlan(plan);
      toast(t('saved'));
    });

    $('#planForm').addEventListener('submit', function (e) {
      e.preventDefault();
      newPlanFromForm(e.target);
    });

    $('#planList').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-act]');
      if (!btn) return;
      var id = btn.getAttribute('data-id');
      var plan = plans.filter(function (p) { return p.id === id; })[0];
      if (!plan) return;
      var act = btn.getAttribute('data-act');
      if (act === 'open') { openPlan(plan); }
      if (act === 'dup') {
        var copy = JSON.parse(JSON.stringify(plan));
        copy.id = uid(); copy.updated = Date.now();
        copy.details.lesson = (copy.details.lesson || t('untitled')) + ' (2)';
        plans.push(copy); persist(true); renderList();
      }
      if (act === 'del') {
        if (!window.confirm(t('confirmDelete'))) return;
        plans = plans.filter(function (p) { return p.id !== id; });
        persist(true); renderList(); toast(t('deleted'));
      }
    });

    $('#sheet').addEventListener('input', function (e) {
      var el = e.target;
      if (el.isContentEditable) applyEdit(el);
    });
    $('#sheet').addEventListener('blur', function (e) {
      if (e.target && e.target.isContentEditable) applyEdit(e.target);
    }, true);
    $('#sheet').addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.isContentEditable && e.target.tagName === 'LI') e.preventDefault();
    });
    $('#sheet').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-act]');
      if (!btn || !current) return;
      var act = btn.getAttribute('data-act');
      if (act === 'delStage') {
        var sid = btn.getAttribute('data-id');
        current.stages = current.stages.filter(function (s) { return s.id !== sid; });
        renderSheet(current); scheduleSave();
      }
      if (act === 'addObjective') {
        current.objectives.push('New objective');
        renderSheet(current); scheduleSave();
      }
    });

    $('#addStageBtn').addEventListener('click', function () {
      if (!current) return;
      current.stages.push({ id: uid(), name: 'Practice', minutes: 5, teacher: '', students: '', aids: '' });
      renderSheet(current); scheduleSave();
    });
    $('#rebalanceBtn').addEventListener('click', rebalance);
    $('#rewriteBtn').addEventListener('click', function () {
      if (!current) return;
      var fresh = buildPlan(current.details);
      current.stages = fresh.stages;
      current.objectives = fresh.objectives;
      current.competencies = fresh.competencies;
      renderSheet(current);
      scheduleSave();
    });
    $('#simBtn').addEventListener('click', function () {
      if (!current) return;
      viewMode = viewMode === 'sim' ? 'plan' : 'sim';
      if (viewMode === 'sim') { simFor(current); current.updated = Date.now(); scheduleSave(); }
      $('#simBtn').textContent = viewMode === 'sim' ? t('showPlan') : t('showSim');
      $('#stageTools').hidden = viewMode === 'sim';
      renderSheet(current);
    });
    $('#printBtn').addEventListener('click', function () { window.print(); });
    $('#wordBtn').addEventListener('click', exportWord);
    $('#saveBtn').addEventListener('click', function () { if (current) { current.updated = Date.now(); persist(); } });
    $('#editDetailsBtn').addEventListener('click', function () {
      if (!current) return;
      var d = JSON.parse(JSON.stringify(current.details));
      d.objectives = (current.objectives || []).join('\n');
      fillForm(d);
      show('builder');
      $('#planForm').dataset.editing = current.id;
    });
    $('#importBtn').addEventListener('click', function () { $('#importFile').click(); });
    $('#importFile').addEventListener('change', function (e) {
      if (e.target.files && e.target.files[0]) importBackup(e.target.files[0]);
      e.target.value = '';
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    try { lang = localStorage.getItem(LS_LANG) || 'en'; } catch (e) { lang = 'en'; }
    loadPlans();
    wire();
    applyLang(lang);
    renderList();
    if (plans.length === 0) {
      fillForm({ duration: '55', date: todayISO() });
      show('builder');
    } else {
      show('plans');
    }
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').catch(function () {});
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
