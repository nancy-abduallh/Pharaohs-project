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

export type Artifact = {
  id: string;
  name: string;
  material: string;
  description: string;
  image: string;
  audio: string;
  signVideo: string;
};

export type Pharaoh = {
  id: string;
  name: string;
  title: string;
  dynasty: string;
  period: string;
  intro: string;
  panorama: string;
  cover: string;
  artifacts: Artifact[];
};

export const pharaohs: Pharaoh[] = [
  {
    id: "tutankhamun",
    name: "توت عنخ آمون",
    title: "الملك الذهبي",
    dynasty: "الأسرة الثامنة عشرة",
    period: "١٣٣٢ – ١٣٢٣ ق.م",
    intro:
      "الملك الصبي الذي اعتلى العرش في التاسعة من عمره، واكتُشفت مقبرته الكاملة عام ١٩٢٢ في وادي الملوك لتغيّر فهم العالم لفنون الدولة الحديثة.",
    panorama: panoTut,
    cover: artTutMask,
    artifacts: [
      {
        id: "tut-mask",
        name: "القناع الذهبي",
        material: "ذهب خالص وحجر اللازورد والعقيق",
        description:
          "قناع الوجه الجنائزي للملك توت عنخ آمون، مصنوع من صفائح الذهب الخالص ومرصّع باللازورد والفيروز والعقيق. يزن نحو أحد عشر كيلوجرامًا، ويحمل على جبهته رمزي الصل والعقاب حاميي مصر العليا والسفلى، وتنتهي لحيته المضفورة برمز الإله أوزوريس دلالة على البعث.",
        image: artTutMask,
        audio: "/audio/tut-mask.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "tut-throne",
        name: "العرش الذهبي",
        material: "خشب مذهّب وفضة وزجاج ملوّن",
        description:
          "عرش الملك المصنوع من الخشب المغطى بالذهب، ويصوّر ظهره مشهدًا حميميًا للملكة عنخ إس إن آمون وهي تدهن كتف زوجها بالعطر تحت أشعة قرص الشمس آتون، وهو من أرقّ المشاهد الملكية في الفن المصري القديم.",
        image: artTutThrone,
        audio: "/audio/tut-throne.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "tut-canopic",
        name: "الصندوق الكانوبي",
        material: "مرمر أبيض",
        description:
          "صندوق من المرمر يحفظ أواني الأحشاء الأربعة، يحمي أركانه أربع ربّات هنّ إيزيس ونفتيس ونيت وسلكت، وقد نُقشت عليه تعاويذ لحماية الملك في رحلته إلى العالم الآخر.",
        image: artTutCanopic,
        audio: "/audio/tut-canopic.mp3",
        signVideo: SIGN_VIDEO,
      },
    ],
  },
  {
    id: "nefertiti",
    name: "نفرتيتي",
    title: "الجميلة التي أتت",
    dynasty: "الأسرة الثامنة عشرة",
    period: "١٣٧٠ – ١٣٣٠ ق.م",
    intro:
      "الملكة الشهيرة زوجة أخناتون، شاركته ثورته الدينية في عبادة آتون، وخُلّد جمالها في تمثال نصفي صار أيقونة للفن المصري في العالم.",
    panorama: panoNef,
    cover: artNefBust,
    artifacts: [
      {
        id: "nef-bust",
        name: "التمثال النصفي",
        material: "حجر جيري مغطى بالجبس الملوّن",
        description:
          "تمثال نصفي نحته الفنان تحتمس في ورشته بتل العمارنة، يجسّد ملامح الملكة برقبة ممشوقة وتاج أزرق مرتفع. يُعد نموذجًا مثاليًا لتوازن الملامح في فن العمارنة الواقعي.",
        image: artNefBust,
        audio: "/audio/nef-bust.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "nef-relief",
        name: "لوحة تقديم القرابين",
        material: "حجر جيري منقوش",
        description:
          "نقش بارز يصوّر نفرتيتي وأخناتون وبناتهما وهم يقدّمون القرابين لقرص الشمس آتون الذي تمتد أشعته كأيدٍ تمنح الحياة، ويظهر فيه الأسلوب العمارني بأجساده الممتدة وحركته الطبيعية.",
        image: artNefRelief,
        audio: "/audio/nef-relief.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "nef-collar",
        name: "عقد الوسخ الذهبي",
        material: "ذهب وخرز الفاينس",
        description:
          "عقد عريض على شكل صفوف من الخرز الملوّن وأوراق الزهور، كان يُلبس على الصدر في المناسبات الملكية ويُعتقد أنه يحمل قوة حماية سحرية لصاحبته.",
        image: artNefCollar,
        audio: "/audio/nef-collar.mp3",
        signVideo: SIGN_VIDEO,
      },
    ],
  },
  {
    id: "ramesses",
    name: "رمسيس الثاني",
    title: "رمسيس الأكبر",
    dynasty: "الأسرة التاسعة عشرة",
    period: "١٢٧٩ – ١٢١٣ ق.م",
    intro:
      "أطول الملوك حكمًا وأكثرهم بناءً، خلّد اسمه في أبو سمبل والرمسيوم، وقاد معركة قادش ووقّع أول معاهدة سلام معروفة في التاريخ.",
    panorama: panoRam,
    cover: artRamColossus,
    artifacts: [
      {
        id: "ram-colossus",
        name: "التمثال الضخم",
        material: "جرانيت وردي من أسوان",
        description:
          "تمثال ملكي هائل من الجرانيت الوردي يظهر الملك جالسًا في هيبة، مرتديًا النمس الملكي وحاملاً خرطوش اسمه على كتفه. صُقل سطحه حتى صار كالمرآة تحت ضوء الشمس.",
        image: artRamColossus,
        audio: "/audio/ram-colossus.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "ram-stela",
        name: "لوحة معاهدة قادش",
        material: "حجر رملي منقوش",
        description:
          "لوحة تسجّل نص المعاهدة بين مصر والحيثيين بعد معركة قادش، وتُعد أقدم معاهدة سلام مكتوبة في التاريخ الإنساني، محفوظ نصها بالهيروغليفية والأكدية.",
        image: artRamStela,
        audio: "/audio/ram-stela.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "ram-chariot",
        name: "العجلة الحربية",
        material: "خشب ومعادن وجلد",
        description:
          "عجلة حربية خفيفة بعجلتين، تُجرّها الخيول وتحمل مقاتلين اثنين. مثّلت قمة التقنية العسكرية في الدولة الحديثة وظهرت في مشاهد انتصارات الملك على جدران المعابد.",
        image: artRamChariot,
        audio: "/audio/ram-chariot.mp3",
        signVideo: SIGN_VIDEO,
      },
    ],
  },
  {
    id: "hatshepsut",
    name: "حتشبسوت",
    title: "سيدة الأرضين",
    dynasty: "الأسرة الثامنة عشرة",
    period: "١٤٧٩ – ١٤٥٨ ق.م",
    intro:
      "أعظم ملكة حكمت مصر بلقب ملك، ازدهرت في عهدها التجارة والبناء، وشيّدت معبدها الجنائزي الفريد بالدير البحري.",
    panorama: panoHat,
    cover: artHatStatue,
    artifacts: [
      {
        id: "hat-statue",
        name: "تمثال الملكة المتعبّدة",
        material: "رخام وحجر جيري",
        description:
          "تمثال يصوّر حتشبسوت راكعة تقدّم أواني النبيذ للإله آمون، وترتدي الشنديت الملكي واللحية المستعارة تأكيدًا لشرعيتها كملك على عرش مصر.",
        image: artHatStatue,
        audio: "/audio/hat-statue.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "hat-punt",
        name: "نقش رحلة بونت",
        material: "حجر جيري منقوش وملوّن",
        description:
          "نقش من الدير البحري يسجّل البعثة التجارية إلى بلاد بونت، ويصوّر السفن محمّلة باللبان وأشجار المُرّ والعاج والقرود، شاهدًا على أول رحلة تجارية موثّقة بالصورة.",
        image: artHatPunt,
        audio: "/audio/hat-punt.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "hat-obelisk",
        name: "المسلّة المذهّبة",
        material: "جرانيت مكسوّ بالإلكتروم",
        description:
          "مسلّة أقامتها الملكة في معبد الكرنك وكُسي هرمها العلوي بالإلكتروم ليلمع مع أول شعاع للشمس، ونُقش عليها اسمها ونسبها إلى الإله آمون.",
        image: artHatObelisk,
        audio: "/audio/hat-obelisk.mp3",
        signVideo: SIGN_VIDEO,
      },
    ],
  },
  {
    id: "khufu",
    name: "خوفو",
    title: "باني الهرم الأكبر",
    dynasty: "الأسرة الرابعة",
    period: "٢٥٨٩ – ٢٥٦٦ ق.م",
    intro:
      "ملك الدولة القديمة الذي شيّد الهرم الأكبر بالجيزة، آخر عجائب الدنيا السبع الباقية وأعظم إنجاز هندسي في العالم القديم.",
    panorama: panoKhu,
    cover: artKhuBoat,
    artifacts: [
      {
        id: "khu-boat",
        name: "قارب الشمس",
        material: "خشب الأرز اللبناني",
        description:
          "قارب جنائزي ضخم عُثر عليه مفكّكًا في حفرة جانب الهرم الأكبر، جُمعت ألواحه بحبال نباتية بلا مسامير، وكان مخصصًا لرحلة الملك مع قرص الشمس في السماء.",
        image: artKhuBoat,
        audio: "/audio/khu-boat.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "khu-ivory",
        name: "تمثال العاج الصغير",
        material: "عاج",
        description:
          "تمثال صغير لا يتجاوز ارتفاعه سبعة سنتيمترات، وهو التمثيل الوحيد المؤكد لملامح خوفو، يجلس على عرشه مرتديًا التاج الأحمر لمصر السفلى.",
        image: artKhuIvory,
        audio: "/audio/khu-ivory.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "khu-tools",
        name: "أدوات البنائين",
        material: "نحاس وخشب وحجر الديوريت",
        description:
          "مجموعة من أدوات القياس والقطع استخدمها البناؤون في تشييد الهرم، تضم الميزان الخيطي والزاوية القائمة والإزميل النحاسي والمطرقة الحجرية.",
        image: artKhuTools,
        audio: "/audio/khu-tools.mp3",
        signVideo: SIGN_VIDEO,
      },
    ],
  },
  {
    id: "cleopatra",
    name: "كليوباترا السابعة",
    title: "آخر ملوك مصر",
    dynasty: "الأسرة البطلمية",
    period: "٥١ – ٣٠ ق.م",
    intro:
      "آخر حكّام مصر المستقلة، جمعت بين الثقافة الهلينستية والمصرية، وأتقنت لغات عديدة وأدارت سياسة دقيقة في مواجهة روما.",
    panorama: panoCle,
    cover: artCleBust,
    artifacts: [
      {
        id: "cle-bust",
        name: "التمثال النصفي للملكة",
        material: "رخام",
        description:
          "تمثال نصفي بالأسلوب الهلينستي يصوّر الملكة بشعر مضفور على شكل خطوط البطيخ وعقدة خلفية، مع شريط ملكي حول الرأس دلالة على سلطتها.",
        image: artCleBust,
        audio: "/audio/cle-bust.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "cle-coins",
        name: "العملات الملكية",
        material: "فضة وبرونز",
        description:
          "عملات ضُربت في الإسكندرية تحمل صورة الملكة ولقبها باليونانية، واستُخدمت لتثبيت صورتها السياسية في أنحاء البحر المتوسط.",
        image: artCleCoins,
        audio: "/audio/cle-coins.mp3",
        signVideo: SIGN_VIDEO,
      },
      {
        id: "cle-papyrus",
        name: "بردية إدارية",
        material: "بردي وحبر",
        description:
          "بردية من عهد كليوباترا تحمل نصًا إداريًا يونانيًا وتوقيعًا ملكيًا، وتكشف تفاصيل عن نظام الضرائب وإدارة الحبوب في مصر البطلمية.",
        image: artClePapyrus,
        audio: "/audio/cle-papyrus.mp3",
        signVideo: SIGN_VIDEO,
      },
    ],
  },
];

export const getPharaoh = (id: string) => pharaohs.find((p) => p.id === id);
