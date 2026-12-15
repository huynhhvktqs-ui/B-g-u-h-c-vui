import {
  AgeGroup,
  DifficultyLevel,
  IllustrationKey,
  Question,
  SubjectId,
} from '../types/learning';

export interface SubjectConfig {
  id: SubjectId;
  title: string;
  worldName: string;
  description: string;
  image: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  buttonBg: string;
  topicsByAge: Record<AgeGroup, { id: string; label: string }[]>;
}

export const SUBJECTS: SubjectConfig[] = [
  {
    id: 'math',
    title: 'Toán Học',
    worldName: 'Đảo Số Học',
    description: 'Đếm số, hình khối, phép tính, dãy số quy luật và lật thẻ',
    image: '/src/assets/images/world_math_island_1797337731065.jpg',
    accentBg: 'bg-sky-50',
    accentBorder: 'border-sky-300',
    accentText: 'text-sky-700',
    buttonBg: 'bg-sky-500 hover:bg-sky-600 border-sky-700',
    topicsByAge: {
      '4-5': [
        { id: 'all', label: 'Tổng hợp' },
        { id: 'counting', label: 'Đếm số' },
        { id: 'shapes', label: 'Hình & Màu' },
        { id: 'logic', label: 'Quy luật' },
      ],
      '5-7': [
        { id: 'all', label: 'Tổng hợp' },
        { id: 'arithmetic', label: 'Cộng Trừ' },
        { id: 'fill-number', label: 'Tìm số' },
        { id: 'logic', label: 'Trí nhớ' },
      ],
      '8-10': [
        { id: 'all', label: 'Tổng hợp' },
        { id: 'multiply', label: 'Nhân Chia' },
        { id: 'word-problem', label: 'Toán Đố' },
        { id: 'logic', label: 'Tư duy' },
      ],
    },
  },
  {
    id: 'vietnamese',
    title: 'Tiếng Việt',
    worldName: 'Khu Vườn Chữ Cái',
    description: 'Chữ cái, ghép vần, chính tả, đọc hiểu và trò chơi từ ngữ',
    image: '/src/assets/images/world_vietnamese_garden_1797337732743.jpg',
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-300',
    accentText: 'text-emerald-700',
    buttonBg: 'bg-emerald-500 hover:bg-emerald-600 border-emerald-700',
    topicsByAge: {
      '4-5': [
        { id: 'all', label: 'Tổng hợp' },
        { id: 'alphabet', label: 'Chữ cái' },
        { id: 'matching', label: 'Ghép chữ' },
        { id: 'games', label: 'Lật thẻ' },
      ],
      '5-7': [
        { id: 'all', label: 'Tổng hợp' },
        { id: 'syllable', label: 'Ghép vần' },
        { id: 'vocab', label: 'Chữ & Từ' },
        { id: 'games', label: 'Trò chơi' },
      ],
      '8-10': [
        { id: 'all', label: 'Tổng hợp' },
        { id: 'spelling', label: 'Chính tả' },
        { id: 'sentence', label: 'Đọc & Câu' },
        { id: 'games', label: 'Từ ngữ' },
      ],
    },
  },
  {
    id: 'english',
    title: 'Tiếng Anh',
    worldName: 'Lâu Đài Cầu Vồng',
    description: 'Từ vựng sinh động, xếp chữ, giao tiếp và lật thẻ trí nhớ',
    image: '/src/assets/images/world_english_castle_1797337732348.jpg',
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-300',
    accentText: 'text-amber-800',
    buttonBg: 'bg-orange-500 hover:bg-orange-600 border-orange-700',
    topicsByAge: {
      '4-5': [
        { id: 'all', label: 'Tổng hợp' },
        { id: 'words', label: 'Từ đầu đời' },
        { id: 'matching', label: 'Ghép hình' },
        { id: 'games', label: 'Lật thẻ' },
      ],
      '5-7': [
        { id: 'all', label: 'Tổng hợp' },
        { id: 'spelling', label: 'Xếp chữ' },
        { id: 'vocab', label: 'Từ vựng' },
        { id: 'games', label: 'Trò chơi' },
      ],
      '8-10': [
        { id: 'all', label: 'Tổng hợp' },
        { id: 'grammar', label: 'Giao tiếp' },
        { id: 'sentence', label: 'Xếp câu' },
        { id: 'games', label: 'Thử thách' },
      ],
    },
  },
];

export const AGE_GROUP_INFO: Record<
  AgeGroup,
  { label: string; badge: string; questionCount: number; summary: string }
> = {
  '4-5': {
    label: '4 – 5 tuổi',
    badge: 'Mầm Non',
    questionCount: 5,
    summary: 'Làm quen chữ cái, đếm 1–10, màu sắc, hình khối, quy luật và từ vựng.',
  },
  '5-7': {
    label: '5 – 7 tuổi',
    badge: 'Tiền Tiểu Học · Lớp 1–2',
    questionCount: 7,
    summary: 'Cộng trừ trực quan phạm vi 10–20, ghép vần Tiếng Việt và từ vựng Tiếng Anh 3–5 chữ.',
  },
  '8-10': {
    label: '8 – 10 tuổi',
    badge: 'Lớp 3 – 5',
    questionCount: 10,
    summary: 'Nhân chia, toán đố, dãy số, chính tả, đọc hiểu và giao tiếp Tiếng Anh.',
  },
};

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function uniqueNumbers(target: number, min: number, max: number, count: number): number[] {
  const set = new Set<number>([target]);
  let attempts = 0;
  while (set.size < count && attempts < 60) {
    attempts++;
    const delta = Math.floor(Math.random() * 9) - 4;
    const candidate = Math.max(min, Math.min(max, target + (delta === 0 ? 1 : delta)));
    set.add(candidate);
  }
  let fallbackAttempts = 0;
  while (set.size < count && fallbackAttempts < 100) {
    fallbackAttempts++;
    set.add(Math.floor(Math.random() * (max - min + 1)) + min);
  }
  return shuffle(Array.from(set));
}

const COUNTABLE_ITEMS: { key: IllustrationKey; nameVi: string }[] = [
  { key: 'apple', nameVi: 'quả táo' },
  { key: 'banana', nameVi: 'quả chuối' },
  { key: 'orange', nameVi: 'quả cam' },
  { key: 'strawberry', nameVi: 'quả dâu' },
  { key: 'watermelon', nameVi: 'miếng dưa hấu' },
  { key: 'grape', nameVi: 'chùm nho' },
  { key: 'star', nameVi: 'ngôi sao' },
  { key: 'flower', nameVi: 'bông hoa' },
  { key: 'duck', nameVi: 'chú vịt' },
  { key: 'fish', nameVi: 'chú cá' },
  { key: 'frog', nameVi: 'chú ếch' },
  { key: 'butterfly', nameVi: 'chú bướm' },
];

