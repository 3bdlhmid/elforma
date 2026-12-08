export type Locale = 'ar' | 'en';

export interface Bi {
  ar: string;
  en: string;
}

const b = (ar: string, en: string): Bi => ({ ar, en });

export const content = {
  meta: {
    title: b(
      'الفورمة | برنامج إدارة المشتركين وجداول التمرين والأنظمة الغذائية',
      'Elforma | Client Management, Workout & Meal Plans for Coaches'
    ),
    description: b(
      'إدارة المشتركين، جداول التمرين، الأنظمة الغذائية، متابعة النتائج وتحصيل الاشتراكات — في منصة واحدة باسمك وهويتك.',
      'Client management, workout and meal plans, progress tracking and subscription collection — one platform under your own brand.'
    ),
    ogAlt: b(
      'الفورمة — منصة إدارة المشتركين وجداول التمرين والتغذية للمدربين العرب',
      'Elforma — client, training and nutrition management for Arab coaches'
    ),
  },

  schema: {
    subCategory: b('إدارة التدريب والتغذية', 'Coaching & nutrition management'),
    offerName: b('باقة ستارتر — شهري', 'Starter plan — monthly'),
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
    labels: {
      coachTypes: b('أنواع المدربين', 'Coach types'),
      previewSteps: b('خطوات العرض', 'Preview steps'),
      billingPeriod: b('دورة الفوترة', 'Billing period'),
      workflowSteps: b('خطوات العمل', 'Workflow steps'),
      close: b('إغلاق', 'Close'),
    },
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
    mainLabel: b('القائمة الرئيسية', 'Main navigation'),
    mobileLabel: b('قائمة الموبايل', 'Mobile navigation'),
  },

  hero: {
    badge: b('منصة إدارة التدريب رقم #1 للكباتن والمدربين العرب', '#1 coaching platform for Arab coaches'),
    eyebrow: b('أونلاين كوتشينج وإدارة الجيمات', 'Online coaching and gym management'),
    joinBadge: b('انضم للفورمة ونتائج بلا حدود.', 'Join Elforma for untamed results.'),
    kicker: b('كل شغلك في مكان واحد', 'Your whole business, one place'),
    titleLead: b('كل شغل الكوتش', 'Your whole coaching business'),
    titleAccent: b('في منصة واحدة.', 'in one platform.'),
    sub: b(
      'منصة إدارة المشتركين اللي شغالة باسمك وهويتك.',
      'Client management that runs under your own name and brand.'
    ),
    trust: b('+2,400 كابتن وجيم في مصر والسعودية والإمارات', '2,400+ coaches and gyms across Egypt, Saudi Arabia and the UAE'),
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
    heading: b('إدارة المشتركين، تصميم برامج التدريب، والأنظمة الغذائية — باسمك.', 'Client management, training programmes and nutrition plans — under your brand.'),
    note: b(
      'مصممة للكباتن والجيمات في مصر والسعودية والإمارات — دعم عربي كامل وأسعار واضحة.',
      'Made for coaches and gyms in Egypt, Saudi Arabia and the UAE — full Arabic support and clear pricing.'
    ),
    cutoutLabel: b('جاهز للانطلاق', 'Ready to launch'),
  },

  pain: {
    eyebrow: b('قبل وبعد الفورمة', 'Before & after Elforma'),
    title: b('من متابعة المتدربين على واتساب... لنظام شغال بدالك.', 'From chasing clients on WhatsApp... to a system that runs itself.'),
    subtitle: b(
      'شوف الفرق بين إدارة المشتركين بالطريقة القديمة، وبين متابعة النتائج بشغل منظم على الفورمة.',
      'See the difference between managing clients the old way and tracking results in an organized way on Elforma.'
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
        label: b('1. ملف المتدرب', '1. Client Profile'),
        title: b('ملف المتدرب: صور التطور والقياسات في مكان واحد', 'Client profile: progress photos and measurements in one place'),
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
        title: b('تصميم برامج التدريب والأنظمة الغذائية في 3 دقايق', 'Training programmes and nutrition plans in three minutes'),
        desc: b(
          'اختار قالب، عدّل التمارين، والماكروز بتتحسب لوحدها. الخطة توصل للاعب في تطبيقه فوراً.',
          'Pick a template, tweak exercises, and macros calculate themselves. The plan reaches your client instantly.'
        ),
        bullets: [
          b('قوالب جاهزة لكل هدف: تنشيف أو تضخيم', 'Ready templates for cutting or bulking'),
          b('حساب السعرات والماكروز أوتوماتيك', 'Calories and macros calculated automatically'),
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
        title: b('متابعة النتائج وتحصيل الاشتراكات', 'Track results and collect subscriptions'),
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
    title: b('إدارة المشتركين وجداول التمرين والأنظمة الغذائية في مكان واحد', 'Client management, workout plans and meal plans in one place'),
    subtitle: b(
      'من أول التخطيط لحد التحصيل والمتابعة... الفورمة بتغطي الدورة الكاملة لشغلك.',
      'From planning to payments and follow-up... Elforma covers your entire workflow.'
    ),
    cards: [
      {
        title: b('ملف موحد لكل مشترك', 'One unified client profile'),
        desc: b(
          'قياسات، تاريخ InBody، صور التطور، إصابات وملاحظات... كل حاجة عن المتدرب في شاشة واحدة.',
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
        title: b('باني جداول التمرين والأنظمة الغذائية', 'Workout plan and meal plan builder'),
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
        title: b('متابعة نسبة الالتزام بالبيانات', 'Data-driven adherence tracking'),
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
          'دومين خاص، لوجو وألوانك، رابط دعوة باسمك، وقوالب تمرين وتغذية جاهزة لشغلك — والمتدرب بيدخل على تطبيقك إنت.',
          'Your own domain, logo and colours, an invite link in your name, and reusable workout and meal templates — clients open your app, not ours.'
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
    title: b('مصممة للأونلاين كوتشينج ومدربي الجيم وفرق الجيمات', 'Built for online coaching, personal trainers and gym teams'),
    subtitle: b(
      'مش كل مدرب شغله زي التاني. اختار أسلوبك وشوف الفورمة بتظبط معاك إزاي.',
      'Not every coach works the same. Pick your style and see how Elforma adapts.'
    ),
    tabs: [
      {
        label: b('مدربون أونلاين', 'Online coaches'),
        headline: b('أونلاين كوتشينج من أي مكان... بمتابعة كاملة', 'Online coaching from anywhere... with full follow-up'),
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
        label: b('مدربي الجيم', 'Personal trainers'),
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
        headline: b('إدارة الجيم والتحصيل في مكان واحد', 'Run your gym and collections in one place'),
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
      'الأسئلة اللي بيسألها كل مدرب قبل ما يبدأ. لو لسه عندك سؤال، فريقنا بيرد عليك في نفس يوم العمل.',
      'The questions coaches ask before they start. Still curious? Our team replies the same working day.'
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
          'أيوه. ارفع ملف الإكسيل وفريقنا يساعدك تنقل المشتركين والاشتراكات بأمان، ولو تاريخك كله على واتساب تقدر تبعت روابط دعوة وكل مشترك يبني ملفه بنفسه.',
          'Yes. Upload your Excel file and our team migrates clients and subscriptions safely — and if your history lives in WhatsApp, invite links let each client set up their own profile.'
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
          'فودافون كاش، إنستاباي، المحافظ الإلكترونية، بطاقات فيزا/ماستركارد، والتحويلات البنكية. والمشتركين من السعودية والإمارات يقدروا يدفعوا بالريال أو الدرهم أو الدولار عبر البطاقة أو التحويل.',
          'Vodafone Cash, InstaPay, e-wallets, Visa/Mastercard and bank transfers. Clients in Saudi Arabia and the UAE can pay in SAR, AED or USD by card or transfer.'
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
      {
        q: b('المشترك بيبدأ إزاي؟', 'How does a client get started?'),
        a: b(
          'بتبعتله رابط دعوة من المنصة على واتساب. يدوس، يعمل حسابه في تطبيقك في دقيقة، ويستلم جدول التمرين والنظام الغذائي على طول.',
          'You send an invite link from the platform on WhatsApp. They tap it, create their account in your app in a minute, and get their workout and meal plan instantly.'
        ),
      },
      {
        q: b('السعرات والماكروز بتتحسب لوحدها؟', 'Are calories and macros calculated automatically?'),
        a: b(
          'أيوه. تحدد الوزن والهدف ومستوى النشاط، والمنصة تحسب السعرات والماكروز وتقترح وجبات من مكتبة الأكل، وتراجع الأرقام مع كل تحديث للوزن.',
          'Yes. Enter weight, goal and activity level and the platform calculates calories and macros, suggests meals from the food library, and updates the numbers as weight changes.'
        ),
      },
      {
        q: b('أقدر أشغّل المنصة باسم براندي؟', 'Can I run the platform under my own brand?'),
        a: b(
          'أيوه. دومين خاص، لوجو وألوانك، رابط دعوة وصفحة دخول باسمك، وقوالب تمرين وتغذية بعلامتك — وباقة الأكاديمية بتشيل علامة الفورمة بالكامل.',
          'Yes. Your own domain, logo and colours, an invite link and login page in your name, and workout and meal templates branded to you — the Academy plan removes Elforma branding entirely.'
        ),
      },
      {
        q: b('وبعد الـ 14 يوم؟ والاشتراكات بتتجدد إزاي؟', 'What happens after the 14 days, and how do renewals work?'),
        a: b(
          'بعد التجربة تختار باقة وتكمل بنفس الحساب. اشتراكات مشتركيك بتتجدد بتنبيه قبل الميعاد ولينك دفع، ودفتر التحصيل بيوريك مين دفع ومين متأخر. مفيش ارتباط، وتقدر تلغي في أي وقت.',
          'After the trial you pick a plan and keep the same account. Your clients’ subscriptions renew with a reminder before the due date and a payment link, and the ledger shows who paid and who is late. No lock-in — cancel anytime.'
        ),
      },
      {
        q: b('أقدر أدير فرق جيمات وفروع متعددة؟', 'Can I manage gym teams and multiple branches?'),
        a: b(
          'أيوه. باقة الأكاديمية بتديك مقاعد للمدربين وصلاحيات لكل واحد، وتقارير نسبة التزام وتحصيل لكل فرع على حدة — يعني إدارة الجيم كلها من لوحة واحدة.',
          'Yes. The Academy plan gives you coach seats with per-coach permissions, plus adherence and collection reports for each branch — the whole gym run from one dashboard.'
        ),
      },
      {
        q: b('بتوفر قوالب جاهزة لتصميم برامج التدريب والأنظمة الغذائية؟', 'Do you offer ready templates for training programmes and meal plans?'),
        a: b(
          'أيوه. مكتبة قوالب جاهزة للتمرين والتغذية لكل هدف، تعدّل عليها وتبعتها باسمك في دقايق، وحساب السعرات والماكروز بيتم أوتوماتيك لكل متدرب.',
          'Yes. A library of ready workout and meal templates for every goal — adjust them and send them under your brand in minutes, with calories and macros calculated automatically per client.'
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
    socialLabel: b('حسابات الفورمة', 'Elforma on social'),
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
    sending: b('جاري الإرسال...', 'Sending…'),
    errorTitle: b('حصلت مشكلة وإحنا بنسجّل طلبك', 'Something went wrong saving your request'),
    errorBody: b(
      'جرب تاني بعد لحظة، أو ابعتلنا بياناتك على واتساب وهنكمل معاك من هناك.',
      'Try again in a moment, or send your details on WhatsApp and we’ll take it from there.'
    ),
    whatsappFallback: b('ابعت بياناتك على واتساب', 'Send my details on WhatsApp'),
    whatsappMessage: b(
      'عايز أبدأ تجربتي المجانية على الفورمة.\nالاسم: {name}\nعدد المتدربين: {trainees}',
      'I want to start my Elforma free trial.\nName: {name}\nTrainees: {trainees}'
    ),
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
    planBadge: b('اليوم 3', 'DAY 3'),
  },

  featuresPage: {
    metaTitle: b('المميزات | الفورمة', 'Features | Elforma'),
    metaDescription: b(
      'أربع ركائز في منصة واحدة: ملف متدرب موحد، باني خطط في 3 دقايق، تحصيل اشتراكات أوتوماتيك، وتطبيق موبايل بهويتك.',
      'Four pillars in one platform: a unified client profile, a three-minute plan builder, automated collection and a white-label trainee app.'
    ),
    eyebrow: b('المميزات', 'Features'),
    title: b('أربع ركائز لإدارة المشتركين والخطط والتحصيل', 'Four pillars for clients, plans and payments'),
    subtitle: b(
      'مش لستة أدوات... دي أساس يومك: ملف واحد لكل متدرب، خطة في 3 دقايق، تحصيل بيشتغل لوحده، وتطبيق باسمك.',
      'Not a list of tools... this is your working day: one client profile, a three-minute plan, collection that runs itself, and an app under your name.'
    ),
    badge: b('4 ركائز • منصة واحدة', '4 pillars • one platform'),
    index: b('01 / 04', '01 / 04'),
    pillars: [
      {
        label: b('الركيزة 01', 'Pillar 01'),
        title: b('ملف موحد لكل مشترك', 'One unified client profile'),
        desc: b(
          'قياسات، InBody، صور تطور، إصابات وملاحظات... كل حاجة عن المتدرب في شاشة واحدة بدل ما تدور في الواتساب والشيتات.',
          'Measurements, InBody, progress photos, injuries and notes... everything about a client on one screen instead of digging through WhatsApp and spreadsheets.'
        ),
        bullets: [
          b('قياسات وInBody بتاريخ كامل', 'Measurements and InBody with full history'),
          b('صور تطور ومقارنة قبل وبعد', 'Progress photos and before/after comparison'),
          b('إصابات وملاحظات محفوظة لكل متدرب', 'Injuries and notes saved per client'),
        ],
        mock: {
          kind: 'profile' as const,
          name: b('سلمى حسن', 'Salma Hassan'),
          avatar: b('س', 'S'),
          goal: b('هدف: تنشيف وتناسق', 'Goal: cut & tone'),
          status: b('تشيك إن اليوم', 'Checked in today'),
          chips: [b('InBody', 'InBody'), b('إصابة قديمة', 'Old injury'), b('ملاحظات', 'Notes')],
          metrics: [
            { label: b('الوزن', 'Weight'), value: '82', unit: b('كجم', 'kg') },
            { label: b('الدهون', 'Body fat'), value: '18', unit: b('%', '%') },
            { label: b('الالتزام', 'Adherence'), value: '92', unit: b('%', '%') },
          ],
          before: b('قبل 3 شهور', '3 months ago'),
          after: b('النهاردة', 'Today'),
          delta: b('-6.4 كجم', '-6.4 kg'),
        },
      },
      {
        label: b('الركيزة 02', 'Pillar 02'),
        title: b('باني جداول التمرين والأنظمة الغذائية في 3 دقايق', 'Workout and meal plan builder in three minutes'),
        desc: b(
          'قالب جاهز، عدّل التمارين، والماكروز بتتحسب لوحدها. الخطة توصل لتطبيق المتدرب على طول من غير PDF.',
          'Start from a template, tweak exercises, and macros calculate themselves. The plan lands in the trainee app instantly, no PDFs.'
        ),
        bullets: [
          b('قوالب جاهزة لكل هدف: تنشيف أو تضخيم', 'Ready templates for cutting or bulking'),
          b('حساب السعرات والماكروز أوتوماتيك', 'Calories and macros calculated automatically'),
          b('مكتبة تمارين وبدائل واسعة', 'A wide exercise library and swaps'),
        ],
        mock: {
          kind: 'plan' as const,
          planTitle: b('خطة سلمى • تنشيف', 'Salma’s plan • cutting'),
          badge: b('جاهزة للإرسال', 'Ready to send'),
          rows: [b('بنش برس', 'Bench press'), b('سكوات', 'Squat'), b('رفرفة دمبل', 'Dumbbell fly')],
          sets: ['4 × 10', '4 × 12', '3 × 15'],
          macrosTitle: b('الماكروز اليومية', 'Daily macros'),
          macros: [b('بروتين', 'Protein'), b('كارب', 'Carbs'), b('دهون', 'Fats')],
          macroValues: ['185g', '220g', '65g'],
          calories: b('2,450 سعرة', '2,450 kcal'),
          action: b('إرسال للمتدرب', 'Send to client'),
        },
      },
      {
        label: b('الركيزة 03', 'Pillar 03'),
        title: b('تحصيل الاشتراكات وتنبيهات التجديد', 'Subscription collection and renewal alerts'),
        desc: b(
          'لينكات دفع محلية، تنبيه قبل ما الاشتراك يخلص، ودفتر مالي واضح. مفيش مطاردة على الواتساب ولا تحصيل يدوي.',
          'Local payment links, an alert before a plan expires, and a clear ledger. No chasing on WhatsApp and no manual collection.'
        ),
        bullets: [
          b('فودافون كاش وإنستاباي وبطاقات', 'Vodafone Cash, InstaPay and cards'),
          b('تنبيهات تجديد قبل الميعاد', 'Renewal alerts before the due date'),
          b('دفتر تحصيل لكل شهر', 'A collection ledger for every month'),
        ],
        mock: {
          kind: 'billing' as const,
          title: b('اشتراكات نوفمبر', 'November subscriptions'),
          badge: b('متحصّل 92%', '92% collected'),
          rows: [
            { name: b('أحمد محمود', 'Ahmed Mahmoud'), amount: '1,200', status: b('مدفوع', 'Paid'), paid: true },
            { name: b('سارة علي', 'Sara Ali'), amount: '850', status: b('مستحق', 'Due'), paid: false },
            { name: b('محمد حسن', 'Mohamed Hassan'), amount: '1,500', status: b('مدفوع', 'Paid'), paid: true },
          ],
          reminder: b('ابعت تذكير للمتأخرين', 'Send reminders to late payers'),
          renewal: b('التجديد التلقائي: 1 ديسمبر', 'Auto-renewal: Dec 1'),
          totalLabel: b('إجمالي الشهر', 'Month total'),
          totalValue: b('48,500 ج.م', 'EGP 48,500'),
        },
      },
      {
        label: b('الركيزة 04', 'Pillar 04'),
        title: b('تطبيق موبايل بهويتك (White-Label)', 'A white-label mobile app'),
        desc: b(
          'دومين خاص، ألوانك ولوجو، رابط دعوة باسمك، وتطبيق على App Store و Google Play باسم أكاديميتك — وقوالب تمرين وتغذية تحمل علامتك. المتدرب بيحمّل تطبيقك إنت.',
          'Your own domain, colours and logo, an invite link in your name, and an app on the App Store and Google Play under your academy — with workout and meal templates carrying your brand. Clients download your app, not ours.'
        ),
        bullets: [
          b('دومين وصفحة هبوط باسمك', 'Your own domain and landing page'),
          b('هوية كاملة داخل التطبيق', 'Full brand identity inside the app'),
          b('تطبيق على المتجرين بهويتك', 'An app on both stores under your brand'),
        ],
        mock: {
          kind: 'brand' as const,
          badge: b('WHITE-LABEL', 'WHITE-LABEL'),
          appTitle: b('تطبيق أكاديميتك', 'Your academy app'),
          domainLabel: b('دومينك', 'Your domain'),
          domainValue: b('app.yourbrand.com', 'app.yourbrand.com'),
          paletteLabel: b('باليتك', 'Your palette'),
          storeNote: b('App Store • Google Play', 'App Store • Google Play'),
          greeting: b('أهلاً كريم 👋', 'Hi Karim 👋'),
          workout: b('تمرينة اليوم', 'Today’s workout'),
          progress: b('3 من 6 تمارين', '3 of 6 exercises'),
        },
      },
    ],
    noteTitle: b('الأربعة مع بعض... مش أربع أدوات', 'The four together... not four separate tools'),
    note: b(
      'ملف المتدرب بيغذي الخطة، الخطة بتغذي المتابعة، والمتابعة بتغذي التحصيل. كل خطوة مربوطة بالتانية.',
      'The profile feeds the plan, the plan feeds the check-ins, and the check-ins feed the collection. Every step is connected.'
    ),
    cta: b('جرّب الأربعة على شغلك', 'Try all four on your business'),
  },

  howPage: {
    metaTitle: b('كيف يعمل؟ | الفورمة', 'How it works | Elforma'),
    metaDescription: b(
      'رحلة واحدة من ناحية الكابتن ومن ناحية المتدرب: من فتح الحساب لحد التحصيل، في أربع خطوات واضحة.',
      'One journey from the coach side and the trainee side: from opening an account to collection, in four clear steps.'
    ),
    eyebrow: b('كيف يعمل؟', 'How it works'),
    title: b('شوفها من ناحية الكابتن... ومن ناحية المتدرب', 'See it from the coach side... and the trainee side'),
    subtitle: b(
      'بدّل بين النظارتين وشوف نفس الرحلة من الاتجاهين: من أول ما تفتح حسابك لحد ما التحصيل يوصل.',
      'Switch between both views and follow the same journey from either side: from opening your account to the payment landing.'
    ),
    badge: b('4 خطوات • نظارتين', '4 steps • two views'),
    index: b('02 / 04', '02 / 04'),
    toggleLabel: b('اختار النظرة', 'Choose a view'),
    views: [
      { id: 'coach', label: b('الكابتن', 'Coach'), note: b('إنت اللي بتدير', 'You run the show') },
      { id: 'trainee', label: b('المتدرب', 'Trainee'), note: b('اللي بيستلم', 'They receive it') },
    ],
    coachSteps: [
      {
        title: b('افتح حسابك وحدد هويتك', 'Open your account and set your identity'),
        desc: b(
          'دومين، ألوان، ولوجو... الفورمة بتبقى باسمك من أول دقيقة من غير أي كود.',
          'Domain, colours and logo... Elforma carries your name from minute one, with no code.'
        ),
        chip: b('5 دقايق', '5 minutes'),
      },
      {
        title: b('اجمع متدربينك في مكان واحد', 'Bring your clients into one place'),
        desc: b(
          'استورد شيت الإكسيل أو ابعت لينك الدعوة... وكل متدرب يبقى له ملف واشتراك واضح.',
          'Import your Excel sheet or send an invite link... every client gets a clear profile and subscription.'
        ),
        chip: b('استيراد آمن', 'Safe import'),
      },
      {
        title: b('ابنِ جداول التمرين والأنظمة الغذائية في 3 دقايق', 'Build workout and meal plans in three minutes'),
        desc: b(
          'اختار قالب، عدّل التمارين والماكروز، وابعت الخطة لتطبيق المتدرب بضغطة.',
          'Pick a template, adjust exercises and macros, and send the plan to the trainee app in one tap.'
        ),
        chip: b('قوالب جاهزة', 'Ready templates'),
      },
      {
        title: b('تابع النتائج وحصّل الاشتراكات من لوحة واحدة', 'Track results and collect subscriptions from one dashboard'),
        desc: b(
          'تشيك إن أسبوعي، تنبيهات للمتدربين الغائبين، وتحصيل أوتوماتيك من غير مطاردة.',
          'Weekly check-ins, alerts for inactive clients, and automated collection without chasing anyone.'
        ),
        chip: b('تحصيل أوتوماتيك', 'Automated collection'),
      },
    ],
    traineeSteps: [
      {
        title: b('استلم الدعوة على واتساب', 'Get the invite on WhatsApp'),
        desc: b('دوس على اللينك، اعمل حسابك في التطبيق، وخش على تمرينتك على طول.', 'Tap the link, create your account in the app, and go straight to your workout.'),
        chip: b('دقيقة واحدة', 'One minute'),
      },
      {
        title: b('شوف تمرينتك وخطتك', 'See your workout and plan'),
        desc: b('تمارين النهاردة، عدد الجلسات، والسعرات... كله واضح قدامك من غير أسئلة.', 'Today’s exercises, session count and calories... all clear in front of you, no questions needed.'),
        chip: b('كل يوم', 'Every day'),
      },
      {
        title: b('سجّل وزنك ووجباتك', 'Log your weight and meals'),
        desc: b('صور تقدم، قياسات، وسجل وجبات بضغطة واحدة — والفريق كله بيشوف فوراً.', 'Progress photos, measurements and a one-tap meal log — your coach sees it instantly.'),
        chip: b('ضغطة واحدة', 'One tap'),
      },
      {
        title: b('ابعت التشيك إن وكلم كابتنك', 'Send a check-in and talk to your coach'),
        desc: b('وزن وصور وملاحظات... الكابتن بيشوفها ويظبط خطتك على طول.', 'Weight, photos and notes... your coach reviews them and adjusts your plan right away.'),
        chip: b('أسبوعياً', 'Weekly'),
      },
    ],
    panels: {
      coach: {
        title: b('لوحة الكابتن', 'Coach console'),
        badge: b('مباشر', 'Live'),
        rows: [
          { name: b('سلمى حسن', 'Salma Hassan'), meta: b('تشيك إن اليوم', 'Checked in today'), value: b('92%', '92%') },
          { name: b('كريم عادل', 'Karim Adel'), meta: b('خطة جديدة', 'New plan'), value: b('88%', '88%') },
          { name: b('نور الشريف', 'Nour Sherif'), meta: b('اشتراك متأخر', 'Late renewal'), value: b('74%', '74%') },
        ],
        footerLabel: b('إيرادات الشهر', 'Monthly revenue'),
        footerValue: b('48,500 ج.م', 'EGP 48,500'),
      },
      trainee: {
        title: b('تطبيق المتدرب', 'Trainee app'),
        badge: b('النهاردة', 'Today'),
        rows: [
          { name: b('تمرينة صدر وتراي', 'Chest & triceps'), meta: b('6 تمارين', '6 exercises'), value: b('45 د', '45m') },
          { name: b('بروتين', 'Protein'), meta: b('الهدف اليومي', 'Daily target'), value: b('185g', '185g') },
          { name: b('تشيك إن الأسبوع', 'Weekly check-in'), meta: b('وزن وصور', 'Weight & photos'), value: b('جاهز', 'Ready') },
        ],
        footerLabel: b('الالتزام', 'Adherence'),
        footerValue: b('94%', '94%'),
      },
    },
    note: b(
      'نفس البيانات... شاشتين مختلفين. المتدرب بيشوف اللي يخصه بس، وإنت بتشوف كل حاجة.',
      'Same data... two different screens. The trainee only sees what is theirs, and you see everything.'
    ),
    cta: b('ابدأ من ناحيتك', 'Start from your side'),
  },

  pricingPage: {
    metaTitle: b('الأسعار | الفورمة', 'Pricing | Elforma'),
    metaDescription: b(
      'ثلاث باقات واضحة: ستارتر، برو، وأكاديمية. جرّب 14 يوم مجاناً من غير بطاقة ائتمانية، وبأسعار بالجنيه المصري.',
      'Three clear plans: Starter, Pro and Academy. Try 14 days free, no credit card, priced in Egyptian pounds.'
    ),
    eyebrow: b('الأسعار', 'Pricing'),
    title: b('باقة على قد شغلك... من غير مفاجآت', 'A plan that fits your business... no surprises'),
    subtitle: b(
      'اختار الباقة وابدأ 14 يوم مجاناً. كل الباقات فيها تطبيق المتدرب وباني الخطط والتحصيل.',
      'Pick a plan and start 14 days free. Every plan includes the trainee app, the plan builder and collection.'
    ),
    badge: b('14 يوم مجاناً', '14 days free'),
    index: b('03 / 04', '03 / 04'),
    popular: b('الأكثر اختياراً', 'Most popular'),
    footnote: b(
      'الأسعار بالجنيه المصري، والدفع متاح بفودافون كاش وإنستاباي والبطاقات والتحويل البنكي — ولعملائنا في الخليج بالريال أو الدرهم أو الدولار. تقدر تلغي في أي وقت من غير رسوم.',
      'Prices are in Egyptian pounds; pay by Vodafone Cash, InstaPay, card or bank transfer — GCC clients can also pay in SAR, AED or USD. Cancel anytime, no fees.'
    ),
    tiers: [
      {
        name: b('ستارتر', 'Starter'),
        english: b('STARTER', 'STARTER'),
        tagline: b('للكابتن اللي بيبدأ لوحده', 'For the coach starting solo'),
        audience: b('حتى 12 متدرب', 'Up to 12 trainees'),
        priceMonthly: 850,
        priceYearly: 680,
        features: [
          b('حتى 12 متدرب', 'Up to 12 trainees'),
          b('ملف موحد وباني خطط', 'Unified profile & plan builder'),
          b('تطبيق المتدرب', 'Trainee app'),
          b('تحصيل اشتراكات أساسي', 'Essential subscription collection'),
        ],
      },
      {
        name: b('برو', 'Pro'),
        english: b('PRO', 'PRO'),
        tagline: b('للكابتن اللي شغله بيكبر', 'For the coach scaling up'),
        audience: b('حتى 40 متدرب', 'Up to 40 trainees'),
        priceMonthly: 1750,
        priceYearly: 1400,
        features: [
          b('حتى 40 متدرب', 'Up to 40 trainees'),
          b('تحليلات وتقارير متقدمة', 'Advanced analytics & reports'),
          b('تنبيهات تجديد أوتوماتيك', 'Automated renewal alerts'),
          b('دومين وتطبيق بهويتك', 'Custom domain & branded app'),
          b('دعم أولوية', 'Priority support'),
        ],
      },
      {
        name: b('أكاديمية', 'Academy'),
        english: b('ACADEMY', 'ACADEMY'),
        tagline: b('للجيمات والأكاديميات', 'For gyms and academies'),
        audience: b('متدربين ومقاعد غير محدودة', 'Unlimited trainees & seats'),
        priceMonthly: 4500,
        priceYearly: 3600,
        features: [
          b('متدربين ومقاعد غير محدودة', 'Unlimited trainees & coach seats'),
          b('فروع وتقارير لكل فرع', 'Branches & per-branch reports'),
          b('White-Label كامل', 'Full white-label'),
          b('مدير حساب ودعم مخصص', 'Account manager & dedicated support'),
        ],
      },
    ],
    faqEyebrow: b('قبل ما تختار', 'Before you choose'),
    faqTitle: b('أسئلة بتتكرر قبل الاشتراك', 'Questions before you subscribe'),
    faqSubtitle: b(
      'كل حاجة عن الدفع والتجديد والإلغاء... في مكان واحد.',
      'Everything about billing, renewals and cancellation... in one place.'
    ),
  },

  trialPage: {
    metaTitle: b('ابدأ تجربتك المجانية | الفورمة', 'Start your free trial | Elforma'),
    metaDescription: b(
      'اكتب اسم براندك وشوف تطبيق متدربينك بيتولد، وفعّل تجربة 14 يوم مجاناً من غير بطاقة ائتمانية.',
      'Type your brand name, see your trainee app appear, and activate a 14-day free trial with no credit card.'
    ),
    eyebrow: b('تجربة مجانية 14 يوم', '14-day free trial'),
    title: b('اكتب اسم براندك... وشوف تطبيقك بيتولد', 'Type your brand name... watch your app appear'),
    subtitle: b(
      'من غير كود ومن غير انتظار. اكتب اسم أكاديميتك، شوف شكل تطبيق متدربينك، وبعدها فعّل حسابك التجريبي في دقيقتين.',
      'No code, no waiting. Type your academy name, see what your trainee app looks like, then activate your trial in two minutes.'
    ),
    badge: b('من غير بطاقة ائتمانية', 'No credit card'),
    index: b('04 / 04', '04 / 04'),
    brandLabel: b('اسم أكاديميتك أو براندك', 'Your academy or brand name'),
    brandPlaceholder: b('مثال: كابتن أحمد أو FitZone', 'e.g. Coach Ahmed or FitZone'),
    brandHint: b('التطبيق بيتغير مع كل حرف بتكتبه.', 'The app updates with every letter you type.'),
    preview: {
      fallback: b('براندك', 'Your brand'),
      deviceLabel: b('تطبيق المتدربين', 'Trainee app'),
      greeting: b('أهلاً كريم 👋', 'Hi Karim 👋'),
      workout: b('تمرينة صدر وتراي', 'Chest & triceps'),
      duration: b('6 تمارين • 45 دقيقة', '6 exercises • 45 min'),
      macros: b('2,450 سعرة • 185g بروتين', '2,450 kcal • 185g protein'),
      checked: b('تم التشيك إن', 'Check-in done'),
      progress: b('3 من 6 تمارين', '3 of 6 exercises'),
      domainLabel: b('دومينك', 'Your domain'),
      domainValue: b('app.yourbrand.com', 'app.yourbrand.com'),
      paletteLabel: b('هويتك', 'Your identity'),
      storeNote: b('iOS & Android بهويتك', 'iOS & Android under your brand'),
    },
    formTitle: b('فعّل تجربتك', 'Activate your trial'),
    formNote: b(
      'هنكلمك على واتساب خلال دقايق عشان نفعّل الحساب التجريبي.',
      'We will reach you on WhatsApp within minutes to activate the trial.'
    ),
    successBack: b('رجوع للصفحة الرئيسية', 'Back to the homepage'),
    includedTitle: b('كل ده من أول يوم', 'All of this from day one'),
    included: [
      b('14 يوم كاملة على حسابنا', '14 full days on us'),
      b('من غير بطاقة ائتمانية', 'No credit card required'),
      b('استيراد متدربينك من إكسيل', 'Import your clients from Excel'),
      b('دعم عربي على واتساب', 'Arabic support on WhatsApp'),
    ],
    testimonial: {
      quote: b(
        'من أول أسبوع بطلت أدور على رسايل... كل حاجة في مكانها والتحصيل بقى يوصلي لوحده.',
        'By week one I stopped chasing messages... everything is where it should be and payments arrive on their own.'
      ),
      name: b('كابتن أحمد', 'Coach Ahmed'),
      role: b('مدرب أونلاين • القاهرة', 'Online coach • Cairo'),
    },
  },
};

export type Content = typeof content;
