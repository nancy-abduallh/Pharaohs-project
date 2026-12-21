import panoTut from "@/assets/pano-tutankhamun.jpg";
import panoNef from "@/assets/pano-nefertiti.jpg";
import panoRam from "@/assets/pano-ramesses.jpg";
import panoHat from "@/assets/pano-hatshepsut.jpg";
import panoKhu from "@/assets/pano-khufu.jpg";
import panoCle from "@/assets/pano-cleopatra.jpg";

import artTutMask from "@/assets/art-tut-mask.jpg";
import artTutThrone from "@/assets/art-tut-throne.jpg";
import artTutCanopic from "@/assets/art-tut-canopic.jpg";
import artNefBust from "@/assets/art-nef-bust.jpg";
import artNefRelief from "@/assets/art-nef-relief.jpg";
import artNefCollar from "@/assets/art-nef-collar.jpg";
import artRamColossus from "@/assets/art-ram-colossus.jpg";
import artRamStela from "@/assets/art-ram-stela.jpg";
import artRamChariot from "@/assets/art-ram-chariot.jpg";
import artHatStatue from "@/assets/art-hat-statue.jpg";
import artHatPunt from "@/assets/art-hat-punt.jpg";
import artHatObelisk from "@/assets/art-hat-obelisk.jpg";
import artKhuBoat from "@/assets/art-khu-boat.jpg";
import artKhuIvory from "@/assets/art-khu-ivory.jpg";
import artKhuTools from "@/assets/art-khu-tools.jpg";
import artCleBust from "@/assets/art-cle-bust.jpg";
import artCleCoins from "@/assets/art-cle-coins.jpg";
import artClePapyrus from "@/assets/art-cle-papyrus.jpg";

export const SIGN_VIDEO = "/media/sign-interpreter.mp4";
export const HERO_VIDEO = "/media/hero-artifacts.mp4";

export type EraKey = "all" | "old" | "new" | "ptolemaic";

export const eras: { key: EraKey; label: string; range: string }[] = [
  { key: "all", label: "كل القاعات", range: "٢٥٨٩ – ٣٠ ق.م" },
  { key: "old", label: "الدولة القديمة", range: "٢٥٨٩ – ٢٥٦٦ ق.م" },
  { key: "new", label: "الدولة الحديثة", range: "١٤٧٩ – ١٢١٣ ق.م" },
  { key: "ptolemaic", label: "العصر البطلمي", range: "٥١ – ٣٠ ق.م" },
];

export type Artifact = {
  id: string;
  name: string;
  category: string;
  catalogCode: string;
  material: string;
  description: string;
  image: string;
  imagePosition?: string;
  audio: string;
  signVideo: string;
};

export type Pharaoh = {
  id: string;
  indexLabel: string;
  name: string;
  title: string;
  dynasty: string;
  era: Exclude<EraKey, "all">;
  eraLabel: string;
  period: string;
  yearLabel: string;
  yearSort: number;
  intro: string;
  panorama: string;
  cover: string;
  coverPosition: string;
  artifacts: Artifact[];
};

