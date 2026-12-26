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
     "ar": "الورقة والخطوات",
     "en": "The sheet & its steps",
     "file": "content/selected-topics/ch-01.html",
     "accent": "teal",
     "topics": [
      "t11",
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
     "id": "p2",
     "num": "01",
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
      "t28"
     ]
    },
    {
     "id": "p3",
     "num": "02",
     "ar": "المرحلة 1 · المشكلة",
     "en": "Phase 1 · Problem formulation",
     "file": "content/selected-topics/ch-03.html",
     "accent": "amber",
     "topics": [
      "t31",
      "t32",
      "t33",
      "t34",
      "t35"
     ]
    },
    {
     "id": "p4",
     "num": "03",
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
     "num": "04",
     "ar": "المرحلة 3 · التنضيف",
     "en": "Phase 3 · Data wrangling",
     "file": "content/selected-topics/ch-05.html",
     "accent": "violet",
     "topics": [
      "t51",
      "t52",
      "t53",
      "t54",
      "t55"
     ]
    },
    {
     "id": "p6",
     "num": "05",
     "ar": "المرحلة 4 · الاستكشاف",
     "en": "Phase 4 · EDA & visualization",
     "file": "content/selected-topics/ch-06.html",
     "accent": "teal",
     "topics": [
      "t61",
      "t62",
      "t63",
      "t64"
     ]
    },
    {
     "id": "p7",
     "num": "06",
     "ar": "المرحلة 5 · الموديل",
     "en": "Phase 5 · Modeling",
     "file": "content/selected-topics/ch-07.html",
     "accent": "indigo",
     "topics": [
      "t71",
      "t72",
      "t73",
      "t74",
      "t75",
      "t76",
      "t77"
     ]
    },
    {
     "id": "p8",
     "num": "07",
     "ar": "المرحلة 6 · الشرح والنشر",
     "en": "Phase 6 · Explainability & deployment",
     "file": "content/selected-topics/ch-08.html",
     "accent": "amber",
     "topics": [
      "t81",
      "t82"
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
     "id": "ch-01",
     "num": "01",
     "ar": "الأساسيات والعمليات",
     "en": "Foundations and processes",
     "file": "content/software/ch-01.html",
     "accent": "teal",
     "topics": [
      "s111",
      "s112",
      "s113",
      "s114",
      "s121",
      "s122",
      "s123",
      "s124",
      "s125"
     ]
    },
    {
     "id": "ch-02",
     "num": "02",
     "ar": "المتطلبات والـ agile",
     "en": "Requirements and agile",
     "file": "content/software/ch-02.html",
     "accent": "teal",
     "topics": [
      "s231",
      "s232",
      "s233",
      "s234",
      "s235",
      "s236",
      "s237"
     ]
    },
    {
     "id": "ch-03",
     "num": "03",
     "ar": "الموديلنج بالـ UML",
     "en": "Modelling with UML",
     "file": "content/software/ch-03.html",
     "accent": "teal",
     "topics": [
      "s311",
      "s312",
      "s313",
      "s321",
      "s322",
      "s331",
      "s332",
      "s341",
      "s342",
      "s351",
      "s352",
      "s353"
     ]
    },
    {
     "id": "ch-04",
     "num": "04",
     "ar": "الاختبار",
     "en": "Testing",
     "file": "content/software/ch-04.html",
     "accent": "teal",
     "topics": [
      "s411",
      "s412",
      "s421",
      "s422",
      "s423",
      "s431",
      "s441",
      "s442",
      "s443"
     ]
    }
   ]
  }
 ]
};
