/* subjects.js — قائمة المواد. عشان تضيف مادة جديدة:
   1) اعمل فولدر content/<id>/ فيه شباتر HTML وملف data.js للأسئلة
   2) ضيف عنصر جديد في المصفوفة دي بنفس الشكل
   3) ضيف ملفات المادة في CORE_FILES جوه sw.js عشان تشتغل أوفلاين */
window.STUDY = {
 "site": {
  "name": "Study Book",
  "tag": "كل المواد في مكان واحد"
 },
 "subjects": [
  {
   "id": "selected-topics",
   "title": "Selected Topics in Scientific Computing",
   "short": "Selected Topics",
   "ar": "الموضوعات المختارة في الحوسبة العلمية",
   "meta": "بنها · FCAI · الفرقة التالتة · د. تامر عباسي",
   "accent": "teal",
   "data": "content/selected-topics/data.js",
   "data2": "content/selected-topics/data-extra.js",
   "chapters": [
    {
     "id": "p1",
     "num": "01",
     "ar": "الورقة المشروحة",
     "en": "The sheet · decoded",
     "file": "content/selected-topics/ch-01.html",
     "accent": "teal",
     "topics": [
      "t12",
      "t13",
      "t1c",
      "t14",
      "t15",
      "t16",
      "t17",
      "t18",
      "t19",
      "t1a",
      "t1b"
     ]
    },
    {
     "id": "p0",
     "num": "02",
     "ar": "المقدمة · الأساس والأنواع",
     "en": "Introduction · foundations and spectrum",
     "file": "content/selected-topics/ch-00.html",
     "accent": "teal",
     "topics": [
      "t01",
      "t02",
      "t03",
      "t04",
      "t05"
     ]
    },
    {
     "id": "p2",
     "num": "03",
     "ar": "المرحلة 0 · التأسيس",
     "en": "Phase 0 · Infrastructure setup",
     "file": "content/selected-topics/ch-02.html",
     "accent": "indigo",
     "topics": [
      "t21",
      "t22",
      "t23",
      "t24",
      "t25",
      "t26",
      "t27",
      "t28",
      "t29",
      "t2a",
      "t2b",
      "t2c",
     ]
    },
    {
     "id": "p3",
     "num": "04",
     "ar": "المرحلة 1 · المشكلة",
     "en": "Phase 1 · Problem formulation",
     "file": "content/selected-topics/ch-03.html",
     "accent": "amber",
     "topics": [
      "t31",
      "t32",
      "t33",
      "t34",
      "t35",
      "t36",
      "t37",
      "t38",
     ]
    },
    {
     "id": "p4",
     "num": "05",
     "ar": "المرحلة 2 · الداتا",
     "en": "Phase 2 · Data acquisition",
     "file": "content/selected-topics/ch-04.html",
     "accent": "rose",
     "topics": [
      "t41",
      "t42",
      "t43",
      "t44",
      "t45",
      "t46"
     ]
    },
    {
     "id": "p5",
     "num": "06",
     "ar": "المرحلة 3 · التنضيف",
     "en": "Phase 3 · Data wrangling",
     "file": "content/selected-topics/ch-05.html",
     "accent": "violet",
     "topics": [
      "t51",
      "t52",
      "t53",
      "t54",
      "t55",
      "t56"
     ]
    },
    {
     "id": "p6",
     "num": "07",
     "ar": "المرحلة 4 · الاستكشاف",
     "en": "Phase 4 · EDA & visualization",
     "file": "content/selected-topics/ch-06.html",
     "accent": "teal",
     "topics": [
      "t61",
      "t62",
      "t63",
      "t64",
      "t65",
      "t66"
     ]
    },
    {
     "id": "p7",
     "num": "08",
     "ar": "المرحلة 5 · الـ model",
     "en": "Phase 5 · Modeling",
     "file": "content/selected-topics/ch-07.html",
     "accent": "indigo",
     "topics": [
      "t71",
      "t72",
      "t73",
      "t74",
      "t75",
      "t76"
     ]
    },
    {
     "id": "p9",
     "num": "·",
     "ar": "الانحدار اللوجستي",
     "en": "Logistic Regression",
     "file": "content/selected-topics/ch-10.html",
     "accent": "indigo",
     "topics": [
      "t91",
      "t92",
      "t93",
      "t94",
      "t95"
     ]
    },
    {
     "id": "p8",
     "num": "09",
     "ar": "المرحلة 6 · الشرح والنشر",
     "en": "Phase 6 · Explainability & deployment",
     "file": "content/selected-topics/ch-08.html",
     "accent": "amber",
     "topics": [
      "t81",
      "t82",
      "t83",
      "t84",
      "t85",
      "t86"
     ]
    },
    {
     "id": "cheat",
     "num": "·",
     "ar": "الخلاصة",
     "en": "Cheat sheet",
     "file": "content/selected-topics/ch-09.html",
     "accent": "gold",
     "topics": []
    },
    {
     "id": "psummary",
     "num": "SUM",
     "ar": "ملخص المنهج كله",
     "en": "The whole subject, summarised",
     "file": "content/selected-topics/ch-11.html",
     "accent": "teal",
     "topics": [
      "sum1",
      "sum2",
      "sum3",
      "sum4",
      "sum5",
      "sum6",
      "sum7",
      "sum8",
      "sum9",
      "sum10",
      "sum11"
     ]
    },
    {
     "id": "qbank",
     "num": "Q",
     "ar": "\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0645\u0646\u0647\u062c \u0643\u0644\u0647",
     "en": "The question file",
     "file": "content/selected-topics/ch-12.html",
     "accent": "rose",
     "topics": [
      "q1",
      "q2",
      "q3",
      "q4",
      "q5",
      "q6",
      "q7",
      "q8",
      "q9",
      "q10"
     ]
    },
    {
     "id": "contents",
     "num": "·",
     "ar": "كل التوبيكس",
     "en": "Contents",
     "file": "content/selected-topics/index.html",
     "accent": "gold",
     "topics": []
    }
   ],
   "footer": {
    "title": "Selected Topics in Scientific Computing · Study Book",
    "en": "Built from Dr. Tamer A. Abassy's \"7 Phases — Customer Churn Prediction\" deck and the seven phase notebooks (00 → 06) of the telco-churn project · Benha University · FCAI",
    "ar": "المادة مبنية من سلايدات الدكتور والنوتبوكس ومتراجعة 🎯 بالتوفيق!"
   }
  },
  {
   "id": "os",
   "title": "Operating Systems",
   "short": "Operating Systems",
   "ar": "نظم التشغيل",
   "meta": "بنها · FCAI · الفرقة التالتة",
   "accent": "indigo",
   "data": "content/os/content/data.js",
   "chapters": [
    {
     "id": "ch-01",
     "num": "01",
     "ar": "الـ OS إيه أصلاً · المحاضرة الأولى",
     "en": "What an operating system is",
     "file": "content/os/ch-01.html",
     "accent": "indigo",
     "topics": [
      "o101",
      "o102",
      "o103",
      "o104",
      "o105",
      "o106",
      "o107",
      "o108",
      "o109",
      "o110",
      "o111",
      "o112",
      "o113",
      "o114"
     ]
    },
    {
     "id": "ch-02",
     "num": "02",
     "ar": "خدمات النظام والـ system calls",
     "en": "System services and system calls",
     "file": "content/os/ch-02.html",
     "accent": "indigo",
     "topics": [
      "o201",
      "o202",
      "o203",
      "o204",
      "o205",
      "o206",
      "o207"
     ]
    },
    {
     "id": "ch-03",
     "num": "03",
     "ar": "العملية والجدولة وإنشاؤها",
     "en": "The process, scheduling, creation",
     "file": "content/os/ch-03.html",
     "accent": "indigo",
     "topics": [
      "o301",
      "o302",
      "o303",
      "o304",
      "o305",
      "o306",
      "o307",
      "o308",
      "o309"
     ]
    },
    {
     "id": "ch-04",
     "num": "04",
     "ar": "الـ threads وجدولة المعالج",
     "en": "Threads and CPU scheduling",
     "file": "content/os/ch-04.html",
     "accent": "indigo",
     "topics": [
      "o401",
      "o402",
      "o403",
      "o404",
      "o405",
      "o406",
      "o407",
      "o408",
      "o409",
      "o410",
      "o411"
     ]
    },
    {
     "id": "ch-05",
     "num": "05",
     "ar": "الأولوية والدوران والمسائل",
     "en": "Priority, round robin, problems",
     "file": "content/os/ch-05.html",
     "accent": "indigo",
     "topics": [
      "o501",
      "o502",
      "o503",
      "o504",
      "o505",
      "o506",
      "o507",
      "o508",
      "o509"
     ]
    }
   ]
  },
  {
   "id": "software",
   "title": "Software Engineering",
   "short": "Software",
   "ar": "هندسة البرمجيات",
   "meta": "بنها · FCAI · الفرقة التالتة",
   "accent": "teal",
   "data": "content/software/data.js",
   "chapters": [
    {
     "id": "sw-01",
     "num": "01",
     "ar": "المحاضرة الأولى · المقدمة",
     "en": "Lecture 1: Introduction to software engineering",
     "file": "content/software/sw-01.html",
     "accent": "teal",
     "topics": ["s101","s102","s103","s104","s105","s106","s107","s108","s109","s10a","s10b"]
    },
    {
     "id": "sw-02",
     "num": "02",
     "ar": "المحاضرة التانية · عمليات التطوير",
     "en": "Lecture 2: Software processes",
     "file": "content/software/sw-02.html",
     "accent": "indigo",
     "topics": ["s201","s202","s203","s204","s205","s206","s207","s208"]
    },
    {
     "id": "sw-03",
     "num": "03",
     "ar": "المحاضرة التالتة · التطوير الرشيق",
     "en": "Lecture 3: Agile software development",
     "file": "content/software/sw-03.html",
     "accent": "teal",
     "topics": ["s301","s302","s303","s304","s305","s306","s307","s308","s309"]
    },
    {
     "id": "sw-04",
     "num": "04",
     "ar": "المحاضرة الرابعة · هندسة المتطلبات",
     "en": "Lecture 4: Requirements engineering",
     "file": "content/software/sw-04.html",
     "accent": "indigo",
     "topics": ["s401","s402","s403","s404","s405","s406","s407","s408","s409"]
    },
    {
     "id": "sw-05",
     "num": "05",
     "ar": "المحاضرة الخامسة · نمذجة النظام والـ use cases",
     "en": "Lecture 5: System modelling and use cases",
     "file": "content/software/sw-05.html",
     "accent": "teal",
     "topics": ["s501","s502","s503","s504","s505","s506","s507","s508","s509","s50a","s50b"]
    },
    {
     "id": "sw-06",
     "num": "06",
     "ar": "المحاضرة السادسة · رسم الأنشطة ورسم الحالة",
     "en": "Lecture 6: Activity and state diagrams",
     "file": "content/software/sw-06.html",
     "accent": "indigo",
     "topics": ["s601","s602","s603","s604","s605","s606","s607","s608"]
    },
    {
     "id": "sw-07",
     "num": "07",
     "ar": "المحاضرة السابعة · رسم التسلسل ورسم الكلاس",
     "en": "Lecture 7: Sequence and class diagrams",
     "file": "content/software/sw-07.html",
     "accent": "teal",
     "topics": ["s701","s702","s703","s704","s705","s706","s707","s708","s709"]
    },
    {
     "id": "sw-08",
     "num": "08",
     "ar": "المحاضرة التامنة · اختبار السوفتوير ١",
     "en": "Lecture 8: Software testing, part 1",
     "file": "content/software/sw-08.html",
     "accent": "indigo",
     "topics": ["s801","s802","s803","s804","s805","s806","s807"]
    },
    {
     "id": "sw-09",
     "num": "09",
     "ar": "المحاضرة التاسعة · اختبار السوفتوير ٢",
     "en": "Lecture 9: Software testing, part 2",
     "file": "content/software/sw-09.html",
     "accent": "teal",
     "topics": ["s901","s902","s903","s904","s905","s906"]
    }   ]
  },
  {
   "id": "db",
   "title": "Databases I",
   "short": "Databases",
   "ar": "قواعد البيانات",
   "meta": "بنها · FCAI · الفرقة التالتة",
   "accent": "indigo",
   "data": "content/db/data.js",
   "chapters": [
    {
     "id": "ch-01",
     "num": "01",
     "ar": "الشابتر الأول · التعريفات والخصائص والمستخدمون",
     "en": "Chapter 1: definitions, characteristics, users",
     "file": "content/db/ch-01.html",
     "accent": "indigo",
     "topics": [
      "b101",
      "b102",
      "b103",
      "b104",
      "b105",
      "b106",
      "b107"
     ]
    },
    {
     "id": "ch-02",
     "num": "02",
     "ar": "الشابتر التاني · الـ model العلائقي والقيود و SQL",
     "en": "Chapter 2: relational model, constraints, SQL",
     "file": "content/db/ch-02.html",
     "accent": "teal",
     "topics": [
      "b201",
      "b202",
      "b203",
      "b204",
      "b205",
      "b206",
      "b207",
      "b208",
      "b209",
      "b210",
      "b211"
     ]
    },
    {
     "id": "ch-03",
     "num": "03",
     "ar": "الجبر العلائقي والـ joins و SQL",
     "en": "Relational algebra, joins, SQL",
     "file": "content/db/ch-03.html",
     "accent": "indigo",
     "topics": [
      "b301",
      "b302",
      "b303",
      "b304",
      "b305",
      "b306",
      "b307",
      "b308",
      "b309"
     ]
    },
    {
     "id": "ch-04",
     "num": "04",
     "ar": "التكرار والاعتماد الوظيفي والصور الطبيعية",
     "en": "Redundancy, functional dependencies, normal forms",
     "file": "content/db/ch-04.html",
     "accent": "teal",
     "topics": [
      "b401",
      "b402",
      "b403",
      "b404",
      "b405",
      "b406",
      "b407",
      "b408",
      "b409"
     ]
    }
,
    {
     "id": "ch-05",
     "num": "05",
     "ar": "الشابتر الخامس · قاموس التعريفات",
     "en": "Chapter 5: the dictionary of definitions",
     "file": "content/db/ch-05.html",
     "accent": "indigo",
     "topics": ["b501","b502","b503","b504"]
    },
    {
     "id": "ch-06",
     "num": "06",
     "ar": "الشابتر السادس · model الكيانات والعلاقات · للمعرفة فقط",
     "en": "Chapter 6: ER models (knowledge only)",
     "file": "content/db/ch-06.html",
     "accent": "amber",
     "topics": []
    }
   ]
  }
 ]
};