// ============================================================================
// TOÁN HỌC (MATH)
// ============================================================================
function generateMathQuestions(
  ageGroup: AgeGroup,
  difficulty: DifficultyLevel,
  topic: string
): Question[] {
  const questions: Question[] = [];
  const count = AGE_GROUP_INFO[ageGroup].questionCount;

  if (ageGroup === '4-5') {
    const maxCount = difficulty === 'easy' ? 5 : difficulty === 'medium' ? 8 : 10;

    const shapeBank: { key: IllustrationKey; name: string; hint: string }[] = [
      { key: 'shape-circle', name: 'Hình tròn', hint: 'Hình này tròn xoe như bánh xe vậy!' },
      { key: 'shape-square', name: 'Hình vuông', hint: 'Hình có 4 cạnh bằng nhau tăm tắp!' },
      { key: 'shape-triangle', name: 'Hình tam giác', hint: 'Hình có 3 góc nhọn giống mái nhà!' },
      { key: 'shape-rectangle', name: 'Hình chữ nhật', hint: 'Hình có 2 cạnh dài và 2 cạnh ngắn!' },
      { key: 'star', name: 'Ngôi sao', hint: 'Hình lấp lánh trên bầu trời đêm!' },
      { key: 'heart', name: 'Trái tim', hint: 'Hình tượng trưng cho tình yêu thương!' },
    ];

    const colorBank: { key: IllustrationKey; name: string }[] = [
      { key: 'color-red', name: 'Màu đỏ' },
      { key: 'color-blue', name: 'Màu xanh dương' },
      { key: 'color-yellow', name: 'Màu vàng' },
      { key: 'color-green', name: 'Màu xanh lá' },
      { key: 'color-pink', name: 'Màu hồng' },
      { key: 'color-orange', name: 'Màu cam' },
    ];

    const patternBank: {
      items: IllustrationKey[];
      answer: IllustrationKey;
      answerName: string;
      choices: { key: IllustrationKey; name: string }[];
      hint: string;
    }[] = [
      {
        items: ['apple', 'banana', 'apple', 'banana'],
        answer: 'apple',
        answerName: 'Quả táo',
        choices: [
          { key: 'apple', name: 'Quả táo' },
          { key: 'banana', name: 'Quả chuối' },
          { key: 'orange', name: 'Quả cam' },
          { key: 'grape', name: 'Chùm nho' },
        ],
        hint: 'Quy luật xen kẽ: Táo – Chuối – Táo – Chuối, tiếp theo là gì nhỉ?',
      },
      {
        items: ['star', 'moon', 'star', 'moon'],
        answer: 'star',
        answerName: 'Ngôi sao',
        choices: [
          { key: 'star', name: 'Ngôi sao' },
          { key: 'moon', name: 'Mặt trăng' },
          { key: 'sun', name: 'Mặt trời' },
          { key: 'flower', name: 'Bông hoa' },
        ],
        hint: 'Sao rồi Trăng, Sao rồi Trăng... tiếp theo sẽ là Sao đấy!',
      },
      {
        items: ['shape-circle', 'shape-circle', 'shape-square', 'shape-circle', 'shape-circle'],
        answer: 'shape-square',
        answerName: 'Hình vuông',
        choices: [
          { key: 'shape-square', name: 'Hình vuông' },
          { key: 'shape-circle', name: 'Hình tròn' },
          { key: 'shape-triangle', name: 'Hình tam giác' },
          { key: 'shape-rectangle', name: 'Hình chữ nhật' },
        ],
        hint: 'Cứ 2 Hình tròn lại đến 1 Hình vuông nhé!',
      },
      {
        items: ['cat', 'dog', 'duck', 'cat', 'dog'],
        answer: 'duck',
        answerName: 'Chú vịt',
        choices: [
          { key: 'duck', name: 'Chú vịt' },
          { key: 'cat', name: 'Chú mèo' },
          { key: 'dog', name: 'Chú chó' },
          { key: 'frog', name: 'Chú ếch' },
        ],
        hint: 'Mèo – Chó – Vịt lặp lại theo bộ 3 bạn nhỏ nhé!',
      },
    ];

    const oddOneBank: {
      prompt: string;
      items: { key: IllustrationKey; name: string }[];
      oddKey: IllustrationKey;
      hint: string;
      explanation: string;
    }[] = [
      {
        prompt: 'Tìm hình KHÔNG PHẢI là trái cây nhé!',
        items: [
          { key: 'apple', name: 'Quả táo' },
          { key: 'banana', name: 'Quả chuối' },
          { key: 'watermelon', name: 'Dưa hấu' },
          { key: 'cat', name: 'Con mèo' },
        ],
        oddKey: 'cat',
        hint: 'Táo, chuối, dưa hấu đều ăn được, còn bạn nào kêu meo meo nhỉ?',
        explanation: 'Con mèo là động vật, còn lại là các loại trái cây.',
      },
      {
        prompt: 'Tìm bạn KHÔNG PHẢI là con vật nhé!',
        items: [
          { key: 'duck', name: 'Chú vịt' },
          { key: 'fish', name: 'Chú cá' },
          { key: 'lion', name: 'Sư tử' },
          { key: 'car', name: 'Ô tô' },
        ],
        oddKey: 'car',
        hint: 'Vịt, cá, sư tử là động vật sống, còn vật nào chạy bằng bánh xe?',
        explanation: 'Ô tô là phương tiện giao thông, không phải con vật.',
      },
      {
        prompt: 'Tìm hình KHÔNG PHẢI hình khối cơ bản!',
        items: [
          { key: 'shape-circle', name: 'Hình tròn' },
          { key: 'shape-square', name: 'Hình vuông' },
          { key: 'shape-triangle', name: 'Hình tam giác' },
          { key: 'icecream', name: 'Que kem' },
        ],
        oddKey: 'icecream',
        hint: 'Hình tròn, hình vuông, tam giác là hình học, còn món nào mát lạnh ngọt ngào?',
        explanation: 'Que kem là món ăn, không phải hình khối.',
      },
    ];

    const modePool =
      topic === 'counting'
        ? ['count', 'compare', 'true-false-count']
        : topic === 'shapes'
          ? ['shape', 'color']
          : topic === 'logic'
            ? ['pattern', 'odd-one', 'memory-count', 'true-false-count']
            : ['count', 'shape', 'pattern', 'odd-one', 'memory-count', 'compare', 'true-false-count', 'color'];

    for (let i = 0; i < count; i++) {
      const modeRoll = modePool[i % modePool.length];

      if (modeRoll === 'count') {
        const item = COUNTABLE_ITEMS[Math.floor(Math.random() * COUNTABLE_ITEMS.length)];
        const qty = Math.floor(Math.random() * maxCount) + 1;
        const choices = uniqueNumbers(qty, 1, maxCount + 2, 4);
        questions.push({
          id: `m45_count_${i}_${qty}`,
          subject: 'math',
          topicTag: 'Đếm số',
          mode: 'count-visual',
          prompt: `Bé hãy đếm xem có bao nhiêu ${item.nameVi} nhé!`,
          speakPrompt: `Bé hãy đếm xem có bao nhiêu ${item.nameVi} nhé!`,
          speakLang: 'vi-VN',
          visualCount: qty,
          illustration: item.key,
          hint: 'Bé chạm vào từng hình để đếm từ 1 nhé!',
          explanation: `Có tất cả ${qty} ${item.nameVi}.`,
          options: choices.map((n) => ({
            id: String(n),
            label: String(n),
            speakText: String(n),
            speakLang: 'vi-VN',
          })),
          correctOptionId: String(qty),
        });
      } else if (modeRoll === 'shape') {
        const target = shapeBank[(i + Math.floor(Math.random() * 2)) % shapeBank.length];
        const distractors = shuffle(shapeBank.filter((s) => s.key !== target.key)).slice(0, 3);
        const options = shuffle([target, ...distractors]);
        questions.push({
          id: `m45_shape_${i}_${target.key}`,
          subject: 'math',
          topicTag: 'Hình khối',
          mode: 'multiple-choice',
          prompt: `Đâu là ${target.name} vậy bé?`,
          speakPrompt: `Đâu là ${target.name} vậy bé?`,
          speakLang: 'vi-VN',
          hint: target.hint,
          explanation: `Đúng rồi! Đây chính là ${target.name}.`,
          options: options.map((s) => ({
            id: s.key,
            label: s.name,
            illustration: s.key,
            speakText: s.name,
            speakLang: 'vi-VN',
          })),
          correctOptionId: target.key,
        });
      } else if (modeRoll === 'color') {
        const target = colorBank[i % colorBank.length];
        const distractors = shuffle(colorBank.filter((c) => c.key !== target.key)).slice(0, 3);
        const options = shuffle([target, ...distractors]);
        questions.push({
          id: `m45_color_${i}_${target.key}`,
          subject: 'math',
          topicTag: 'Màu sắc',
          mode: 'multiple-choice',
          prompt: `Bé hãy chọn ô có ${target.name}!`,
          speakPrompt: `Bé hãy chọn ô có ${target.name}!`,
          speakLang: 'vi-VN',
          hint: 'Bé nhìn kỹ màu sắc rực rỡ của từng ô nhé!',
          explanation: `Tuyệt vời! Đó là ${target.name}.`,
          options: options.map((c) => ({
            id: c.key,
            label: c.name,
            illustration: c.key,
            speakText: c.name,
            speakLang: 'vi-VN',
          })),
          correctOptionId: target.key,
        });
      } else if (modeRoll === 'pattern') {
        const pat =
          difficulty === 'easy'
            ? patternBank[i % 2]
            : patternBank[i % patternBank.length];
        questions.push({
          id: `m45_pat_${i}`,
          subject: 'math',
          topicTag: 'Quy luật hình',
          mode: 'sequence-pattern',
          prompt: 'Hình tiếp theo trong dãy quy luật là hình nào?',
          speakPrompt: 'Bé hãy tìm hình tiếp theo trong dãy nhé!',
          speakLang: 'vi-VN',
          sequenceItems: [
            ...pat.items.map((k) => ({ illustration: k })),
            { isMissing: true },
          ],
          hint: pat.hint,
          explanation: `Tiếp theo trong dãy là ${pat.answerName}!`,
          options: shuffle(pat.choices).map((c) => ({
            id: c.key,
            label: c.name,
            illustration: c.key,
            speakText: c.name,
            speakLang: 'vi-VN',
          })),
          correctOptionId: pat.answer,
        });
      } else if (modeRoll === 'odd-one') {
        const item = oddOneBank[i % oddOneBank.length];
        questions.push({
          id: `m45_odd_${i}`,
          subject: 'math',
          topicTag: 'Tìm hình khác loại',
          mode: 'odd-one-out',
          prompt: item.prompt,
          speakPrompt: item.prompt,
          speakLang: 'vi-VN',
          hint: item.hint,
          explanation: item.explanation,
          options: shuffle(item.items).map((x) => ({
            id: x.key,
            label: x.name,
            illustration: x.key,
            speakText: x.name,
            speakLang: 'vi-VN',
          })),
          correctOptionId: item.oddKey,
        });
      } else if (modeRoll === 'memory-count') {
        const pairCount = difficulty === 'hard' ? 4 : 3;
        const chosenShapes = shuffle(shapeBank).slice(0, pairCount);
        questions.push({
          id: `m45_mem_${i}`,
          subject: 'math',
          topicTag: 'Lật thẻ trí nhớ',
          mode: 'memory-flip',
          prompt: 'Lật các thẻ để ghép đúng tên gọi với hình khối nhé!',
          speakPrompt: 'Bé hãy lật thẻ để tìm các cặp giống nhau nhé!',
          speakLang: 'vi-VN',
          hint: 'Nhớ vị trí các hình sau mỗi lần lật nhé!',
          explanation: 'Trí nhớ của bé siêu quá!',
          pairs: chosenShapes.map((s) => ({
            id: s.key,
            left: s.name,
            leftSpeak: s.name,
            leftLang: 'vi-VN',
            right: '',
            rightIllustration: s.key,
          })),
        });
      } else if (modeRoll === 'true-false-count') {
        const item = COUNTABLE_ITEMS[i % COUNTABLE_ITEMS.length];
        const actual = Math.floor(Math.random() * (maxCount - 1)) + 2;
        const isTrue = i % 2 === 0;
        const claimed = isTrue ? actual : actual + (actual > 2 ? -1 : 1);
        questions.push({
          id: `m45_tf_${i}`,
          subject: 'math',
          topicTag: 'Đúng hay Sai',
          mode: 'true-false',
          prompt: `Có tất cả ${claimed} ${item.nameVi}. Đúng hay Sai?`,
          speakPrompt: `Có tất cả ${claimed} ${item.nameVi}. Đúng hay Sai?`,
          speakLang: 'vi-VN',
          visualCount: actual,
          illustration: item.key,
          statementCard: `Có ${claimed} ${item.nameVi}`,
          hint: 'Bé đếm lại số hình trên màn hình để kiểm tra nhé!',
          explanation: `Thực tế có ${actual} ${item.nameVi}, nên câu nói là ${isTrue ? 'Đúng' : 'Sai'}.`,
          options: [
            { id: 'true', label: 'ĐÚNG' },
            { id: 'false', label: 'SAI' },
          ],
          correctOptionId: isTrue ? 'true' : 'false',
        });
      } else {
        const leftItem = COUNTABLE_ITEMS[i % COUNTABLE_ITEMS.length];
        const rightItem = COUNTABLE_ITEMS[(i + 3) % COUNTABLE_ITEMS.length];
        const leftCount = Math.floor(Math.random() * 4) + 2;
        const delta = Math.random() > 0.5 ? 2 : -1;
        const rightCount = Math.max(1, Math.min(7, leftCount + delta));
        const askMore = i % 2 === 0;
        const winner = askMore
          ? leftCount > rightCount
            ? 'left'
            : 'right'
          : leftCount < rightCount
            ? 'left'
            : 'right';
        questions.push({
          id: `m45_cmp_${i}`,
          subject: 'math',
          topicTag: 'So sánh',
          mode: 'multiple-choice',
          prompt: askMore ? 'Nhóm nào có nhiều hình hơn?' : 'Nhóm nào có ít hình hơn?',
          speakPrompt: askMore ? 'Nhóm nào có nhiều hình hơn?' : 'Nhóm nào có ít hình hơn?',
          speakLang: 'vi-VN',
          compareGroups: {
            leftCount,
            leftItem: leftItem.key,
            rightCount,
            rightItem: rightItem.key,
          },
          hint: 'Bé đếm số hình bên Trái rồi đếm bên Phải để so sánh nhé!',
          explanation: `Bên trái có ${leftCount}, bên phải có ${rightCount}.`,
          options: [
            { id: 'left', label: `Bên trái (${leftCount})`, speakText: 'Bên trái', speakLang: 'vi-VN' },
            { id: 'right', label: `Bên phải (${rightCount})`, speakText: 'Bên phải', speakLang: 'vi-VN' },
          ],
          correctOptionId: winner,
        });
      }
    }
    return questions;
  }

  if (ageGroup === '5-7') {
    const maxSum = difficulty === 'easy' ? 10 : difficulty === 'medium' ? 20 : 30;
    const modePool =
      topic === 'arithmetic'
        ? ['visual-add', 'add-sub', 'compare-sign', 'true-false-eq']
        : topic === 'fill-number'
          ? ['missing-slot', 'sequence-num']
          : topic === 'logic'
            ? ['memory-math', 'sequence-num', 'odd-one-num', 'true-false-eq']
            : ['visual-add', 'add-sub', 'missing-slot', 'memory-math', 'sequence-num', 'compare-sign', 'odd-one-num', 'true-false-eq'];

    for (let i = 0; i < count; i++) {
      const kind = modePool[i % modePool.length];

      if (kind === 'visual-add') {
        const leftItem = COUNTABLE_ITEMS[i % COUNTABLE_ITEMS.length];
        const rightItem = COUNTABLE_ITEMS[(i + 1) % COUNTABLE_ITEMS.length];
        const a = Math.floor(Math.random() * 5) + 2;
        const b = Math.floor(Math.random() * 5) + 1;
        const total = a + b;
        const choices = uniqueNumbers(total, 2, 12, 4);
        questions.push({
          id: `m57_vadd_${i}_${a}_${b}`,
          subject: 'math',
          topicTag: 'Cộng trực quan',
          mode: 'multiple-choice',
          prompt: `Bên trái có ${a} ${leftItem.nameVi}, bên phải có ${b} ${rightItem.nameVi}. Tất cả có bao nhiêu hình?`,
          speakPrompt: `Bên trái có ${a}, bên phải có ${b}. Tất cả có bao nhiêu hình?`,
          speakLang: 'vi-VN',
          compareGroups: {
            leftCount: a,
            leftItem: leftItem.key,
            rightCount: b,
            rightItem: rightItem.key,
          },
          hint: `Bé gộp hai nhóm lại rồi đếm tiếp từ ${a} thêm ${b} nhé!`,
          explanation: `${a} + ${b} = ${total} hình.`,
          options: choices.map((n) => ({
            id: String(n),
            label: String(n),
            speakText: String(n),
            speakLang: 'vi-VN',
          })),
          correctOptionId: String(total),
        });
      } else if (kind === 'add-sub') {
        const isAdd = i % 2 === 0;
        if (isAdd) {
          const a = Math.floor(Math.random() * (maxSum - 3)) + 2;
          const b = Math.floor(Math.random() * (maxSum - a)) + 1;
          const ans = a + b;
          const choices = uniqueNumbers(ans, 1, maxSum + 3, 4);
          questions.push({
            id: `m57_add_${i}_${a}_${b}`,
            subject: 'math',
            topicTag: 'Phép cộng',
            mode: 'multiple-choice',
            prompt: 'Tính nhanh phép cộng sau nhé!',
            speakPrompt: `${a} cộng ${b} bằng mấy?`,
            speakLang: 'vi-VN',
            equationDisplay: `${a} + ${b} = ?`,
            hint: `Bé bắt đầu từ số ${a} rồi đếm thêm ${b} đơn vị nhé!`,
            explanation: `${a} + ${b} = ${ans}.`,
            options: choices.map((n) => ({
              id: String(n),
              label: String(n),
              speakText: String(n),
              speakLang: 'vi-VN',
            })),
            correctOptionId: String(ans),
          });
        } else {
          const a = Math.floor(Math.random() * (maxSum - 4)) + 4;
          const b = Math.floor(Math.random() * (a - 1)) + 1;
          const ans = a - b;
          const choices = uniqueNumbers(ans, 0, maxSum, 4);
          questions.push({
            id: `m57_sub_${i}_${a}_${b}`,
            subject: 'math',
            topicTag: 'Phép trừ',
            mode: 'multiple-choice',
            prompt: 'Tính phép trừ sau giúp Gấu Sunny nhé!',
            speakPrompt: `${a} trừ ${b} bằng mấy?`,
            speakLang: 'vi-VN',
            equationDisplay: `${a} - ${b} = ?`,
            hint: `Từ ${a} bé bớt đi ${b} sẽ còn lại bao nhiêu nhỉ?`,
            explanation: `${a} - ${b} = ${ans}.`,
            options: choices.map((n) => ({
              id: String(n),
              label: String(n),
              speakText: String(n),
              speakLang: 'vi-VN',
            })),
            correctOptionId: String(ans),
          });
        }
      } else if (kind === 'missing-slot') {
        const localMax = difficulty === 'easy' ? 10 : 18;
        const a = Math.floor(Math.random() * (localMax - 5)) + 2;
        const missing = Math.floor(Math.random() * (localMax - a)) + 1;
        const total = a + missing;
        const pool = uniqueNumbers(missing, 1, localMax, 4).map(String);
        questions.push({
          id: `m57_slot_${i}_${a}_${total}`,
          subject: 'math',
          topicTag: 'Điền số',
          mode: 'drag-or-tap-build',
          prompt: 'Kéo hoặc chạm vào số đúng để điền vào ô trống:',
          speakPrompt: `${a} cộng mấy bằng ${total}?`,
          speakLang: 'vi-VN',
          slotPrefix: `${a} + `,
          slotSuffix: ` = ${total}`,
          targetSlots: [String(missing)],
          tilePool: pool,
          hint: `Bé thử đếm thêm từ ${a} lên đến ${total} xem cần mấy bước nhé!`,
          explanation: `Vì ${a} + ${missing} = ${total} nên số cần điền là ${missing}.`,
        });
      } else if (kind === 'sequence-num') {
        const step = difficulty === 'easy' ? (i % 2 === 0 ? 1 : 2) : difficulty === 'medium' ? (i % 2 === 0 ? 2 : 5) : 3;
        const start = Math.floor(Math.random() * 5) + 1;
        const seq = [start, start + step, start + step * 2, start + step * 3, start + step * 4];
        const missingVal = seq[3];
        const choices = uniqueNumbers(missingVal, 1, seq[4] + 4, 4);
        questions.push({
          id: `m57_seq_${i}_${start}_${step}`,
          subject: 'math',
          topicTag: 'Dãy số quy luật',
          mode: 'sequence-pattern',
          prompt: 'Tìm số còn thiếu trong dãy số tăng đều sau:',
          speakPrompt: 'Số còn thiếu trong dãy số là số nào?',
          speakLang: 'vi-VN',
          sequenceItems: [
            { label: String(seq[0]) },
            { label: String(seq[1]) },
            { label: String(seq[2]) },
            { isMissing: true },
            { label: String(seq[4]) },
          ],
          hint: `Mỗi bước tiếp theo tăng thêm ${step} đơn vị đấy!`,
          explanation: `${seq[2]} + ${step} = ${missingVal}.`,
          options: choices.map((n) => ({ id: String(n), label: String(n) })),
          correctOptionId: String(missingVal),
        });
      } else if (kind === 'memory-math') {
        const pairCount = difficulty === 'hard' ? 4 : 3;
        const maxBase = difficulty === 'easy' ? 5 : 8;
        const usedResults = new Set<number>();
        const pairs = [];
        let guard = 0;
        while (pairs.length < pairCount && guard < 40) {
          guard++;
          const x = Math.floor(Math.random() * maxBase) + 1;
          const y = Math.floor(Math.random() * maxBase) + 1;
          const sum = x + y;
          if (!usedResults.has(sum)) {
            usedResults.add(sum);
            pairs.push({
              id: `mp_${x}_${y}`,
              left: `${x} + ${y}`,
              leftSpeak: `${x} cộng ${y}`,
              leftLang: 'vi-VN' as const,
              right: String(sum),
              rightSpeak: String(sum),
              rightLang: 'vi-VN' as const,
            });
          }
        }
        questions.push({
          id: `m57_mem_${i}`,
          subject: 'math',
          topicTag: 'Lật thẻ tính nhẩm',
          mode: 'memory-flip',
          prompt: 'Lật thẻ để ghép phép tính với kết quả đúng nhé!',
          speakPrompt: 'Bé hãy lật thẻ tìm phép tính và kết quả đúng!',
          speakLang: 'vi-VN',
          hint: 'Tính nhẩm kết quả của phép cộng trước khi chọn thẻ thứ 2 nhé!',
          explanation: 'Tuyệt vời! Bé tính nhẩm và ghi nhớ rất giỏi.',
          pairs,
        });
      } else if (kind === 'odd-one-num') {
        const scenarios = [
          {
            prompt: 'Tìm số KHÁC LOẠI (chỉ có 1 số lớn hơn 10):',
            nums: ['4', '7', '9', '15'],
            odd: '15',
            hint: '3 số rất bé (dưới 10), chỉ có 1 số có 2 chữ số!',
            explanation: 'Số 15 lớn hơn 10 (có 2 chữ số), các số còn lại đều nhỏ hơn 10.',
          },
          {
            prompt: 'Tìm số KHÁC LOẠI (số lẻ trong nhóm số chẵn):',
            nums: ['2', '6', '10', '7'],
            odd: '7',
            hint: 'Các số chẵn là 2, 4, 6, 8, 10... Số nào không chia hết cho 2?',
            explanation: '7 là số lẻ, còn 2, 6, 10 là số chẵn.',
          },
          {
            prompt: 'Tìm phép tính có kết quả KHÁC với các phép tính còn lại:',
            nums: ['5 + 5', '7 + 3', '6 + 4', '4 + 5'],
            odd: '4 + 5',
            hint: '3 phép tính đều có kết quả bằng 10 đấy!',
            explanation: '4 + 5 = 9, còn ba phép tính kia đều bằng 10.',
          },
        ];
        const sc = scenarios[i % scenarios.length];
        questions.push({
          id: `m67_odd_${i}`,
          subject: 'math',
          topicTag: 'Tìm số khác loại',
          mode: 'odd-one-out',
          prompt: sc.prompt,
          speakPrompt: sc.prompt,
          speakLang: 'vi-VN',
          hint: sc.hint,
          explanation: sc.explanation,
          options: shuffle(sc.nums).map((v) => ({ id: String(v), label: String(v) })),
          correctOptionId: sc.odd,
        });
      } else if (kind === 'true-false-eq') {
        const a = Math.floor(Math.random() * 9) + 3;
        const b = Math.floor(Math.random() * 9) + 2;
        const real = a + b;
        const isTrue = i % 2 === 0;
        const shown = isTrue ? real : real + (i % 4 === 1 ? 2 : -1);
        questions.push({
          id: `m67_tf_${i}`,
          subject: 'math',
          topicTag: 'Đúng hay Sai',
          mode: 'true-false',
          prompt: 'Phép tính dưới đây Đúng hay Sai?',
          speakPrompt: `${a} cộng ${b} bằng ${shown}. Đúng hay Sai?`,
          speakLang: 'vi-VN',
          statementCard: `${a} + ${b} = ${shown}`,
          hint: `Bé tính lại xem ${a} + ${b} bằng bao nhiêu nhé!`,
          explanation: `Vì ${a} + ${b} = ${real}, nên phép tính trên là ${isTrue ? 'Đúng' : 'Sai'}.`,
          options: [
            { id: 'true', label: 'ĐÚNG' },
            { id: 'false', label: 'SAI' },
          ],
          correctOptionId: isTrue ? 'true' : 'false',
        });
      } else {
        const a = Math.floor(Math.random() * 8) + 2;
        const b = Math.floor(Math.random() * 8) + 2;
        const leftVal = a + b;
        const rightVal = i % 3 === 0 ? leftVal : Math.max(2, leftVal + (i % 2 === 0 ? -2 : 2));
        const sign = leftVal > rightVal ? '>' : leftVal < rightVal ? '<' : '=';
        questions.push({
          id: `m67_cmp_${i}_${leftVal}_${rightVal}`,
          subject: 'math',
          topicTag: 'So sánh',
          mode: 'multiple-choice',
          prompt: 'Chọn dấu thích hợp điền vào chỗ trống:',
          speakPrompt: `${a} cộng ${b} lớn hơn, bé hơn hay bằng ${rightVal}?`,
          speakLang: 'vi-VN',
          equationDisplay: `${a} + ${b}  [ ? ]  ${rightVal}`,
          hint: `Trước tiên bé tính ${a} + ${b} = ${leftVal}, rồi so sánh với ${rightVal}!`,
          explanation: `Ta có ${a} + ${b} = ${leftVal}, vậy ${leftVal} ${sign} ${rightVal}.`,
          options: [
            { id: '>', label: '> (Lớn hơn)' },
            { id: '<', label: '< (Bé hơn)' },
            { id: '=', label: '= (Bằng nhau)' },
          ],
          correctOptionId: sign,
        });
      }
    }
    return questions;
  }

  // Age 8-10
  const maxTable = difficulty === 'easy' ? 5 : difficulty === 'medium' ? 8 : 9;
  const wordProblems: {
    prompt: string;
    ans: number;
    hint: string;
    explanation: string;
    level: DifficultyLevel;
  }[] = [
    {
      prompt: 'Mỗi hộp có 6 chiếc bánh quy. Hỏi 7 hộp như thế có tất cả bao nhiêu chiếc bánh quy?',
      ans: 42,
      hint: 'Lấy số bánh 1 hộp nhân với số hộp (6 × 7)!',
      explanation: '6 × 7 = 42 chiếc bánh quy.',
      level: 'easy',
    },
    {
      prompt: 'Cô giáo chia đều 45 quyển vở cho 5 bạn học sinh giỏi. Mỗi bạn nhận được mấy quyển vở?',
      ans: 9,
      hint: 'Chia đều tức là dùng phép chia 45 cho 5 nhé!',
      explanation: '45 ÷ 5 = 9 quyển vở.',
      level: 'easy',
    },
    {
      prompt: 'Lan có 24 viên bi. Lan tặng bạn 8 viên rồi mua thêm 12 viên nữa. Hỏi Lan có tất cả bao nhiêu viên bi?',
      ans: 28,
      hint: 'Tính 24 - 8 trước, sau đó cộng thêm 12 nhé!',
      explanation: '24 - 8 = 16, sau đó 16 + 12 = 28 viên bi.',
      level: 'medium',
    },
    {
      prompt: 'Một cửa hàng buổi sáng bán được 36 kg cam, buổi chiều bán nhiều hơn buổi sáng 15 kg. Hỏi buổi chiều bán được bao nhiêu kg cam?',
      ans: 51,
      hint: 'Nhiều hơn tức là phép cộng: 36 + 15.',
      explanation: '36 + 15 = 51 kg cam.',
      level: 'medium',
    },
    {
      prompt: 'Một hình vuông có cạnh dài 8 cm. Hỏi chu vi của hình vuông đó là bao nhiêu cm?',
      ans: 32,
      hint: 'Chu vi hình vuông bằng độ dài một cạnh nhân với 4!',
      explanation: '8 × 4 = 32 cm.',
      level: 'medium',
    },
    {
      prompt: 'Mỗi gói kẹo có 8 viên. Minh mua 6 gói và ăn hết 5 viên. Hỏi Minh còn lại bao nhiêu viên kẹo?',
      ans: 43,
      hint: 'Tính tổng số kẹo (8 × 6) rồi trừ đi 5 viên đã ăn!',
      explanation: '8 × 6 = 48 viên; 48 - 5 = 43 viên kẹo.',
      level: 'hard',
    },
    {
      prompt: 'Năm nay An 9 tuổi, tuổi bố gấp 4 lần tuổi An. Hỏi năm nay bố bao nhiêu tuổi?',
      ans: 36,
      hint: 'Gấp 4 lần tức là lấy tuổi của An nhân với 4.',
      explanation: '9 × 4 = 36 tuổi.',
      level: 'hard',
    },
    {
      prompt: 'Có 56 lít dầu chia đều vào 8 can. Hỏi 3 can như thế đựng được bao nhiêu lít dầu?',
      ans: 21,
      hint: 'Tìm số lít trong 1 can (56 ÷ 8) rồi nhân với 3!',
      explanation: '1 can có 56 ÷ 8 = 7 lít; 3 can có 7 × 3 = 21 lít.',
      level: 'hard',
    },
  ];

  const filteredWordProblems =
    difficulty === 'easy'
      ? wordProblems.filter((w) => w.level !== 'hard')
      : difficulty === 'hard'
        ? wordProblems.filter((w) => w.level !== 'easy')
        : wordProblems;

  const modePool =
    topic === 'multiply'
      ? ['mul-div', 'find-x', 'true-false-mul']
      : topic === 'word-problem'
        ? ['word', 'arith-100']
        : topic === 'logic'
          ? ['sequence-810', 'memory-mul', 'odd-one-810', 'true-false-mul']
          : ['mul-div', 'find-x', 'word', 'sequence-810', 'memory-mul', 'odd-one-810', 'true-false-mul', 'arith-100'];

  for (let i = 0; i < count; i++) {
    const kind = modePool[i % modePool.length];

    if (kind === 'mul-div') {
      const isMul = i % 2 === 0;
      const a = Math.floor(Math.random() * (maxTable - 1)) + 2;
      const b = Math.floor(Math.random() * 8) + 2;
      const prod = a * b;
      if (isMul) {
        const choices = uniqueNumbers(prod, 4, 90, 4);
        questions.push({
          id: `m810_mul_${i}_${a}_${b}`,
          subject: 'math',
          topicTag: 'Phép nhân',
          mode: 'multiple-choice',
          prompt: 'Tính giá trị của phép nhân sau:',
          speakPrompt: `${a} nhân ${b} bằng bao nhiêu?`,
          speakLang: 'vi-VN',
          equationDisplay: `${a} × ${b} = ?`,
          hint: `Bé nhẩm lại bảng cửu chương ${a} nhé!`,
          explanation: `${a} × ${b} = ${prod}.`,
          options: choices.map((n) => ({ id: String(n), label: String(n) })),
          correctOptionId: String(prod),
        });
      } else {
        const choices = uniqueNumbers(b, 2, 12, 4);
        questions.push({
          id: `m810_div_${i}_${prod}_${a}`,
          subject: 'math',
          topicTag: 'Phép chia',
          mode: 'multiple-choice',
          prompt: 'Tìm thương của phép chia sau:',
          speakPrompt: `${prod} chia ${a} bằng bao nhiêu?`,
          speakLang: 'vi-VN',
          equationDisplay: `${prod} ÷ ${a} = ?`,
          hint: `Số nào nhân với ${a} thì bằng ${prod} nhỉ?`,
          explanation: `Vì ${a} × ${b} = ${prod} nên ${prod} ÷ ${a} = ${b}.`,
          options: choices.map((n) => ({ id: String(n), label: String(n) })),
          correctOptionId: String(b),
        });
      }
    } else if (kind === 'find-x') {
      const a = Math.floor(Math.random() * (maxTable - 1)) + 2;
      const x = Math.floor(Math.random() * 8) + 2;
      const prod = a * x;
      const pool = uniqueNumbers(x, 2, 12, difficulty === 'hard' ? 5 : 4).map(String);
      questions.push({
        id: `m810_findx_${i}_${a}_${x}`,
        subject: 'math',
        topicTag: 'Tìm X',
        mode: 'drag-or-tap-build',
        prompt: 'Kéo hoặc chạm chọn số thích hợp thay cho dấu ?',
        speakPrompt: `Tìm số bí ẩn nhân ${a} bằng ${prod}`,
        speakLang: 'vi-VN',
        slotPrefix: '',
        slotSuffix: ` × ${a} = ${prod}`,
        targetSlots: [String(x)],
        tilePool: pool,
        hint: `Muốn tìm thừa số chưa biết, ta lấy tích ${prod} chia cho ${a}!`,
        explanation: `${prod} ÷ ${a} = ${x}, vậy số cần tìm là ${x}.`,
      });
    } else if (kind === 'word') {
      const wp = filteredWordProblems[i % filteredWordProblems.length];
      const choices = uniqueNumbers(wp.ans, 5, 80, 4);
      questions.push({
        id: `m810_word_${i}`,
        subject: 'math',
        topicTag: 'Toán đố',
        mode: 'multiple-choice',
        prompt: wp.prompt,
        speakPrompt: wp.prompt,
        speakLang: 'vi-VN',
        hint: wp.hint,
        explanation: wp.explanation,
        options: choices.map((n) => ({ id: String(n), label: String(n) })),
        correctOptionId: String(wp.ans),
      });
    } else if (kind === 'sequence-810') {
      const seqPatterns =
        difficulty === 'easy'
          ? [
              { seq: [5, 10, 15, 20, 25], idx: 3, hint: 'Mỗi số tăng thêm 5 đơn vị!' },
              { seq: [4, 8, 12, 16, 20], idx: 2, hint: 'Đếm cách đều thêm 4 nhé!' },
            ]
          : difficulty === 'medium'
            ? [
                { seq: [3, 6, 12, 24, 48], idx: 3, hint: 'Số sau bằng số trước nhân 2 đấy!' },
                { seq: [7, 14, 21, 28, 35], idx: 2, hint: 'Đây là dãy bội của 7 (tăng thêm 7)!' },
              ]
            : [
                { seq: [2, 6, 18, 54, 162], idx: 2, hint: 'Mỗi số sau gấp 3 lần số đứng trước!' },
                { seq: [100, 88, 76, 64, 52], idx: 3, hint: 'Mỗi bước giảm đi 12 đơn vị!' },
              ];
      const p = seqPatterns[i % seqPatterns.length];
      const missing = p.seq[p.idx];
      const choices = uniqueNumbers(missing, 2, Math.max(60, missing + 15), 4);
      questions.push({
        id: `m810_seq_${i}`,
        subject: 'math',
        topicTag: 'Dãy số thông minh',
        mode: 'sequence-pattern',
        prompt: 'Tìm số còn thiếu theo quy luật của dãy số sau:',
        speakPrompt: 'Hãy tìm số còn thiếu theo quy luật dãy số!',
        speakLang: 'vi-VN',
        sequenceItems: p.seq.map((val, idx) =>
          idx === p.idx ? { isMissing: true } : { label: String(val) }
        ),
        hint: p.hint,
        explanation: `Số thích hợp điền vào chỗ trống là ${missing}.`,
        options: choices.map((n) => ({ id: String(n), label: String(n) })),
        correctOptionId: String(missing),
      });
    } else if (kind === 'memory-mul') {
      const used = new Set<number>();
      const pairs = [];
      let guard = 0;
      while (pairs.length < 4 && guard < 40) {
        guard++;
        const a = Math.floor(Math.random() * (maxTable - 1)) + 2;
        const b = Math.floor(Math.random() * 8) + 2;
        const p = a * b;
        if (!used.has(p)) {
          used.add(p);
          pairs.push({
            id: `mul_${a}_${b}`,
            left: `${a} × ${b}`,
            leftSpeak: `${a} nhân ${b}`,
            leftLang: 'vi-VN' as const,
            right: String(p),
            rightSpeak: String(p),
            rightLang: 'vi-VN' as const,
          });
        }
      }
      questions.push({
        id: `m810_mem_${i}`,
        subject: 'math',
        topicTag: 'Lật thẻ cửu chương',
        mode: 'memory-flip',
        prompt: 'Lật thẻ để ghép phép nhân với kết quả chính xác!',
        speakPrompt: 'Bé hãy lật thẻ ghép phép nhân và kết quả!',
        speakLang: 'vi-VN',
        hint: 'Ghi nhớ vị trí kết quả và phép tính sau mỗi lần mở thẻ!',
        explanation: 'Quá đỉnh! Bé thuộc bảng cửu chương rất chắc.',
        pairs,
      });
    } else if (kind === 'odd-one-810') {
      const bank = [
        {
          prompt: 'Tìm số KHÔNG chia hết cho 5 trong nhóm sau:',
          items: ['15', '25', '40', '27'],
          odd: '27',
          hint: 'Các số chia hết cho 5 luôn tận cùng là 0 hoặc 5!',
          explanation: '27 tận cùng là 7 nên không chia hết cho 5.',
        },
        {
          prompt: 'Tìm biểu thức có giá trị KHÁC các biểu thức còn lại:',
          items: ['4 × 6', '3 × 8', '12 + 12', '5 × 5'],
          odd: '5 × 5',
          hint: 'Tính giá trị từng phép tính (3 biểu thức đều bằng 24)!',
          explanation: '5 × 5 = 25, còn lại đều bằng 24.',
        },
        {
          prompt: 'Tìm số LẺ duy nhất trong nhóm sau:',
          items: ['24', '38', '62', '49'],
          odd: '49',
          hint: 'Số lẻ có chữ số hàng đơn vị là 1, 3, 5, 7 hoặc 9.',
          explanation: '49 là số lẻ, các số còn lại đều là số chẵn.',
        },
      ];
      const sc = bank[i % bank.length];
      questions.push({
        id: `m810_odd_${i}`,
        subject: 'math',
        topicTag: 'Phân loại tư duy',
        mode: 'odd-one-out',
        prompt: sc.prompt,
        speakPrompt: sc.prompt,
        speakLang: 'vi-VN',
        hint: sc.hint,
        explanation: sc.explanation,
        options: shuffle(sc.items).map((v) => ({ id: v, label: v })),
        correctOptionId: sc.odd,
      });
    } else if (kind === 'true-false-mul') {
      const a = Math.floor(Math.random() * (maxTable - 1)) + 3;
      const b = Math.floor(Math.random() * 7) + 3;
      const real = a * b;
      const isTrue = i % 2 === 0;
      const shown = isTrue ? real : real + (i % 4 === 1 ? a : -2);
      questions.push({
        id: `m810_tf_${i}`,
        subject: 'math',
        topicTag: 'Đúng hay Sai',
        mode: 'true-false',
        prompt: 'Phép tính sau đây Đúng hay Sai?',
        speakPrompt: `${a} nhân ${b} bằng ${shown}. Đúng hay Sai?`,
        speakLang: 'vi-VN',
        statementCard: `${a} × ${b} = ${shown}`,
        hint: `Bé nhẩm nhanh ${a} × ${b} = ? nhé.`,
        explanation: `Vì ${a} × ${b} = ${real} nên đáp án là ${isTrue ? 'Đúng' : 'Sai'}.`,
        options: [
          { id: 'true', label: 'ĐÚNG' },
          { id: 'false', label: 'SAI' },
        ],
        correctOptionId: isTrue ? 'true' : 'false',
      });
    } else {
      const a = Math.floor(Math.random() * 45) + 25;
      const b = Math.floor(Math.random() * 35) + 15;
      const isAdd = i % 2 === 0;
      const ans = isAdd ? a + b : a - b;
      const choices = uniqueNumbers(ans, 5, 100, 4);
      questions.push({
        id: `m810_arith_${i}_${a}_${b}`,
        subject: 'math',
        topicTag: isAdd ? 'Cộng có nhớ' : 'Trừ có nhớ',
        mode: 'multiple-choice',
        prompt: 'Tính cẩn thận phép tính có nhớ sau:',
        speakPrompt: isAdd ? `${a} cộng ${b} bằng mấy?` : `${a} trừ ${b} bằng mấy?`,
        speakLang: 'vi-VN',
        equationDisplay: isAdd ? `${a} + ${b} = ?` : `${a} - ${b} = ?`,
        hint: 'Bé tính hàng đơn vị trước rồi mới đến hàng chục nhé!',
        explanation: isAdd ? `${a} + ${b} = ${ans}.` : `${a} - ${b} = ${ans}.`,
        options: choices.map((n) => ({ id: String(n), label: String(n) })),
        correctOptionId: String(ans),
      });
    }
  }

  return questions;
}

