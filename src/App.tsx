import { a11NewSessions } from "./features/a11-all-modules";
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import type { WorldId, MapLesson } from "./features/LearningAdventureMap";
import type { LearningMapView } from "./features/LearningMapLevels";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  ChevronRight,
  CircleUserRound,
  Flame,
  GraduationCap,
  Headphones,
  House,
  Languages,
  Layers3,
  LockKeyhole,
  Map,
  Menu,
  Mic,
  Moon,
  Play,
  Route,
  Sparkles,
  Sun,
  Target,
  Trophy,
  TrendingUp,
  X,
  Zap,
} from "./features/icons";
import type { IconType as LucideIcon } from "react-icons";
import type { LevelId, Profile, Session, Study } from "./core/types";
import { choose, toCroatian } from "./core/i18n";
import {
  answer,
  finish,
  localDay,
  mark,
  award,
  hasPassed,
  PASSING_SCORE,
  streak,
  tick,
  week,
} from "./core/engine";
import { repository, fresh } from "./services/repository";
import {cloud,loadCloud,saveCloud,type Account} from "./services/cloud";
import {
  LuLandmark, LuStethoscope, LuBriefcaseBusiness,
  LuUsers, LuShoppingCart, LuHouse, LuSchool,
  LuBuilding2, LuPhone, LuWallet,
  LuHandshake, LuCoffee, LuMapPin, LuBus,
} from "react-icons/lu";
import {
  FaBookOpen, FaBullseye, FaCamera, FaCarrot, FaCertificate, FaChartLine, FaComments,
  FaCrown, FaFire, FaHeadphones, FaLandmark, FaLock, FaMedal, FaPuzzlePiece,
  FaSeedling, FaTrophy, FaUser,
} from "react-icons/fa6";
import Auth from "./features/Auth";
import DeviceGate from "./components/DeviceGate";
import { registerCurrentDevice } from "./services/devices";
import Placement from "./features/placement/Placement";
import {
  allSessions,
  a12Sessions,
  curriculum,
  drills,
  exam,
  listeningSessions,
  lessons,
  nextSession,
  practiceScenes,
  progress,
  unlocked,
} from "./data/content";
import { practiceIcon } from "./data/practice-icons";
import { colors, levels, roadmap } from "./data/roadmap";
import { a21Sessions } from "./data/a21-sessions";
import { a22Sessions } from "./data/a22-sessions";
import { a22RemainingSessions } from "./data/a22-sessions-remaining";
import { b11Sessions } from "./data/b11-sessions";
import { b12Sessions } from "./data/b12-sessions";
import { b21Module1Sessions } from "./data/b21-module1-sessions";
import { b21Module2Sessions } from "./data/b21-module2-sessions";
import { b21RemainingSessions } from "./data/b21-remaining-sessions";
import { b22Sessions } from "./data/b22-sessions";
import { createA1FinalAssessment, createUnitAssessment } from "./core/unitAssessment";
import {
  contextualizeA22TopicQuestions,
  contextualizeLessonVocabulary,
} from "./data/lesson-vocabulary-prompts";
import { a12Unit1 } from "./data/a12-unit1";
import ProfileForm from "./features/Profile";
const LearningAdventureMap = lazy(() => import("./features/LearningAdventureMap"));
const LearningMapLevels = lazy(() => import("./features/LearningMapLevels"));
const BeginnerBasics = lazy(() => import("./features/BeginnerBasics"));
const Exercise = lazy(() => import("./features/Exercise"));
const Vocabulary = lazy(() => import("./features/Vocabulary"));
const AccountSettings = lazy(() => import("./features/AccountSettings"));
const Speaking = lazy(() => import("./features/Speaking"));
const MojNastavnik = lazy(() => import("./features/MojNastavnik"));
const Listening = lazy(() => import("./features/Listening"));
const Premium = lazy(() => import("./features/Premium"));
const UnitAssessment = lazy(() => import("./features/UnitAssessment"));
const a22AllSessions = contextualizeA22TopicQuestions([...a22Sessions, ...a22RemainingSessions]);
const b11AllSessions = contextualizeLessonVocabulary(b11Sessions);
const b12AllSessions = contextualizeLessonVocabulary(b12Sessions);
const b21AllSessions = [...b21Module1Sessions, ...b21Module2Sessions, ...b21RemainingSessions];
const additionalLearningLevels: readonly (readonly Session[])[] = [
  a21Sessions,
  a22AllSessions,
  b11AllSessions,
  b12AllSessions,
  b21AllSessions,
  b22Sessions,
];
const canOpenLearningSession = (study: Study, id: string) =>
  unlocked(study, id, additionalLearningLevels);
const nav = [
    ["learn", "Učenje", "Lernen", Route],
  ["vocab", "Vokabular", "Wortschatz", Layers3],
  ["listen", "Slušanje", "Hörverstehen", Headphones],
  ["speak", "Govor", "Sprechen", Mic],
  ["teacher", "Moj nastavnik", "Mein Lehrer", GraduationCap],
  ["germany", "German in Germany", "Deutsch in Deutschland", Map],
  ["progress", "Napredak", "Fortschritt", TrendingUp],
  ["awards", "Dostignuća", "Erfolge", Trophy],
  [
    "profile",
    "Profil i podešavanja",
    "Profil und Einstellungen",
    CircleUserRound,
  ],
] as const;
type Page = (typeof nav)[number][0] | "grammar";
const a11IconForSession = (id: string): string => {
  if (id === "A1.1-exam") return `${import.meta.env.BASE_URL}deutschly-a11-03-numbers.webp`;
  const unitNumber = Number(id.match(/^u(\d+)(?:-|$)/)?.[1]);
  const index = Number.isInteger(unitNumber) && unitNumber >= 1 && unitNumber <= 10 ? unitNumber : 1;
  const iconNames = ["alphabet", "greetings", "numbers", "countries", "identity", "family", "home", "daily-routine", "weather", "food"];
  return `${import.meta.env.BASE_URL}deutschly-a11-${String(index).padStart(2, "0")}-${iconNames[index - 1]}.webp`;
};
const brand = (
  <div className="brand">
  <span className="brandmark">
  <img
    src={`${import.meta.env.BASE_URL}deutschly-logo.webp`}
    alt="Deutschly logo"
    style={{
      width: "42px",
      height: "42px",
      objectFit: "contain",
      borderRadius: "10px",
    }}
  />
</span>
    <span>
Deutsch<span>ly</span>
    </span>
  </div>
);
export function Bar({ value, label }: { value: number; label: string }) {
  return (
    <progress className="bar" value={value} max={100} aria-label={label} />
  );
}
const dateTxt = (val: string, de: boolean) =>
  new Date(val).toLocaleDateString(de ? "de-DE" : "sr-Latn-RS");
const germanyIcons = [
  LuLandmark,         // s0 Auslaenderbehoerde
  LuStethoscope,      // s1 Lekar
  LuBriefcaseBusiness,// s2 Poslodavac
  LuUsers,            // s3 Kolege
  LuShoppingCart,     // s4 Supermarket
  LuHouse,            // s5 Stan
  LuSchool,           // s6 Skola
  LuBuilding2,        // s7 Institucija
  LuPhone,            // s8 Telefon
  LuWallet,           // s9 Banka
  LuHandshake,        // s10 Upoznavanje
  LuCoffee,           // s11 Kafa
  LuMapPin,           // s12 Adresa
  LuBus,              // s13 Prevoz
];

