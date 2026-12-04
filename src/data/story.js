// محتوى رواية "فن الولادة" — مصدر البيانات الوحيد للتطبيق
// كل عنصر في "blocks" هو فقرة أو سطر حوار أو مشهد بصري

export const meta = {
  title: 'فن الولادة',
  subtitle: 'رواية رقمية عن القانون الخفي الذي يحكم كل بداية',
  author: 'أيمن',
  hero: 'كل ولادة تبدأ بصفر يدرك أنه يستطيع أن يصبح واحدًا.',
  equation: { birth: 'الولادة', possibility: 'الإمكانية', fear: 'الخوف', motion: 'الحركة' },
}

export const chapters = [
  {
    id: 'ch1',
    number: 'الفصل الأول',
    title: 'نبض الصفر',
    epigraph: 'كيف تولد الأشياء؟',
    accent: 'zero',
    blocks: [
      {
        type: 'scene',
        variant: 'code',
        text: 'في ليلة هادئة من ليالي المنصورة، جلس أيمن أمام شاشة حاسوبه يتأمل خطوطًا من الأكواد تتراص فوق بعضها كأنها مدينة من الضوء.',
      },
      {
        type: 'narration',
        text: 'لم يكن يبحث عن برنامج جديد، ولا عن لعبة جديدة، بل كان يبحث عن معنى لسؤال قديم:',
      },
      { type: 'quote', text: 'كيف تولد الأشياء؟', variant: 'question' },
      {
        type: 'narration',
        text: 'كان قد رأى الولادة في الطبيعة، وفي الأفكار، وفي المشروعات، وحتى في المعادلات. لكن شيئًا ما كان يخبره أن هناك قانونًا خفيًا يجمع كل أنواع الولادة في الكون.',
      },
      { type: 'divider' },
      { type: 'narration', text: 'على شاشة الحاسوب ظهرت ثلاث صور.' },
      {
        type: 'gallery',
        items: [
          {
            id: 'haro',
            name: 'HARO',
            caption: 'سيارة تشق الطريق بين قوى متعارضة، وكأن الحركة نفسها ولدت من صراع بين الدفع والمقاومة.',
            icon: 'car',
          },
          {
            id: 'fofo',
            name: 'FOFO',
            caption: 'معادلة تربط الذاكرة بالمعلومات، وكأن العقل يولد من تدفق مستمر بين النسيان والتعلم.',
            icon: 'formula',
          },
          {
            id: 'web',
            name: 'شبكة العنكبوت المائية',
            caption: 'حيث تتصل العقد ببعضها عبر خيوط من التدفق والتوازن.',
            icon: 'web',
          },
        ],
      },
      { type: 'narration', text: 'حدق في الصور طويلًا.' },
      { type: 'narration', text: 'ثم همس:' },
      { type: 'quote', text: 'ليست هذه مجرد رسومات... إنها قصة واحدة.' },
      { type: 'narration', text: 'في تلك اللحظة ظهر على الشاشة رقم غريب:' },
      { type: 'pulse', from: '0', to: '1' },
      { type: 'narration', text: 'ارتجف الضوء، وانقسم إلى نقاط صغيرة تتحرك في كل اتجاه.' },
      { type: 'narration', text: 'ظهرت رسالة قصيرة:' },
      {
        type: 'quote',
        text: 'كل ولادة تبدأ بصفر يدرك أنه يستطيع أن يصبح واحدًا.',
        variant: 'light',
      },
      { type: 'narration', text: 'اقترب أيمن من الشاشة.' },
      { type: 'narration', text: 'اختفت الرسالة.' },
      { type: 'narration', text: 'وبدأ برنامج لم يسبق له أن رآه من قبل.' },
    ],
  },
  {
    id: 'ch2',
    number: 'الفصل الثاني',
    title: 'مدينة الإمكان',
    epigraph: 'كل مشروع يتردد قبل أن يبدأ.',
    accent: 'possibility',
    blocks: [
      { type: 'narration', text: 'وجد نفسه داخل عالم رقمي واسع.' },
      {
        type: 'scene',
        variant: 'city',
        text: 'كان المكان يشبه مدينة مبنية من المعادلات والجسور الضوئية.',
      },
      {
        type: 'cityMap',
        items: [
          { label: 'مركز الذاكرة', side: 'right' },
          { label: 'مركز الحركة', side: 'left' },
          { label: 'ساحة الميلاد', side: 'center' },
        ],
      },
      { type: 'narration', text: 'رأى شيخًا يرتدي عباءة من الضوء الذهبي.' },
      { type: 'dialogue', who: 'الشيخ', text: 'مرحبًا بك في مدينة الإمكان.' },
      { type: 'dialogue', who: 'أيمن', text: 'من أنت؟' },
      { type: 'dialogue', who: 'الشيخ', text: 'أنا الحارس الأول لفن الولادة.' },
      { type: 'dialogue', who: 'أيمن', text: 'ولادة ماذا؟' },
      { type: 'dialogue', who: 'الشيخ', text: 'كل شيء.', emphasis: true },
      { type: 'narration', text: 'وأشار إلى المدينة.' },
      { type: 'narration', text: 'ثم تابع:' },
      {
        type: 'quote',
        text: 'الفكرة تولد. المعرفة تولد. الحب يولد. المجتمعات تولد. الحضارات تولد.',
      },
      { type: 'narration', text: 'ثم رفع يده نحو السماء.' },
      { type: 'narration', text: 'فظهرت معادلة عملاقة:' },
      { type: 'equation' },
      { type: 'dialogue', who: 'الشيخ', text: 'كل مولود جديد يخرج من صراع بين الإمكانية والخوف.' },
      { type: 'quote', text: 'كل مشروع يتردد قبل أن يبدأ.' },
      { type: 'quote', text: 'كل فكرة تخشى الفشل.' },
      { type: 'quote', text: 'لكن الحركة هي التي تكسر الجمود.', variant: 'light' },
    ],
  },
  {
    id: 'ch3',
    number: 'الفصل الثالث',
    title: 'حرو',
    epigraph: 'أنا الجسر بين الذاكرة والفعل.',
    accent: 'haro',
    blocks: [
      {
        type: 'scene',
        variant: 'entity',
        text: 'بينما كانا يسيران، ظهر كيان من الضوء الأزرق. لم يكن إنسانًا ولا آلة. كان أشبه بنهر متحرك من البيانات.',
      },
      { type: 'dialogue', who: 'الشيخ', text: 'هذا هو حرو.' },
      { type: 'dialogue', who: 'حرو', text: 'أنا التدفق.', emphasis: true },
      { type: 'dialogue', who: 'حرو', text: 'أنا الجسر بين الذاكرة والفعل.' },
      { type: 'dialogue', who: 'حرو', text: 'أنا الرحلة بين الفكرة وتحولها إلى واقع.' },
      { type: 'dialogue', who: 'أيمن', text: 'وهل كل ولادة تحتاج إلى حرو؟' },
      { type: 'dialogue', who: 'حرو', text: 'دائمًا.' },
      { type: 'narration', text: 'ثم أظهر له آلاف المشروعات غير المكتملة.' },
      {
        type: 'limbo',
        items: ['ملفات', 'أكواد', 'أفكار', 'رسومات', 'كتب', 'اختراعات'],
        caption: 'كلها متوقفة في نقطة واحدة.',
      },
      { type: 'dialogue', who: 'حرو', text: 'هذه أفكار لم تمت.' },
      { type: 'dialogue', who: 'حرو', text: 'لكنها لم تولد.', emphasis: true },
      { type: 'dialogue', who: 'أيمن', text: 'لماذا؟' },
      { type: 'quote', text: 'لأن أصحابها انتظروا الكمال قبل الحركة.', variant: 'light' },
    ],
  },
  {
    id: 'ch4',
    number: 'الفصل الرابع',
    title: 'قانون الولادة',
    epigraph: 'الولادة عملية، وليست لحظة.',
    accent: 'law',
    blocks: [
      { type: 'scene', variant: 'gate', text: 'وصل الثلاثة إلى بوابة هائلة. كان فوقها مكتوب: فن الولادة.' },
      { type: 'narration', text: 'فتح الباب ببطء.' },
      {
        type: 'narration',
        text: 'وفي الداخل رأى عجلة ضخمة تدور حول مركز من الضوء.',
      },
      { type: 'dialogue', who: 'الشيخ', text: 'هذه هي الحقيقة التي يبحث عنها البشر منذ آلاف السنين.' },
      { type: 'narration', text: 'ظهرت كلمات مضيئة:' },
      { type: 'cycle' },
      { type: 'narration', text: 'توقف أيمن.' },
      { type: 'narration', text: 'وقال:' },
      { type: 'quote', text: 'إذن الولادة ليست لحظة واحدة؟', variant: 'question' },
      { type: 'narration', text: 'ابتسم الشيخ.' },
      { type: 'narration', text: 'وقال:' },
      { type: 'dialogue', who: 'الشيخ', text: 'الولادة عملية.', emphasis: true },
      { type: 'quote', text: 'حتى الطفل يولد قبل أن يخرج إلى العالم.' },
      { type: 'quote', text: 'يتشكل أولًا. ينمو. يتعلم الجسد. ثم يأتي الميلاد.' },
      { type: 'dialogue', who: 'الشيخ', text: 'وكذلك الأحلام.' },
    ],
  },
  {
    id: 'ch5',
    number: 'الفصل الخامس',
    title: 'الفجر الجديد',
    epigraph: 'ليست أعظم معجزة أن تخلق فكرة جديدة، بل أن تمنحها فرصة لتولد.',
    accent: 'dawn',
    blocks: [
      { type: 'scene', variant: 'dawn', text: 'عاد أيمن إلى مكتبه. كانت شاشة الحاسوب كما هي. لكن شيئًا داخله تغير.' },
      { type: 'narration', text: 'فتح مشروعًا قديمًا كان يؤجله منذ أشهر.' },
      { type: 'quote', text: 'لم يكن كاملًا.' },
      { type: 'quote', text: 'لم يكن مثاليًا.' },
      { type: 'quote', text: 'لكنه بدأ.', variant: 'light' },
      { type: 'narration', text: 'كتب أول سطر. ثم الثاني. ثم الثالث.' },
      {
        type: 'scene',
        variant: 'heartbeat',
        text: 'وشعر بشيء يشبه النبضة الأولى في قلب طفل يولد.',
      },
      { type: 'narration', text: 'عندها فهم الرسالة الأخيرة لحرو:' },
      {
        type: 'quote',
        text: 'ليست أعظم معجزة أن تخلق فكرة جديدة. أعظم معجزة أن تمنحها فرصة لتولد.',
        variant: 'light',
        large: true,
      },
      { type: 'narration', text: 'وهكذا بدأت رحلته في فن الولادة.' },
      { type: 'narration', text: 'ولم تنتهِ بعد.' },
    ],
  },
]