// ============================================================================
// TIẾNG VIỆT (VIETNAMESE)
// ============================================================================
function generateVietnameseQuestions(
  ageGroup: AgeGroup,
  difficulty: DifficultyLevel,
  topic: string
): Question[] {
  const questions: Question[] = [];
  const count = AGE_GROUP_INFO[ageGroup].questionCount;

  if (ageGroup === '4-5') {
    const letterBank: {
      letter: string;
      lower: string;
      word: string;
      illustration: IllustrationKey;
    }[] = [
      { letter: 'A', lower: 'a', word: 'Quả Táo (có âm A)', illustration: 'apple' },
      { letter: 'Ă', lower: 'ă', word: 'Mặt Trăng (có vần Ăng)', illustration: 'moon' },
      { letter: 'Â', lower: 'â', word: 'Quả Dâu (có vần Âu)', illustration: 'strawberry' },
      { letter: 'B', lower: 'b', word: 'Quả Bóng', illustration: 'ball' },
      { letter: 'C', lower: 'c', word: 'Con Cá', illustration: 'fish' },
      { letter: 'D', lower: 'd', word: 'Dưa Hấu', illustration: 'watermelon' },
      { letter: 'Đ', lower: 'đ', word: 'Đồ Chơi / Ngôi Sao Đẹp', illustration: 'star' },
      { letter: 'E', lower: 'e', word: 'Que Kem', illustration: 'icecream' },
      { letter: 'Ê', lower: 'ê', word: 'Con Ếch', illustration: 'frog' },
      { letter: 'G', lower: 'g', word: 'Con Gà / Chú Vịt', illustration: 'duck' },
      { letter: 'H', lower: 'h', word: 'Bông Hoa', illustration: 'flower' },
      { letter: 'K', lower: 'k', word: 'Que Kem', illustration: 'icecream' },
      { letter: 'M', lower: 'm', word: 'Con Mèo', illustration: 'cat' },
      { letter: 'N', lower: 'n', word: 'Ngôi Nhà', illustration: 'house' },
      { letter: 'O', lower: 'o', word: 'Con Ong / Bóng Tròn', illustration: 'ball' },
      { letter: 'Ô', lower: 'ô', word: 'Chiếc Ô', illustration: 'umbrella' },
      { letter: 'S', lower: 's', word: 'Sư Tử', illustration: 'lion' },
      { letter: 'T', lower: 't', word: 'Quả Táo', illustration: 'apple' },
      { letter: 'V', lower: 'v', word: 'Con Voi', illustration: 'elephant' },
      { letter: 'X', lower: 'x', word: 'Xe Buýt', illustration: 'bus' },
    ];

    const modePool =
      topic === 'alphabet'
        ? ['letter-mc', 'true-false-pic']
        : topic === 'matching'
          ? ['match-case']
          : topic === 'games'
            ? ['memory-letter', 'odd-one-vi', 'true-false-pic']
            : ['letter-mc', 'match-case', 'memory-letter', 'odd-one-vi', 'true-false-pic'];

    for (let i = 0; i < count; i++) {
      const mode = modePool[i % modePool.length];
      if (mode === 'match-case') {
        const subset = shuffle(letterBank).slice(0, difficulty === 'easy' ? 3 : 4);
        questions.push({
          id: `v45_match_${i}`,
          subject: 'vietnamese',
          topicTag: 'Ghép chữ hoa – thường',
          mode: 'match-pairs',
          prompt: 'Bé hãy chạm ghép chữ IN HOA với chữ thường giống nhau nhé!',
          speakPrompt: 'Bé hãy ghép chữ in hoa với chữ thường giống nhau nhé!',
          speakLang: 'vi-VN',
          hint: 'Chữ in hoa và chữ thường đọc giống hệt nhau đấy!',
          explanation: 'Tuyệt lắm! Bé đã ghép đúng tất cả các cặp chữ cái.',
          pairs: subset.map((item) => ({
            id: item.letter,
            left: item.letter,
            leftSpeak: `Chữ ${item.letter}`,
            leftLang: 'vi-VN',
            right: item.lower,
            rightSpeak: `Chữ ${item.lower}`,
            rightLang: 'vi-VN',
          })),
        });
      } else if (mode === 'memory-letter') {
        const subset = shuffle(letterBank).slice(0, difficulty === 'hard' ? 4 : 3);
        questions.push({
          id: `v45_mem_${i}`,
          subject: 'vietnamese',
          topicTag: 'Lật thẻ chữ cái',
          mode: 'memory-flip',
          prompt: 'Lật thẻ để tìm cặp chữ IN HOA và chữ thường tương ứng!',
          speakPrompt: 'Bé hãy lật thẻ tìm cặp chữ cái giống nhau!',
          speakLang: 'vi-VN',
          hint: 'Chạm từng thẻ để xem mặt chữ và ghi nhớ vị trí nhé!',
          explanation: 'Giỏi quá! Bé đã thuộc mặt chữ rồi.',
          pairs: subset.map((item) => ({
            id: item.letter,
            left: item.letter,
            leftSpeak: item.letter,
            leftLang: 'vi-VN',
            right: item.lower,
            rightSpeak: item.lower,
            rightLang: 'vi-VN',
          })),
        });
      } else if (mode === 'odd-one-vi') {
        const scenarios = [
          {
            prompt: 'Thẻ nào là SỐ ĐẾM (không phải chữ cái)?',
            items: ['A', 'B', 'C', '5'],
            odd: '5',
            hint: 'A, B, C là chữ cái, còn thẻ nào là con số nhỉ?',
            explanation: '5 là chữ số, còn A, B, C là chữ cái.',
          },
          {
            prompt: 'Tìm thẻ CHỮ CÁI duy nhất trong các thẻ số:',
            items: ['1', '2', '3', 'M'],
            odd: 'M',
            hint: '1, 2, 3 là số đếm, còn thẻ nào là chữ cái?',
            explanation: 'M là chữ cái, còn lại là chữ số.',
          },
        ];
        const sc = scenarios[i % scenarios.length];
        questions.push({
          id: `v45_odd_${i}`,
          subject: 'vietnamese',
          topicTag: 'Phân biệt chữ và số',
          mode: 'odd-one-out',
          prompt: sc.prompt,
          speakPrompt: sc.prompt,
          speakLang: 'vi-VN',
          hint: sc.hint,
          explanation: sc.explanation,
          options: shuffle(sc.items).map((x) => ({
            id: x,
            label: x,
            speakText: x,
            speakLang: 'vi-VN',
          })),
          correctOptionId: sc.odd,
        });
      } else if (mode === 'true-false-pic') {
        const samples = [
          { key: 'cat' as IllustrationKey, name: 'Con Mèo', wrong: 'Con Chó' },
          { key: 'apple' as IllustrationKey, name: 'Quả Táo', wrong: 'Quả Chuối' },
          { key: 'frog' as IllustrationKey, name: 'Con Ếch', wrong: 'Con Cá' },
          { key: 'bus' as IllustrationKey, name: 'Xe Buýt', wrong: 'Ngôi Nhà' },
        ];
        const s = samples[i % samples.length];
        const isTrue = i % 2 === 0;
        const label = isTrue ? s.name : s.wrong;
        questions.push({
          id: `v45_tf_${i}`,
          subject: 'vietnamese',
          topicTag: 'Đúng hay Sai',
          mode: 'true-false',
          prompt: `Hình bên dưới là "${label}". Đúng hay Sai?`,
          speakPrompt: `Đây là ${label}. Đúng hay Sai?`,
          speakLang: 'vi-VN',
          illustration: s.key,
          statementCard: label,
          hint: 'Bé nhìn kỹ hình minh họa và đối chiếu tên gọi nhé!',
          explanation: `Hình này là "${s.name}", nên câu nói là ${isTrue ? 'Đúng' : 'Sai'}.`,
          options: [
            { id: 'true', label: 'ĐÚNG' },
            { id: 'false', label: 'SAI' },
          ],
          correctOptionId: isTrue ? 'true' : 'false',
        });
      } else {
        const target = letterBank[(i * 2) % letterBank.length];
        const distractors = shuffle(letterBank.filter((l) => l.letter !== target.letter)).slice(0, 3);
        const options = shuffle([target, ...distractors]);
        questions.push({
          id: `v45_letter_${i}_${target.letter}`,
          subject: 'vietnamese',
          topicTag: 'Chữ cái',
          mode: 'multiple-choice',
          prompt: `Chữ cái "${target.letter}" ở đâu vậy bé?`,
          speakPrompt: `Bé hãy tìm chữ ${target.letter}`,
          speakLang: 'vi-VN',
          illustration: target.illustration,
          hint: `Chữ cái gắn với từ "${target.word}" đấy!`,
          explanation: `Đúng rồi! Đây là chữ ${target.letter}.`,
          options: options.map((l) => ({
            id: l.letter,
            label: `${l.letter} · ${l.lower}`,
            speakText: l.letter,
            speakLang: 'vi-VN',
          })),
          correctOptionId: target.letter,
        });
      }
    }
    return questions;
  }

  if (ageGroup === '5-7') {
    const syllableBank: {
      word: string;
      parts: string[];
      extraTiles: string[];
      illustration: IllustrationKey;
      meaning: string;
    }[] = [
      { word: 'CÁ', parts: ['C', 'Á'], extraTiles: ['B', 'Ò'], illustration: 'fish', meaning: 'Con cá' },
      { word: 'MÈO', parts: ['M', 'ÈO'], extraTiles: ['G', 'À'], illustration: 'cat', meaning: 'Con mèo' },
      { word: 'CHÓ', parts: ['CH', 'Ó'], extraTiles: ['TR', 'Á'], illustration: 'dog', meaning: 'Chú chó' },
      { word: 'HOA', parts: ['H', 'OA'], extraTiles: ['N', 'À'], illustration: 'flower', meaning: 'Bông hoa' },
      { word: 'NHÀ', parts: ['NH', 'À'], extraTiles: ['C', 'ÂY'], illustration: 'house', meaning: 'Ngôi nhà' },
      { word: 'TÁO', parts: ['T', 'ÁO'], extraTiles: ['M', 'ÈO'], illustration: 'apple', meaning: 'Quả táo' },
      { word: 'SÁCH', parts: ['S', 'ÁCH'], extraTiles: ['X', 'EM'], illustration: 'book', meaning: 'Quyển sách' },
      { word: 'BÓNG', parts: ['B', 'ÓNG'], extraTiles: ['C', 'Á'], illustration: 'ball', meaning: 'Quả bóng' },
      { word: 'VỊT', parts: ['V', 'ỊT'], extraTiles: ['D', 'Ê'], illustration: 'duck', meaning: 'Con vịt' },
      { word: 'THỎ', parts: ['TH', 'Ỏ'], extraTiles: ['K', 'HỈ'], illustration: 'rabbit', meaning: 'Chú thỏ' },
      { word: 'ẾCH', parts: ['Ê', 'CH'], extraTiles: ['Á', 'O'], illustration: 'frog', meaning: 'Chú ếch' },
      { word: 'VOI', parts: ['V', 'OI'], extraTiles: ['B', 'Ò'], illustration: 'elephant', meaning: 'Con voi' },
      { word: 'NHO', parts: ['NH', 'O'], extraTiles: ['L', 'Ê'], illustration: 'grape', meaning: 'Chùm nho' },
      { word: 'CAM', parts: ['C', 'AM'], extraTiles: ['CH', 'ANH'], illustration: 'orange', meaning: 'Quả cam' },
      { word: 'CÂY', parts: ['C', 'ÂY'], extraTiles: ['H', 'OA'], illustration: 'tree', meaning: 'Cây xanh' },
      { word: 'BÚT', parts: ['B', 'ÚT'], extraTiles: ['V', 'Ở'], illustration: 'pencil', meaning: 'Cây bút' },
    ];

    const modePool =
      topic === 'syllable'
        ? ['syllable', 'first-letter']
        : topic === 'vocab'
          ? ['vocab-mc', 'first-letter', 'vocab-match']
          : topic === 'games'
            ? ['memory-vi', 'odd-one-vi67', 'true-false-vi67']
            : ['syllable', 'first-letter', 'vocab-mc', 'memory-vi', 'odd-one-vi67', 'vocab-match', 'true-false-vi67'];

    for (let i = 0; i < count; i++) {
      const modeChoice = modePool[i % modePool.length];

      if (modeChoice === 'first-letter') {
        const item = syllableBank[(i * 2) % syllableBank.length];
        const firstChar = item.parts[0];
        const distractors = shuffle(['B', 'C', 'M', 'H', 'T', 'V', 'N'].filter((c) => c !== firstChar)).slice(0, 3);
        const options = shuffle([firstChar, ...distractors]);
        questions.push({
          id: `v57_first_${i}_${item.word}`,
          subject: 'vietnamese',
          topicTag: 'Nhận biết chữ đầu',
          mode: 'multiple-choice',
          prompt: `Tiếng "${item.word}" (${item.meaning}) bắt đầu bằng chữ cái nào?`,
          speakPrompt: `Tiếng ${item.word} bắt đầu bằng chữ cái nào?`,
          speakLang: 'vi-VN',
          illustration: item.illustration,
          hint: `Bé đọc chậm từ "${item.word}" và nhìn chữ cái đứng đầu tiên nhé!`,
          explanation: `"${item.word}" bắt đầu bằng âm "${firstChar}".`,
          options: options.map((ch) => ({
            id: ch,
            label: ch,
            speakText: ch,
            speakLang: 'vi-VN',
          })),
          correctOptionId: firstChar,
        });
      } else if (modeChoice === 'syllable') {
        const item = syllableBank[(i + Math.floor(Math.random() * 4)) % syllableBank.length];
        const extraCount = difficulty === 'easy' ? 1 : 2;
        const tiles = shuffle([...item.parts, ...item.extraTiles.slice(0, extraCount)]);
        questions.push({
          id: `v57_syl_${i}_${item.word}`,
          subject: 'vietnamese',
          topicTag: 'Ghép vần',
          mode: 'drag-or-tap-build',
          prompt: `Ghép âm và vần để tạo thành từ "${item.word}" (${item.meaning})!`,
          speakPrompt: `Bé hãy ghép vần thành tiếng ${item.word}`,
          speakLang: 'vi-VN',
          illustration: item.illustration,
          targetSlots: item.parts,
          tilePool: tiles,
          joinWithSpace: false,
          hint: `Đứng đầu là "${item.parts[0]}", ghép thêm "${item.parts[1]}".`,
          explanation: `${item.parts[0]} ghép với ${item.parts[1]} đọc là "${item.word}"!`,
        });
      } else if (modeChoice === 'vocab-match') {
        const subset = shuffle(syllableBank).slice(0, difficulty === 'easy' ? 3 : 4);
        questions.push({
          id: `v57_match_${i}`,
          subject: 'vietnamese',
          topicTag: 'Đọc từ',
          mode: 'match-pairs',
          prompt: 'Nối từ Tiếng Việt với hình ảnh tương ứng nhé!',
          speakPrompt: 'Bé hãy nối từ với hình ảnh đúng nhé!',
          speakLang: 'vi-VN',
          hint: 'Chạm vào chữ để nghe đọc rồi chọn hình nhé!',
          explanation: 'Xuất sắc! Bé đọc từ rất chuẩn.',
          pairs: subset.map((s) => ({
            id: s.word,
            left: s.meaning,
            leftSpeak: s.meaning,
            leftLang: 'vi-VN',
            right: '',
            rightIllustration: s.illustration,
          })),
        });
      } else if (modeChoice === 'memory-vi') {
        const subset = shuffle(syllableBank).slice(0, difficulty === 'hard' ? 4 : 3);
        questions.push({
          id: `v57_mem_${i}`,
          subject: 'vietnamese',
          topicTag: 'Lật thẻ từ vựng',
          mode: 'memory-flip',
          prompt: 'Lật thẻ ghép đúng từ Tiếng Việt với hình ảnh!',
          speakPrompt: 'Bé hãy lật thẻ tìm từ và hình ảnh khớp nhau!',
          speakLang: 'vi-VN',
          hint: 'Đọc nhẩm từ vừa lật rồi tìm bức tranh tương ứng nhé!',
          explanation: 'Bé ghi nhớ mặt chữ cực kỳ tốt!',
          pairs: subset.map((s) => ({
            id: s.word,
            left: s.meaning,
            leftSpeak: s.meaning,
            leftLang: 'vi-VN',
            right: '',
            rightIllustration: s.illustration,
          })),
        });
      } else if (modeChoice === 'odd-one-vi67') {
        const oddScenarios = [
          {
            prompt: 'Tìm từ KHÔNG BẮT ĐẦU bằng chữ C:',
            items: ['Con Cá', 'Quả Cam', 'Cây Xanh', 'Con Mèo'],
            odd: 'Con Mèo',
            hint: 'Cá, Cam, Cây đều bắt đầu bằng chữ C, từ nào bắt đầu bằng chữ M?',
            explanation: '"Con Mèo" bắt đầu bằng chữ M, còn Cá, Cam, Cây bắt đầu bằng chữ C.',
          },
          {
            prompt: 'Tìm từ KHÔNG PHẢI đồ dùng học tập:',
            items: ['Quyển sách', 'Cây bút', 'Cặp sách', 'Quả táo'],
            odd: 'Quả táo',
            hint: 'Sách, bút, cặp đều mang tới lớp học; thứ nào dùng để ăn nhỉ?',
            explanation: 'Quả táo là trái cây, không phải đồ dùng học tập.',
          },
        ];
        const sc = oddScenarios[i % oddScenarios.length];
        questions.push({
          id: `v67_odd_${i}`,
          subject: 'vietnamese',
          topicTag: 'Phân loại từ',
          mode: 'odd-one-out',
          prompt: sc.prompt,
          speakPrompt: sc.prompt,
          speakLang: 'vi-VN',
          hint: sc.hint,
          explanation: sc.explanation,
          options: shuffle(sc.items).map((x) => ({
            id: x,
            label: x,
            speakText: x,
            speakLang: 'vi-VN',
          })),
          correctOptionId: sc.odd,
        });
      } else if (modeChoice === 'true-false-vi67') {
        const item = syllableBank[i % syllableBank.length];
        const isTrue = i % 2 === 0;
        const wrongItem = syllableBank[(i + 3) % syllableBank.length];
        const shownText = isTrue ? item.meaning : wrongItem.meaning;
        questions.push({
          id: `v67_tf_${i}`,
          subject: 'vietnamese',
          topicTag: 'Đúng hay Sai',
          mode: 'true-false',
          prompt: 'Từ ghép với hình minh họa dưới đây Đúng hay Sai?',
          speakPrompt: `Hình này là ${shownText}. Đúng hay Sai?`,
          speakLang: 'vi-VN',
          illustration: item.illustration,
          statementCard: shownText,
          hint: 'Bé đọc kỹ chữ và nhìn tranh minh họa nhé!',
          explanation: `Tranh vẽ "${item.meaning}", nên đáp án là ${isTrue ? 'Đúng' : 'Sai'}.`,
          options: [
            { id: 'true', label: 'ĐÚNG' },
            { id: 'false', label: 'SAI' },
          ],
          correctOptionId: isTrue ? 'true' : 'false',
        });
      } else {
        const target = syllableBank[i % syllableBank.length];
        const distractors = shuffle(syllableBank.filter((x) => x.word !== target.word)).slice(0, 3);
        const options = shuffle([target, ...distractors]);
        questions.push({
          id: `v67_mc_${i}_${target.word}`,
          subject: 'vietnamese',
          topicTag: 'Đọc từ',
          mode: 'multiple-choice',
          prompt: 'Hình ảnh bên dưới tương ứng với từ nào?',
          speakPrompt: 'Đây là hình gì vậy bé?',
          speakLang: 'vi-VN',
          illustration: target.illustration,
          hint: `Từ này bắt đầu bằng chữ "${target.parts[0]}".`,
          explanation: `Đúng rồi! Đây là "${target.meaning}".`,
          options: options.map((o) => ({
            id: o.word,
            label: o.meaning,
            speakText: o.meaning,
            speakLang: 'vi-VN',
          })),
          correctOptionId: target.word,
        });
      }
    }
    return questions;
  }

  // Age 8-10: Spelling (expanded), Reading (expanded), Sentence Ordering, Antonyms Memory, Odd-one-out
  const spellingBank: {
    prompt: string;
    correct: string;
    choices: string[];
    explanation: string;
  }[] = [
    {
      prompt: 'Chọn âm đầu đúng điền vào chỗ trống: "Quyển ___ách hay"',
      correct: 's',
      choices: ['s', 'x'],
      explanation: 'Từ đúng là "quyển sách" (viết bằng âm s).',
    },
    {
      prompt: 'Chọn chữ đúng chính tả: "Ánh ___ắng ban mai"',
      correct: 'n',
      choices: ['n', 'l'],
      explanation: 'Từ đúng là "ánh nắng" (viết bằng âm n).',
    },
    {
      prompt: 'Chọn chữ đúng chính tả: "Bầu ___ời trong xanh"',
      correct: 'tr',
      choices: ['tr', 'ch'],
      explanation: 'Từ đúng là "bầu trời" (viết bằng âm tr).',
    },
    {
      prompt: 'Chọn từ viết ĐÚNG chính tả:',
      correct: 'chia sẻ',
      choices: ['chia sẻ', 'chia sẽ', 'chưa sẻ'],
      explanation: 'Từ đúng chính tả là "chia sẻ" (dấu hỏi ở tiếng "sẻ").',
    },
    {
      prompt: 'Chọn từ viết ĐÚNG chính tả:',
      correct: 'dòng sông',
      choices: ['dòng sông', 'giòng sông', 'dòng xông'],
      explanation: 'Từ đúng chính tả là "dòng sông".',
    },
    {
      prompt: 'Điền âm đúng vào chỗ trống: "Con ___im hót líu lo"',
      correct: 'ch',
      choices: ['ch', 'tr'],
      explanation: 'Từ đúng là "con chim".',
    },
    {
      prompt: 'Chọn từ viết ĐÚNG chính tả:',
      correct: 'rực rỡ',
      choices: ['rực rỡ', 'dực dỡ', 'giực giỡ'],
      explanation: 'Từ đúng là "rực rỡ".',
    },
    {
      prompt: 'Chọn từ viết ĐÚNG chính tả:',
      correct: 'ngay ngắn',
      choices: ['ngay ngắn', 'ngai ngắn', 'ngay ngắng'],
      explanation: 'Từ đúng là "ngay ngắn".',
    },
    {
      prompt: 'Điền âm đúng: "Mùa ___uân trăm hoa đua nở"',
      correct: 'x',
      choices: ['x', 's'],
      explanation: 'Từ đúng là "mùa xuân".',
    },
    {
      prompt: 'Chọn từ viết ĐÚNG chính tả:',
      correct: 'lấp lánh',
      choices: ['lấp lánh', 'nấp nánh', 'lấp nánh'],
      explanation: 'Từ đúng là "lấp lánh" (cả hai tiếng đều dùng âm l).',
    },
  ];

  const readingBank: {
    passage: string;
    question: string;
    correct: string;
    choices: string[];
    explanation: string;
  }[] = [
    {
      passage:
        'Buổi sáng chủ nhật, Nam cùng bố ra vườn tưới cây. Những bông hoa hồng nở rực rỡ dưới ánh nắng ấm áp. Chú chim nhỏ đậu trên cành cây hót líu lo.',
      question: 'Buổi sáng chủ nhật, Nam cùng bố làm gì?',
      correct: 'Ra vườn tưới cây',
      choices: ['Ra vườn tưới cây', 'Đi bơi ở biển', 'Ngủ nướng đến trưa', 'Đi siêu thị'],
      explanation: 'Trong đoạn văn có câu: "Nam cùng bố ra vườn tưới cây."',
    },
    {
      passage:
        'Bé Mi rất thích đọc sách vào mỗi tối trước khi đi ngủ. Quyển sách yêu thích của Mi kể về chú gấu bông dũng cảm giúp đỡ các bạn nhỏ trong khu rừng xanh.',
      question: 'Nhân vật chính trong quyển sách của Mi là ai?',
      correct: 'Chú gấu bông dũng cảm',
      choices: ['Chú gấu bông dũng cảm', 'Một chú mèo lười', 'Cô tiên hoa hồng', 'Chú cá vàng'],
      explanation: 'Quyển sách kể về "chú gấu bông dũng cảm".',
    },
    {
      passage:
        'Mùa thu đến, bầu trời cao và trong xanh. Gió thổi nhè nhẹ làm những chiếc lá vàng bay lượn trên sân trường. Các bạn học sinh nô nức chuẩn bị cho ngày khai giảng.',
      question: 'Các bạn học sinh trong đoạn văn đang chuẩn bị cho ngày gì?',
      correct: 'Ngày khai giảng',
      choices: ['Ngày khai giảng', 'Ngày Tết trung thu', 'Kỳ nghỉ hè', 'Buổi dã ngoại'],
      explanation: 'Đoạn văn viết: "Các bạn học sinh nô nức chuẩn bị cho ngày khai giảng."',
    },
    {
      passage:
        'Chú ếch xanh sống ở bên bờ ao làng. Mỗi khi trời đổ mưa rào, chú lại nhảy lên lá sen to và cất tiếng kêu ộp ộp rất vui tai.',
      question: 'Chú ếch xanh thường nhảy lên đâu khi trời mưa?',
      correct: 'Lá sen to',
      choices: ['Lá sen to', 'Mái nhà ngói', 'Cành cây cao', 'Chiếc cầu gỗ'],
      explanation: 'Chú nhảy lên "lá sen to" và cất tiếng kêu ộp ộp.',
    },
  ];

  const sentenceBank: { words: string[]; meaning: string }[] = [
    { words: ['Bé', 'rất', 'thích', 'đọc', 'sách.'], meaning: 'Bé rất thích đọc sách.' },
    { words: ['Mặt trời', 'tỏa', 'nắng', 'ấm áp.'], meaning: 'Mặt trời tỏa nắng ấm áp.' },
    { words: ['Chim', 'hót', 'líu lo', 'trên', 'cành.'], meaning: 'Chim hót líu lo trên cành.' },
    { words: ['Chúng em', 'chăm chỉ', 'học', 'bài.'], meaning: 'Chúng em chăm chỉ học bài.' },
    { words: ['Những', 'bông hoa', 'nở', 'rực rỡ.'], meaning: 'Những bông hoa nở rực rỡ.' },
    { words: ['Gió', 'thu', 'thổi', 'nhè nhẹ.'], meaning: 'Gió thu thổi nhè nhẹ.' },
    { words: ['Cả nhà', 'quây quần', 'bên', 'mâm cơm.'], meaning: 'Cả nhà quây quần bên mâm cơm.' },
  ];

  const antonymPairs = [
    { id: 'hot', left: 'Nóng', right: 'Lạnh' },
    { id: 'tall', left: 'Cao', right: 'Thấp' },
    { id: 'fast', left: 'Nhanh', right: 'Chậm' },
    { id: 'happy', left: 'Vui vẻ', right: 'Buồn bã' },
    { id: 'day', left: 'Ngày', right: 'Đêm' },
    { id: 'big', left: 'To lớn', right: 'Nhỏ bé' },
  ];

  const modePool =
    topic === 'spelling'
      ? ['spelling', 'true-false-spell']
      : topic === 'sentence'
        ? ['sentence', 'reading']
        : topic === 'games'
          ? ['memory-antonym', 'odd-one-wordclass', 'true-false-spell']
          : ['spelling', 'sentence', 'reading', 'memory-antonym', 'odd-one-wordclass', 'true-false-spell'];

  for (let i = 0; i < count; i++) {
    const mode = modePool[i % modePool.length];

    if (mode === 'spelling') {
      const item = spellingBank[i % spellingBank.length];
      questions.push({
        id: `v810_spell_${i}`,
        subject: 'vietnamese',
        topicTag: 'Chính tả',
        mode: 'multiple-choice',
        prompt: item.prompt,
        speakPrompt: item.prompt,
        speakLang: 'vi-VN',
        hint: 'Bé đọc nhẩm thật chậm để phân biệt thanh điệu và âm đầu nhé!',
        explanation: item.explanation,
        options: shuffle(item.choices).map((c) => ({ id: c, label: c })),
        correctOptionId: item.correct,
      });
    } else if (mode === 'sentence') {
      const item = sentenceBank[i % sentenceBank.length];
      questions.push({
        id: `v810_sent_${i}`,
        subject: 'vietnamese',
        topicTag: 'Sắp xếp câu',
        mode: 'order-words',
        prompt: 'Kéo hoặc chạm xếp các thẻ từ thành câu hoàn chỉnh:',
        speakPrompt: 'Bé hãy xếp các từ thành câu đúng nghĩa nhé!',
        speakLang: 'vi-VN',
        targetSlots: item.words,
        tilePool: shuffle(item.words),
        joinWithSpace: true,
        hint: `Từ bắt đầu câu thường viết hoa chữ cái đầu (${item.words[0]}).`,
        explanation: `Câu hoàn chỉnh là: "${item.meaning}"`,
      });
    } else if (mode === 'memory-antonym') {
      const chosen = shuffle(antonymPairs).slice(0, difficulty === 'easy' ? 3 : 4);
      questions.push({
        id: `v810_mem_${i}`,
        subject: 'vietnamese',
        topicTag: 'Từ trái nghĩa',
        mode: 'memory-flip',
        prompt: 'Lật thẻ tìm các cặp từ TRÁI NGHĨA nhau nhé!',
        speakPrompt: 'Bé hãy lật thẻ tìm các cặp từ trái nghĩa!',
        speakLang: 'vi-VN',
        hint: 'Ví dụ: Nóng trái nghĩa với Lạnh, Cao trái nghĩa với Thấp.',
        explanation: 'Tuyệt vời! Bé hiểu nghĩa từ rất sâu sắc.',
        pairs: chosen.map((p) => ({
          id: p.id,
          left: p.left,
          leftSpeak: p.left,
          leftLang: 'vi-VN',
          right: p.right,
          rightSpeak: p.right,
          rightLang: 'vi-VN',
        })),
      });
    } else if (mode === 'odd-one-wordclass') {
      const bank = [
        {
          prompt: 'Tìm từ KHÔNG PHẢI từ chỉ hoạt động (động từ):',
          items: ['Chạy nhảy', 'Đọc sách', 'Hát ca', 'Bàn học'],
          odd: 'Bàn học',
          hint: '3 từ chỉ việc làm của con người, 1 từ chỉ đồ vật.',
          explanation: '"Bàn học" là danh từ chỉ đồ vật, còn lại là động từ.',
        },
        {
          prompt: 'Tìm từ KHÔNG PHẢI từ chỉ tính chất (tính từ):',
          items: ['Xinh đẹp', 'Thông minh', 'Chăm chỉ', 'Cây phượng'],
          odd: 'Cây phượng',
          hint: 'Xinh đẹp, thông minh, chăm chỉ dùng để miêu tả đặc điểm.',
          explanation: '"Cây phượng" là danh từ chỉ sự vật.',
        },
      ];
      const sc = bank[i % bank.length];
      questions.push({
        id: `v810_odd_${i}`,
        subject: 'vietnamese',
        topicTag: 'Loại từ Tiếng Việt',
        mode: 'odd-one-out',
        prompt: sc.prompt,
        speakPrompt: sc.prompt,
        speakLang: 'vi-VN',
        hint: sc.hint,
        explanation: sc.explanation,
        options: shuffle(sc.items).map((x) => ({ id: x, label: x })),
        correctOptionId: sc.odd,
      });
    } else if (mode === 'true-false-spell') {
      const checks = [
        { text: 'xinh xắn', ok: true, note: '"xinh xắn" viết đúng chính tả với âm x.' },
        { text: 'chia sẽ', ok: false, note: 'Từ đúng phải là "chia sẻ" (dấu hỏi).' },
        { text: 'trung thực', ok: true, note: '"trung thực" viết đúng chính tả.' },
        { text: 'nắng nôi', ok: true, note: '"nắng nôi" viết đúng chính tả.' },
        { text: 'chong sáng', ok: false, note: 'Từ đúng phải là "trong sáng" (âm tr).' },
      ];
      const c = checks[i % checks.length];
      questions.push({
        id: `v810_tf_${i}`,
        subject: 'vietnamese',
        topicTag: 'Kiểm tra chính tả',
        mode: 'true-false',
        prompt: 'Từ dưới đây viết ĐÚNG chính tả hay SAI?',
        speakPrompt: `Từ ${c.text} viết đúng hay sai?`,
        speakLang: 'vi-VN',
        statementCard: c.text,
        hint: 'Chú ý âm đầu (tr/ch, s/x) và dấu thanh hỏi/ngã nhé!',
        explanation: c.note,
        options: [
          { id: 'true', label: 'ĐÚNG' },
          { id: 'false', label: 'SAI' },
        ],
        correctOptionId: c.ok ? 'true' : 'false',
      });
    } else {
      const item = readingBank[i % readingBank.length];
      questions.push({
        id: `v810_read_${i}`,
        subject: 'vietnamese',
        topicTag: 'Đọc hiểu',
        mode: 'multiple-choice',
        readingPassage: item.passage,
        prompt: item.question,
        speakPrompt: `${item.passage} Câu hỏi: ${item.question}`,
        speakLang: 'vi-VN',
        hint: 'Bé đọc lại câu đầu tiên hoặc câu giữa của đoạn văn nhé!',
        explanation: item.explanation,
        options: shuffle(item.choices).map((c) => ({ id: c, label: c })),
        correctOptionId: item.correct,
      });
    }
  }

  return questions;
}

