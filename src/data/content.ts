export type Locale = 'ar' | 'en';

export interface Bi {
  ar: string;
  en: string;
}

const b = (ar: string, en: string): Bi => ({ ar, en });

export const content = {
  meta: {
    title: b(
      'الفورمة | منصة إدارة التدريب والجيم للمدربين العرب',
      'Elforma | Coaching & Gym Management for Arab Coaches'
    ),
    description: b(
      'اجمع متدربينك، خطط التمرين والدايت، صور التطور وتحصيل الاشتراكات في منصة واحدة متكاملة باسمك وهويتك.',
      'Manage clients, build workout and diet plans, track progress and collect payments in one branded platform.'
    ),
  },

  common: {
    brand: b('الفورمة', 'Elforma'),
    brandLatin: b('ELFORMA', 'ELFORMA'),
    ctaPrimary: b('ابدأ تجربتك المجانية', 'Start 14-Day Free Trial'),
    ctaPrimaryFull: b('ابدأ تجربتك المجانية (14 يوم)', 'Start 14-Day Free Trial'),
    ctaSecondary: b('شاهد كيف تعمل المنصة', 'See how it works'),
    ctaNote: b('بدون بطاقة ائتمانية • جاهز في دقيقتين', 'No credit card • Ready in 2 minutes'),
    perMonth: b('ج.م / شهر', 'EGP / mo'),
    egp: b('ج.م', 'EGP'),
    monthly: b('شهري', 'Monthly'),
    yearly: b('سنوي', 'Yearly'),
    save20: b('وفّر 20%', 'Save 20%'),
    close: b('إغلاق', 'Close'),
    startTrial: b('ابدأ تجربتك المجانية', 'Start your free trial'),
    skip: b('تخطي إلى المحتوى', 'Skip to content'),
    demo: b('ديمو تفاعلي', 'Interactive demo'),
  },

  nav: {
    features: b('المميزات', 'Features'),
    how: b('كيف يعمل؟', 'How it works'),
    pricing: b('الأسعار', 'Pricing'),
    faq: b('الأسئلة الشائعة', 'FAQ'),
    login: b('تسجيل الدخول', 'Log in'),
    menuOpen: b('فتح القائمة', 'Open menu'),
    menuClose: b('إغلاق القائمة', 'Close menu'),
    language: b('تغيير اللغة', 'Change language'),
  },

  hero: {
    badge: b('منصة إدارة التدريب رقم #1 للكباتن والمدربين العرب', '#1 coaching platform for Arab coaches'),
    eyebrow: b('نهج جديد في عالم اللياقة', 'New approach to fitness'),
    joinBadge: b('انضم للفورمة ونتائج بلا حدود.', 'Join Elforma for untamed results.'),
    kicker: b('كل شغلك في مكان واحد', 'Your whole business, one place'),
    titleLead: b('بطّل تدير تدريبك من على ', 'Stop running your coaching from '),
    titleAccent: b('واتساب وشيتات إكسيل.', 'WhatsApp and Excel sheets.'),
    sub: b(
      'اجمع كل متدربينك، خطط التمرين والدايت، صور التطور، وتحصيل الاشتراكات في منصة واحدة متكاملة باسمك وهويتك.',
      'Bring all your clients, workout and diet plans, progress photos, and subscription payments into one platform that carries your name and brand.'
    ),
    trust: b('+2,400 كابتن وجيم بيستخدموا الفورمة', '2,400+ coaches and gyms use Elforma'),
    reviews: b('من 320+ تقييم', 'from 320+ reviews'),
    dashboard: {
      title: b('لوحة المدرب', 'Coach dashboard'),
      live: b('مباشر', 'Live'),
      active: b('متدرب نشط', 'Active trainees'),
      adherence: b('نسبة الالتزام', 'Adherence'),
      revenue: b('إيرادات الشهر', 'Monthly revenue'),
      chartTitle: b('إيرادات آخر 7 أيام', 'Last 7 days'),
      traineeName: b('كريم عادل', 'Karim Adel'),
      avatar: b('ك', 'K'),
      goal: b('هدف: تنشيف', 'Goal: Cutting'),
      adherenceValue: b('92% التزام', '92% adherence'),
      renew: b('تم تجديد الاشتراك', 'Subscription renewed'),
      renewAmount: b('+1,200 ج.م', '+EGP 1,200'),
      session: b('تمرينة اليوم', "Today's session"),
    },
    app: {
      greeting: b('أهلاً كريم 👋', 'Hi Karim 👋'),
      workout: b('تمرينة صدر وتراي', 'Chest & Triceps'),
      duration: b('6 تمارين • 45 دقيقة', '6 exercises • 45 min'),
      macros: b('2,450 سعرة • 185g بروتين', '2,450 kcal • 185g protein'),
      protein: b('بروتين', 'Protein'),
      carbs: b('كارب', 'Carbs'),
      fat: b('دهون', 'Fat'),
      checked: b('تم التشيك إن', 'Check-in done'),
      progress: b('3 من 6 تمارين', '3 of 6 exercises'),
      kcal: b('سعرة', 'kcal'),
    },
  },

  intro: {
    tag: b('#الفورمة', '#ELFORMA'),
    mission: b(
      'الفورمة بُنيت للمدرب العربي اللي عايز يبني شغل حقيقي: متدربين مبسوطين، خطط دقيقة، وتحصيل مظبوط. من غير واتساب فوضى ولا شيتات إكسيل.',
      'Elforma is built for the coach who wants a real business: happy clients, precise plans, and clean payments. No WhatsApp chaos, no Excel sheets.'
    ),
    heading: b('منصة واحدة... تحوّل طريقة شغلك بالكامل.', 'One platform that rewrites how you coach.'),
    note: b('مصممة للمدربين العرب — عربي كامل، وبأسعار بالجنيه.', 'Built for Arab coaches — fully Arabic, priced in EGP.'),
    cutoutLabel: b('جاهز للانطلاق', 'Ready to launch'),
  },

  pain: {
    eyebrow: b('قبل وبعد الفورمة', 'Before & after Elforma'),
    title: b('من فوضى الواتساب... لنظام شغال بدالك.', 'From WhatsApp chaos to a system that runs itself.'),
    subtitle: b(
      'شوف الفرق بين إدارة التدريب بالطريقة القديمة، وبين شغل احترافي منظم على الفورمة.',
      'See the difference between managing coaching the old way and running a professional operation on Elforma.'
    ),
    beforeTitle: b('الطريقة التقليدية', 'The old way'),
    beforeTag: b('فوضى التشتت', 'Scattered chaos'),
    beforeItems: [
      b(
        'رسايل واتساب بتضيع وسط آلاف المحادثات، وسؤال العميل الساعة 2 صباحاً.',
        'WhatsApp messages get lost in thousands of chats, and clients ask at 2 AM.'
      ),
      b(
        'شيتات إكسيل وملفات متفرقة... كل متدرب في عالم لوحده.',
        'Excel sheets and scattered files... every client lives in their own world.'
      ),
      b(
        'تجديدات يدوية ومحرجة: بتفتكر الاشتراك خلص بعد ما يكون خلص.',
        'Manual, awkward renewals: you remember the subscription ended after it ended.'
      ),
      b(
        'PDF واحد لكل الناس، من غير تخصيص ولا متابعة.',
        'One generic PDF for everyone, with no personalization or follow-up.'
      ),
    ],
    beforeTools: [b('واتساب', 'WhatsApp'), b('إكسيل', 'Excel'), b('PDF', 'PDF')],
    chatMeta: b('واتساب • 2:07 ص', 'WhatsApp • 2:07 AM'),
    chatOne: b('فين خطة التمرين؟', 'Where’s my workout plan?'),
    chatTwo: b('ابعتلي الصور تاني 🙏', 'Send the photos again 🙏'),
    afterTitle: b('نظام الفورمة', 'The Elforma way'),
    afterTag: b('احترافية كاملة', 'Fully professional'),
    afterItems: [
      b(
        'ملف موحد لكل متدرب: قياسات، صور، ملاحظات وتاريخ كامل.',
        'One profile per client: measurements, photos, notes and full history.'
      ),
      b(
        'باني خطط ذكي يجهّز تمرينة ودايت في 3 دقايق.',
        'A smart plan builder that creates workouts and diet plans in 3 minutes.'
      ),
      b(
        'تجديد الاشتراكات والتحصيل أوتوماتيك مع تنبيهات قبل ميعاد الاشتراك.',
        'Automated subscription renewals and collection, with alerts before they expire.'
      ),
      b(
        'تطبيق موبايل بهويتك يخلي متدربيك يتدربوا ويتابعوا من غير ما يسألوك.',
        'A branded mobile app so clients train and track without asking you.'
      ),
    ],
    afterFooter: b('من أول خطة التدريب لحد آخر جنيه... كله متصل.', 'From the first workout plan to the last payment... all connected.'),
  },

  workflow: {
    eyebrow: b('جولة داخل الفورمة', 'Inside Elforma'),
    title: b('شوف شغلك ماشي إزاي... خطوة بخطوة', 'See your workflow, step by step'),
    subtitle: b(
      '3 خطوات بس من ملف اللاعب لحد التحصيل. دوس على أي خطوة وشوف شكلها جوه المنصة.',
      'Three steps from client profile to collection. Tap any step to preview it inside the platform.'
    ),
    tipTitle: b('كل حاجة متصلة', 'Everything connected'),
    tipBody: b(
      'من أول ملف اللاعب لحد آخر جنيه... مفيش شيتات إكسيل ولا رسايل ضايعة.',
      'From client profile to the last payment... no Excel sheets or lost messages.'
    ),
    steps: [
      {
        label: b('1. ملف اللاعب', '1. Client Profile'),
        title: b('كل بيانات اللاعب في مكان واحد', 'Every client detail in one place'),
        desc: b(
          'قياسات، InBody، صور تقدم، إصابات وملاحظات... ملف واحد واضح بدل ما تدور في الواتساب والشيتات.',
          'Measurements, InBody, progress photos, injuries and notes... one clear profile instead of digging through WhatsApp and spreadsheets.'
        ),
        bullets: [
          b('قياسات وInBody بتاريخ كامل', 'Measurements & InBody with full history'),
          b('صور تقدم ومقارنة قبل وبعد', 'Progress photos and before/after comparison'),
          b('إصابات وملاحظات محفوظة لكل لاعب', 'Injuries and notes saved per client'),
        ],
        mockTitle: b('ملف كريم عادل', 'Karim Adel profile'),
        mockBadge: b('تنشيف', 'Cutting'),
        metrics: [
          { label: b('الوزن', 'Weight'), value: b('82 كجم', '82 kg') },
          { label: b('دهون', 'Body fat'), value: b('18%', '18%') },
          { label: b('التزام', 'Adherence'), value: b('92%', '92%') },
        ],
        checkinLabel: b('تشيك إن أسبوعي', 'Weekly check-in'),
        checkinMeta: b('آخر متابعة: النهاردة', 'Last check-in: today'),
        note: b('إصابة قديمة في الكتف', 'Old shoulder injury'),
      },
      {
        label: b('2. بناء الخطة', '2. Plan Builder'),
        title: b('خطة تمرين ودايت في 3 دقايق', 'Workout and diet plan in 3 minutes'),
        desc: b(
          'اختار قالب، عدّل التمارين، والماكروز بتتحسب لوحدها. الخطة توصل للاعب في تطبيقه فوراً.',
          'Pick a template, tweak exercises, and macros calculate themselves. The plan reaches your client instantly.'
        ),
        bullets: [
          b('قوالب جاهزة لكل هدف: تنشيف أو تضخيم', 'Ready templates for cutting or bulking'),
          b('حاسبة ماكروز أوتوماتيك', 'Automatic macro calculator'),
          b('مكتبة تمارين وبدائل واسعة', 'Large exercise library and swaps'),
        ],
        mockTitle: b('خطة كريم • تنشيف', 'Karim’s plan • Cutting'),
        mockBadge: b('جاهزة للإرسال', 'Ready to send'),
        planRows: [
          { name: b('بنش برس', 'Bench press'), value: b('4 × 10', '4 × 10') },
          { name: b('سكوات', 'Squat'), value: b('4 × 12', '4 × 12') },
          { name: b('كارديو', 'Cardio'), value: b('20 دقيقة', '20 min') },
        ],
        macrosTitle: b('الماكروز اليومية', 'Daily macros'),
        macros: [
          { label: b('بروتين', 'Protein'), value: '185g' },
          { label: b('كارب', 'Carbs'), value: '220g' },
          { label: b('دهون', 'Fats'), value: '65g' },
        ],
        calories: b('2,450 سعرة', '2,450 kcal'),
        action: b('إرسال للاعب', 'Send to client'),
      },
      {
        label: b('3. المتابعة والتحصيل', '3. Check-in & Billing'),
        title: b('تابع الالتزام وحصّل الاشتراك', 'Track adherence and collect payments'),
        desc: b(
          'تشيك إن أسبوعي، تنبيهات للاعبين الغائبين، وتحصيل الاشتراكات من مكان واحد.',
          'Weekly check-ins, alerts for inactive clients, and subscription collection in one place.'
        ),
        bullets: [
          b('تشيك إن بالوزن والصور', 'Check-ins with weight and photos'),
          b('تنبيهات قبل ما اللاعب يسيبك', 'Alerts before a client churns'),
          b('تحصيل وتجديد أوتوماتيك', 'Automated collection and renewals'),
        ],
        mockTitle: b('متابعة الأسبوع 4', 'Week 4 check-in'),
        mockBadge: b('تشيك إن', 'Check-in'),
        metrics: [
          { label: b('الوزن', 'Weight'), value: b('78.4 كجم', '78.4 kg') },
          { label: b('التزام', 'Adherence'), value: b('94%', '94%') },
          { label: b('الخصر', 'Waist'), value: b('-2 سم', '-2 cm') },
        ],
        paymentTitle: b('اشتراك أكتوبر', 'October subscription'),
        paymentValue: b('1,200 ج.م', 'EGP 1,200'),
        paymentStatus: b('مدفوع', 'Paid'),
        renewal: b('التجديد: 1 نوفمبر', 'Renews: Nov 1'),
        action: b('تأكيد التحصيل', 'Confirm payment'),
      },
    ],
  },

  features: {
    eyebrow: b('كل الأدوات', 'All the tools'),
    title: b('كل أدوات المدرب المحترف في مكان واحد', 'Every tool a pro coach needs, in one place'),
    subtitle: b(
      'من أول التخطيط لحد التحصيل والمتابعة... الفورمة بتغطي الدورة الكاملة لشغلك.',
      'From planning to payments and follow-up... Elforma covers your entire workflow.'
    ),
    cards: [
      {
        title: b('ملف موحد لكل متدرب', 'One unified client profile'),
        desc: b(
          'قياسات، تاريخ InBody، صور تطور، إصابات وملاحظات... كل حاجة عن المتدرب في شاشة واحدة.',
          'Measurements, InBody history, progress photos, injuries and notes... everything about a client in one screen.'
        ),
        chips: [b('InBody', 'InBody'), b('إصابة قديمة', 'Old injury'), b('ملاحظات', 'Notes')],
        name: b('سلمى حسن', 'Salma Hassan'),
        avatar: b('س', 'S'),
        goal: b('هدف: تضخيم وتناسق', 'Goal: Bulk & tone'),
        checkin: b('تشيك إن اليوم', 'Checked in today'),
        weight: b('الوزن', 'Weight'),
        fat: b('دهون', 'Body fat'),
        adherence: b('التزام', 'Adherence'),
        before: b('قبل 3 شهور', '3 months ago'),
        after: b('النهاردة', 'Today'),
        delta: b('-6.4 كجم', '-6.4 kg'),
      },
      {
        title: b('باني خطط التمرين والدايت الذكي', 'Smart workout & diet builder'),
        desc: b(
          'قوالب جاهزة لإعادة الاستخدام، حساب ماكروز أوتوماتيك، ومكتبة تمارين ضخمة.',
          'Reusable templates, automatic macro calculator, and a huge exercise library.'
        ),
        planName: b('خطة كريم • تنشيف', 'Karim’s plan • Cutting'),
        add: b('إضافة تمرين', 'Add exercise'),
        rows: [
          b('بنش برس', 'Bench press'),
          b('سكوات', 'Squat'),
          b('رفرفة دمبل', 'Dumbbell fly'),
        ],
        macros: b('الماكروز اليومية', 'Daily macros'),
        protein: b('185g بروتين', '185g protein'),
        carbs: b('220g كارب', '220g carbs'),
        fat: b('65g دهون', '65g fat'),
      },
      {
        title: b('متابعة الالتزام بالبيانات', 'Data-driven adherence'),
        desc: b(
          'تنبيهات أوتوماتيك للمتدربين الغائبين قبل ما يسيبوك.',
          'Automated alerts for inactive clients before they churn.'
        ),
        chart: b('الالتزام آخر 7 أيام', 'Adherence, last 7 days'),
        alert: b('3 متدربين من غير نشاط من 5 أيام', '3 clients inactive for 5 days'),
        action: b('ابعت تذكير', 'Send reminder'),
      },
      {
        title: b('تطبيق خاص للمتدربين (iOS & Android)', 'A dedicated trainee app (iOS & Android)'),
        desc: b(
          'المتدرب يسجل أوزانه، وجباته، والتشيك إن بسهولة... وأنت تشوف كل حاجة لحظياً.',
          'Clients log weights, meals and check-ins effortlessly... and you see everything in real time.'
        ),
        todayWeight: b('وزن النهاردة', "Today's weight"),
        weightValue: b('78.4 كجم', '78.4 kg'),
        product: b('تطبيق المتدربين (Elforma App)', 'Trainee app (Elforma App)'),
        logMeal: b('سجل الوجبة', 'Log meal'),
        workout: b('تمرينة اليوم', "Today's workout"),
        done: b('3 من 6 تمارين خلصت', '3 of 6 exercises done'),
      },
      {
        title: b('تحصيل الاشتراكات أوتوماتيك', 'Automated subscription collection'),
        desc: b(
          'لينكات دفع محلية، تنبيهات تجديد، ودفتر مالي واضح.',
          'Local payment links, renewal reminders, and a clear financial ledger.'
        ),
        ledger: b('دفتر التحصيل', 'Collection ledger'),
        product: b('نظام الدفع والتحصيل (Elforma Pay)', 'Payments & collection (Elforma Pay)'),
        paid: b('مدفوع', 'Paid'),
        due: b('مستحق', 'Due'),
        total: b('إجمالي الشهر', 'Month total'),
        names: [b('أحمد محمود', 'Ahmed Mahmoud'), b('سارة علي', 'Sara Ali'), b('محمد حسن', 'Mohamed Hassan')],
      },
      {
        title: b('هويتك الخاصة (White-Label)', 'Your own identity (White-Label)'),
        desc: b(
          'دومين خاص، باندنج للتطبيق، وصفحة هبوط باسمك.',
          'Custom domain, app branding, and a landing page in your name.'
        ),
        domain: b('app.yourbrand.com', 'app.yourbrand.com'),
        customDomain: b('دومين مخصص', 'Custom domain'),
        appBrand: b('هوية التطبيق', 'App branding'),
        landing: b('صفحة هبوط باسمك', 'Your own landing page'),
        enabled: b('مفعّل', 'Enabled'),
        palette: b('باليتك', 'your palette'),
      },
    ],
  },

  personas: {
    eyebrow: b('لكل نوع مدرب', 'For every coach'),
    title: b('مصممة لكل أسلوب عمل', 'Made for every coaching style'),
    subtitle: b(
      'مش كل مدرب شغله زي التاني. اختار أسلوبك وشوف الفورمة بتظبط معاك إزاي.',
      'Not every coach works the same. Pick your style and see how Elforma adapts.'
    ),
    tabs: [
      {
        label: b('مدربون أونلاين', 'Online coaches'),
        headline: b('درّب متدربينك من أي مكان', 'Coach clients from anywhere'),
        desc: b(
          'خطط، متابعة، وشات منظم... كل متدرب أونلاين ليه ملفه وتقدمه الواضح.',
          'Plans, check-ins and organized chat... every online client has a clear profile and progress.'
        ),
        items: [
          b('تسليم خطط احترافي بعلامتك', 'Deliver pro plans under your brand'),
          b('متابعة أسبوعية بالصور والقياسات', 'Weekly photo and measurement check-ins'),
          b('تنبيهات للمتدربين الغائبين', 'Alerts for inactive clients'),
          b('تحصيل اشتراكات تلقائي', 'Automatic subscription collection'),
        ],
        kpi: b('+38%', '+38%'),
        kpiLabel: b('التزام المتدربين', 'Client adherence'),
        previewTitle: b('متابعة أونلاين', 'Online check-ins'),
        previewRows: [
          { name: b('منة الله', 'Mennah'), meta: b('تنشيف • تشيك إن أسبوعي', 'Cut • Weekly check-in'), value: b('96%', '96%') },
          { name: b('كريم عبد الله', 'Karim Abdullah'), meta: b('تضخيم • أسبوع 2', 'Bulk • Week 2'), value: b('88%', '88%') },
          { name: b('نور الشريف', 'Nour Sherif'), meta: b('ثبات • أسبوع 6', 'Maintain • Week 6'), value: b('92%', '92%') },
        ],
        previewFooterLabel: b('متوسط الالتزام', 'Avg. adherence'),
        previewFooterValue: b('94%', '94%'),
      },
      {
        label: b('مدربو الجيم الشخصيون', 'Personal trainers'),
        headline: b('حصة واحدة... متابعة كاملة', 'One session... full follow-up'),
        desc: b(
          'احجز الحصص، تابع حضور المتدرب، وابعتله خطته بين الحصص من غير أي ورق.',
          'Book sessions, track attendance, and send plans between sessions without any paperwork.'
        ),
        items: [
          b('جدول حصص وحضور منظم', 'Organized session schedule and attendance'),
          b('قياسات وتطور قبل وبعد', 'Before/after measurements'),
          b('خطط تمارين سريعة للجيم', 'Fast gym workout plans'),
          b('اشتراكات وباقات دفع مرنة', 'Flexible packages and payments'),
        ],
        kpi: b('6 ساعات', '6 hours'),
        kpiLabel: b('موفرة أسبوعياً', 'saved weekly'),
        previewTitle: b('حصة النهاردة', "Today's sessions"),
        previewRows: [
          { name: b('حصة أحمد', 'Ahmed session'), meta: b('4:00 م • جيم النيل', '4:00 PM • Nile Gym'), value: b('حضر', 'Done') },
          { name: b('حصة ياسمين', 'Yasmine session'), meta: b('5:30 م • جيم النيل', '5:30 PM • Nile Gym'), value: b('حضر', 'Done') },
          { name: b('حصة عمر', 'Omar session'), meta: b('7:00 م • أونلاين', '7:00 PM • Online'), value: b('قادم', 'Next') },
        ],
        previewFooterLabel: b('حصص الأسبوع', 'Sessions this week'),
        previewFooterValue: b('18', '18'),
      },
      {
        label: b('أخصائيو التغذية', 'Nutritionists'),
        headline: b('خطط تغذية دقيقة... بسرعة', 'Precise nutrition plans, fast'),
        desc: b(
          'احسب الماكروز أوتوماتيك، اجهز خطط وجبات، وتابع التزام المتدرب بالوزن والصور.',
          'Auto-calculate macros, prepare meal plans, and track client adherence with weight and photos.'
        ),
        items: [
          b('حاسبة ماكروز ذكية', 'Smart macro calculator'),
          b('مكتبة وجبات وقوالب جاهزة', 'Meal library and reusable templates'),
          b('متابعة وزن وقياسات', 'Weight and measurement tracking'),
          b('تقارير تقدم للعميل', 'Client progress reports'),
        ],
        kpi: b('×3', '×3'),
        kpiLabel: b('أسرع في تجهيز الخطط', 'faster plan creation'),
        previewTitle: b('خطة تغذية', 'Nutrition plan'),
        previewRows: [
          { name: b('البروتين', 'Protein'), meta: b('فراخ • بيض • بروتين', 'Chicken • Eggs • Whey'), value: b('185g', '185g') },
          { name: b('الكارب', 'Carbs'), meta: b('أرز • شوفان • بطاطس', 'Rice • Oats • Potato'), value: b('220g', '220g') },
          { name: b('الدهون', 'Fats'), meta: b('زيت زيتون • مكسرات', 'Olive oil • Nuts'), value: b('65g', '65g') },
        ],
        previewFooterLabel: b('السعرات اليومية', 'Daily calories'),
        previewFooterValue: b('2,450', '2,450'),
      },
      {
        label: b('فرق الجيمات والأكاديميات', 'Gyms & academies'),
        headline: b('إدارة الفريق والتحصيل في مكان واحد', 'Run your team and revenue in one place'),
        desc: b(
          'إدارة اللاعبين، مقاعد المدربين، التحصيل، وتقارير إيرادات لكل فرع... بشفافية كاملة.',
          'Manage players, coach seats, collection, and per-branch revenue reports... fully transparent.'
        ),
        items: [
          b('مقاعد وصلاحيات للفريق', 'Team seats and permissions'),
          b('تحصيل وإيرادات لكل فرع', 'Collection and revenue per branch'),
          b('تقارير أداء المدربين', 'Coach performance reports'),
          b('هوية كاملة للجيم (White-Label)', 'Full gym identity (White-Label)'),
        ],
        kpi: b('94%', '94%'),
        kpiLabel: b('دقة التحصيل', 'collection accuracy'),
        previewTitle: b('أداء الفرع', 'Branch performance'),
        previewRows: [
          { name: b('فرع المعادي', 'Maadi branch'), meta: b('142 مشترك', '142 members'), value: b('94%', '94%') },
          { name: b('فرع أكتوبر', 'October branch'), meta: b('98 مشترك', '98 members'), value: b('91%', '91%') },
          { name: b('أونلاين', 'Online'), meta: b('64 مشترك', '64 members'), value: b('97%', '97%') },
        ],
        previewFooterLabel: b('تحصيل الشهر', 'Monthly collection'),
        previewFooterValue: b('112,000 ج.م', 'EGP 112,000'),
      },
    ],
  },

  pricing: {
    eyebrow: b('الأسعار', 'Pricing'),
    title: b('باقات واضحة تكبر مع حجم شغلك', 'Clear plans that grow with your business'),
    subtitle: b(
      'اختار الباقة اللي على قد شغلك... وابدأ 14 يوم مجاناً من غير بطاقة ائتمانية.',
      'Pick the plan that fits your business... and start 14 days free, no credit card.'
    ),
    popular: b('الأكثر اختياراً', 'Most popular'),
    billedYearly: b('تُحصّل سنوياً', 'billed annually'),
    tiers: [
      {
        name: b('فردي', 'Starter'),
        english: b('Starter', 'Starter'),
        tagline: b('لو لسه بتبدأ لوحدك', 'For coaches starting solo'),
        priceMonthly: 850,
        priceYearly: 680,
        features: [
          b('حتى 12 متدرب', 'Up to 12 trainees'),
          b('2 مقعد للمدربين', '2 coach seats'),
          b('باني تمرين وتغذية غير محدود', 'Unlimited workout & diet builders'),
          b('وصول كامل لتطبيق المتدربين', 'Full trainee app access'),
        ],
      },
      {
        name: b('نمو', 'Growth'),
        english: b('Growth', 'Growth'),
        tagline: b('للمدرب اللي شغله بيكبر', 'For coaches scaling up'),
        priceMonthly: 1750,
        priceYearly: 1400,
        features: [
          b('حتى 40 متدرب', 'Up to 40 trainees'),
          b('10 مقاعد للمدربين', '10 coach seats'),
          b('تحليلات متقدمة', 'Advanced analytics'),
          b('تنبيهات تحصيل أوتوماتيك', 'Automated payment reminders'),
          b('دعم أولوية', 'Priority support'),
        ],
      },
      {
        name: b('مؤسسة', 'Enterprise'),
        english: b('Enterprise', 'Enterprise'),
        tagline: b('للجيمات والأكاديميات', 'For gyms and academies'),
        priceMonthly: 4500,
        priceYearly: 3600,
        features: [
          b('متدربين ومقاعد غير محدودة', 'Unlimited trainees & seats'),
          b('White-Label كامل', 'Full White-Label'),
          b('إزالة علامة الفورمة بالكامل', 'Remove Elforma branding'),
          b('دومين وتطبيق ولوحة بهويتك', 'Custom domain, app & dashboard identity'),
        ],
      },
    ],
    baseline: b('جميع الباقات تشمل:', 'Every plan includes:'),
    baselineItems: [
      b('باني خطط غير محدود', 'Unlimited plan builder'),
      b('وصول كامل لتطبيق المتدربين', 'Full trainee app access'),
      b('دعم فني عربي', 'Arabic support'),
      b('حماية وتشفير البيانات', 'Data protection & encryption'),
    ],
  },

  faq: {
    eyebrow: b('الأسئلة الشائعة', 'FAQ'),
    title: b('الأسئلة اللي بتتكرر', 'Questions coaches keep asking'),
    subtitle: b(
      'أهم 6 أسئلة بيسألها كل مدرب قبل ما يبدأ. لو لسه عندك سؤال، فريقنا موجود.',
      'The 6 questions every coach asks before starting. Still curious? Our team is here.'
    ),
    items: [
      {
        q: b('هل الفورمة بتغنيني عن واتساب؟', 'Does Elforma replace WhatsApp?'),
        a: b(
          'أيوه. الشات، إرسال الخطط، التنبيهات، وطلبات التجديد كلها جوه المنصة. واتساب هيفضل للطوارئ بس.',
          'Yes. Chat, plan delivery, reminders and renewal requests all live inside Elforma. WhatsApp stays for emergencies only.'
        ),
      },
      {
        q: b('عندي بياناتي على إكسيل... أقدر أنقلها؟', 'My data is in Excel... can I import it?'),
        a: b(
          'أيوه. ارفع ملف الإكسيل وفريقنا يساعدك تنقل المتدربين والاشتراكات بأمان، من غير ما تضيع أي بيانات.',
          'Yes. Upload your Excel file and our team helps you migrate trainees and subscriptions safely, without losing data.'
        ),
      },
      {
        q: b('أنا مش تقني... هل المنصة سهلة؟', 'I’m not technical... is it easy?'),
        a: b(
          'مصممة للمدربين مش للمبرمجين. واجهة عربية بسيطة، وخطوات جاهزة، وفريق دعم عربي معاك من أول يوم.',
          'It’s built for coaches, not developers. A simple Arabic interface, ready-made steps, and Arabic support from day one.'
        ),
      },
      {
        q: b('إيه وسائل الدفع المتاحة؟', 'Which payment methods are supported?'),
        a: b(
          'فودافون كاش، إنستاباي، المحافظ الإلكترونية، بطاقات فيزا/ماستركارد، والتحويلات البنكية.',
          'Vodafone Cash, InstaPay, e-wallets, Visa/Mastercard, and bank transfers.'
        ),
      },
      {
        q: b('المتدرب بيشوف إيه في التطبيق؟', 'What does the trainee see in the app?'),
        a: b(
          'تمرينته اليومية، خطة التغذية، الماكروز، تسجيل الوزن والوجبات، صور التقدم، وتشيك إن بضغطة.',
          'Today’s workout, nutrition plan, macros, weight and meal logging, progress photos, and one-tap check-in.'
        ),
      },
      {
        q: b('بياناتي ومعلومات متدربيني آمنة؟', 'Is my data and my clients’ information safe?'),
        a: b(
          'البيانات مشفرة أثناء النقل والتخزين، وكل حساب معزول تماماً. إنت الوحيد اللي بيشوف بيانات متدربينك.',
          'Data is encrypted in transit and at rest, and every account is fully isolated. Only you can see your clients’ data.'
        ),
      },
    ],
    cta: {
      badge: b('أول 14 يوم على حسابنا', 'First 14 days on us'),
      title: b('جاهز تنقل شغلك من الفوضى للفورمة؟', 'Ready to move from chaos to Elforma?'),
      sub: b(
        'جرّب المنصة 14 يوم مجاناً، من غير بطاقة ائتمانية. متدربينك هيلاحظوا الفرق من أول أسبوع.',
        'Try Elforma free for 14 days, no credit card. Your clients will feel the difference in week one.'
      ),
      cta: b('ابدأ تجربتك المجانية', 'Start 14-Day Free Trial'),
      note: b('بدون بطاقة ائتمانية • جاهز في دقيقتين', 'No credit card • Ready in 2 minutes'),
      chips: [
        b('بدون بطاقة ائتمانية', 'No credit card'),
        b('إلغاء في أي وقت', 'Cancel anytime'),
        b('دعم عربي', 'Arabic support'),
      ],
    },
  },

  footer: {
    summary: b(
      'منصة واحدة لإدارة التدريب، التغذية، التحصيل، والتواصل مع متدربيك... بهويتك.',
      'One platform to run coaching, nutrition, payments and client communication... under your brand.'
    ),
    platformTitle: b('المنصة', 'Platform'),
    companyTitle: b('الشركة', 'Company'),
    legalTitle: b('قانوني', 'Legal'),
    platform: [
      b('المميزات', 'Features'),
      b('كيف يعمل؟', 'How it works'),
      b('الأسعار', 'Pricing'),
      b('الأسئلة الشائعة', 'FAQ'),
    ],
    company: [
      b('من نحن', 'About us'),
      b('المدونة', 'Blog'),
      b('وظائف', 'Careers'),
      b('تواصل معنا', 'Contact us'),
    ],
    legal: [
      b('الشروط والأحكام', 'Terms & conditions'),
      b('سياسة الخصوصية', 'Privacy policy'),
      b('سياسة الاسترداد', 'Refund policy'),
      b('أمان البيانات', 'Data security'),
    ],
    copyright: b('© 2026 الفورمة — جميع الحقوق محفوظة', '© 2026 Elforma — All rights reserved'),
    made: b('صُنع للكباتن في القاهرة', 'Made for coaches in Cairo'),
  },

  trial: {
    eyebrow: b('تجربة مجانية 14 يوم', '14-day free trial'),
    ready: b('حسابك التجريبي جاهز', 'Your trial account is ready'),
    daysLeft: b('14 يوم متبقي', '14 days left'),
    title: b('ابدأ شغلك على الفورمة', 'Start running your business on Elforma'),
    sub: b(
      'سيب بياناتك وفريقنا هيكلمك على واتساب خلال دقائق عشان نفعّل حسابك التجريبي.',
      'Leave your details and our team will reach out on WhatsApp within minutes to activate your trial.'
    ),
    nameLabel: b('الاسم', 'Name'),
    namePlaceholder: b('اسمك الكامل', 'Your full name'),
    phoneLabel: b('رقم واتساب', 'WhatsApp number'),
    phonePlaceholder: b('01x xxxx xxxx', '01x xxxx xxxx'),
    traineesLabel: b('عدد المتدربين', 'Number of trainees'),
    traineeOptions: [
      b('لسه ببدأ (أقل من 12)', 'Just starting (under 12)'),
      b('من 12 لـ 40', '12 to 40'),
      b('أكتر من 40', 'More than 40'),
    ],
    submit: b('ابدأ التجربة المجانية', 'Start my free trial'),
    disclaimer: b('بالمتابعة، أنت موافق على الشروط وسياسة الخصوصية.', 'By continuing you agree to our Terms and Privacy Policy.'),
    successTitle: b('تمام! استلمنا طلبك.', 'Done! We got your request.'),
    successBody: b(
      'فريق الفورمة هيكلمك على واتساب خلال دقائق عشان نفعّل حسابك التجريبي.',
      'The Elforma team will reach you on WhatsApp within minutes to activate your trial.'
    ),
    successSteps: [
      b('هنكلمك على واتساب', 'We reach out on WhatsApp'),
      b('نجهز حسابك', 'We set up your account'),
      b('تبدأ فوراً', 'You start right away'),
    ],
    successCta: b('إغلاق', 'Close'),
  },

  preview: {
    eyebrow: b('جولة سريعة', 'Quick tour'),
    title: b('شوف الفورمة وهي شغالة', 'See Elforma in action'),
    sub: b('3 شاشات بس... هتفهم المنصة كلها.', 'Three screens and you’ll get the whole platform.'),
    steps: [
      b('لوحة المدرب', 'Coach dashboard'),
      b('باني الخطط', 'Plan builder'),
      b('تطبيق المتدرب', 'Trainee app'),
    ],
    panels: [
      {
        title: b('كل شغلك في شاشة واحدة', 'Your whole business on one screen'),
        body: b(
          'متابعة الالتزام، الإيرادات، والمتدربين المحتاجين انتباهك... لحظة بلحظة.',
          'Adherence, revenue, and the clients who need attention... in real time.'
        ),
      },
      {
        title: b('خطة تمرين وتغذية في 3 دقايق', 'Workout and nutrition in 3 minutes'),
        body: b(
          'اختار قالب، عدّل التمارين، والماكروز بتتحسب لوحدها وتوصل للمتدرب فوراً.',
          'Pick a template, tweak exercises, and macros calculate themselves and reach your client instantly.'
        ),
      },
      {
        title: b('المتدرب معاك في جيبه', 'Your client’s app, in their pocket'),
        body: b(
          'يشوف تمرينته، يسجل وزنه ووجباته، ويعمل تشيك إن... وإنت تشوف كل حاجة.',
          'They see workouts, log weight and meals, and check in... while you see everything.'
        ),
      },
    ],
    cta: b('ابدأ تجربتك المجانية', 'Start 14-Day Free Trial'),
    planBadge: b('3 أيام', '3 DAYS'),
  },
};

export type Content = typeof content;