export const pharaohs: Pharaoh[] = [
  {
    id: "tutankhamun",
    indexLabel: "٠١",
    name: "توت عنخ آمون",
    title: "الملك الذهبي",
    dynasty: "الأسرة الثامنة عشرة",
    era: "new",
    eraLabel: "الدولة الحديثة",
    period: "١٣٣٢ – ١٣٢٣ ق.م",
    yearLabel: "١٣٣٢ ق.م",
    yearSort: -1332,
    intro:
      "الملك الصبي الذي اعتلى العرش في التاسعة من عمره، واكتُشفت مقبرته الكاملة عام ١٩٢٢ في وادي الملوك لتغيّر فهم العالم لفنون الدولة الحديثة.",
    panorama: panoTut,
    cover: artTutMask,
    coverPosition: "50% 22%",
    artifacts: [
      {
        id: "tut-mask",
        name: "القناع الذهبي",
        category: "قطعة جنائزية",
        catalogCode: "EG-01-A",
        material: "ذهب خالص وحجر اللازورد والعقيق",
        description:
          "قناع الوجه الجنائزي للملك توت عنخ آمون، مصنوع من صفائح الذهب الخالص ومرصّع باللازورد والفيروز والعقيق. يزن نحو أحد عشر كيلوجرامًا، ويحمل على جبهته رمزي الصل والعقاب حاميي مصر العليا والسفلى، وتنتهي لحيته المضفورة برمز الإله أوزوريس دلالة على البعث.",
        image: artTutMask,
        imagePosition: "50% 22%",
        audio: "/audio/tut-mask.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "tut-throne",
        name: "العرش الذهبي",
        category: "أثاث ملكي",
        catalogCode: "EG-01-B",
        material: "خشب مذهّب وفضة وزجاج ملوّن",
        description:
          "عرش الملك المصنوع من الخشب المغطى بالذهب، ويصوّر ظهره مشهدًا حميميًا للملكة عنخ إس إن آمون وهي تدهن كتف زوجها بالعطر تحت أشعة قرص الشمس آتون، وهو من أرقّ المشاهد الملكية في الفن المصري القديم.",
        image: artTutThrone,
        imagePosition: "50% 35%",
        audio: "/audio/tut-throne.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "tut-canopic",
        name: "الصندوق الكانوبي",
        category: "طقوس التحنيط",
        catalogCode: "EG-01-C",
        material: "مرمر أبيض",
        description:
          "صندوق من المرمر يحفظ أواني الأحشاء الأربعة، يحمي أركانه أربع ربّات هنّ إيزيس ونفتيس ونيت وسلكت، وقد نُقشت عليه تعاويذ لحماية الملك في رحلته إلى العالم الآخر.",
        image: artTutCanopic,
        imagePosition: "50% 30%",
        audio: "/audio/tut-canopic.mp3",
        signVideo: SIGN_VIDEO,
      },
    ],
  },
  {
    id: "nefertiti",
    indexLabel: "٠٢",
    name: "نفرتيتي",
    title: "الجميلة التي أتت",
    dynasty: "الأسرة الثامنة عشرة",
    era: "new",
    eraLabel: "الدولة الحديثة",
    period: "١٣٧٠ – ١٣٣٠ ق.م",
    yearLabel: "١٣٧٠ ق.م",
    yearSort: -1370,
    intro:
      "الملكة الشهيرة زوجة أخناتون، شاركته ثورته الدينية في عبادة آتون، وخُلّد جمالها في تمثال نصفي صار أيقونة للفن المصري في العالم.",
    panorama: panoNef,
    cover: artNefBust,
    coverPosition: "50% 18%",
    artifacts: [
      {
        id: "nef-bust",
        name: "التمثال النصفي",
        category: "نحت ملكي",
        catalogCode: "EG-02-A",
        material: "حجر جيري مغطى بالجبس الملوّن",
        description:
          "تمثال نصفي نحته الفنان تحتمس في ورشته بتل العمارنة، يجسّد ملامح الملكة برقبة ممشوقة وتاج أزرق مرتفع. يُعد نموذجًا مثاليًا لتوازن الملامح في فن العمارنة الواقعي.",
        image: artNefBust,
        imagePosition: "50% 18%",
        audio: "/audio/nef-bust.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "nef-relief",
        name: "لوحة تقديم القرابين",
        category: "نقش بارز",
        catalogCode: "EG-02-B",
        material: "حجر جيري منقوش",
        description:
          "نقش بارز يصوّر نفرتيتي وأخناتون وبناتهما وهم يقدّمون القرابين لقرص الشمس آتون الذي تمتد أشعته كأيدٍ تمنح الحياة، ويظهر فيه الأسلوب العمارني بأجساده الممتدة وحركته الطبيعية.",
        image: artNefRelief,
        imagePosition: "50% 35%",
        audio: "/audio/nef-relief.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "nef-collar",
        name: "عقد الوسخ الذهبي",
        category: "حليّ ملكية",
        catalogCode: "EG-02-C",
        material: "ذهب وخرز الفاينس",
        description:
          "عقد عريض على شكل صفوف من الخرز الملوّن وأوراق الزهور، كان يُلبس على الصدر في المناسبات الملكية ويُعتقد أنه يحمل قوة حماية سحرية لصاحبته.",
        image: artNefCollar,
        imagePosition: "50% 45%",
        audio: "/audio/nef-collar.mp3",
        signVideo: SIGN_VIDEO,
      },
    ],
  },
  {
    id: "ramesses",
    indexLabel: "٠٣",
    name: "رمسيس الثاني",
    title: "رمسيس الأكبر",
    dynasty: "الأسرة التاسعة عشرة",
    era: "new",
    eraLabel: "الدولة الحديثة",
    period: "١٢٧٩ – ١٢١٣ ق.م",
    yearLabel: "١٢٧٩ ق.م",
    yearSort: -1279,
    intro:
      "أطول الملوك حكمًا وأكثرهم بناءً، خلّد اسمه في أبو سمبل والرمسيوم، وقاد معركة قادش ووقّع أول معاهدة سلام معروفة في التاريخ.",
    panorama: panoRam,
    cover: artRamColossus,
    coverPosition: "50% 22%",
    artifacts: [
      {
        id: "ram-colossus",
        name: "التمثال الضخم",
        category: "نحت معماري",
        catalogCode: "EG-03-A",
        material: "جرانيت وردي من أسوان",
        description:
          "تمثال ملكي هائل من الجرانيت الوردي يظهر الملك جالسًا في هيبة، مرتديًا النمس الملكي وحاملاً خرطوش اسمه على كتفه. صُقل سطحه حتى صار كالمرآة تحت ضوء الشمس.",
        image: artRamColossus,
        imagePosition: "50% 22%",
        audio: "/audio/ram-colossus.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "ram-stela",
        name: "لوحة معاهدة قادش",
        category: "وثيقة تاريخية",
        catalogCode: "EG-03-B",
        material: "حجر رملي منقوش",
        description:
          "لوحة تسجّل نص المعاهدة بين مصر والحيثيين بعد معركة قادش، وتُعد أقدم معاهدة سلام مكتوبة في التاريخ الإنساني، محفوظ نصها بالهيروغليفية والأكدية.",
        image: artRamStela,
        imagePosition: "50% 40%",
        audio: "/audio/ram-stela.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "ram-chariot",
        name: "العجلة الحربية",
        category: "تقنية عسكرية",
        catalogCode: "EG-03-C",
        material: "خشب ومعادن وجلد",
        description:
          "عجلة حربية خفيفة بعجلتين، تُجرّها الخيول وتحمل مقاتلين اثنين. مثّلت قمة التقنية العسكرية في الدولة الحديثة وظهرت في مشاهد انتصارات الملك على جدران المعابد.",
        image: artRamChariot,
        imagePosition: "50% 50%",
        audio: "/audio/ram-chariot.mp3",
        signVideo: SIGN_VIDEO,
      },
    ],
  },
  {
    id: "hatshepsut",
    indexLabel: "٠٤",
    name: "حتشبسوت",
    title: "سيدة الأرضين",
    dynasty: "الأسرة الثامنة عشرة",
    era: "new",
    eraLabel: "الدولة الحديثة",
    period: "١٤٧٩ – ١٤٥٨ ق.م",
    yearLabel: "١٤٧٩ ق.م",
    yearSort: -1479,
    intro:
      "أعظم ملكة حكمت مصر بلقب ملك، ازدهرت في عهدها التجارة والبناء، وشيّدت معبدها الجنائزي الفريد بالدير البحري.",
    panorama: panoHat,
    cover: artHatStatue,
    coverPosition: "50% 22%",
    artifacts: [
      {
        id: "hat-statue",
        name: "تمثال الملكة المتعبّدة",
        category: "نحت طقوسي",
        catalogCode: "EG-04-A",
        material: "رخام وحجر جيري",
        description:
          "تمثال يصوّر حتشبسوت راكعة تقدّم أواني النبيذ للإله آمون، وترتدي الشنديت الملكي واللحية المستعارة تأكيدًا لشرعيتها كملك على عرش مصر.",
        image: artHatStatue,
        imagePosition: "50% 22%",
        audio: "/audio/hat-statue.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "hat-punt",
        name: "نقش رحلة بونت",
        category: "نقش جداري",
        catalogCode: "EG-04-B",
        material: "حجر جيري منقوش وملوّن",
        description:
          "نقش من الدير البحري يسجّل البعثة التجارية إلى بلاد بونت، ويصوّر السفن محمّلة باللبان وأشجار المُرّ والعاج والقرود، شاهدًا على أول رحلة تجارية موثّقة بالصورة.",
        image: artHatPunt,
        imagePosition: "50% 45%",
        audio: "/audio/hat-punt.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "hat-obelisk",
        name: "المسلّة المذهّبة",
        category: "عمارة ملكية",
        catalogCode: "EG-04-C",
        material: "جرانيت مكسوّ بالإلكتروم",
        description:
          "مسلّة أقامتها الملكة في معبد الكرنك وكُسي هرمها العلوي بالإلكتروم ليلمع مع أول شعاع للشمس، ونُقش عليها اسمها ونسبها إلى الإله آمون.",
        image: artHatObelisk,
        imagePosition: "50% 20%",
        audio: "/audio/hat-obelisk.mp3",
        signVideo: SIGN_VIDEO,
      },
    ],
  },
  {
    id: "khufu",
    indexLabel: "٠٥",
    name: "خوفو",
    title: "باني الهرم الأكبر",
    dynasty: "الأسرة الرابعة",
    era: "old",
    eraLabel: "الدولة القديمة",
    period: "٢٥٨٩ – ٢٥٦٦ ق.م",
    yearLabel: "٢٥٨٩ ق.م",
    yearSort: -2589,
    intro:
      "ملك الدولة القديمة الذي شيّد الهرم الأكبر بالجيزة، آخر عجائب الدنيا السبع الباقية وأعظم إنجاز هندسي في العالم القديم.",
    panorama: panoKhu,
    cover: artKhuIvory,
    coverPosition: "50% 18%",
    artifacts: [
      {
        id: "khu-boat",
        name: "قارب الشمس",
        category: "قطعة جنائزية",
        catalogCode: "EG-05-A",
        material: "خشب الأرز اللبناني",
        description:
          "قارب جنائزي ضخم عُثر عليه مفكّكًا في حفرة جانب الهرم الأكبر، جُمعت ألواحه بحبال نباتية بلا مسامير، وكان مخصصًا لرحلة الملك مع قرص الشمس في السماء.",
        image: artKhuBoat,
        imagePosition: "50% 48%",
        audio: "/audio/khu-boat.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "khu-ivory",
        name: "تمثال العاج الصغير",
        category: "نحت دقيق",
        catalogCode: "EG-05-B",
        material: "عاج",
        description:
          "تمثال صغير لا يتجاوز ارتفاعه سبعة سنتيمترات، وهو التمثيل الوحيد المؤكد لملامح خوفو، يجلس على عرشه مرتديًا التاج الأحمر لمصر السفلى.",
        image: artKhuIvory,
        imagePosition: "50% 25%",
        audio: "/audio/khu-ivory.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "khu-tools",
        name: "أدوات البنائين",
        category: "حياة وإدارة",
        catalogCode: "EG-05-C",
        material: "نحاس وخشب وحجر الديوريت",
        description:
          "مجموعة من أدوات القياس والقطع استخدمها البناؤون في تشييد الهرم، تضم الميزان الخيطي والزاوية القائمة والإزميل النحاسي والمطرقة الحجرية.",
        image: artKhuTools,
        imagePosition: "50% 50%",
        audio: "/audio/khu-tools.mp3",
        signVideo: SIGN_VIDEO,
      },
    ],
  },
  {
    id: "cleopatra",
    indexLabel: "٠٦",
    name: "كليوباترا السابعة",
    title: "آخر ملوك مصر",
    dynasty: "الأسرة البطلمية",
    era: "ptolemaic",
    eraLabel: "العصر البطلمي",
    period: "٥١ – ٣٠ ق.م",
    yearLabel: "٥١ ق.م",
    yearSort: -51,
    intro:
      "آخر حكّام مصر المستقلة، جمعت بين الثقافة الهلينستية والمصرية، وأتقنت لغات عديدة وأدارت سياسة دقيقة في مواجهة روما.",
    panorama: panoCle,
    cover: artCleBust,
    coverPosition: "50% 18%",
    artifacts: [
      {
        id: "cle-bust",
        name: "التمثال النصفي للملكة",
        category: "نحت هلينستي",
        catalogCode: "EG-06-A",
        material: "رخام",
        description:
          "تمثال نصفي بالأسلوب الهلينستي يصوّر الملكة بشعر مضفور على شكل خطوط البطيخ وعقدة خلفية، مع شريط ملكي حول الرأس دلالة على سلطتها.",
        image: artCleBust,
        imagePosition: "50% 18%",
        audio: "/audio/cle-bust.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "cle-coins",
        name: "العملات الملكية",
        category: "اقتصاد وسياسة",
        catalogCode: "EG-06-B",
        material: "فضة وبرونز",
        description:
          "عملات ضُربت في الإسكندرية تحمل صورة الملكة ولقبها باليونانية، واستُخدمت لتثبيت صورتها السياسية في أنحاء البحر المتوسط.",
        image: artCleCoins,
        imagePosition: "50% 50%",
        audio: "/audio/cle-coins.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "cle-papyrus",
        name: "بردية إدارية",
        category: "وثيقة إدارية",
        catalogCode: "EG-06-C",
        material: "بردي وحبر",
        description:
          "بردية من عهد كليوباترا تحمل نصًا إداريًا يونانيًا وتوقيعًا ملكيًا، وتكشف تفاصيل عن نظام الضرائب وإدارة الحبوب في مصر البطلمية.",
        image: artClePapyrus,
        imagePosition: "50% 45%",
        audio: "/audio/cle-papyrus.mp3",
        signVideo: SIGN_VIDEO,
      },
    ],
  },
];

export const getPharaoh = (id: string) => pharaohs.find((p) => p.id === id);

export const pharaohsChronological = [...pharaohs].sort(
  (a, b) => a.yearSort - b.yearSort,
);

export const featuredArtifacts = pharaohs.map((p) => ({
  artifact: p.artifacts[0]!,
  pharaoh: p,
}));

export const toArabicDigits = (value: number | string) =>
  String(value).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)] ?? d);