// ============================================================================
// TIẾNG ANH (ENGLISH)
// ============================================================================
function generateEnglishQuestions(
  ageGroup: AgeGroup,
  difficulty: DifficultyLevel,
  topic: string
): Question[] {
  const questions: Question[] = [];
  const count = AGE_GROUP_INFO[ageGroup].questionCount;

  const vocabBank: {
    en: string;
    vi: string;
    category: 'animal' | 'fruit' | 'object';
    letters: string[];
    illustration: IllustrationKey;
  }[] = [
    { en: 'CAT', vi: 'Con mèo', category: 'animal', letters: ['C', 'A', 'T'], illustration: 'cat' },
    { en: 'DOG', vi: 'Con chó', category: 'animal', letters: ['D', 'O', 'G'], illustration: 'dog' },
    { en: 'DUCK', vi: 'Con vịt', category: 'animal', letters: ['D', 'U', 'C', 'K'], illustration: 'duck' },
    { en: 'FISH', vi: 'Con cá', category: 'animal', letters: ['F', 'I', 'S', 'H'], illustration: 'fish' },
    { en: 'BIRD', vi: 'Con chim', category: 'animal', letters: ['B', 'I', 'R', 'D'], illustration: 'bird' },
    { en: 'LION', vi: 'Sư tử', category: 'animal', letters: ['L', 'I', 'O', 'N'], illustration: 'lion' },
    { en: 'FROG', vi: 'Con ếch', category: 'animal', letters: ['F', 'R', 'O', 'G'], illustration: 'frog' },
    { en: 'APPLE', vi: 'Quả táo', category: 'fruit', letters: ['A', 'P', 'P', 'L', 'E'], illustration: 'apple' },
    { en: 'GRAPE', vi: 'Chùm nho', category: 'fruit', letters: ['G', 'R', 'A', 'P', 'E'], illustration: 'grape' },
    { en: 'SUN', vi: 'Mặt trời', category: 'object', letters: ['S', 'U', 'N'], illustration: 'sun' },
    { en: 'STAR', vi: 'Ngôi sao', category: 'object', letters: ['S', 'T', 'A', 'R'], illustration: 'star' },
    { en: 'MOON', vi: 'Mặt trăng', category: 'object', letters: ['M', 'O', 'O', 'N'], illustration: 'moon' },
    { en: 'BOOK', vi: 'Quyển sách', category: 'object', letters: ['B', 'O', 'O', 'K'], illustration: 'book' },
    { en: 'TREE', vi: 'Cây xanh', category: 'object', letters: ['T', 'R', 'E', 'E'], illustration: 'tree' },
    { en: 'CAKE', vi: 'Bánh kem', category: 'object', letters: ['C', 'A', 'K', 'E'], illustration: 'cake' },
    { en: 'BALL', vi: 'Quả bóng', category: 'object', letters: ['B', 'A', 'L', 'L'], illustration: 'ball' },
    { en: 'BUS', vi: 'Xe buýt', category: 'object', letters: ['B', 'U', 'S'], illustration: 'bus' },
    { en: 'HOUSE', vi: 'Ngôi nhà', category: 'object', letters: ['H', 'O', 'U', 'S', 'E'], illustration: 'house' },
  ];

  if (ageGroup === '4-5') {
    const simpleBank = vocabBank.slice(0, 12);
    const modePool =
      topic === 'words'
        ? ['pick', 'true-false-en']
        : topic === 'matching'
          ? ['match']
          : topic === 'games'
            ? ['memory-en', 'odd-one-en', 'true-false-en']
            : ['pick', 'match', 'memory-en', 'odd-one-en', 'true-false-en'];

    for (let i = 0; i < count; i++) {
      const mode = modePool[i % modePool.length];
      if (mode === 'match') {
        const subset = shuffle(simpleBank).slice(0, difficulty === 'easy' ? 3 : 4);
        questions.push({
          id: `e45_match_${i}`,
          subject: 'english',
          topicTag: 'Match Words',
          mode: 'match-pairs',
          prompt: 'Chạm ghép từ Tiếng Anh với hình ảnh tương ứng nhé!',
          speakPrompt: 'Match the English words with the pictures!',
          speakLang: 'en-US',
          hint: 'Chạm vào chữ Tiếng Anh để nghe phát âm nhé!',
          explanation: 'Awesome! Bé ghép chuẩn quá!',
          pairs: subset.map((v) => ({
            id: v.en,
            left: v.en,
            leftSpeak: v.en.toLowerCase(),
            leftLang: 'en-US',
            right: '',
            rightIllustration: v.illustration,
          })),
        });
      } else if (mode === 'memory-en') {
        const subset = shuffle(simpleBank).slice(0, difficulty === 'hard' ? 4 : 3);
        questions.push({
          id: `e45_mem_${i}`,
          subject: 'english',
          topicTag: 'Lật thẻ Tiếng Anh',
          mode: 'memory-flip',
          prompt: 'Lật thẻ tìm cặp từ Tiếng Anh và hình minh họa khớp nhau!',
          speakPrompt: 'Flip the cards and find the matching pairs!',
          speakLang: 'en-US',
          hint: 'Nghe phát âm mỗi lần lật thẻ chữ để nhớ nhanh hơn nhé!',
          explanation: 'Superstar! Bé nhớ từ Tiếng Anh rất giỏi!',
          pairs: subset.map((v) => ({
            id: v.en,
            left: v.en,
            leftSpeak: v.en.toLowerCase(),
            leftLang: 'en-US',
            right: '',
            rightIllustration: v.illustration,
          })),
        });
      } else if (mode === 'odd-one-en') {
        const animals = shuffle(vocabBank.filter((v) => v.category === 'animal')).slice(0, 3);
        const fruit = shuffle(vocabBank.filter((v) => v.category === 'fruit'))[0];
        const items = shuffle([...animals, fruit]);
        questions.push({
          id: `e45_odd_${i}`,
          subject: 'english',
          topicTag: 'Odd One Out',
          mode: 'odd-one-out',
          prompt: 'Tìm hình KHÔNG PHẢI là con vật (Animal)!',
          speakPrompt: 'Which one is not an animal?',
          speakLang: 'en-US',
          hint: 'Có 3 bạn động vật dễ thương và 1 loại trái cây ngọt ngào!',
          explanation: `${fruit.en} (${fruit.vi}) là trái cây, còn lại là động vật.`,
          options: items.map((v) => ({
            id: v.en,
            label: v.en,
            subLabel: v.vi,
            illustration: v.illustration,
            speakText: v.en.toLowerCase(),
            speakLang: 'en-US',
          })),
          correctOptionId: fruit.en,
        });
      } else if (mode === 'true-false-en') {
        const target = simpleBank[i % simpleBank.length];
        const isTrue = i % 2 === 0;
        const shown = isTrue ? target : simpleBank[(i + 2) % simpleBank.length];
        questions.push({
          id: `e45_tf_${i}`,
          subject: 'english',
          topicTag: 'True or False',
          mode: 'true-false',
          prompt: `Hình này là "${shown.en}". Đúng (True) hay Sai (False)?`,
          speakPrompt: `Is this a ${shown.en.toLowerCase()}?`,
          speakLang: 'en-US',
          illustration: target.illustration,
          statementCard: shown.en,
          hint: `"${target.en}" có nghĩa là ${target.vi}.`,
          explanation: `Hình là ${target.en} (${target.vi}), nên đáp án là ${isTrue ? 'Đúng' : 'Sai'}.`,
          options: [
            { id: 'true', label: 'ĐÚNG (True)' },
            { id: 'false', label: 'SAI (False)' },
          ],
          correctOptionId: isTrue ? 'true' : 'false',
        });
      } else {
        const target = simpleBank[i % simpleBank.length];
        const distractors = shuffle(simpleBank.filter((v) => v.en !== target.en)).slice(0, 3);
        const options = shuffle([target, ...distractors]);
        questions.push({
          id: `e45_pick_${i}_${target.en}`,
          subject: 'english',
          topicTag: 'Vocabulary',
          mode: 'multiple-choice',
          prompt: `Listen & choose: "${target.en}" (${target.vi}) là hình nào?`,
          speakPrompt: target.en.toLowerCase(),
          speakLang: 'en-US',
          hint: `Từ "${target.en}" có nghĩa là "${target.vi}" đấy bé!`,
          explanation: `Great job! "${target.en}" nghĩa là ${target.vi}.`,
          options: options.map((v) => ({
            id: v.en,
            label: v.en,
            subLabel: v.vi,
            illustration: v.illustration,
            speakText: v.en.toLowerCase(),
            speakLang: 'en-US',
          })),
          correctOptionId: target.en,
        });
      }
    }
    return questions;
  }

  if (ageGroup === '5-7') {
    const shortWords = vocabBank.filter((v) => v.letters.length <= 4);
    const modePool =
      topic === 'spelling'
        ? ['spell']
        : topic === 'vocab'
          ? ['mc', 'match']
          : topic === 'games'
            ? ['memory-en67', 'odd-one-en67', 'true-false-en67']
            : ['spell', 'mc', 'memory-en67', 'odd-one-en67', 'match', 'true-false-en67'];

    for (let i = 0; i < count; i++) {
      const mode = modePool[i % modePool.length];

      if (mode === 'spell') {
        const poolSource = difficulty === 'hard' ? vocabBank : shortWords;
        const item = poolSource[(i + Math.floor(Math.random() * 3)) % poolSource.length];
        const extra = difficulty === 'easy' ? [] : ['X'];
        questions.push({
          id: `e57_spell_${i}_${item.en}`,
          subject: 'english',
          topicTag: 'Spelling',
          mode: 'drag-or-tap-build',
          prompt: `Xếp các chữ cái thành từ "${item.vi}" trong Tiếng Anh:`,
          speakPrompt: item.en.toLowerCase(),
          speakLang: 'en-US',
          illustration: item.illustration,
          targetSlots: item.letters,
          tilePool: shuffle([...item.letters, ...extra]),
          joinWithSpace: false,
          hint: `Từ này bắt đầu bằng chữ "${item.letters[0]}" và có ${item.letters.length} chữ cái.`,
          explanation: `Chính xác! "${item.en}" nghĩa là ${item.vi}.`,
        });
      } else if (mode === 'match') {
        const subset = shuffle(shortWords).slice(0, difficulty === 'easy' ? 3 : 4);
        questions.push({
          id: `e57_match_${i}`,
          subject: 'english',
          topicTag: 'Match Pairs',
          mode: 'match-pairs',
          prompt: 'Ghép từ Tiếng Anh với nghĩa Tiếng Việt và hình ảnh đúng!',
          speakPrompt: 'Match the English words!',
          speakLang: 'en-US',
          hint: 'Chạm vào từ Tiếng Anh để nghe lại cách đọc nhé!',
          explanation: 'Wonderful! Bé nhớ từ vựng rất tốt.',
          pairs: subset.map((v) => ({
            id: v.en,
            left: v.en,
            leftSpeak: v.en.toLowerCase(),
            leftLang: 'en-US',
            right: v.vi,
            rightIllustration: v.illustration,
          })),
        });
      } else if (mode === 'memory-en67') {
        const subset = shuffle(shortWords).slice(0, difficulty === 'hard' ? 4 : 3);
        questions.push({
          id: `e57_mem_${i}`,
          subject: 'english',
          topicTag: 'Memory Flip',
          mode: 'memory-flip',
          prompt: 'Lật thẻ ghép từ Tiếng Anh với hình ảnh tương ứng!',
          speakPrompt: 'Find the matching English words and pictures!',
          speakLang: 'en-US',
          hint: 'Chạm thẻ để lật và nghe phát âm chuẩn Tiếng Anh nhé!',
          explanation: 'Excellent! Trí nhớ và vốn từ của bé thật tuyệt.',
          pairs: subset.map((v) => ({
            id: v.en,
            left: v.en,
            leftSpeak: v.en.toLowerCase(),
            leftLang: 'en-US',
            right: v.vi,
            rightIllustration: v.illustration,
            rightSpeak: v.vi,
            rightLang: 'vi-VN',
          })),
        });
      } else if (mode === 'odd-one-en67') {
        const scenarios = [
          {
            prompt: 'Tìm từ KHÔNG CÙNG NHÓM (không phải màu sắc):',
            items: ['RED', 'BLUE', 'YELLOW', 'CAT'],
            odd: 'CAT',
            hint: 'Red, Blue, Yellow là tên các màu sắc, còn từ nào là con vật?',
            explanation: 'CAT là con mèo, không phải màu sắc.',
          },
          {
            prompt: 'Tìm từ KHÔNG CÙNG NHÓM (không phải con vật):',
            items: ['LION', 'FROG', 'DUCK', 'BOOK'],
            odd: 'BOOK',
            hint: 'Lion, Frog, Duck đều là động vật, còn vật nào dùng để đọc?',
            explanation: 'BOOK là quyển sách, không phải động vật.',
          },
        ];
        const sc = scenarios[i % scenarios.length];
        questions.push({
          id: `e67_odd_${i}`,
          subject: 'english',
          topicTag: 'Odd One Out',
          mode: 'odd-one-out',
          prompt: sc.prompt,
          speakPrompt: sc.prompt,
          speakLang: 'vi-VN',
          hint: sc.hint,
          explanation: sc.explanation,
          options: shuffle(sc.items).map((w) => ({
            id: w,
            label: w,
            speakText: w.toLowerCase(),
            speakLang: 'en-US',
          })),
          correctOptionId: sc.odd,
        });
      } else if (mode === 'true-false-en67') {
        const target = vocabBank[i % vocabBank.length];
        const isTrue = i % 2 === 0;
        const wrong = vocabBank[(i + 4) % vocabBank.length];
        const shownMeaning = isTrue ? target.vi : wrong.vi;
        questions.push({
          id: `e67_tf_${i}`,
          subject: 'english',
          topicTag: 'True or False',
          mode: 'true-false',
          prompt: `"${target.en}" có nghĩa là "${shownMeaning}". Đúng hay Sai?`,
          speakPrompt: `${target.en.toLowerCase()} means ${shownMeaning}`,
          speakLang: 'en-US',
          illustration: target.illustration,
          statementCard: `${target.en} = ${shownMeaning}`,
          hint: 'Bé nhìn hình minh họa và nhớ lại nghĩa của từ nhé!',
          explanation: `"${target.en}" nghĩa là "${target.vi}", nên câu trên là ${isTrue ? 'Đúng' : 'Sai'}.`,
          options: [
            { id: 'true', label: 'ĐÚNG (True)' },
            { id: 'false', label: 'SAI (False)' },
          ],
          correctOptionId: isTrue ? 'true' : 'false',
        });
      } else {
        const target = vocabBank[i % vocabBank.length];
        const distractors = shuffle(vocabBank.filter((v) => v.en !== target.en)).slice(0, 3);
        const options = shuffle([target, ...distractors]);
        questions.push({
          id: `e67_mc_${i}_${target.en}`,
          subject: 'english',
          topicTag: 'Vocabulary',
          mode: 'multiple-choice',
          prompt: `Từ Tiếng Anh của "${target.vi}" là gì?`,
          speakPrompt: target.en.toLowerCase(),
          speakLang: 'en-US',
          illustration: target.illustration,
          hint: 'Chạm biểu tượng loa để nghe phát âm gợi ý nhé!',
          explanation: `"${target.vi}" trong Tiếng Anh là "${target.en}".`,
          options: options.map((v) => ({
            id: v.en,
            label: v.en,
            speakText: v.en.toLowerCase(),
            speakLang: 'en-US',
          })),
          correctOptionId: target.en,
        });
      }
    }
    return questions;
  }

  // Age 8-10: Grammar, Conversation, Sentence Order, Q&A Memory Flip, Odd-one-out, True-False
  const grammarBank: {
    prompt: string;
    speak: string;
    correct: string;
    choices: string[];
    explanation: string;
  }[] = [
    {
      prompt: 'Hoàn thành câu chào hỏi: "How ___ you today?"',
      speak: 'How are you today?',
      correct: 'are',
      choices: ['are', 'is', 'am', 'do'],
      explanation: 'Đi với chủ ngữ "you" ta luôn dùng động từ to-be "are".',
    },
    {
      prompt: 'Chọn đáp án đúng: "She ___ a red apple."',
      speak: 'She has a red apple.',
      correct: 'has',
      choices: ['has', 'have', 'are', 'am'],
      explanation: 'Với chủ ngữ ngôi thứ 3 số ít "She", ta dùng "has".',
    },
    {
      prompt: 'Trả lời câu hỏi: "What is your name?"',
      speak: 'What is your name?',
      correct: 'My name is Nam.',
      choices: ['My name is Nam.', 'I am eight years old.', 'I like apples.', 'It is blue.'],
      explanation: '"What is your name?" hỏi tên, nên trả lời "My name is ...".',
    },
    {
      prompt: 'Điền từ thích hợp: "I ___ swim very fast!"',
      speak: 'I can swim very fast!',
      correct: 'can',
      choices: ['can', 'am', 'is', 'has'],
      explanation: '"can" dùng để chỉ khả năng làm một việc gì đó (có thể bơi).',
    },
    {
      prompt: 'Chọn đáp án đúng: "How ___ are you? – I am nine."',
      speak: 'How old are you? I am nine.',
      correct: 'old',
      choices: ['old', 'many', 'color', 'name'],
      explanation: 'Cấu trúc hỏi tuổi là "How old are you?".',
    },
    {
      prompt: 'Điền giới từ đúng: "The book is ___ the desk." (trên mặt bàn)',
      speak: 'The book is on the desk.',
      correct: 'on',
      choices: ['on', 'in', 'under', 'at'],
      explanation: '"on" nghĩa là ở bên trên bề mặt (trên mặt bàn).',
    },
    {
      prompt: 'Chọn dạng số nhiều đúng: "Two ___" (hai quả táo)',
      speak: 'Two apples',
      correct: 'apples',
      choices: ['apples', 'apple', 'an apple', 'applees'],
      explanation: 'Từ 2 trở lên (số nhiều), danh từ "apple" thêm "s" thành "apples".',
    },
    {
      prompt: 'Trả lời câu hỏi: "What color is the sun?"',
      speak: 'What color is the sun?',
      correct: 'It is yellow.',
      choices: ['It is yellow.', 'I am ten.', 'Yes, I can.', 'My name is Sun.'],
      explanation: '"What color..." hỏi màu sắc, trả lời "It is yellow.".',
    },
  ];

  const sentenceBank: { words: string[]; full: string; vi: string }[] = [
    { words: ['My', 'name', 'is', 'Sunny.'], full: 'My name is Sunny.', vi: 'Tên tôi là Sunny.' },
    { words: ['I', 'like', 'red', 'apples.'], full: 'I like red apples.', vi: 'Tôi thích những quả táo đỏ.' },
    { words: ['How', 'old', 'are', 'you?'], full: 'How old are you?', vi: 'Bạn bao nhiêu tuổi?' },
    { words: ['The', 'cat', 'is', 'cute.'], full: 'The cat is cute.', vi: 'Chú mèo thật dễ thương.' },
    { words: ['Look', 'at', 'the', 'stars!'], full: 'Look at the stars!', vi: 'Hãy nhìn những ngôi sao kìa!' },
    { words: ['We', 'go', 'to', 'school.'], full: 'We go to school.', vi: 'Chúng tôi đi đến trường.' },
    { words: ['She', 'can', 'sing', 'well.'], full: 'She can sing well.', vi: 'Cô ấy hát rất hay.' },
  ];

  const qaPairs = [
    { id: 'name', left: 'What is your name?', right: 'My name is An.' },
    { id: 'age', left: 'How old are you?', right: 'I am nine years old.' },
    { id: 'greet', left: 'How are you?', right: 'I am very happy!' },
    { id: 'color', left: 'What color is it?', right: 'It is sky blue.' },
    { id: 'can', left: 'Can you swim?', right: 'Yes, I can!' },
  ];

  const modePool =
    topic === 'grammar'
      ? ['grammar', 'true-false-en810']
      : topic === 'sentence'
        ? ['sentence']
        : topic === 'games'
          ? ['memory-qa', 'odd-one-en810', 'true-false-en810']
          : ['grammar', 'sentence', 'memory-qa', 'odd-one-en810', 'true-false-en810'];

  for (let i = 0; i < count; i++) {
    const mode = modePool[i % modePool.length];

    if (mode === 'grammar') {
      const item = grammarBank[i % grammarBank.length];
      questions.push({
        id: `e810_gram_${i}`,
        subject: 'english',
        topicTag: 'Grammar & Speaking',
        mode: 'multiple-choice',
        prompt: item.prompt,
        speakPrompt: item.speak,
        speakLang: 'en-US',
        hint: 'Bé đọc to câu lên để nghe xem từ nào tự nhiên nhất nhé!',
        explanation: item.explanation,
        options: shuffle(item.choices).map((c) => ({
          id: c,
          label: c,
          speakText: c,
          speakLang: 'en-US',
        })),
        correctOptionId: item.correct,
      });
    } else if (mode === 'memory-qa') {
      const chosen = shuffle(qaPairs).slice(0, difficulty === 'easy' ? 3 : 4);
      questions.push({
        id: `e810_mem_${i}`,
        subject: 'english',
        topicTag: 'Conversation Flip',
        mode: 'memory-flip',
        prompt: 'Lật thẻ để ghép Câu hỏi Tiếng Anh với Câu trả lời đúng!',
        speakPrompt: 'Match each question with the right answer!',
        speakLang: 'en-US',
        hint: 'Đọc kỹ từ để hỏi như "What name", "How old", "What color"...',
        explanation: 'Awesome! Bé giao tiếp Tiếng Anh rất tự nhiên.',
        pairs: chosen.map((p) => ({
          id: p.id,
          left: p.left,
          leftSpeak: p.left,
          leftLang: 'en-US',
          right: p.right,
          rightSpeak: p.right,
          rightLang: 'en-US',
        })),
      });
    } else if (mode === 'odd-one-en810') {
      const bank = [
        {
          prompt: 'Tìm từ KHÁC NHÓM (không phải động từ chỉ hành động):',
          items: ['Run', 'Jump', 'Swim', 'Pencil'],
          odd: 'Pencil',
          hint: 'Run (chạy), Jump (nhảy), Swim (bơi) là hành động; từ nào là đồ vật?',
          explanation: 'Pencil (bút chì) là danh từ chỉ đồ vật.',
        },
        {
          prompt: 'Tìm từ KHÁC NHÓM (không phải ngày trong tuần):',
          items: ['Monday', 'Friday', 'Sunday', 'Morning'],
          odd: 'Morning',
          hint: 'Monday, Friday, Sunday là các thứ trong tuần!',
          explanation: 'Morning nghĩa là buổi sáng, không phải ngày trong tuần.',
        },
      ];
      const sc = bank[i % bank.length];
      questions.push({
        id: `e810_odd_${i}`,
        subject: 'english',
        topicTag: 'Odd One Out',
        mode: 'odd-one-out',
        prompt: sc.prompt,
        speakPrompt: sc.prompt,
        speakLang: 'vi-VN',
        hint: sc.hint,
        explanation: sc.explanation,
        options: shuffle(sc.items).map((w) => ({
          id: w,
          label: w,
          speakText: w.toLowerCase(),
          speakLang: 'en-US',
        })),
        correctOptionId: sc.odd,
      });
    } else if (mode === 'true-false-en810') {
      const checks = [
        { s: 'She has two books.', ok: true, note: '"She has..." là cấu trúc ngữ pháp chính xác.' },
        { s: 'I are ten years old.', ok: false, note: 'Với chủ ngữ "I" phải dùng "am" (I am ten years old).' },
        { s: 'They can play football.', ok: true, note: '"They can play football" là câu đúng.' },
        { s: 'He have a blue pen.', ok: false, note: 'Với chủ ngữ "He" phải dùng "has" (He has a blue pen).' },
      ];
      const c = checks[i % checks.length];
      questions.push({
        id: `e810_tf_${i}`,
        subject: 'english',
        topicTag: 'Grammar Check',
        mode: 'true-false',
        prompt: 'Câu Tiếng Anh dưới đây Đúng ngữ pháp hay Sai?',
        speakPrompt: c.s,
        speakLang: 'en-US',
        statementCard: c.s,
        hint: 'Kiểm tra kỹ động từ to-be (am/is/are) hoặc (have/has) đi với chủ ngữ nhé!',
        explanation: c.note,
        options: [
          { id: 'true', label: 'ĐÚNG (Correct)' },
          { id: 'false', label: 'SAI (Incorrect)' },
        ],
        correctOptionId: c.ok ? 'true' : 'false',
      });
    } else {
      const item = sentenceBank[i % sentenceBank.length];
      questions.push({
        id: `e810_sent_${i}`,
        subject: 'english',
        topicTag: 'Sentence Builder',
        mode: 'order-words',
        prompt: `Sắp xếp các từ thành câu Tiếng Anh ("${item.vi}"):`,
        speakPrompt: item.full,
        speakLang: 'en-US',
        targetSlots: item.words,
        tilePool: shuffle(item.words),
        joinWithSpace: true,
        hint: `Từ đầu câu viết hoa là "${item.words[0]}".`,
        explanation: `Câu đúng là: "${item.full}" (${item.vi})`,
      });
    }
  }

  return questions;
}

export function generateRoundQuestions(
  subject: SubjectId,
  ageGroup: AgeGroup,
  difficulty: DifficultyLevel,
  topic = 'all'
): Question[] {
  if (subject === 'math') return generateMathQuestions(ageGroup, difficulty, topic);
  if (subject === 'vietnamese') return generateVietnameseQuestions(ageGroup, difficulty, topic);
  return generateEnglishQuestions(ageGroup, difficulty, topic);
}