function GermanySceneIcon({ id }: { id: string }) {
const index = /^s([0-9]+)$/.exec(id);
const Icon = index ? germanyIcons[Number(index[1])] : undefined;
return Icon ? <Icon size={19} aria-hidden="true" /> : <GraduationCap size={18} />;
}
function TeacherMenuIcon() {
  return <span className="dm-teacher-nav-icon" aria-hidden="true" style={{backgroundImage:`url("${import.meta.env.BASE_URL}deutschly-grammar-standing-rabbit.webp")`}} />;
}
export default function App() {
  const [s, setState] = useState<Study>(() => cloud?fresh():repository.load());
  const [grammarTopicIndex, setGrammarTopicIndex] = useState<number | null>(null);
  const [showAllGrammar, setShowAllGrammar] = useState(false);
const [showAllGermany, setShowAllGermany] = useState(false);

  const [account,setAccount]=useState<Account|null>(null);
  const [authReady,setAuthReady]=useState(!cloud);
  const [deviceGatePassed,setDeviceGatePassed]=useState(false);
  const [deviceCheckStatus,setDeviceCheckStatus]=useState<"checking" | "blocked" | "error">("checking");
  const [showDevicesFromSettings,setShowDevicesFromSettings]=useState(false);
  const [deviceLoading,setDeviceLoading]=useState(false);
  const [cloudError,setCloudError]=useState("");
  const [signOutError, setSignOutError] = useState("");
  const [signOutBusy, setSignOutBusy] = useState(false);
  const [signOutSource, setSignOutSource] = useState<"header" | "settings">("header");
  const cloudLoaded=useRef(false);
  const activeUserId=useRef<string|null>(null);
  const pendingSave=useRef<ReturnType<typeof setTimeout>|null>(null);
  const [page, setPage] = useState<Page>("learn");
  const [premiumOpen, setPremiumOpen] = useState(false);
  const closePremium = useCallback(() => setPremiumOpen(false), []);
  const [profileTab, setProfileTab] = useState<"personal" | "achievements" | "premium">("achievements");
  const [activityPeriod, setActivityPeriod] = useState<7 | 15 | 30>(7);
  const [retakePlacement, setRetakePlacement] = useState(false);
  const [level, setLevel] = useState<LevelId>(
    () => repository.load().profile?.start || "A1.1",
  );
  const [sidebar, setSidebar] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [mapLevelsOpen, setMapLevelsOpen] = useState(true);
  const [mapReturnView, setMapReturnView] = useState<LearningMapView | null>(null);
  const [mapWorld, setMapWorld] = useState<WorldId | null>(null);
  const [exerciseMenu, setExerciseMenu] = useState(false);
  const [navCompact, setNavCompact] = useState(false);
  const [basicsUnitId, setBasicsUnitId] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const [assessment, setAssessment] = useState<Session | null>(null);
  const [assessmentInProgress, setAssessmentInProgress] = useState(false);
  const [assessmentError, setAssessmentError] = useState("");
  const [intro, setIntro] = useState(false);
  const [result, setResult] = useState<{
    session: Session;
    score: number;
    passed: boolean;
    earned: number;
  } | null>(null);
  const [certificate, showCertificate] = useState(false);
  const [saved, setSaved] = useState(true);
  const main = useRef<HTMLElement | null>(null);
  const topLeft = useRef<HTMLDivElement | null>(null);
  const topHeader = useRef<HTMLElement | null>(null);
  const avatarInput = useRef<HTMLInputElement | null>(null);
  const [avatarError, setAvatarError] = useState("");
  const live = useRef(s);
  const lang = s.profile?.language || "sr";
  const de = lang === "de";
  const k = de ? 1 : 0;
  const t = (a: string, b: string) => choose(lang, a, b);
  const localize = (value: string) => lang === "hr" ? toCroatian(value) : value;
  const availableSessions = [...allSessions, ...a21Sessions, ...a22AllSessions, ...b11AllSessions, ...b12AllSessions, ...b21AllSessions, ...b22Sessions];
  const current = availableSessions.find((x) => x.id === s.cursor?.id);
  const isGermanyPractice = !!current && practiceScenes.some(scene => scene.id === current.id);
  const continueSession = current && s.cursor && s.cursor.index >= 0 && s.cursor.index < current.items.length
    ? current
    : availableSessions.find((session) => session.type === "lesson" && session.level === s.profile?.start && !hasPassed(s, session.id) && canOpenLearningSession(s, session.id));
  const next = nextSession(s);
  const finished = a11NewSessions.filter((x) => hasPassed(s, x.id)).length;
  const pct = progress(s, "A1.1");
  const daily = s.days[localDay()] || 0;
  const run = streak(s);
  const weekSec = week(s);
  const goal = s.profile?.goal || 10;
  const cert = hasPassed(s, exam.id) ? s.results[exam.id] : undefined;
  const dailyCorrect = Object.keys(s.awards).filter((x) =>
    x.startsWith(`daily:${localDay()}:`),
  ).length;
  useEffect(()=>{
    if(!cloud)return;
    let alive=true;
    const {data:{subscription}}=cloud.auth.onAuthStateChange((_event,session)=>{
      if(!alive)return;
      const user=session?.user||null;
      setAccount(user);
      if(!user){
        if(pendingSave.current)clearTimeout(pendingSave.current);
        activeUserId.current=null;
        cloudLoaded.current=false;
        setDeviceGatePassed(false);
        setDeviceCheckStatus("checking");
        setShowDevicesFromSettings(false);
        setDeviceLoading(false);
        live.current=fresh();setState(fresh());setAuthReady(true);
        return;
      }
      if(activeUserId.current===user.id)return;
      if(pendingSave.current)clearTimeout(pendingSave.current);
      activeUserId.current=user.id;
      cloudLoaded.current=false;
      setDeviceGatePassed(false);
      setDeviceCheckStatus("checking");
      setDeviceLoading(false);
      live.current=fresh();setState(fresh());
      setCloudError('');
      setAuthReady(true);
    });
    return ()=>{alive=false;subscription.unsubscribe()};
  },[]);
  useEffect(() => {
    if (!cloud || !account) return;
    let cancelled = false;
    const userId = account.id;
    setDeviceCheckStatus("checking");
    void (async () => {
      try {
        const result = await registerCurrentDevice();
        if (cancelled || activeUserId.current !== userId) return;
        if (result === "DEVICE_LIMIT_REACHED") {
          setDeviceCheckStatus("blocked");
          return;
        }
        await continueAfterDeviceCheck();
      } catch (error) {
        if (cancelled || activeUserId.current !== userId) return;
        setCloudError(error instanceof Error ? error.message : "Provera uređaja nije uspela.");
        setDeviceCheckStatus("error");
      }
    })();
    return () => { cancelled = true; };
  }, [account?.id]);
  async function continueAfterDeviceCheck(){
    if(!account || deviceLoading || deviceGatePassed)return;
    const userId=account.id;
    setDeviceLoading(true);
    setCloudError('');
    try {
      const data=await loadCloud(userId);
      if(activeUserId.current!==userId)return;
      live.current=data;
      setState(data);
      cloudLoaded.current=true;
      setDeviceGatePassed(true);
    }catch(e){
      if(activeUserId.current===userId){
        setCloudError('Nije moguće učitati napredak. Proveri bazu i vezu. '+String(e));
      }
    }finally{
      if(activeUserId.current===userId)setDeviceLoading(false);
    }
  }
  useEffect(()=>()=>{if(pendingSave.current)clearTimeout(pendingSave.current)},[]);
  function change(update: (state: Study) => Study) {
    const n = update(live.current);
    live.current = n;
    setState(n);
    if(cloud){
      if(!account||!cloudLoaded.current)return;
      setSaved(false);
      if(pendingSave.current)clearTimeout(pendingSave.current);
      const id=account.id;
      pendingSave.current=setTimeout(()=>{void saveCloud(id,live.current).then(()=>{setSaved(true);setCloudError('')}).catch(e=>{setSaved(false);setCloudError('Sinhronizacija nije uspela: '+String(e))})},400);
    }else setSaved(repository.save(n));
  }
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.theme = s.profile?.theme || "system";
  }, [lang, s.profile?.theme]);
  useEffect(() => {
    if (!s.profile || (!active && !assessmentInProgress && !["vocab", "speak"].includes(page))) return;
    let last = Date.now();
    const timer = window.setInterval(() => {
      const now = Date.now(),
        diff = Math.min(5, Math.floor((now - last) / 1000));
      last = now;
      if (document.visibilityState === "visible" && diff > 0)
        change((old) => tick(old, diff));
    }, 5000);
    return () => window.clearInterval(timer);
  }, [active, assessmentInProgress, page, !!s.profile]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page, active, result, certificate, s.cursor?.index]);
  useEffect(() => {
  let lastY = window.scrollY;
  let accumulated = 0;
  let frame = 0;

  const handleScroll = () => {
    if (frame) return;

    frame = window.requestAnimationFrame(() => {
      frame = 0;
      const currentY = Math.max(0, window.scrollY);
      const difference = currentY - lastY;
      lastY = currentY;

      if (currentY < 40) {
        accumulated = 0;
        setNavCompact(false);
        return;
      }
      if (difference === 0) return;
      if (Math.sign(difference) !== Math.sign(accumulated)) {
        accumulated = 0;
      }
      accumulated += difference;
      if (accumulated > 35) {
        setNavCompact(true);
        accumulated = 0;
      }
      if (accumulated < -25) {
        setNavCompact(false);
        accumulated = 0;
      }
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  return () => {
    window.removeEventListener("scroll", handleScroll);
    if (frame) window.cancelAnimationFrame(frame);
  };
}, []);

useEffect(() => {
  setNavCompact(false);
}, [page, active]);
  function go(p: Page) {
    setPage(p);
    setGrammarTopicIndex(null);
    setMapOpen(false);
    setMapLevelsOpen(p === "learn");
    setMapReturnView(null);
    setSidebar(false);
    setExerciseMenu(false);
    setActive(false);
    setResult(null);
    showCertificate(false);
  }
  function open(item: Session) {
    if (!forestSessions.some(session => session.id === item.id) && !a12Sessions.some(session => session.id === item.id) && !a21Sessions.some(session => session.id === item.id) && !a22AllSessions.some(session => session.id === item.id) && !b11AllSessions.some(session => session.id === item.id) && !b12AllSessions.some(session => session.id === item.id) && !b21AllSessions.some(session => session.id === item.id) && !b22Sessions.some(session => session.id === item.id) && !canOpenLearningSession(live.current, item.id) && item.type !== "practice") return;
    if (live.current.cursor?.id !== item.id && live.current.results[item.id]) {
      const confirmed = window.confirm(
        t(
          "Uradi ponovo ovu lekciju? Novi pokusaj pocinje od prvog zadatka. Već osvojene šargarepice i najbolji rezultat ostaju sacuvani. Za iste tacne odgovore XP se ne dodeljuje ponovo.",
          "Diese Lektion wiederholen? Der neue Versuch beginnt bei Aufgabe 1. Bereits verdiente karotten und das beste Ergebnis bleiben erhalten. Fuer dieselben richtigen Antworten gibt es keine weiteren XP.",
        ),
      );
      if (!confirmed) return;
    }
    if (live.current.cursor?.id !== item.id) {
      if (
        live.current.cursor &&
        live.current.cursor.index > 0 &&
        !window.confirm(
          t(
            "Otvori novu sesiju? šargarepice ostaju sačuvane, ali mesto u trenutnoj sesiji neće biti sačuvano.",
            "Neue Sitzung starten? Deine Punkte bleiben erhalten, aber die aktuelle Position geht verloren.",
          ),
        )
      )
        return;
      change((old) => ({
        ...old,
        cursor: { id: item.id, index: 0, correct: 0, earned: 0 },
      }));
       setIntro(false);
    } else setIntro(false);
    setResult(null);
    showCertificate(false);
    setActive(true);
    setSidebar(false);
  }
  const forestSessions = a11NewSessions;
  const mapSublesson = (item: Session) => {
    const completed = hasPassed(s, item.id);
    const status: "completed" | "started" | "idle" = s.cursor?.id === item.id ? "started" : completed ? "completed" : "idle";
    return {
      id: item.id,
      title: localize(item.title[k]),
      status,
      completed,
      score: s.results[item.id]?.score,
      subtitle: status === "started" ? t("U toku", "In Bearbeitung") : completed ? t("Završeno", "Abgeschlossen") : "",
    };
  };
  const sessionsByWorld: Partial<Record<WorldId, readonly Session[]>> = {
    "A1.1": forestSessions,
    "A1.2": a12Sessions,
  };
  function mapLessons(items: readonly Session[]): MapLesson[] {
    const used = new Set<string>();
    return items.filter(item => {
      if (used.has(item.id)) return false;
      used.add(item.id);
      return true;
    }).map(item => ({
      id: item.id,
      image: a11IconForSession(item.id),

      title: localize(item.title[k]),
      description: localize(item.intro?.[k] || (item.type === "exam"
        ? t(`Završni ispit · ${item.items.length} zadataka`, `Abschlussprüfung · ${item.items.length} Aufgaben`)
        : t(`Vežba iz kursa · ${item.items.length} zadataka`, `Kursübung · ${item.items.length} Aufgaben`))),
      score: s.results[item.id]?.score,
      date: s.results[item.id]?.date,
      unlocked: canOpenLearningSession(s, item.id),
    }));
  }
  const known = Object.values(s.cards).filter(
    (x) => x.status === "known",
  ).length;
  const grammar = Object.keys(s.awards).filter(
    (x) => x.startsWith("question:") && x.endsWith(":grammar"),
  ).length;
  const listen = Object.keys(s.awards).filter(
    (x) => x.startsWith("question:") && x.endsWith(":listen"),
  ).length;
  const medals = [
    [
      "First Steps",
      t("Završi prvu lekciju", "Schließe deine erste Lektion ab"),
      finished >= 1,
      FaSeedling,
    ],
    [
      "Vocabulary Master",
      t("Označi 100 naučenih reči", "Markiere 100 Wörter als gelernt"),
      known >= 100 || !!Object.hasOwn(s.awards, "medal:vocabulary"),
      FaBookOpen,
    ],
    [
      "Grammar Hero",
      t(
        "Tačno uradi 50 gramatičkih zadataka",
        "Löse 50 Grammatikaufgaben richtig",
      ),
      grammar >= 50,
      FaPuzzlePiece,
    ],
    [
      "Listening Pro",
      t("Tačno uradi 20 zadataka slušanja", "Löse 20 Höraufgaben richtig"),
      listen >= 20,
      FaHeadphones,
    ],
    [
      "Seven-Day Streak",
      t("Uči sedam dana zaredom", "Lerne sieben Tage hintereinander"),
      !!s.awards["streak:7"],
      FaFire,
    ],
    [
      "A1.1 Milestone",
      t("Položi A1.1 ispit", "Bestehe die A1.1-Prüfung"),
      !!cert,
      FaMedal,
    ],
    [
      "A1 Champion",
      t("Po dostupnosti nivoa A1.2", "Nach Freigabe von A1.2"),
      false,
      FaMedal,
    ],
    [
      "A2 Champion",
      t("Po dostupnosti nivoa A2.2", "Nach Freigabe von A2.2"),
      false,
      FaTrophy,
    ],
  ] as const;
  const medalCount = medals.filter((x) => x[2]).length;
  async function updateAvatar(file?: File) {
    if (!file) return;
    setAvatarError("");
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 12 * 1024 * 1024) {
      setAvatarError("Izaberi JPG, PNG ili WebP sliku manju od 12 MB."); return;
    }
    const url = URL.createObjectURL(file);
    try {
      const image = await new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image(); img.onload = () => resolve(img);
        img.onerror = () => reject(new Error("Neispravna slika")); img.src = url;
      });
      const canvas = document.createElement("canvas"); canvas.width = 256; canvas.height = 256;
      const ctx = canvas.getContext("2d"); if (!ctx) throw new Error("Canvas unavailable");
      const side = Math.min(image.naturalWidth, image.naturalHeight);
      ctx.drawImage(image, (image.naturalWidth-side)/2, (image.naturalHeight-side)/2, side, side, 0, 0, 256, 256);
      const avatarUrl = canvas.toDataURL("image/jpeg", .78);
      change(old => ({...old, profile: {...old.profile!, avatarUrl}}));
    } catch { setAvatarError(localize("Slika nije obrađena. Probaj drugu fotografiju.")); }
    finally { URL.revokeObjectURL(url); if (avatarInput.current) avatarInput.current.value = ""; }
  }
  function storeProfile(p: Profile) {
    change((old) => ({ ...old, profile: { ...p, avatarUrl: (old.profile as Profile & { avatarUrl?: string } | null)?.avatarUrl } }));
    setLevel(p.start);
  if (!s.profile) go("learn");
  }
  const head = (title: string, sub: string) => (
    <div className="page-head">
      <span className="eyebrow">DEUTSCHME STUDIO</span>
      <h1>{title}</h1>
      <p>{sub}</p>
    </div>
  );
  async function signOut(source: "header" | "settings") {
    setSignOutSource(source);
    setSignOutError("");
    if (!cloud) {
      setSignOutError(t("Nalog nije dostupan. Pokušaj ponovo.", "Das Konto ist nicht verfügbar. Bitte versuche es erneut."));
      return;
    }
    setSignOutBusy(true);
    try {
      const { error } = await cloud.auth.signOut();
      if (error) throw error;
    } catch (error) {
      setSignOutError(error instanceof Error ? error.message : t("Odjava nije uspela.", "Abmeldung fehlgeschlagen."));
    } finally {
      setSignOutBusy(false);
    }
  }
  const rank =
    s.xp >= 4000
      ? t("Napredni učenik", "Fortgeschrittener Lerner")
      : s.xp >= 1000
        ? t("Istraživač", "Entdecker")
        : t("Početnik", "Einsteiger");
  if(cloud&&!authReady)return <div className="welcome-main"><h2>{localize("Učitavanje naloga i napretka...")}</h2></div>;
  if(cloud&&!account)return <Auth lang={lang}/>;
  if(cloud&&account&&!deviceGatePassed){
    if(deviceCheckStatus==="blocked")return <>
      <DeviceGate key={account.id} onContinue={()=>void continueAfterDeviceCheck()}/>
      {deviceLoading && <p role="status">Učitavanje napretka...</p>}
      {cloudError && <p role="alert" className="callout">{cloudError}</p>}
    </>;
    if(deviceCheckStatus==="error" || cloudError)return <div className="welcome-main">
      <h2>Provera uređaja nije uspela</h2>
      <p role="alert">{cloudError}</p>
      <button type="button" className="secondary" onClick={()=>window.location.reload()}>Pokušaj ponovo</button>
      <button type="button" className="secondary" onClick={()=>void cloud?.auth.signOut()}>Odjavi se</button>
    </div>;
    return <div className="welcome-main"><h2>Proveravamo uređaj i učitavamo napredak...</h2></div>;
  }
  if(cloud&&account&&deviceGatePassed&&showDevicesFromSettings)return (
    <DeviceGate onContinue={()=>setShowDevicesFromSettings(false)}/>
  );
  if(cloud&&cloudError&&!cloudLoaded.current)return <div className="welcome-main"><h2>{localize("Greška pri učitavanju")}</h2><p role="alert">{cloudError}</p><button className="secondary" onClick={()=>void cloud?.auth.signOut()}>{t("Odjavi se", "Abmelden")}</button></div>;
  if (assessment) return <Suspense fallback={<div role="status">{t("Učitavanje testa…", "Test wird geladen…")}</div>}>
    <UnitAssessment session={assessment} lang={lang} onExit={() => { setAssessment(null); setAssessmentInProgress(false); }}
      onRetry={() => setAssessmentInProgress(true)}
      saveError={cloudError || (!cloud && !saved ? t("Rezultat nije sačuvan.", "Das Ergebnis wurde nicht gespeichert.") : undefined)}
      saving={!!cloud && !saved && !cloudError}
      onComplete={(score) => {
        setAssessmentInProgress(false);
        if (score < PASSING_SCORE) return;
        change(old => {
          const previous = old.results[assessment.id];
          if (previous && previous.score >= score) return old;
          return { ...old, results: { ...old.results, [assessment.id]: { score, date: previous?.date ?? new Date().toISOString() } } };
        });
      }} />
  </Suspense>;
  if (s.profile && retakePlacement) {
    return (
      <Placement
        lang={lang}
        onDone={(placementResult) => {
          change((old) => ({ ...old, placement: placementResult }));
          setRetakePlacement(false);
          setPage("profile");
        }}
      />
    );
  }
  if (!s.profile && !s.placement)
    return <Placement lang={lang} onDone={r=>{change(old=>({...old,placement:r}));setLevel(r.recommended)}}/>;
  if (!s.profile)
    return (
      <div className="welcome">
        <aside className="welcome-art">
          {brand}
          <div>
            <span className="eyebrow">DEUTSCH IM ALLTAG</span>
            <h1>
              Hallo!
              <br />
              <span>
                Schön, dass
                <br />
                du da bist.
              </span>
            </h1>
            <p>Ein bisschen Deutsch. Jeden Tag.</p>
          </div>
          <div className="art-label">
            <span>01</span>
            <span>LEARN · PRACTICE · REPEAT</span>
          </div>
        </aside>
        <section className="welcome-main">
          <span className="eyebrow">01 / START</span>
          <h2>
            Dobrodošao! <span>Willkommen!</span>
          </h2>
          <p>{localize("Prilagodi svoj profil za prve korake na nemačkom.")}</p>
          <ProfileForm profile={null} onSave={storeProfile} suggestedLevel={s.placement?.recommended} />
         {cloudError && (
  <p className="callout" role="alert">
    {cloudError}
  </p>
)}

{!cloud && !saved && (
  <p className="callout" role="alert">
    {t(
      "Napredak nije sačuvan.",
      "Fortschritt wurde nicht gespeichert.",
    )}
  </p>
)}

        </section>
      </div>
    );
  const stats: [LucideIcon, string, string, string][] = [
    [Zap, `🥕 ${s.xp}`, t("Ukupno šargarepica", "Karotten gesamt"), "yellow"],
    [Flame, `${run}`, t("Dani u nizu", "Tage in Folge"), "orange"],
    [
      BookOpen,
      `${finished} / ${a11NewSessions.length}`,
      t("Završene lekcije", "Lektionen abgeschlossen"),
      "blue",
    ],
    [Award, `${medalCount}`, t("Medalje", "Medaillen"), "green"],
  ];
  const renderObj = (item: Session) => (
    <button
      key={item.id}
      className="lesson-row"
      disabled={!canOpenLearningSession(s, item.id) && item.type !== "practice"}
      onClick={() => open(item)}
    >
      <span className={`lesson-icon ${hasPassed(s, item.id) ? "done" : ""}`}>
        {item.type === "practice" ? (
  <GermanySceneIcon id={item.id} />
) : hasPassed(s, item.id) ? (
  <Check size={17} />
) : !canOpenLearningSession(s, item.id) ? (
  <LockKeyhole size={16} />
) : item.type === "lesson" ? (
  <Play size={16} />
) : (
  <GraduationCap size={18} />
)}
      </span>
      <span>
        {localize(item.title[k])}
        <span
          className="lesson-progress"
          role="progressbar"
          aria-label={`${s.results[item.id]?.score ?? 0}%`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={s.results[item.id]?.score ?? 0}
        >
          <i style={{ width: `${s.results[item.id]?.score ?? 0}%` }} />
        </span>
      </span>
      <ChevronRight size={18} />
    </button>
  );
const levelCards = (
    <div
      className="level-grid"
      style={page === "learn" ? {
        maxWidth: 1040,
        margin: "0 auto 18px",
        gap: 10,
      } : undefined}
    >
      {levels.map((l, i) => (
        <button
          key={l}
          type="button"
          className={`card level ${level === l ? "current" : ""}`}
          style={{
            "--level": colors[i],
            ...(page === "learn" ? {
              padding: "12px 16px",
              minHeight: 58,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              textAlign: "center" as const,
            } : {}),
          } as React.CSSProperties}
          aria-pressed={level === l}
          onClick={() => {
            setLevel(l);
            go("learn");
          }}
        >
          <span className="level-label">
            {l}
            {l === "A1.1" || l === "A1.2" || l === "A2.1" || l === "A2.2" || l === "B1.1" || l === "B1.2"
              ? <BookOpen size={15} />
              : <LockKeyhole size={14} />}
          </span>
          {page !== "learn" && (
            <>
              <b>{progress(s, l)}%</b>
              <Bar value={progress(s, l)} label={l} />
              <small>
                {l === "A1.1"
                  ? t("Dostupno", "Verfügbar")
                  : l === "A1.2"
                    ? t("Dostupno · 1. celina", "Verfügbar · Einheit 1")
                        : l === "A2.1"
                          ? t("Dostupno", "Verfügbar")
                          : l === "A2.2"
                            ? t("Dostupno", "Verfügbar")
                            : l === "B1.1" || l === "B1.2"
                              ? t("Dostupno", "Verfügbar")
                              : t("Plan · u pripremi", "Plan · in Vorbereitung")}
              </small>
            </>
          )}
        </button>
      ))}
    </div>
  );


  const cardList = (items: Session[]) => (
    <div className="card rows">{items.map(renderObj)}</div>
  );
  const sessionHeader =
    current && s.cursor ? (
      <div className="session-head">
        <button
          className="secondary"
          aria-label={t("Pauziraj sesiju", "Sitzung pausieren")}
          onClick={() => setActive(false)}
        >
          {page === "learn" && current.type === "lesson" ? <ArrowLeft size={19} /> : <X size={19} />}
        </button>
        <div>
          <strong>{localize(current.title[k])}</strong>
          <small>
            {s.cursor.index + 1} / {current.items.length}
          </small>
          <Bar
            value={
              ((s.cursor.index + Number(!!s.cursor.graded)) * 100) /
              current.items.length
            }
            label={t("Napredak sesije", "Sitzungsfortschritt")}
          />
        </div>
      </div>
    ) : null;
  return (
<div className={`shell ${page === "learn" && !active ? "dm-learning-page" : ""} ${active && current && s.cursor ? "dm-session-fullscreen" : ""}`}>      <aside className={`sidebar ${sidebar ? "expanded" : ""}`}>
        <button className="brand-button" onClick={() => go("learn")}>
          {brand}
        </button>
        <span className="nav-label">
          {t("RADNI PROSTOR", "ARBEITSBEREICH")}
        </span>
        <nav aria-label={t("Glavna navigacija", "Hauptnavigation")}>
     {nav.filter(([id]) => id !== "learn").map(([id, sr, de, I]) => (
            <button
              key={id}
              aria-current={page === id && !active ? "page" : undefined}
              className={page === id && !active ? "nav active" : "nav"}
              onClick={() => go(id)}
            >
              {id === "teacher" ? <TeacherMenuIcon /> : <I size={19} />}
              {t(sr, de)}
            </button>
          ))}
        </nav>
        <div className="local">
          <span /> {t("Lokalni profil", "Lokales Profil")}
        </div>
      </aside>
      <div className="main-shell">
        <header className={`top ${page === "profile" ? "dm-profile-hide-top" : ""}`} ref={topHeader}>
          <div className="top-left" ref={topLeft}>
            <button
              className="icon-btn menu"
              aria-expanded={sidebar}
              aria-label={t("Meni", "Menü")}
              onClick={() => setSidebar(!sidebar)}
            >
              {sidebar ? <X size={22} /> : <Menu size={22} />}
            </button>
{(page === "listen" || page === "vocab" || page === "learn" || page === "progress" || page === "grammar" || page === "germany" || page === "speak" || page === "teacher") && !active ? (

  <button
    type="button"
    className="dm-top-profile"
    onClick={() => go("profile")}
    aria-label={t("Otvori profil", "Profil öffnen")}
  >
    <img
      src={
        (s.profile as Profile & { avatarUrl?: string; photoURL?: string }).avatarUrl ||
        (s.profile as Profile & { avatarUrl?: string; photoURL?: string }).photoURL ||
        `${import.meta.env.BASE_URL}deutschly-map-rabbit.webp`
      }
      alt=""
      onError={(event) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = `${import.meta.env.BASE_URL}deutschly-map-rabbit.webp`;
      }}
    />
    <span className="dm-top-profile-text">
      <strong>{s.profile.name}</strong>
      <small>{s.profile.start}</small>
    </span>
    <ChevronRight size={15} aria-hidden="true" />
  </button>
) : (
  <span className="crumb">
    Studio <ChevronRight size={15} />{" "}
    {active ? t("Vežba", "Übung") : localize(nav.find((x) => x[0] === page)?.[de ? 2 : 1] ?? "")}
  </span>
)}

          </div>
          <div className="top-right">
            {!active && <button type="button" className="dm-top-premium" onClick={() => setPremiumOpen(true)}><span aria-hidden="true">👑</span> Premium</button>}
            <button
  type="button"
  className="dm-top-settings-circle"
  onClick={() => go("profile")}
  aria-label={t("Podešavanja", "Einstellungen")}
  title={t("Podešavanja", "Einstellungen")}
>
 <img
     src={`${import.meta.env.BASE_URL}deutschme-settings-3d.webp`}
     alt=""
     aria-hidden="true"
     style={{ width: 25, height: 25, objectFit: "contain", display: "block" }}
   />
</button>
          </div>
        </header>
        <main
          ref={main}
          className="main"
          onClick={() => {
            if (sidebar) setSidebar(false);
          }}
        >
          <Suspense fallback={<div className="dm-loading-state" role="status">{t("Učitavanje stranice…", "Seite wird geladen…")}</div>}>
          {assessmentError && <p role="alert">{assessmentError}</p>}
          {cloudError && (
  <p className="callout" role="alert">
    {cloudError}
  </p>
)}

{!cloud && !saved && (
  <p className="callout" role="alert">
    {t(
      "Napredak nije sačuvan.",
      "Fortschritt wurde nicht gespeichert.",
    )}
  </p>
)}

          {active && current && s.cursor ? (
          <div className={`session ${isGermanyPractice ? "dm-germany-session" : ""}`}>
      {sessionHeader}
              {intro && current.intro ? (
                <article className="card exercise">
                  <span className="eyebrow">
                    {t("MINI LEKCIJA", "MINILEKTION")}
                  </span>
                  <h2>{localize(current.title[k])}</h2>
                  <p>{localize(current.intro[k])}</p>
                  <blockquote lang="de">{current.example}</blockquote>
                  <button className="primary" onClick={() => setIntro(false)}>
                    {t("Započni zadatke", "Aufgaben starten")}
                    <ArrowRight size={18} />
                  </button>
                </article>
              ) : (
                <Exercise
                  key={`${current.id}:${s.cursor.index}`}
                  q={current.items[s.cursor.index]}
                  lang={lang}
                  cursor={s.cursor}
                  playPrompt={isGermanyPractice}
                  defaultDialogueOptions={isGermanyPractice}
                  onAnswer={(values) =>
                    change((old) => {
                      const q = current.items[old.cursor!.index];
                      const n = answer(old, current, q, values);
                      return n !== old && n.cursor?.graded?.ok
                        ? {
                            ...n,
                            awards: {
                              ...n.awards,
                              [`daily:${localDay()}:${q.id}`]: 0,
                            },
                          }
                        : n;
                    })
                  }
                  onNext={() => {
                    if (s.cursor!.index < current.items.length - 1)
                      change((old) => ({
                        ...old,
                        cursor: {
                          ...old.cursor!,
                          index: old.cursor!.index + 1,
                          graded: undefined,
                        },
                      }));
                    else {
                      const r = finish(live.current, current);
                      setResult({
                        session: current,
                        score: r.score,
                        passed: r.passed,
                        earned: s.cursor!.earned + r.bonus,
                      });
                      change(() => r.state);
                      setActive(false);
                    }
                  }}
                />
              )}
            </div>
          ) : certificate && cert ? (
            <section className="card certificate">
              <GraduationCap size={58} />
              <span className="eyebrow">DEUTSCHME LERNSTUDIO</span>
              <h1>{t("Interni sertifikat", "Internes Zertifikat")}</h1>
              <p>{t("Dodeljuje se", "Verliehen an")}</p>
              <h2>{s.profile.name}</h2>
              <p>
                A1.1 · {cert.score}% · {dateTxt(cert.date, de)}
              </p>
              <p>
                {t(
                  "Interna potvrda aplikacije. Nije zvanični Goethe-Institut ili telc sertifikat.",
                  "App-interner Nachweis. Kein offizielles Goethe-Institut- oder telc-Zertifikat.",
                )}
              </p>
              <div className="tiles noprint">
                <button className="secondary" onClick={() => go("progress")}>
                  {t("Nazad", "Zurück")}
                </button>
                <button className="primary" onClick={() => window.print()}>
                  {t(
                    "Štampaj / Sačuvaj kao PDF",
                    "Drucken / Als PDF speichern",
                  )}
                </button>
              </div>
            </section>
          ) : result ? (
            <article className="card result">
              <Sparkles size={45} />
              <span className="eyebrow">{localize(result.session.title[k])}</span>
              <h1>
                {result.passed ? "Ausgezeichnet!" : "Keine Sorge, weiter üben!"}
              </h1>
              <p>
    {result.score}% · +{result.earned} 🥕
              </p>
              <p>
                {result.passed
                  ? t("Odlično odrađeno!", "Gut gemacht!")
                  : t(
                      "Za prolaz je potrebno 80%. Možeš ponovo pokušati.",
                      "Zum Bestehen brauchst du 80 %. Du kannst es erneut versuchen.",
                    )}
              </p>
              <div className="tiles">
                {result.passed && (
                  <button
                    type="button"
                    className="primary"
                    onClick={() => open(result.session)}
                  >
                    {t("Uradi ponovo", "Erneut machen")}
                  </button>
                )}
                {!result.passed && (
                  <button
                    className="primary"
                    onClick={() => open(result.session)}
                  >
                    {t("Pokušaj ponovo", "Erneut versuchen")}
                  </button>
                )}
                {result.passed && result.session.type === "exam" && (
                  <button
                    className="primary"
                    onClick={() => showCertificate(true)}
                  >
                    {t("Prikaži sertifikat", "Zertifikat ansehen")}
                  </button>
                )}
                <button
                  className="secondary"
                  onClick={() => {
  if (mapOpen && mapWorld) { setResult(null); return; }
  go(result.session.type === "practice" ? page : "learn");
}}
                >
{mapOpen && mapWorld ? t("Nazad na mapu sveta", "Zurück zur Weltkarte") : t("Nazad na pregled", "Zurück zur Übersicht")}                </button>
              </div>
            </article>
          

          ) : page === "learn" ? (
            <>
              {mapLevelsOpen && !mapOpen ? (
                <LearningMapLevels
  lang={lang}
  onBack={() => setMapLevelsOpen(false)}
  initialView={mapReturnView}
  headerTarget={() => topLeft.current}
  titleTarget={() => topHeader.current}
  onContinue={continueSession ? () => { setMapReturnView(null); open(continueSession); } : undefined}
  continueLabel={t("Nastavi učenje", "Weiterlernen")}
  continueUnavailableLabel={t("Nema dostupnih novih lekcija za tvoj početni nivo.", "Für dein Anfangsniveau sind keine neuen Lektionen verfügbar.")}
  completed={{
    A1: 0,
  }}
  activeModulePercent={progress(s, "A1.1")}
  mapStats={{
    streak: run,
    xp: s.xp,
    awards: Object.values(s.awards).filter(Boolean).length,
    dailyPercent: Math.min(100, Math.round(daily * 100 / Math.max(1, goal * 60))),
  }}
  sublessons={a11NewSessions.map(item => ({...mapSublesson(item), image: a11IconForSession(item.id)}))}
  a22Sublessons={a22AllSessions.map(mapSublesson)}
  a21Sublessons={a21Sessions.map(mapSublesson)}
  b11Sublessons={b11AllSessions.map(mapSublesson)}
  b12Sublessons={b12AllSessions.map(mapSublesson)}
  a12Sublessons={a12Sessions.map(mapSublesson)}
  b21Sublessons={b21AllSessions.map(mapSublesson)}
  b22Sublessons={b22Sessions.map(mapSublesson)}
  assessmentResults={s.results}
  onOpenA1FinalAssessment={view => {
    try {
      setAssessment(createA1FinalAssessment(a11NewSessions, a12Sessions));
      setAssessmentInProgress(true);
      setAssessmentError("");
      setMapReturnView(view);
    } catch (error) {
      setAssessmentError(error instanceof Error ? error.message : t("Test nije moguće učitati.", "Der Test konnte nicht geladen werden."));
    }
  }}
  onOpenAssessment={(testLevel, unit, view) => {
    const levelSessions: Record<LevelId, Session[]> = {
      "A1.1": a11NewSessions, "A1.2": a12Sessions, "A2.1": a21Sessions,
      "A2.2": a22AllSessions, "B1.1": b11AllSessions, "B1.2": b12AllSessions,
      "B2.1": b21AllSessions, "B2.2": b22Sessions,
    };
    try {
      setAssessment(createUnitAssessment(testLevel, unit, levelSessions[testLevel]));
      setAssessmentInProgress(true);
      setAssessmentError("");
      setMapReturnView(view);
    } catch (error) {
      setAssessmentError(error instanceof Error ? error.message : t("Test nije moguće učitati.", "Der Test konnte nicht geladen werden."));
    }
  }}
  onOpenSublesson={(id, view) => {
    const item = [...forestSessions, ...a12Sessions, ...a21Sessions, ...a22AllSessions, ...b11AllSessions, ...b12AllSessions, ...b21AllSessions, ...b22Sessions].find(
        (session) => session.id === id
      );

    if (!item) return;
    // Sve A1.1 aktivnosti su dostupne bez redosleda otkljucavanja.

    setMapReturnView(view);
    open(item);
  }}
/>

              ) : (
                <>



              <section className="dm-map-stats" aria-label={t("Statistika", "Statistik")}>
                <div><span aria-hidden="true">🔥</span><strong>{run} {t("dana", "Tage")}</strong><small>{t("Dnevni niz", "Lernserie")}</small></div>
                <div><span aria-hidden="true">🥕</span><strong>{s.xp} {localize("šargarepica")} </strong><small>{t("šargarepica", "Punkte")}</small></div>
                <div><span aria-hidden="true">🎯</span><strong>{Math.min(100, Math.floor(daily * 100 / (goal * 60)))}%</strong><small>{t("Dnevni cilj", "Tagesziel")}</small></div>
              </section>
    <div className="dm-map-adventure-trigger-row">
  <button type="button" className="dm-map-adventure-trigger" onClick={() => { setMapWorld(null); setMapOpen(true); }}>
    {t("Pogledaj svoju mapu", "Deine Lernkarte ansehen")}
    <ArrowRight size={17} aria-hidden="true" />
  </button>
</div>


              <div className="dm-map-levels" role="group" aria-label={t("Izaberi nivo", "Niveau wählen")}>
                {levels.map(l => (
                  <button key={l} type="button"
                    className={level === l ? "dm-map-level-active" : ""}
                    aria-pressed={level === l}
                    onClick={() => setLevel(l)}>{l}</button>
                ))}
              </div>

            


              <div className="dm-map-path">
                {level === "A1.1" && (
  <div className="dm-map-stop dm-map-basics-stop">
    <div className="dm-map-node active" aria-hidden="true">▶</div>
    <details id="dm-basics-details" className="dm-map-unit dm-map-unit-active dm-map-basics-unit">
      <summary>
        <span className="dm-map-book" aria-hidden="true">📖</span>
        <span className="dm-map-unit-info">
          <small>A1.1 · {t("Početni modul", "Einstiegsmodul")}</small>
          <strong>{t("Prvi koraci", "Erste Schritte")}</strong>
          <span className="dm-map-progress">
            <span style={{ width: `${Math.round(100 * ["pronouns", "numbers", "colors", "objects"].filter(
              id => (s.basics?.[id]?.score ?? 0) >= PASSING_SCORE
            ).length / 4)}%` }} />
          </span>
          <small>{Math.round(100 * ["pronouns", "numbers", "colors", "objects"].filter(
            id => (s.basics?.[id]?.score ?? 0) >= PASSING_SCORE
          ).length / 4)}% {t("završeno", "abgeschlossen")}</small>
        </span>
<span className="dm-map-status dm-basics-status">
  <span>{t("U toku", "Aktiv")}</span>
  <span className="dm-basics-chevron" aria-hidden="true">⌄</span>
</span>      </summary>
     <div className="dm-map-unit-body dm-basics-list-body">
  {basicsUnitId === null ? (
    <div className="dm-basics-lesson-list">
      {([
        { id: "pronouns", title: "Lične zamenice" },
        { id: "numbers", title: "Brojevi 0–20" },
        { id: "colors", title: "Boje" },
        { id: "objects", title: "Osnovni pojmovi" },
      ] as const).map((unit, unitIndex, basicsUnits) => {
        const score = s.basics?.[unit.id]?.score;
        const completed = score !== undefined && score >= PASSING_SCORE;
        const locked = unitIndex > 0 && !basicsUnits.slice(0, unitIndex).every(previous => (s.basics?.[previous.id]?.score ?? 0) >= PASSING_SCORE);
        return (
          <button
            type="button"
            className="lesson-row dm-basics-lesson-row"
            key={unit.id}
            disabled={locked}
            onClick={() => setBasicsUnitId(unit.id)}
          >
            <span className={`lesson-icon ${completed ? "done" : ""}`}>
              {locked ? <LockKeyhole size={16} /> : completed ? <Check size={17} /> : <Play size={16} />}
            </span>
            <span>
              {localize(unit.title)}
              <small>
                {locked
                  ? t(`Prvo položi prethodnu celinu sa najmanje ${PASSING_SCORE}%`, `Bestehe zuerst die vorherige Einheit mit mindestens ${PASSING_SCORE}%`)
                  : completed
                  ? `${score}% · ${t("Uradi ponovo", "Erneut machen")}`
                  : score !== undefined
                    ? `${score}% · ${t("Pokušaj ponovo", "Erneut versuchen")}`
                  : t("Započni vežbu", "Übung starten")}
              </small>
            </span>
            <ChevronRight size={18} />
          </button>
        );
      })}
    </div>
  ) : (
    <div className="dm-basics-open-unit">
      <button
        type="button"
  className="secondary dm-basics-back dm-basics-cyan-action"
        onClick={() => setBasicsUnitId(null)}
      >
        ← {t("Nazad na listu", "Zurück zur Liste")}
      </button>
      <BeginnerBasics
        lang={lang}
        key={basicsUnitId}
        initialUnitId={basicsUnitId}
        embedded
        state={s}
        onComplete={(unitId, score) =>
          change(old => {
            const previous = old.basics?.[unitId];
            return {
              ...old,
              basics: {
                ...old.basics,
                [unitId]: {
                  score: Math.max(previous?.score ?? 0, score),
                  date: previous?.date || new Date().toISOString(),
                },
              },
            };
          })
        }
      />
    </div>
  )}
</div>
    </details>
    <button
      type="button"
      className="dm-map-continue"
      onClick={() => {
        const details = document.getElementById("dm-basics-details") as HTMLDetailsElement | null;
        if (details) details.open = !details.open;
      }}
    >
      {t("Nastavi učenje", "Weiterlernen")} <ArrowRight size={18} />
    </button>
  </div>
)}

                {level === "A1.1" && Array.from({length:10}, (_, i) => {
                    const unitLessons = a11NewSessions.slice(i * 10, i * 10 + 10);
                    const completed = unitLessons.filter(x => hasPassed(s, x.id)).length;
                    const target = unitLessons.find(x => !hasPassed(s, x.id) && canOpenLearningSession(s, x.id)) ?? unitLessons[0];
                    const isActive = completed < unitLessons.length;
                    const unitTitles = ["Upoznavanje i predstavljanje", "Porodica i ljudi", "Zanimanja i posao", "Brojevi, vreme i datumi", "Svakodnevni život", "Hrana i piće", "Stanovanje i prostorije", "Slobodno vreme i hobiji", "Grad i osnovna mesta", "Osnovna komunikacija i ponavljanje"];
                    return (
                      <div className="dm-map-stop" key={`a11-${i}`}>
                        <div className={`dm-map-node ${completed === 10 ? "done" : "active"}`} aria-hidden="true">{completed === 10 ? "✓" : "▶"}</div>
                        <details className="dm-map-unit dm-map-unit-active">
                          <summary>
                            <span className="dm-map-book" aria-hidden="true">📖</span>
                            <span className="dm-map-unit-info">
                              <small>A1.1 · {t("Celina", "Einheit")} {String(i+1).padStart(2,"0")}</small>
                              <strong>{localize(unitTitles[i])}</strong>
                              <span className="dm-map-progress"><span style={{width:`${completed * 10}%`}} /></span>
                              <small>{completed}/10 {t("završeno", "abgeschlossen")}</small>
                            </span>
                            <span className="dm-map-status">{completed === 10 ? "✓" : t("U toku", "Aktiv")}</span>
                          </summary>
                          <div className="dm-map-unit-body">{unitLessons.map(renderObj)}</div>
                        </details>
                        {isActive && target && <button type="button" className="dm-map-continue" onClick={() => open(target)}>{t("Nastavi učenje", "Weiterlernen")} <ArrowRight size={18}/></button>}
                      </div>
                    );
                  })}
                  {level === "A1.2" && Array.from({length:10}, (_, i) => {
                  const group = a12Sessions.slice(i*10, i*10+10);
                  const completed = group.slice(0,5).filter(x => hasPassed(s, x.id)).length;
                  const firstAvailable = group.find(x => canOpenLearningSession(s,x.id) && !hasPassed(s,x.id));
                  const isActive = !!firstAvailable;
                  return (
                    <div className="dm-map-stop" key={`a12-${i}`}>
                      <div className={`dm-map-node ${completed === 5 ? "done" : isActive ? "active" : "locked"}`} aria-hidden="true">
                        {completed === 5 ? "✓" : isActive ? "▶" : "🔒"}
                      </div>
                      <details className={`dm-map-unit ${isActive ? "dm-map-unit-active" : ""}`}>
                        <summary>
                          <span className="dm-map-book" aria-hidden="true">📖</span>
                          <span className="dm-map-unit-info">
                            <small>A1.2 · {t("Celina", "Einheit")} {String(i+1).padStart(2,"0")}</small>
                            <strong>{localize(roadmap[0][i].title[k])}</strong>
                            <span className="dm-map-progress"><span style={{width:`${completed*20}%`}} /></span>
                            <small>{completed}/5 {t("lekcija", "Lektionen")}</small>
                          </span>
                          <span className="dm-map-status">{completed === 5 ? "✓" : isActive ? t("U toku", "Aktiv") : "🔒"}</span>
                        </summary>
                        <div className="dm-map-unit-body">{group.map(renderObj)}</div>
                      </details>
                      {firstAvailable && <button type="button" className="dm-map-continue" onClick={() => open(firstAvailable)}>
                        {t("Nastavi učenje", "Weiterlernen")} <ArrowRight size={18}/>
                      </button>}
                    </div>
                  );
                })}

                {level === "A2.1" && Array.from({length:10}, (_, i) => {
                  const group = a21Sessions.slice(i*10, i*10+10);
                  const completedCount = group.filter(x => hasPassed(s, x.id)).length;
                  const titles = [
                    "Komunikacija i digitalni život","Putovanja i organizacija puta","Stanovanje i preseljenje","Obrazovanje i učenje","Posao i radno iskustvo",
                    "Administracija i dokumenti","Svakodnevne usluge","Zdravlje i osiguranje","Slobodno vreme i društvo","Gramatika i komunikativna sigurnost"
                  ];
                  return (
                    <div className="dm-map-stop" key={`a21-${i}`}>
                      <div className={`dm-map-node ${completedCount === 10 ? "done" : completedCount > 0 ? "active" : ""}`} aria-hidden="true">{completedCount === 10 ? "✓" : "📖"}</div>
                      <details className="dm-map-unit dm-map-unit-active">
                        <summary>
                          <span className="dm-map-book" aria-hidden="true">📖</span>
                          <span className="dm-map-unit-info">
                            <small>A2.1 · {t("Celina", "Einheit")} {String(i+1).padStart(2,"0")}</small>
                            <strong>{localize(titles[i])}</strong>
                            <small>{completedCount}/10 {t("završeno", "abgeschlossen")}</small>
                          </span>
                          <span className="dm-map-status">{completedCount === 10 ? "✓" : t("Dostupno", "Verfügbar")}</span>
                        </summary>
                        <div className="dm-map-unit-body">{group.map(renderObj)}</div>
                      </details>
                    </div>
                  );
                })}

                {level === "A2.2" && Array.from({length:10}, (_, i) => {
                  const group = a22AllSessions.slice(i*10, i*10+10);
                  const completedCount = group.filter(x => hasPassed(s, x.id)).length;
                  const titles = [
                    "Kupovina i potrošačka prava","Posao i timska saradnja","Obrazovanje i razvoj","Finansije i svakodnevna administracija","Zdravlje i ishrana",
                    "Kultura i mediji","Odnosi i rešavanje problema","Priroda i životna sredina","Pripovedanje i izražavanje mišljenja","Gramatika i priprema za A2"
                  ];
                  return (
                    <div className="dm-map-stop" key={`a22-${i}`}>
                      <div className={`dm-map-node ${completedCount === 10 ? "done" : completedCount > 0 ? "active" : ""}`} aria-hidden="true">{completedCount === 10 ? "✓" : "📖"}</div>
                      <details className="dm-map-unit dm-map-unit-active">
                        <summary>
                          <span className="dm-map-book" aria-hidden="true">📖</span>
                          <span className="dm-map-unit-info">
                            <small>A2.2 · {t("Celina", "Einheit")} {String(i+1).padStart(2,"0")}</small>
                            <strong>{localize(titles[i])}</strong>
                            <small>{completedCount}/10 {t("završeno", "abgeschlossen")}</small>
                          </span>
                          <span className="dm-map-status">{completedCount === 10 ? "✓" : t("Dostupno", "Verfügbar")}</span>
                        </summary>
                        <div className="dm-map-unit-body">{group.map(renderObj)}</div>
                      </details>
                    </div>
                  );
                })}

                {level === "B1.1" && Array.from({length:10}, (_, i) => {
                  const group = b11AllSessions.slice(i*10, i*10+10);
                  const completedCount = group.filter(x => hasPassed(s, x.id)).length;
                  const titles = [
                    "Putovanja i iskustva","Porodica, odnosi i zajednica","Stanovanje i društveni život","Rad i karijera","Potrošači i usluge",
                    "Mediji i informacije","Životna sredina i održivost","Prošlost, biografije i priče","Kultura, slobodno vreme i put razvoja","Gramatika i komunikacija B1.1"
                  ];
                  return (
                    <div className="dm-map-stop" key={`b11-${i}`}>
                      <div className={`dm-map-node ${completedCount === 10 ? "done" : completedCount > 0 ? "active" : ""}`} aria-hidden="true">{completedCount === 10 ? "✓" : "📖"}</div>
                      <details className="dm-map-unit dm-map-unit-active">
                        <summary>
                          <span className="dm-map-book" aria-hidden="true">📖</span>
                          <span className="dm-map-unit-info">
                            <small>B1.1 · {t("Celina", "Einheit")} {String(i+1).padStart(2,"0")}</small>
                            <strong>{localize(titles[i])}</strong>
                            <small>{completedCount}/10 {t("završeno", "abgeschlossen")}</small>
                          </span>
                          <span className="dm-map-status">{completedCount === 10 ? "✓" : t("Dostupno", "Verfügbar")}</span>
                        </summary>
                        <div className="dm-map-unit-body">{group.map(renderObj)}</div>
                      </details>
                    </div>
                  );
                })}

                {level === "B1.2" && Array.from({length:10}, (_, i) => {
                  const group = b12AllSessions.slice(i*10, i*10+10);
                  const completedCount = group.filter(x => hasPassed(s, x.id)).length;
                  const titles = [
                    "Život u Nemačkoj i integracija","Profesionalna komunikacija","Zdravlje, sistem i osiguranje","Nauka, tehnologija i svakodnevica","Društvo i međuljudski odnosi",
                    "Obrazovanje i profesionalno usavršavanje","Statistike, grafikoni i informacije","Mišljenje, argumentacija i debata","Pisanje i razumevanje tekstova","Priprema za B1 ispit"
                  ];
                  return (
                    <div className="dm-map-stop" key={`b12-${i}`}>
                      <div className={`dm-map-node ${completedCount === 10 ? "done" : completedCount > 0 ? "active" : ""}`} aria-hidden="true">{completedCount === 10 ? "✓" : "📖"}</div>
                      <details className="dm-map-unit dm-map-unit-active">
                        <summary>
                          <span className="dm-map-book" aria-hidden="true">📖</span>
                          <span className="dm-map-unit-info">
                            <small>B1.2 · {t("Celina", "Einheit")} {String(i+1).padStart(2,"0")}</small>
                            <strong>{localize(titles[i])}</strong>
                            <small>{completedCount}/10 {t("završeno", "abgeschlossen")}</small>
                          </span>
                          <span className="dm-map-status">{completedCount === 10 ? "✓" : t("Dostupno", "Verfügbar")}</span>
                        </summary>
                        <div className="dm-map-unit-body">{group.map(renderObj)}</div>
                      </details>
                    </div>
                  );
                })}

                {level !== "A1.1" && level !== "A1.2" && level !== "A2.1" && level !== "A2.2" && level !== "B1.1" && level !== "B1.2" &&
                  roadmap[levels.indexOf(level)-1]?.map((u,i) => (
                    <div className="dm-map-stop" key={`${level}-${i}`}>
                      <div className="dm-map-node locked" aria-hidden="true">🔒</div>
                      <details className="dm-map-unit">
                        <summary>
                          <span className="dm-map-book" aria-hidden="true">📖</span>
                          <span className="dm-map-unit-info">
                            <small>{level} · {t("Celina", "Einheit")} {String(i+1).padStart(2,"0")}</small>
                            <strong>{localize(u.title[k])}</strong>
                          </span>
                          <span className="dm-map-status">🔒</span>
                        </summary>
                        <div className="dm-map-unit-body">
                          <p className="muted">{t("Lekcije su u pripremi.", "Lektionen in Vorbereitung.")}</p>
                        </div>
                      </details>
                    </div>
                  ))}
                
                {level === "A1.2" && <div className="dm-map-stop">
                  <div className="dm-map-node locked" aria-hidden="true">🏅</div>
                  <div className="dm-map-unit dm-map-unit-body">{renderObj(a12Sessions[a12Sessions.length - 1])}</div>
                </div>}
              </div>

              <button type="button" className="dm-map-achievement" onClick={() => go("progress")}>
                <span aria-hidden="true">🏆</span>
                <span><strong>{t("Tvoj napredak", "Dein Fortschritt")}</strong><small>{t("Ti si na dobrom putu!", "Du bist auf dem richtigen Weg!")}</small></span>
                <ChevronRight size={22}/>
              </button>
                </>
              )}
                {mapOpen && createPortal(
  <LearningAdventureMap
    world={mapWorld}
    onWorldChange={setMapWorld}
    lessonsByWorld={{ "A1.1": mapLessons(forestSessions), "A1.2": mapLessons(a12Sessions) }}
    activeLessonId={s.cursor?.id}
    lang={lang}
    onClose={() => { setMapOpen(false); setMapLevelsOpen(true); }}
    onOpenLesson={(id) => {
      if (!mapWorld) return;
      const item = sessionsByWorld[mapWorld]?.find(session => session.id === id);
      if (item) open(item);
    }}
  />,
  document.body
)}
            </>

          ) : page === "vocab" ? (
            <>
              <Vocabulary
                lang={lang}
                state={s}
                onMark={(id, status) =>
                  change((old) => {
                    const n = mark(old, id, status);
                    return Object.values(n.cards).filter(
                      (c) => c.status === "known",
                    ).length >= 100
                      ? award(n, "medal:vocabulary", 0)
                      : n;
                  })
                }
             onToggleFavorite={(id) =>
  change((old) => {
    const current = old.favorites || [];

    return {
      ...old,
      favorites: current.includes(id)
        ? current.filter((wordId) => wordId !== id)
        : [...current, id],
    };
  })
} />
            </>
                   ) : page === "listen" ? (
            <>
              
              <Listening
  lang={lang}
  sessions={listeningSessions}
  results={s.results}
  onOpen={open}
/>
            </>
         ) : page === "grammar" ? (
            <>
              
              <section className="dm-grammar">
                <div className="dm-grammar-hero">
<img className="dm-grammar-hero-icon dm-rabbit-hero-image" src={`${import.meta.env.BASE_URL}deutschly-grammar-standing-rabbit.webp`} alt="" aria-hidden="true" />                  <div>
                    
<h2>{t("Savladaj nemačku", "Deutsche")}<br /><span>{t("gramatiku", "Grammatik meistern")}</span></h2>
                   
                  </div>
                </div>
                {(() => {
                  const tasks = curriculum.flatMap(unit => [...unit.lessons, unit.test]);
                  const total = tasks.length;
                  const done = tasks.filter(task => hasPassed(s, task.id)).length;
                  const percent = total ? Math.round((done / total) * 100) : 0;
                  return (
                    <div className="dm-vocab-progress dm-vocab-progress-premium dm-grammar-progress-card">
                      <div className="dm-vocab-premium-trophy" aria-hidden="true">
                        <img src={`${import.meta.env.BASE_URL}deutschly-vocabulary-trophy-D.webp`} alt="" />
                      </div>
                      <div className="dm-vocab-premium-stats">
                        <div className="dm-vocab-premium-stats-top"><span>{t("Tvoj napredak", "Dein Fortschritt")}</span><strong>{percent}%</strong></div>
                        <div className="dm-vocab-premium-track" role="progressbar" aria-label={t("Napredak gramatike", "Grammatikfortschritt")} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
                          <div className="dm-vocab-premium-fill" style={{ width: `${percent}%` }} />
                        </div>
                        <p>{t("Završio si", "Abgeschlossen:")} {done} {t("od", "von")} {total} {t("zadataka", "Aufgaben")}</p>
                      </div>
                    </div>
                  );
                })()}
                <h2 className="dm-grammar-section-title">{t("Izaberi temu", "Thema auswählen")}</h2>
             <div className="dm-grammar-topics">
{(showAllGrammar ? curriculum : curriculum.slice(0, 6)).map((u, i) => (
    <button
      type="button"
      className="dm-grammar-topic dm-grammar-topic-launch"
      key={u.id}
      onClick={() => setGrammarTopicIndex(i)}
    >
      <span className="dm-grammar-topic-icon" aria-hidden="true">
        <img
  src={`${import.meta.env.BASE_URL}icons/${[
    "listen-abeceda-izgovor.webp",
    "listen-pozdravi-predstavljanje.webp",
    "listen-brojevi.webp",
    "listen-drzave-nacionalnosti.webp",
    "listen-licni-podaci.webp",
    "listen-porodica.webp",
    "listen-osnovni-glagoli.webp",
    "listen-dani-meseci.webp",
    "listen-hrana-pice.webp",
    "listen-osnovno-formiranje-recenica.webp",
  ][i] ?? "listen-abeceda-izgovor.webp"}`}
  alt=""
  loading="lazy"
  decoding="async"
/>
      </span>
           <span className="dm-grammar-topic-number">{i + 1}</span>
      <span className="dm-grammar-topic-copy">
        <strong>{localize(u.title[k])}</strong>
        <small>{localize("Vežbaj nemačku gramatiku")}</small>
        <span className="dm-grammar-topic-progress"><span className="dm-grammar-topic-track"><span style={{width: "0%"}} /></span><span>0 / 10 lekcija</span></span>
      </span>
      <span className="dm-grammar-topic-arrow" aria-hidden="true">
        <ArrowRight size={14} />
      </span>
    </button>
  ))}
</div>
                {curriculum.length > 6 && (
  <div className="dm-category-more-row">
    <button
      type="button"
      className="dm-category-more-btn"
      onClick={() => setShowAllGrammar(v => !v)}
      aria-expanded={showAllGrammar}
    >
      {showAllGrammar ? t("Manje", "Weniger") : t("Sve kategorije", "Alle Kategorien")}
      <ArrowRight size={16} aria-hidden="true" />
    </button>
  </div>
)}
{grammarTopicIndex !== null && curriculum[grammarTopicIndex] &&
  createPortal(
    <section className="dm-grammar-fullscreen" role="dialog" aria-modal="true" aria-label={localize(curriculum[grammarTopicIndex].title[k])}>
      <div className="dm-grammar-fullscreen-inner">
        <header className="dm-grammar-fullscreen-head">
          <button
            type="button"
            className="dm-grammar-fullscreen-close"
            aria-label={t("Nazad na teme", "Zurück zu den Themen")}
            onClick={() => setGrammarTopicIndex(null)}
          >
            <X size={22} />
          </button>
          <h2>{localize(curriculum[grammarTopicIndex].title[k])}</h2>
        </header>
        <div className="dm-grammar-fullscreen-rules">
          {curriculum[grammarTopicIndex].lessons.map(x => (
            <section className="dm-grammar-rule" key={x.id}>
              <strong>{localize(x.title[k])}</strong>
              <p>{x.intro?.[k] && localize(x.intro[k])}</p>
              <p lang="de" className="dm-grammar-example">{x.example}</p>
            </section>
          ))}
          <div className="dm-grammar-drill">
            {renderObj(drills.find(x => x.id === `drill-${grammarTopicIndex}-grammar`)!)}
          </div>
        </div>
      </div>
    </section>,
    document.body
  )
}


                <p className="dm-grammar-note">💡 {t("Klikni na temu da otvoriš pravila i vežbu.", "Klicke auf ein Thema, um Regeln und Übungen zu öffnen.")}</p>
              </section>
            </>

          ) : page === "speak" ? (
            <>
              
              <Speaking lang={lang} userId={account?.id} />
            </>

          ) : page === "teacher" ? (
            <MojNastavnik lang={lang} />

          ) : page === "germany" ? (
            <>
              
              <section className="dm-germany">
               <div className="dm-germany-hero dm-germany-banner dm-germany-vocab-match">
  <img
    className="dm-germany-banner-image"
src={`${import.meta.env.BASE_URL}deutschme-germany-rabbit-portrait-v2.webp`}
    alt=""
    aria-hidden="true"
  />

  <div className="dm-germany-banner-copy">
    <h2>
      {t("Snađi se", "Finde dich")}
      <br />
      <span>{t("u Nemačkoj", "in Deutschland zurecht")}</span>
    </h2>
  </div>
</div>
                {(() => {
                  const total = practiceScenes.length;
                  const completed = practiceScenes.filter(session => Boolean(s.results[session.id])).length;
                  const percent = total ? Math.round((completed / total) * 100) : 0;
                  return (
                    <div className="dm-germany-progress-card" aria-label={t("Napredak u Nemačkoj", "Fortschritt in Deutschland")}>
                      <div className="dm-vocab-premium-trophy" aria-hidden="true">
                        <img src={`${import.meta.env.BASE_URL}deutschly-vocabulary-trophy-D.webp`} alt="" />
                      </div>
                      <div className="dm-vocab-premium-stats">
                        <div className="dm-vocab-premium-stats-top"><span>{t("Tvoj napredak", "Dein Fortschritt")}</span><strong>{percent}%</strong></div>
                        <div className="dm-vocab-premium-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label={t("Završene situacije", "Abgeschlossene Situationen")}>
                          <div className="dm-vocab-premium-fill" style={{ width: `${percent}%` }} />
                        </div>
                        <p>{t("Završio si", "Abgeschlossen:")} {completed} {t("od", "von")} {total} {t("situacija", "Situationen")}</p>
                      </div>
                    </div>
                  );
                })()}

                <h2 className="dm-germany-section-title">{t("Izaberi situaciju", "Situation auswählen")}</h2>
                <div className="dm-germany-topics">
{practiceScenes.slice(0, showAllGermany ? practiceScenes.length : 6).map((session, i) => (
                    <button
                      type="button"
                      className="dm-germany-topic"
                      data-cefr-level={session.level.slice(0, 2).toLowerCase()}
                      key={session.id}
                      onClick={() => open(session)}
                    >
                      <span className="dm-germany-topic-icon" aria-hidden="true">
    <img
      className="dm-germany-topic-webp"
      src={practiceIcon(session.id)}
      alt=""
      loading={i < 6 ? "eager" : "lazy"}
      decoding="async"
    />
</span>

                      <strong>{localize(session.title[k])}</strong>
                      <span className="dm-germany-topic-arrow" aria-hidden="true">
  <ArrowRight size={17} />
</span>

                    </button>
                  ))}
                </div>
                {practiceScenes.length > 6 && (
  <div className="dm-category-more-row">
    <button
      type="button"
      className="dm-category-more-btn"
      onClick={() => setShowAllGermany(v => !v)}
      aria-expanded={showAllGermany}
    >
      {showAllGermany ? t("Manje", "Weniger") : t("Sve kategorije", "Alle Kategorien")}
      <ArrowRight size={16} aria-hidden="true" />
    </button>
  </div>
)}

                <p className="dm-germany-note">💡 {t(
                  "Izaberi situaciju da započneš razgovor. Neke rečenice su zahtevnije od nivoa A1.1.",
                  "Wähle eine Situation, um ein Gespräch zu üben. Einige Sätze liegen über A1.1.",
                )}</p>
              </section>
            </>

          ) : page === "progress" ? (
            <>
              <div className="dm-progress-head">
                <div className="dm-progress-head-copy">
                  <span className="dm-progress-eyebrow">{t("TVOJ PUT UČENJA", "DEIN LERNWEG")}</span>
                  <h1>{t("Tvoj napredak", "Dein Fortschritt")}</h1>
                  <p>{t("Prati završene lekcije, poene i vreme koje ulažeš u učenje.", "Verfolge Lektionen, Punkte und deine Lernzeit.")}</p>
                </div>
                <div className="dm-progress-head-art" aria-hidden="true">
                  <svg viewBox="0 0 180 140" focusable="false">
                    <defs>
                      <linearGradient id="progress-bars" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0" stopColor="#0deaff" />
                        <stop offset="1" stopColor="#0759e8" />
                      </linearGradient>
                      <linearGradient id="progress-arrow" x1="0" x2="1" y1="1" y2="0">
                        <stop offset="0" stopColor="#087cff" />
                        <stop offset="1" stopColor="#18f4ff" />
                      </linearGradient>
                      <filter id="progress-glow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>
                    <g fill="url(#progress-bars)" stroke="#14eaff" strokeWidth="2.5" filter="url(#progress-glow)">
                      <rect x="14" y="106" width="34" height="25" rx="5" />
                      <rect x="61" y="81" width="36" height="50" rx="5" />
                      <rect x="110" y="50" width="37" height="81" rx="5" />
                    </g>
                    <path
                      d="M5 109 C50 106 81 94 110 75 C130 62 147 45 160 27 L146 20 L174 8 L168 38 L162 30 C147 51 130 66 112 78 C81 99 51 110 5 113 Z"
                      fill="url(#progress-arrow)"
                      stroke="#8efaff"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      filter="url(#progress-glow)"
                    />
                  </svg>
                </div>
              </div>
<div className="dm-progress-summary">
                <article className="dm-progress-tile">
                  <span className="dm-progress-metric-icon dm-progress-metric-warm" aria-hidden="true">🔥</span>
                  <strong>{run}</strong>
                  <small>{t("dana u nizu", "Tage in Folge")}</small>
                </article>
                <article className="dm-progress-tile">
                  <span className="dm-progress-metric-icon dm-progress-metric-gold" aria-hidden="true">🥕</span>
                  <strong>{s.xp}</strong>
                  <small>{t("šargarepice", "Karotten")}</small>
                </article>
                <article className="dm-progress-tile">
                  <div className="dm-progress-ring" style={{
                    "--value": `${Math.min(100, Math.round(daily * 100 / (goal * 60)))}%`
                  } as React.CSSProperties}>
                    <strong>{Math.min(100, Math.round(daily * 100 / (goal * 60)))}%</strong>
                  </div>
                  <small>{t("Dnevni cilj", "Tagesziel")}</small>
                </article>
              </div>
              <section className="dm-progress-skills" aria-label={t("Napredak po veštinama", "Fortschritt nach Fähigkeiten")}>
                <h2>{t("Tvoj napredak po veštinama", "Dein Fortschritt nach Fähigkeiten")}</h2>
                {([
                  { icon: "📖", sr: "Vokabular", de: "Wortschatz", kind: "vocabulary" },
                  { icon: "🎧", sr: "Slušanje", de: "Hören", kind: "listen" },
                  { icon: "🏛️", sr: "Gramatika", de: "Grammatik", kind: "grammar" },
                  { icon: "💬", sr: "Konverzacija", de: "Konversation", kind: "conversation" },
                ] as const).map(skill => {
                  const questions = new globalThis.Map<string, string>();
                  if (skill.kind !== "vocabulary") {
                    allSessions.forEach(session => session.items.forEach(q => {
                      const matches = skill.kind === "conversation"
                        ? q.kind === "conversation" || q.kind === "dialog"
                        : skill.kind === "grammar"
                          ? q.kind === "grammar" || q.kind === "fill" || q.kind === "correct"
                          : q.kind === "listen";
                      if (matches) questions.set(q.id, q.id);
                    }));
                  }
                  const total = skill.kind === "vocabulary"
                    ? Object.keys(s.cards).length
                    : questions.size;
                  const achieved = skill.kind === "vocabulary"
                    ? Object.values(s.cards).filter(card => card.status === "known").length
                    : Array.from(questions.keys()).filter(id => Object.hasOwn(s.awards, `question:${id}`)).length;
                  const value = total > 0 ? Math.min(100, Math.round(achieved * 100 / total)) : 0;
                  return <div className="dm-progress-skill" key={skill.kind}>
                    <span aria-hidden="true" className="dm-progress-skill-icon">{skill.icon}</span>
                    <span className="dm-progress-skill-label">{t(skill.sr, skill.de)}</span>
                    <progress className="bar" value={value} max={100} aria-label={t(skill.sr, skill.de)} />
                    <strong>{value}%</strong>
                  </div>;
                })}
                <small className="muted">{t(
                  "Prikaz: naučene među pregledanim rečima i jedinstveni tačni zadaci. Ovo nije procena ukupnog znanja jezika.",
                  "Anzeige: gelernte unter den bearbeiteten Wörtern und einmalig richtig gelöste Aufgaben. Keine Einstufung des gesamten Sprachniveaus."
                )}</small>
              </section>

              <div className="home-grid">
                <article className="card">
                  <h2><span className="dm-progress-card-icon" aria-hidden="true"><FaBullseye /></span>{t("Nedeljni cilj", "Wochenziel")}</h2>
                  <p>
                    {Math.floor(weekSec / 60)} / {goal * 5} min
                  </p>
                  <Bar
                    value={Math.min(100, (weekSec * 100) / (goal * 5 * 60))}
                    label={t("Nedeljni cilj", "Wochenziel")}
                  />
                  <p className="muted">
                    {t(
                      "Pet dnevnih ciljeva nedeljno",
                      "Fünf Tagesziele pro Woche",
                    )}
                  </p>
                </article>
                <article className="card">
                  <h2><span className="dm-progress-card-icon dm-progress-card-icon-gold" aria-hidden="true"><FaCertificate /></span>{t("Interni sertifikat", "Internes Zertifikat")}</h2>
                  {cert ? (
                    <button
                      className="primary"
                      onClick={() => showCertificate(true)}
                    >
                      {t("Otvori sertifikat", "Zertifikat öffnen")}
                    </button>
                  ) : (
                    <p>
                      {t(
                        "Položi završni ispit sa najmanje 80% da otključaš sertifikat.",
                        "Bestehe die Abschlussprüfung mit mindestens 80 %, um das Zertifikat freizuschalten.",
                      )}
                    </p>
                  )}
                </article>
              </div>
              <div className="dm-progress-congrats" role="note">
                <span className="dm-progress-trophy" aria-hidden="true"><FaTrophy /></span>
                <div className="dm-progress-congrats-copy">
                  <h2>{t("Odličan napredak!", "Toller Fortschritt!")}</h2>
                  <p>{t(
                    "Nastavi u istom ritmu! Svaka nova lekcija donosi te bliže cilju.",
                    "Mach weiter so! Jede neue Lektion bringt dich deinem Ziel näher."
                  )}</p>
                </div>
              </div>
            </>
          ) : page === "awards" ? (
            <>
              {head(
                t("Dostignuća", "Erfolge"),
                t("Prati osvojene nagrade i nastavi da učiš.", "Sieh dir deine Erfolge an und lerne weiter."),
              )}
              <section className="dm-awards">
                <div className="dm-awards-hero">
                  <img
                    className="dm-awards-hero-image"
                    src={`${import.meta.env.BASE_URL}deutschly-awards-rabbit.webp`}
                    alt=""
                    aria-hidden="true"
                  />
                  <div>
                    <span className="eyebrow">{t("TVOJE NAGRADE", "DEINE AUSZEICHNUNGEN")}</span>
                    <h2>{t("Svaki korak se računa!", "Jeder Schritt zählt!")}</h2>
                    <p>{t("Uči redovno, skupljaj šargarepice i otključavaj dostignuća.", "Lerne regelmäßig, sammle Karotten und schalte Erfolge frei.")}</p>
                  </div>
                </div>

                <div className="dm-awards-summary">
                  <div><span aria-hidden="true">🏆</span><strong>{medalCount}/{medals.length}</strong><small>{t("Osvojene nagrade", "Erreichte Erfolge")}</small></div>
                  <div><span aria-hidden="true">🥕</span><strong>{s.xp}</strong><small>{t("Šargarepice", "Karotten")}</small></div>
                  <div><span aria-hidden="true">🎖️</span><strong>{rank}</strong><small>{t("Tvoj rang", "Dein Rang")}</small></div>
                </div>

                <div className="dm-awards-heading">
                  <h2>{t("Tvoja dostignuća", "Deine Erfolge")}</h2>
                  <small>{medalCount} / {medals.length}</small>
                </div>
                <div className="dm-awards-grid">
                  {medals.map(([title, desc, won, Icon]) => (
                    <article className={`dm-awards-card ${won ? "won" : "locked"}`} key={title}>
                      <span className="dm-awards-card-icon" aria-hidden="true">
                        {won ? <Icon /> : <FaLock />}
                      </span>
                      <h2>{title}</h2>
                      <p>{desc}</p>
                      <small>{won ? t("Osvojeno", "Erreicht") : t("Zaključano", "Gesperrt")}</small>
                    </article>
                  ))}
                </div>
                <div className="dm-awards-footer">
                  <span aria-hidden="true">🥕</span>
                  <p>{t("Nastavi da učiš! Nova dostignuća čekaju na tebe.", "Lerne weiter! Neue Erfolge warten auf dich.")}</p>
                </div>
              </section>
            </>

            ) : (
              <section className="dm-profile-new" aria-label={t("Profil i podešavanja", "Profil und Einstellungen")}>
                {account && cloud && (
                  <button
                    type="button"
                    className="dm-profile-signout"
                    style={{ width: "104px", height: "44px", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}
                    onClick={() => void signOut("header")}
                    disabled={signOutBusy}
                  >
                    {t("Odjavi se", "Abmelden")}
                  </button>
                )}
                {account && cloud && (
                  <button
                    type="button"
                    className="dm-profile-signout"
                    style={{ top: "64px", width: "104px", height: "44px", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}
                    onClick={() => setShowDevicesFromSettings(true)}
                  >
                    {t("Uređaji", "Geräte")}
                  </button>
                )}
                <style>{`
.dm-profile-avatar-edit{display:flex;flex-direction:column;align-items:center;margin:10px auto 20px}
.dm-profile-avatar-button{position:relative;width:112px;height:112px;padding:0;border:0;background:transparent;border-radius:50%;cursor:pointer}
.dm-profile-avatar-button .dm-profile-new-avatar{display:grid;place-items:center;width:112px;height:112px;margin:0;overflow:hidden;border-radius:50%;border:2px solid var(--border);background:var(--pale);box-shadow:none}
.dm-profile-avatar-button .dm-profile-new-avatar img{width:100%;height:100%;object-fit:cover}
.dm-profile-avatar-camera{position:absolute;right:-4px;bottom:0;display:grid;place-items:center;width:36px;height:36px;border:2px solid var(--border);border-radius:50%;background:var(--panel);color:var(--primaryText);font-size:19px}
.dm-profile-avatar-button:focus-visible{outline:3px solid var(--primaryText);outline-offset:5px}
.dm-profile-avatar-file{position:absolute!important;width:1px!important;height:1px!important;opacity:0!important;pointer-events:none!important}
.dm-profile-avatar-error{font-size:13px;color:#ffd1d1;margin:8px 0;text-align:center}
@media(max-width:520px){.dm-profile-avatar-button,.dm-profile-avatar-button .dm-profile-new-avatar{width:100px;height:100px}}
`}</style>
                <div className="dm-profile-avatar-edit">
                  <button type="button" className="dm-profile-avatar-button" onClick={() => avatarInput.current?.click()} aria-label={t("Promeni profilnu sliku", "Profilbild ändern")}>
                    <span className="dm-profile-new-avatar">
                  <img src={(s.profile as Profile & { avatarUrl?: string; photoURL?: string }).avatarUrl || (s.profile as Profile & { avatarUrl?: string; photoURL?: string }).photoURL || `${import.meta.env.BASE_URL}deutschly-profile-rabbit.webp`} alt={t("Profilna slika", "Profilbild")} onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = `${import.meta.env.BASE_URL}deutschly-profile-rabbit.webp`; }} />
                    </span>
                    <span className="dm-profile-avatar-camera" aria-hidden="true"><FaCamera /></span>
                  </button>
                  <input ref={avatarInput} type="file" accept="image/png,image/jpeg,image/webp" className="dm-profile-avatar-file" aria-label={t("Izaberi profilnu sliku", "Profilbild auswählen")} onChange={e => { void updateAvatar(e.currentTarget.files?.[0]); }} />
                  {avatarError && <p className="dm-profile-avatar-error" role="alert">{avatarError}</p>}
                  <h1 className="dm-profile-name">{s.profile.name}</h1>
                  <span className="dm-profile-level">{t("Tvoj nivo", "Dein Niveau")} · {s.profile.start}</span>
                </div>
                {signOutError && signOutSource === "header" && <p className="dm-profile-signout-error" role="alert">{signOutError}</p>}
                <div className="dm-profile-new-tabs" role="tablist" aria-label={t("Sekcije profila", "Profilbereiche")}>
                  {([ ["personal",t("Lični podaci","Persönliche Daten"),"👤"], ["achievements",t("Dostignuća","Erfolge"),"🏆"], ["premium",t("Premium plan","Premium-Plan"),"👑"] ] as const).map(([id,label,icon]) => <button key={id} type="button" role="tab" aria-selected={profileTab===id} className={profileTab===id?"active":""} onClick={()=>setProfileTab(id)}><span className="dm-profile-tab-icon" aria-hidden="true">{icon}</span>{label}</button>)}
                </div>
                <div className="dm-profile-new-panel" role="tabpanel">
                  {profileTab === "personal" ? <>
                    <h2>{t("Lični podaci i učenje","Persönliche Daten und Lernen")}</h2>
                    <ProfileForm profile={s.profile} onSave={storeProfile} />
                    <div className="dm-profile-new-placement">
                      <h3>{t("Procena znanja nemačkog","Deutsch-Einstufungstest")}</h3>
                      <p>{t("Proveri svoj nivo kroz 24 pitanja. Rezultat ne briše napredak.","Prüfe dein Niveau mit 24 Fragen. Dein Fortschritt bleibt erhalten.")}</p>
                      {s.placement && <p>{t("Poslednja preporuka","Letzte Empfehlung")}: <strong>{s.placement.recommended}</strong></p>}
                      <button type="button" className="primary" onClick={()=>setRetakePlacement(true)}>{t("Započni test procene znanja","Einstufungstest starten")}</button>
                    </div>
                    <AccountSettings account={account} lang={lang} onSignOut={() => void signOut("settings")} signOutBusy={signOutBusy} signOutError={signOutSource === "settings" ? signOutError : ""} />
                  </> : profileTab === "premium" ? <>
                    <h2>{t("Premium plan","Premium-Plan")}</h2>
                    <div className="dm-profile-plan">
                      <span className="dm-profile-plan-icon" aria-hidden="true">👑</span>
                      <span className="dm-profile-plan-eyebrow">{t("TVOJ PLAN", "DEIN PLAN")}</span>
                      <h3>{t("Podaci o planu nisu dostupni", "Plandaten sind nicht verfügbar")}</h3>
                      <p>{t("Aktivacija i upravljanje pretplatom nisu dostupni.", "Aktivierung und Aboverwaltung sind nicht verfügbar.")}</p>
                      <button type="button" className="dm-profile-plan-action" onClick={() => setPremiumOpen(true)}>{t("Pogledaj Premium ponudu", "Premium-Angebot ansehen")} <ArrowRight size={17} aria-hidden="true" /></button>
                    </div>
                  </> : <>
                    <h2>{t("Dostignuća i statistika","Erfolge und Statistik")}</h2>
                    <div className="dm-profile-new-summary" style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:8,marginBottom:18}}>
                      <div style={{minWidth:0,minHeight:70,padding:"9px 5px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:3}} aria-label={t("Broj šargarepica", "Anzahl Karotten")}><span className="dm-profile-stat-icon" aria-hidden="true">🥕</span><strong style={{fontSize:20}}>{s.xp}</strong></div>
                      <div style={{minWidth:0,minHeight:70,padding:"9px 5px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:3}} aria-label={t("Osvojeni trofeji", "Erreichte Trophäen")}><span className="dm-profile-stat-icon" aria-hidden="true">🏆</span><strong style={{fontSize:20}}>{medalCount}/{medals.length}</strong></div>
                      <div style={{minWidth:0,minHeight:70,padding:"9px 5px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:3}} aria-label={t("Dani u nizu", "Tage in Folge")}><span className="dm-profile-stat-icon" aria-hidden="true">🔥</span><strong style={{fontSize:20}}>{run}</strong></div>
                    </div>
                    <h3>{t("Aktivnost učenja","Lernaktivität")}</h3>
                    <div className="dm-profile-new-periods" role="group" aria-label={t("Period statistike","Statistikzeitraum")}>
                      {([7,15,30] as const).map(n=><button type="button" key={n} aria-pressed={activityPeriod===n} onClick={()=>setActivityPeriod(n)}>{t(`${n} dana`,`Letzte ${n} Tage`)}</button>)}
                    </div>
                    {(() => {
                      const days = Array.from({length:activityPeriod},(_,i)=>{const date=new Date();date.setHours(12,0,0,0);date.setDate(date.getDate()-(activityPeriod-1-i));const key=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;return {key, label:date.toLocaleDateString(de?"de-DE":"sr-Latn-RS",{day:"2-digit",month:"2-digit"}),minutes:Math.floor((s.days[key]||0)/60)};});
                      const max=Math.max(1,...days.map(d=>d.minutes));const total=days.reduce((sum,d)=>sum+d.minutes,0);
                      const completed=Object.values(s.results).filter(r=>{const day=r.date?.slice(0,10);return day && day>=days[0].key && day<=days[days.length-1].key;}).length;
                      return <>
                        <div className="dm-profile-new-metrics"><div><small>{t("Minuta učenja","Lernminuten")}</small><strong>{total}</strong></div><div><small>{t("Završenih sesija","Abgeschlossene Einheiten")}</small><strong>{completed}</strong></div><div><small>{t("Aktivnih dana","Aktive Tage")}</small><strong>{days.filter(d=>d.minutes>0).length}</strong></div></div>
                        <div className="dm-profile-new-chart" role="img" aria-label={t("Dnevni minuti učenja u izabranom periodu","Tägliche Lernminuten im gewählten Zeitraum")}>
                          {days.map((d,i)=><div className="dm-profile-new-day" key={d.key} title={`${d.label}: ${d.minutes} min`}><span className="dm-profile-new-bar" style={{height:`${d.minutes ? Math.max(5,d.minutes/max*100) : 0}%`}} /><small>{activityPeriod===7 || i%(activityPeriod===15?3:5)===0 ? d.label.slice(0,5) : ""}</small></div>)}
                        </div>
                        <p className="dm-profile-new-hint">{t("Stubići prikazuju stvarno zabeležene minute učenja po danu. Dani bez zapisa ostaju prazni.","Die Balken zeigen tatsächlich erfasste Lernminuten pro Tag. Tage ohne Eintrag bleiben leer.")}</p>
                      </>;
                    })()}
                    <h3>{t("Tvoje značke","Deine Abzeichen")}</h3>
                    <div className="dm-profile-new-badges">{medals.map(([title,desc,won,Icon])=><div key={title} className={won?"won":"locked"}><span aria-hidden="true">{won?<Icon />:<FaLock />}</span><strong>{title}</strong><small>{desc}</small></div>)}</div>
                  </>}
                </div>
              </section>
            )}
          </Suspense>
        </main>
      </div>
     {premiumOpen && createPortal(<Suspense fallback={<div className="dm-loading-state" role="status">{t("Učitavanje stranice…", "Seite wird geladen…")}</div>}><Premium lang={lang} onBack={closePremium} /></Suspense>, document.body)}
     {!active && grammarTopicIndex === null && basicsUnitId === null && (
          <nav className={`dm-bottom-nav ${exerciseMenu ? "dm-bottom-nav-open" : ""} ${navCompact && !exerciseMenu ? "dm-bottom-nav-compact" : ""}`} aria-label={t("Glavna navigacija", "Hauptnavigation")}>
  <button type="button" className={page === "vocab" && !exerciseMenu ? "selected" : ""}
 onClick={() => go("vocab")} aria-label={t("Reči", "Wörter")}>
    <img className="dm-nav-3d-icon" src={`${import.meta.env.BASE_URL}deutschly-nav-vocab.webp`} alt="" aria-hidden="true" />
    <span className="dm-nav-label">{t("Reči", "Wörter")}</span>
  </button>

  <div className="dm-bottom-exercises">
    <button type="button" aria-expanded={exerciseMenu} aria-controls="dm-exercise-menu"
      aria-label={t("Učenje", "Lernen")}
className={exerciseMenu || ["grammar", "speak", "listen", "germany"].includes(page) ? "selected" : ""}
      onClick={() => setExerciseMenu(v => !v)}>
      <img className="dm-nav-3d-icon" src={`${import.meta.env.BASE_URL}deutschly-nav-exercises.webp`} alt="" aria-hidden="true" />
      <span className="dm-nav-label">{t("Učenje", "Lernen")}</span>
    </button>
  </div>

  <button type="button" className={`dm-bottom-map ${page === "learn" ? "selected" : ""}`}
    onClick={() => { go("learn"); setMapLevelsOpen(true); }} aria-label={t("Mapa učenja", "Lernkarte")}>
    <img src={`${import.meta.env.BASE_URL}deutschly-map-rabbit.webp`} alt="" />
    <span>{t("Mapa", "Karte")}</span>
  </button>

  <button type="button" className={page === "progress" ? "selected" : ""} onClick={() => go("progress")} aria-label={t("Napredak", "Fortschritt")}>
    <img className="dm-nav-3d-icon" src={`${import.meta.env.BASE_URL}deutschly-nav-progress.webp`} alt="" aria-hidden="true" />
    <span className="dm-nav-label">{t("Napredak", "Fortschritt")}</span>
  </button>

<button type="button" className={page === "teacher" ? "selected" : ""} onClick={() => go("teacher")} aria-label={t("Moj nastavnik", "Mein Lehrer")}>
  <TeacherMenuIcon />
  <span className="dm-nav-label">{t("Nastavnik", "Lehrer")}</span>
</button>

  {exerciseMenu && (
    <div className="dm-bottom-popover" id="dm-exercise-menu">
      <button type="button" onClick={() => { setExerciseMenu(false); go("speak"); }}>
        <Mic size={19} aria-hidden="true" />{t("Govor", "Sprechen")}
      </button>
      <button type="button" onClick={() => { setExerciseMenu(false); go("listen"); }}>
        <Headphones size={19} aria-hidden="true" />{t("Slušanje", "Hören")}
      </button>
      <button type="button" onClick={() => { setExerciseMenu(false); go("germany"); }}>
        <Map size={19} aria-hidden="true" />German in Germany
      </button>
    </div>
  )}
</nav>
        )}
    </div>
  );
}
function MessageMotif() {
  return (
    <span className="dots" aria-hidden="true">
      •••
    </span>
  );
}
