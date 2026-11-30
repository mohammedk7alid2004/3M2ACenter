import { useCallback, useEffect, useState } from 'react';
import type { Language } from '@/types/landing';

const STORAGE_KEY = 'educenter.landing.lang';

export const translations = {
  en: {
    brandFallback: '3M2A EduCenter',
    nav: {
      features: 'Features',
      about: 'About',
      team: 'Our Team',
      faq: 'FAQ',
      contact: 'Contact',
      privacy: 'Privacy Policy',
      downloadApp: 'Get the App',
    },
    hero: {
      badge: 'Official Mobile & Center Learning Platform',
      titleStart: 'Smarter Center Learning,',
      titleHighlight: 'Right in Your Pocket',
      subtitle:
        'Stay connected with class schedules, instant QR attendance check-in, HD study materials, and real-time notifications—built for students and educational centers.',
      googlePlaySmall: 'GET IT ON',
      googlePlay: 'Google Play',
      appStoreSmall: 'Download on the',
      appStore: 'App Store',
      comingSoonNote: 'Store link will be active upon release. Contact center admin for early APK access.',
      exploreFeatures: 'Explore Features',
      metrics: [
        { value: 'QR', label: 'Instant Session Check-in' },
        { value: '24/7', label: 'Video & PDF Materials' },
        { value: 'Live', label: 'Push Class Alerts' },
      ],
    },
    phone: {
      welcome: 'Welcome back, Student',
      nextClass: 'Next Class Today',
      subject: 'Physics — Secondary 3',
      time: '04:00 PM · Hall B2',
      qrTitle: 'Digital Attendance Pass',
      qrSubtitle: 'Scan at classroom entrance',
      materialsTitle: 'Latest Materials',
      material1: 'Chapter 3 Summary.pdf',
      material2: 'Electromagnetism Lecture.mp4',
      notifTitle: 'New session material uploaded',
    },
    banners: {
      eyebrow: 'Latest Announcements',
      title: 'Featured Center Highlights',
      visitLink: 'Open Link',
    },
    features: {
      eyebrow: 'Why 3M2A EduCenter',
      title: 'Everything Students Need to Succeed',
      subtitle:
        'Designed cleanly for daily classroom routines, exam readiness, and instant center communication.',
      items: [
        {
          title: 'Smart QR Attendance',
          desc: 'Fast, contactless classroom check-in using your personal QR card with instant late & attendance status.',
        },
        {
          title: 'Schedules & Groups',
          desc: 'Always know your upcoming lesson times, halls, instructors, and weekly group sessions.',
        },
        {
          title: 'Study Materials Library',
          desc: 'Access organized PDF summaries, recorded video explanations, and high-res diagrams anytime.',
        },
        {
          title: 'Real-Time Notifications',
          desc: 'Receive instant push alerts for schedule updates, newly added materials, and center announcements.',
        },
        {
          title: 'Verified Student Profiles',
          desc: 'Keep student academic level, grade, and enrolled groups synchronized directly with the center.',
        },
        {
          title: 'Privacy & Data Security',
          desc: 'Encrypted communication, strict role-based access, and transparent data deletion controls.',
        },
      ],
    },
    steps: {
      eyebrow: 'Simple Onboarding',
      title: 'Start in 3 Easy Steps',
      items: [
        {
          step: '01',
          title: 'Install the App',
          desc: 'Download 3M2A EduCenter from Google Play or the App Store onto your smartphone.',
        },
        {
          step: '02',
          title: 'Sign In With Center Account',
          desc: 'Use the credentials provided by your center administration to sync your enrolled groups.',
        },
        {
          step: '03',
          title: 'Track Classes & Study',
          desc: 'Scan your QR code at class entrance, review materials, and never miss an announcement.',
        },
      ],
    },
    about: {
      eyebrow: 'About the Platform',
      fallbackTitle: 'Empowering Modern Educational Centers',
      fallbackDescription:
        '3M2A EduCenter bridges traditional classroom excellence with digital convenience—bringing structured schedules, transparent attendance tracking, and accessible study materials to every student.',
      watchVideo: 'Watch Overview',
    },
    team: {
      eyebrow: 'Our Team',
      title: 'Dedicated Team & Instructors',
      subtitle: 'Experienced educators and administrators committed to guiding student progress.',
      fallbackMembers: [
        {
          name: 'Academic Supervision',
          role: 'Curriculum & Quality',
          desc: 'Designing structured study plans, materials, and continuous student evaluation.',
          initials: 'AS',
        },
        {
          name: 'Senior Educators',
          role: 'Subject Specialists',
          desc: 'Delivering interactive classroom sessions, recorded explanations, and exam reviews.',
          initials: 'SE',
        },
        {
          name: 'Student Affairs Team',
          role: 'Attendance & Scheduling',
          desc: 'Coordinating group schedules, QR check-in support, and real-time parent updates.',
          initials: 'SA',
        },
        {
          name: 'Technical Support',
          role: 'Platform & Mobile App',
          desc: 'Ensuring smooth access to the 3M2A app, notifications, and digital learning tools.',
          initials: 'TS',
        },
      ],
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Frequently Asked Questions',
      subtitle: 'Helpful answers about downloading, signing in, and using the 3M2A mobile application.',
      fallbackItems: [
        {
          q: 'How do I get my student login credentials?',
          a: 'Your educational center creates and activates your account upon enrollment and provides your email and password or recovery instructions.',
        },
        {
          q: 'How does QR attendance check-in work?',
          a: 'Open your Student QR Pass inside the app and scan it at your classroom entrance within the scheduled session window.',
        },
        {
          q: 'Can I watch videos and download PDF materials in the app?',
          a: 'Yes. Enrolled students can view PDF sheets, images, and lesson videos shared for their level, grade, or group.',
        },
        {
          q: 'How can I request account or data deletion?',
          a: 'You can submit an account deletion request anytime via our Account & Data Deletion page or by contacting your center support.',
        },
      ],
    },
    contact: {
      eyebrow: 'Support & Contact',
      title: 'Need Help? Reach Out Anytime',
      subtitle:
        'Questions about Google Play app access, student registration, or technical support? Send us a message directly.',
      phoneLabel: 'Phone Support',
      hoursLabel: 'Working Hours',
      locationsLabel: 'Center Locations',
      fallbackHours: 'Saturday – Thursday, 09:00 AM – 09:00 PM',
      form: {
        name: 'Full Name',
        namePlaceholder: 'Enter your full name',
        email: 'Email Address',
        emailPlaceholder: 'you@example.com',
        phone: 'Phone Number',
        phonePlaceholder: '1012345678',
        subject: 'Subject',
        subjectPlaceholder: 'App support / Student inquiry',
        message: 'Message',
        messagePlaceholder: 'Write your message here...',
        submit: 'Send Message',
        sending: 'Sending...',
        success: 'Thank you! Your message has been sent to our support team.',
        errorGeneric: 'Could not send your message. Please check your details and try again.',
        validationRequired: 'Please fill in all required fields.',
      },
    },
    footer: {
      tagline: 'Smart educational management and student companion platform.',
      product: 'Platform',
      legal: 'Store & Legal Links',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      refund: 'Refund & Cancellation Policy',
      help: 'Help & App Support',
      accountDeletion: 'Account & Data Deletion',
      rights: 'All rights reserved.',
    },
    legalPages: {
      backHome: 'Back to Home',
      loading: 'Loading latest policy from center...',
      lastUpdated: 'Last updated',
      fallbackNotice: 'Official policy summary for 3M2A EduCenter mobile application.',
      pages: {
        'privacy-policy': {
          title: 'Privacy Policy',
          subtitle: 'How 3M2A EduCenter collects, protects, and handles student and user data.',
          sections: [
            {
              heading: '1. Information We Collect',
              body: 'We collect only the academic and contact information required to deliver educational services: full name, email address, phone number, enrolled groups, education level/grade, and attendance records.',
            },
            {
              heading: '2. How We Use Information',
              body: 'Your information is used strictly to verify student identity, record session attendance via QR codes, grant access to grade-appropriate study materials, and deliver class notifications via Firebase Cloud Messaging.',
            },
            {
              heading: '3. Data Sharing & Security',
              body: 'We never sell personal data to third parties. All communication between the mobile app and EduCenter servers is encrypted over HTTPS, and data access is restricted by role-based permissions.',
            },
            {
              heading: '4. Data Retention & Deletion',
              body: 'Users may request account or personal data deletion at any time through our Account Deletion page or by contacting center administration directly.',
            },
          ],
        },
        terms: {
          title: 'Terms & Conditions',
          subtitle: 'Guidelines for using the 3M2A EduCenter mobile application and portal.',
          sections: [
            {
              heading: '1. Account Usage',
              body: 'Accounts are issued for registered center students, teachers, and staff. Account credentials and QR attendance passes are personal and must not be shared with others.',
            },
            {
              heading: '2. Study Materials Intellectual Property',
              body: 'Uploaded PDFs, videos, and images are provided strictly for personal educational study by enrolled students and may not be redistributed commercially.',
            },
            {
              heading: '3. Service Updates',
              body: 'EduCenter may update app features, schedules, or policies to maintain platform reliability and academic integrity.',
            },
          ],
        },
        'refund-policy': {
          title: 'Cancellation & Refund Policy',
          subtitle: 'Center enrollment cancellation and tuition refund guidelines.',
          sections: [
            {
              heading: '1. Enrollment Adjustments',
              body: 'Group transfers and schedule changes are coordinated directly with your educational center administration prior to monthly cycles.',
            },
            {
              heading: '2. Refunds',
              body: 'Refund eligibility depends on attendance history and the educational center administrative schedule. Contact support with your student ID for assistance.',
            },
          ],
        },
        help: {
          title: 'Help & App Support',
          subtitle: 'Troubleshooting guide and support contact details for Google Play users.',
          sections: [
            {
              heading: '1. Login & Password Recovery',
              body: 'If you forgot your password, tap "Forgot Password" in the app or ask your center administrator to reset your credentials.',
            },
            {
              heading: '2. Notification Permissions',
              body: 'Allow push notification permissions on Android/iOS so you immediately receive schedule changes and newly uploaded study materials.',
            },
            {
              heading: '3. Contact Technical Support',
              body: 'For any bugs or account issues, reach out using the Contact Us form on the home page or call the center phone numbers listed there.',
            },
          ],
        },
        'account-deletion': {
          title: 'Account & Data Deletion',
          subtitle:
            'Request permanent removal of your 3M2A EduCenter account and associated personal data.',
          sections: [
            {
              heading: '1. How to Request Account Deletion',
              body: 'Submit a deletion request via our Contact Support form using your registered email address and phone number with the subject "Account Deletion Request", or contact your center administration directly.',
            },
            {
              heading: '2. What Data Is Deleted',
              body: 'Upon verification, we permanently deactivate login access and remove or anonymize personal profile details, device push tokens, and contact information within 7 business days, unless retention is required by law or active academic records.',
            },
          ],
        },
      },
    },
  },
  ar: {
    brandFallback: '3M2A إديو سنتر',
    nav: {
      features: 'المميزات',
      about: 'عن المنصة',
      team: 'فريق العمل',
      faq: 'الأسئلة الشائعة',
      contact: 'تواصل معنا',
      privacy: 'سياسة الخصوصية',
      downloadApp: 'حمّل التطبيق',
    },
    hero: {
      badge: 'المنصة الرسمية للتعليم الذكي ومتابعة الطلاب',
      titleStart: 'تجربة تعليمية أذكى،',
      titleHighlight: 'بين يديك في كل وقت',
      subtitle:
        'تابع جدول حصصك، سجّل حضورك فورًا بالـ QR، احصل على جميع المذكرات والفيديوهات التعليمية، واستقبل تنبيهات السنتر لحظة بلحظة في تطبيق واحد.',
      googlePlaySmall: 'متوفر على',
      googlePlay: 'Google Play',
      appStoreSmall: 'حمّله من',
      appStore: 'App Store',
      comingSoonNote: 'سيتم تفعيل رابط المتجر فور النشر. تواصل مع إدارة السنتر للوصول المبكر.',
      exploreFeatures: 'استكشف المميزات',
      metrics: [
        { value: 'QR', label: 'تسجيل حضور فوري' },
        { value: '24/7', label: 'فيديوهات وملفات PDF' },
        { value: 'مباشر', label: 'إشعارات الحصص الفورية' },
      ],
    },
    phone: {
      welcome: 'أهلاً بك، عزيزي الطالب',
      nextClass: 'الحصة القادمة اليوم',
      subject: 'الفيزياء — الصف الثالث الثانوي',
      time: '04:00 مساءً · قاعة B2',
      qrTitle: 'بطاقة الحضور الرقمية',
      qrSubtitle: 'امسح الكود عند بوابة القاعة',
      materialsTitle: 'أحدث المواد العلمية',
      material1: 'ملخص الفصل الثالث.pdf',
      material2: 'شرح الكهرومغناطيسية.mp4',
      notifTitle: 'تم رفع مادة علمية جديدة',
    },
    banners: {
      eyebrow: 'أحدث الإعلانات',
      title: 'عروض وإعلانات السنتر',
      visitLink: 'افتح الرابط',
    },
    features: {
      eyebrow: 'لماذا 3M2A EduCenter',
      title: 'كل ما يحتاجه الطالب للتفوق',
      subtitle:
        'تجربة متكاملة تجمع بين الحضور المنظم، الجداول الواضحة، والمحتوى التعليمي المتاح في أي وقت.',
      items: [
        {
          title: 'حضور ذكي بالـ QR',
          desc: 'تسجيل حضور سريع بدون تلامس عبر بطاقة الـ QR الخاصة بك مع متابعة دقيقة لحالة التأخير والغياب.',
        },
        {
          title: 'الجداول والمجموعات',
          desc: 'تعرّف على مواعيد حصصك الأسبوعية والقاعات والمدرسين بشكل واضح ومنظم دائمًا.',
        },
        {
          title: 'مكتبة المواد العلمية',
          desc: 'استعرض وحمّل ملخصات PDF، شروحات الفيديو، والصور التوضيحية المخصصة لصفك ومجموعتك.',
        },
        {
          title: 'إشعارات فورية لحظية',
          desc: 'تنبيهات مباشرة عند تغيير المواعيد أو إضافة ملفات دراسية جديدة أو إعلانات الإدارة.',
        },
        {
          title: 'ملف طالب متكامل',
          desc: 'ربط مباشر للمرحلة الدراسية والصف والمجموعات المسجّل بها مع نظام السنتر.',
        },
        {
          title: 'أمان وخصوصية عالية',
          desc: 'اتصال مشفّر وصلاحيات وصول محكمة مع التزام كامل بمعايير الخصوصية وحذف البيانات.',
        },
      ],
    },
    steps: {
      eyebrow: 'خطوات بسيطة',
      title: 'ابدأ في 3 خطوات فقط',
      items: [
        {
          step: '01',
          title: 'حمّل التطبيق',
          desc: 'ثبّت تطبيق 3M2A EduCenter من متجر Google Play أو App Store على هاتفك.',
        },
        {
          step: '02',
          title: 'سجّل الدخول بحسابك',
          desc: 'استخدم بيانات الحساب المفعّل من إدارة السنتر لمزامنة مجموعاتك وجداولك تلقائيًا.',
        },
        {
          step: '03',
          title: 'تابع حصصك وذاكر بسهولة',
          desc: 'امسح كود الحضور في القاعة، ذاكر من المكتبة الرقمية، وتابع التنبيهات أولًا بأول.',
        },
      ],
    },
    about: {
      eyebrow: 'عن المنصة',
      fallbackTitle: 'نحو إدارة تعليمية عصرية ومتصلة',
      fallbackDescription:
        'تجمع منصة 3M2A EduCenter بين جودة التعليم المباشر وسهولة الأدوات الرقمية لتوفير متابعة دقيقة للحضور وجدولة الحصص وإتاحة المواد الدراسية لكل طالب.',
      watchVideo: 'شاهد الفيديو التعريفي',
    },
    team: {
      eyebrow: 'فريق العمل',
      title: 'نخبة المعلمين والإدارة',
      subtitle: 'فريق متخصص لدعم الطلاب وتقديم أفضل تجربة تعليمية منظمة.',
      fallbackMembers: [
        {
          name: 'الإشراف الأكاديمي',
          role: 'تطوير المناهج والجودة',
          desc: 'إعداد الخطط الدراسية والمذكرات ومتابعة مستوى التقدم التعليمي للطلاب.',
          initials: 'أك',
        },
        {
          name: 'نخبة المدرسين',
          role: 'متخصصو المواد الدراسية',
          desc: 'تقديم الحصص التفاعلية والشروحات المصورة والمراجعات النهائية باحترافية.',
          initials: 'م',
        },
        {
          name: 'شؤون الطلاب',
          role: 'الجداول ومتابعة الحضور',
          desc: 'تنظيم المجموعات ومتابعة الحضور بالـ QR والتنسيق المستمر مع أولياء الأمور.',
          initials: 'ط',
        },
        {
          name: 'الدعم الفني',
          role: 'المنصة وتطبيق الهاتف',
          desc: 'تقديم المساعدة التقنية الفورية لضمان أفضل تجربة استخدام للتطبيق والإشعارات.',
          initials: 'د',
        },
      ],
    },
    faq: {
      eyebrow: 'الأسئلة الشائعة',
      title: 'إجابات سريعة لاستفساراتك',
      subtitle: 'أكثر الأسئلة تكرارًا حول تحميل التطبيق وتسجيل الدخول واستخدام الخدمات.',
      fallbackItems: [
        {
          q: 'كيف أحصل على بيانات تسجيل الدخول الخاصة بي؟',
          a: 'تقوم إدارة السنتر بإنشاء وتفعيل حساب الطالب عند التسجيل وتزويدك بالبريد الإلكتروني وكلمة المرور.',
        },
        {
          q: 'كيف يعمل تسجيل الحضور بالباركود (QR)؟',
          a: 'افتح بطاقة الـ QR من التطبيق ووجّهها إلى جهاز المسح عند دخول القاعة خلال فترة الحصة.',
        },
        {
          q: 'هل يمكنني مشاهدة الفيديوهات وفتح ملفات PDF من التطبيق؟',
          a: 'نعم، تتيح المكتبة التعليمية عرض وتحميل الملفات والفيديوهات المخصصة لصفك ومجموعتك.',
        },
        {
          q: 'كيف أطلب حذف حسابي أو بياناتي؟',
          a: 'يمكنك تقديم طلب حذف الحساب في أي وقت عبر صفحة حذف الحساب والبيانات أو بالتواصل المباشر مع إدارة السنتر.',
        },
      ],
    },
    contact: {
      eyebrow: 'الدعم والتواصل',
      title: 'هل لديك استفسار؟ تواصل معنا',
      subtitle:
        'للاستفسار عن التطبيق على متجر Google Play أو التسجيل أو الدعم الفني، أرسل رسالتك وسيتواصل معك فريقنا.',
      phoneLabel: 'أرقام التواصل',
      hoursLabel: 'ساعات العمل',
      locationsLabel: 'فروع السنتر',
      fallbackHours: 'السبت – الخميس، 09:00 صباحًا – 09:00 مساءً',
      form: {
        name: 'الاسم الكامل',
        namePlaceholder: 'أدخل اسمك الكامل',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'you@example.com',
        phone: 'رقم الهاتف',
        phonePlaceholder: '1012345678',
        subject: 'الموضوع',
        subjectPlaceholder: 'دعم التطبيق / استفسار طلابي',
        message: 'الرسالة',
        messagePlaceholder: 'اكتب رسالتك هنا...',
        submit: 'إرسال الرسالة',
        sending: 'جارٍ الإرسال...',
        success: 'شكرًا لك! تم إرسال رسالتك إلى فريق الدعم بنجاح.',
        errorGeneric: 'تعذّر إرسال الرسالة حاليًا. يرجى مراجعة البيانات والمحاولة مرة أخرى.',
        validationRequired: 'يرجى ملء جميع الحقول المطلوبة.',
      },
    },
    footer: {
      tagline: 'منصة ذكية لإدارة المراكز التعليمية ورفيق الطالب الرقمي.',
      product: 'المنصة',
      legal: 'روابط المتجر والسياسات',
      privacy: 'سياسة الخصوصية',
      terms: 'الشروط والأحكام',
      refund: 'سياسة الإلغاء والاسترداد',
      help: 'المساعدة والدعم الفني',
      accountDeletion: 'حذف الحساب والبيانات',
      rights: 'جميع الحقوق محفوظة.',
    },
    legalPages: {
      backHome: 'العودة للرئيسية',
      loading: 'جارٍ تحميل السياسة من السنتر...',
      lastUpdated: 'آخر تحديث',
      fallbackNotice: 'ملخص السياسة الرسمية الخاصة بتطبيق 3M2A EduCenter على الهواتف الذكية.',
      pages: {
        'privacy-policy': {
          title: 'سياسة الخصوصية',
          subtitle: 'كيف يقوم تطبيق 3M2A EduCenter بجمع وحماية واستخدام بيانات المستخدمين.',
          sections: [
            {
              heading: '1. البيانات التي نجمعها',
              body: 'نجمع فقط البيانات التعليمية والتواصلية اللازمة لتقديم الخدمة: الاسم الكامل، البريد الإلكتروني، رقم الهاتف، المرحلة والصف الدراسي، المجموعات، وسجلات الحضور.',
            },
            {
              heading: '2. كيفية استخدام البيانات',
              body: 'تُستخدم البيانات للتحقق من هوية الطالب، تسجيل الحضور عبر الـ QR، إتاحة المواد العلمية المناسبة للصف، وإرسال تنبيهات الحصص عبر Firebase Cloud Messaging.',
            },
            {
              heading: '3. مشاركة البيانات والأمان',
              body: 'لا نبيع بياناتك الشخصية لأي طرف ثالث. تتم جميع الاتصالات عبر بروتوكول HTTPS المشفّر وتخضع الصلاحيات لضوابط وصول صارمة.',
            },
            {
              heading: '4. الاحتفاظ بالبيانات وحذفها',
              body: 'يحق للمستخدم طلب حذف حسابه وبياناته الشخصية في أي وقت عبر صفحة حذف الحساب والبيانات أو بالتواصل مع إدارة السنتر.',
            },
          ],
        },
        terms: {
          title: 'الشروط والأحكام',
          subtitle: 'ضوابط استخدام تطبيق وبوابة 3M2A EduCenter.',
          sections: [
            {
              heading: '1. استخدام الحساب',
              body: 'الحسابات مخصصة للطلاب والمعلمين والموظفين المسجّلين في السنتر. بيانات الدخول وبطاقة الـ QR شخصية ولا يجوز مشاركتها مع الغير.',
            },
            {
              heading: '2. حقوق المواد التعليمية',
              body: 'جميع ملفات الـ PDF والفيديوهات والصور مخصصة للدراسة الشخصية فقط ولا يُسمح بإعادة نشرها أو توزيعها تجاريًا.',
            },
            {
              heading: '3. تحديث الخدمة',
              body: 'تحتفظ المنصة بحق تطوير المزايا أو تحديث الجداول والسياسات بما يضمن استقرار الخدمة وجودة العملية التعليمية.',
            },
          ],
        },
        'refund-policy': {
          title: 'سياسة الإلغاء والاسترداد',
          subtitle: 'ضوابط إلغاء الاشتراك واسترداد الرسوم في السنتر.',
          sections: [
            {
              heading: '1. تعديل المجموعات والاشتراكات',
              body: 'يتم تنسيق التحويل بين المجموعات أو تعديل المواعيد عبر إدارة السنتر قبل بدء الدورة الشهرية.',
            },
            {
              heading: '2. استرداد الرسوم',
              body: 'تخضع طلبات الاسترداد لسجل الحضور واللوائح الإدارية للسنتر. يرجى التواصل مع الدعم الفني برقم الطالب للمراجعة.',
            },
          ],
        },
        help: {
          title: 'المساعدة والدعم الفني',
          subtitle: 'دليل الاستخدام ووسائل الدعم الفني لمستخدمي متجر Google Play.',
          sections: [
            {
              heading: '1. تسجيل الدخول واستعادة كلمة المرور',
              body: 'في حال نسيان كلمة المرور استخدم خيار استعادة كلمة المرور داخل التطبيق أو تواصل مع إدارة السنتر.',
            },
            {
              heading: '2. تفعيل الإشعارات',
              body: 'تأكد من السماح بصلاحية الإشعارات على جهازك لاستقبال مواعيد الحصص والمواد العلمية الجديدة فورًا.',
            },
            {
              heading: '3. التواصل مع الدعم الفني',
              body: 'لأي استفسار أو بلاغ تقني، استخدم نموذج تواصل معنا في الصفحة الرئيسية أو اتصل بأرقام السنتر الموضحة.',
            },
          ],
        },
        'account-deletion': {
          title: 'طلب حذف الحساب والبيانات',
          subtitle: 'إجراءات الحذف الدائم لحسابك وبياناتك الشخصية في 3M2A EduCenter.',
          sections: [
            {
              heading: '1. كيفية تقديم طلب الحذف',
              body: 'أرسل طلبًا عبر نموذج تواصل معنا بالبريد الإلكتروني ورقم الهاتف المسجّلين مع عنوان "طلب حذف حساب"، أو تواصل مباشرة مع إدارة السنتر.',
            },
            {
              heading: '2. البيانات التي يتم حذفها',
              body: 'بعد التحقق من الهوية، يتم تعطيل الحساب وحذف بيانات الملف الشخصي وتوكن الإشعارات وبيانات التواصل خلال 7 أيام عمل، باستثناء ما يتطلبه القانون أو السجلات الأكاديمية الملزمة.',
            },
          ],
        },
      },
    },
  },
} as const;

export function useLanguage() {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  return {
    lang,
    setLang: setLangState,
    toggleLang,
    t: translations[lang],
  };
}