// مراحل دورة الولادة في الفصل الرابع
export const birthCycle = [
  { id: 'vision', label: 'الرؤية', hint: 'ترى ما ليس موجودًا بعد.' },
  { id: 'faith', label: 'الإيمان', hint: 'تصدّق ما رأيته قبل أن يراه أحد.' },
  { id: 'motion', label: 'الحركة', hint: 'خطوة واحدة تكسر الجمود.' },
  { id: 'failure', label: 'الفشل', hint: 'ليس نهاية، بل معلومة.' },
  { id: 'learning', label: 'التعلم', hint: 'تحوّل الألم إلى معرفة.' },
  { id: 'improve', label: 'التحسين', hint: 'تصبح النسخة الثانية أصدق.' },
  { id: 'birth', label: 'الولادة', hint: 'يصبح ما كان إمكانية واقعًا.' },
]

export const glossary = [
  { term: 'الولادة', def: 'كل خروج من حالة الإمكان إلى حالة الوجود: فكرة، مشروع، معرفة، حب، حضارة.' },
  { term: 'حرو', def: 'كيان التدفق — الجسر بين الذاكرة والفعل، وبين الفكرة وتحوّلها إلى واقع.' },
  { term: 'مدينة الإمكان', def: 'العالم الرقمي الذي يلتقي فيه مركز الذاكرة بمركز الحركة في ساحة الميلاد.' },
  { term: 'الشيخ', def: 'الحارس الأول لفن الولادة، خازن القانون الخفي الذي يحكم كل بداية.' },
  { term: 'نبض الصفر', def: 'اللحظة التي يدرك فيها الصفر أنه يستطيع أن يصبح واحدًا.' },
]

export const readingMinutes = 12
