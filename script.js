
/* =========================================
   GRAMROUTE - COMPLETE SCRIPT
   ========================================= */

/* Timings supplied for Kasumuru departures.
   Please verify the current schedule with APSRTC. */

const kasumuruToVenkatachalamTimes = [
  "05:00", "06:00", "07:00", "07:30", "08:00",
  "08:40", "09:00", "10:15", "10:45", "11:00",
  "11:45", "12:30", "13:15", "13:30", "14:00",
  "14:15", "15:00", "16:00", "16:30", "16:50",
  "17:45", "18:30", "19:00", "20:00", "20:50",
  "21:30", "21:45"
];

/* The same listed buses are shown for Kasumuru to Nellore.
   Confirm that each bus stops at Kasumuru before travelling. */
const kasumuruToNelloreTimes = [
  "05:00", "06:00", "07:00", "07:30", "08:00",
  "08:40", "09:00", "10:15", "10:45", "11:00",
  "11:45", "12:30", "13:15", "13:30", "14:00",
  "14:15", "15:00", "16:00", "16:30", "16:50",
  "17:45", "18:30", "19:00", "20:00", "20:50",
  "21:30", "21:45"
];

/* Estimated return times only - NOT confirmed APSRTC timings. */
const venkatachalamToKasumuruEstimatedTimes = [
  "05:25", "06:25", "07:25", "07:55", "08:25",
  "09:05", "09:25", "10:40", "11:10", "11:25",
  "12:10", "12:55", "13:40", "13:55", "14:25",
  "14:40", "15:25", "16:25", "16:55", "17:15",
  "18:10", "18:55", "19:25", "20:25", "21:15",
  "21:55", "22:10"
];


/* =========================================
   LANGUAGE TRANSLATIONS
   ========================================= */

const translations = {
  en: {
    language: "Language",
    eyebrow: "YOUR VILLAGE TRANSPORT GUIDE",
    heroTitle: "Know your route.<br>Plan your journey.",
    heroDescription: "Simple bus information for people travelling from Kasumuru.",
    projectTag: "Student community project",
    planJourney: "PLAN YOUR JOURNEY",
    routeHeading: "Find your bus route",
    from: "From",
    to: "To",
    selectedRoute: "SELECTED ROUTE",
    service: "Service",
    timetable: "Timetable",
    destination: "Destination",
    busInformation: "BUS INFORMATION",
    collectingTitle: "Timetable not yet verified",
    collectingText: "We are collecting reliable bus timings. Please check APSRTC before travelling.",
    fareHeading: "Fare information",
    fareNote: "Fare details for the selected route have not yet been verified.",
    checkBeforeTravel: "Please check before travelling",
    sourceText: "Timings and fares can change. Confirm the latest information with APSRTC. GramRoute is an independent student project and is not an official APSRTC service.",
    officialLink: "Visit APSRTC official website ↗",
    footer: "Made as a student project to make village transport information easier to find.",
    notVerified: "Not verified",
    collectingDescription: "Timetable information is being collected for this route.",
    venkatachalamTitle: "Kasumuru → Venkatachalam",
    nelloreTitle: "Kasumuru → Nellore",
    kavaliTitle: "Kasumuru → Kavali",
    venkatachalamSchedule: "Venkatachalam route",
    nelloreSchedule: "Nellore route",
    kavaliSchedule: "Kavali route",
    venkatachalamText: "Listed Kasumuru departure times. Confirm the bus stop and latest schedule with APSRTC.",
    nelloreText: "These are the supplied Kasumuru departure references. Confirm that the bus stops at Kasumuru and continues to Nellore.",
    kavaliText: "We are collecting reliable bus timings for Kasumuru to Kavali. Please check APSRTC before travelling.",
    reverseDirection: "Venkatachalam → Kasumuru",
    referenceNotice: "These are estimated return times, not confirmed APSRTC departure times.",
    morning: "Morning",
    afternoon: "Afternoon",
    evening: "Evening",
    reverseTitle: "Estimated return timetable",
    noTimes: "No confirmed timings available yet.",
    kasumuruNotice: "These 27 times are supplied timetable references. Please confirm the actual departure at Kasumuru before travelling.",
    nelloreNotice: "The APSRTC page lists these times for the Nellore–Kasumur Darga service. It does not independently confirm the exact boarding time at Kasumuru village."
  },

  te: {
    language: "భాష",
    eyebrow: "మీ గ్రామ రవాణా సమాచారం",
    heroTitle: "మీ మార్గాన్ని తెలుసుకోండి.<br>ప్రయాణాన్ని ప్లాన్ చేయండి.",
    heroDescription: "కసుమూరు నుంచి ప్రయాణించే వారి కోసం బస్సు సమాచారం.",
    projectTag: "విద్యార్థి ప్రాజెక్ట్",
    planJourney: "మీ ప్రయాణాన్ని ప్లాన్ చేయండి",
    routeHeading: "మీ బస్సు మార్గాన్ని ఎంచుకోండి",
    from: "ఎక్కడి నుంచి",
    to: "ఎక్కడికి",
    selectedRoute: "ఎంచుకున్న మార్గం",
    service: "సర్వీస్",
    timetable: "సమయ పట్టిక",
    destination: "గమ్యస్థానం",
    busInformation: "బస్సు సమాచారం",
    collectingTitle: "సమయ పట్టిక ఇంకా ధృవీకరించబడలేదు",
    collectingText: "ఖచ్చితమైన బస్సు సమయాలను సేకరిస్తున్నాము. ప్రయాణానికి ముందు APSRTCని సంప్రదించండి.",
    fareHeading: "టికెట్ ధర సమాచారం",
    fareNote: "ఎంచుకున్న మార్గానికి టికెట్ ధర ఇంకా ధృవీకరించబడలేదు.",
    checkBeforeTravel: "ప్రయాణానికి ముందు పరిశీలించండి",
    sourceText: "బస్సు సమయాలు, ధరలు మారవచ్చు. తాజా సమాచారం కోసం APSRTCని సంప్రదించండి. GramRoute ఒక విద్యార్థి ప్రాజెక్ట్ మాత్రమే; ఇది APSRTC అధికారిక సేవ కాదు.",
    officialLink: "APSRTC అధికారిక వెబ్‌సైట్ ↗",
    footer: "గ్రామ రవాణా సమాచారాన్ని సులభంగా అందించడానికి రూపొందించిన విద్యార్థి ప్రాజెక్ట్.",
    notVerified: "ధృవీకరించలేదు",
    collectingDescription: "ఈ మార్గానికి బస్సు సమయాలను సేకరిస్తున్నాము.",
    venkatachalamTitle: "కసుమూరు → వెంకటాచలం",
    nelloreTitle: "కసుమూరు → నెల్లూరు",
    kavaliTitle: "కసుమూరు → కావలి",
    venkatachalamSchedule: "వెంకటాచలం మార్గం",
    nelloreSchedule: "నెల్లూరు మార్గం",
    kavaliSchedule: "కావలి మార్గం",
    venkatachalamText: "కసుమూరు నుంచి బయలుదేరే సమయాలు. ప్రయాణానికి ముందు APSRTCతో నిర్ధారించండి.",
    nelloreText: "ఇవి కసుమూరు బయలుదేరే సమయాల సూచనలు. బస్సు కసుమూరులో ఆగుతుందో లేదో నిర్ధారించండి.",
    kavaliText: "కసుమూరు నుంచి కావలికి సరైన బస్సు సమయాలను సేకరిస్తున్నాము.",
    reverseDirection: "వెంకటాచలం → కసుమూరు",
    referenceNotice: "ఇవి అంచనా తిరుగు ప్రయాణ సమయాలు మాత్రమే. APSRTC నిర్ధారించిన సమయాలు కావు.",
    morning: "ఉదయం",
    afternoon: "మధ్యాహ్నం",
    evening: "సాయంత్రం",
    reverseTitle: "అంచనా తిరుగు ప్రయాణ సమయాలు",
    noTimes: "ఇంకా నిర్ధారిత సమయాలు అందుబాటులో లేవు.",
    kasumuruNotice: "ఈ 27 సమయాలు అందించిన సమయాల సూచనలు మాత్రమే. ప్రయాణానికి ముందు కసుమూరులో బయలుదేరే సమయాన్ని నిర్ధారించండి.",
    nelloreNotice: "APSRTC పేజీలో ఈ సమయాలు నెల్లూరు–కసుమూరు దర్గా సర్వీస్ కోసం ఉన్నాయి. కసుమూరు గ్రామంలో ఖచ్చితమైన బోర్డింగ్ సమయాన్ని అవి నిర్ధారించవు."
  },

  hi: {
    language: "भाषा",
    eyebrow: "आपके गाँव की परिवहन जानकारी",
    heroTitle: "अपना मार्ग जानें।<br>अपनी यात्रा की योजना बनाएँ।",
    heroDescription: "कसुमुरु से यात्रा करने वाले लोगों के लिए बस की जानकारी।",
    projectTag: "छात्र परियोजना",
    planJourney: "अपनी यात्रा की योजना बनाएँ",
    routeHeading: "अपना बस मार्ग चुनें",
    from: "कहाँ से",
    to: "कहाँ तक",
    selectedRoute: "चुना गया मार्ग",
    service: "सेवा",
    timetable: "समय-सारणी",
    destination: "गंतव्य",
    busInformation: "बस की जानकारी",
    collectingTitle: "समय-सारणी अभी सत्यापित नहीं है",
    collectingText: "हम विश्वसनीय बस समय एकत्र कर रहे हैं। यात्रा से पहले APSRTC से जाँच करें।",
    fareHeading: "किराए की जानकारी",
    fareNote: "चुने गए मार्ग का किराया अभी सत्यापित नहीं है।",
    checkBeforeTravel: "यात्रा से पहले जाँचें",
    sourceText: "बस के समय और किराए बदल सकते हैं। नवीनतम जानकारी APSRTC से पुष्टि करें। GramRoute एक स्वतंत्र छात्र परियोजना है, APSRTC की आधिकारिक सेवा नहीं।",
    officialLink: "APSRTC की आधिकारिक वेबसाइट देखें ↗",
    footer: "गाँव की परिवहन जानकारी को आसान बनाने के लिए बनाई गई छात्र परियोजना।",
    notVerified: "सत्यापित नहीं",
    collectingDescription: "इस मार्ग की समय-सारणी एकत्र की जा रही है।",
    venkatachalamTitle: "कसुमुरु → वेंकटचलम",
    nelloreTitle: "कसुमुरु → नेल्लोर",
    kavaliTitle: "कसुमुरु → कवली",
    venkatachalamSchedule: "वेंकटचलम मार्ग",
    nelloreSchedule: "नेल्लोर मार्ग",
    kavaliSchedule: "कवली मार्ग",
    venkatachalamText: "कसुमुरु से बस के प्रस्थान समय। यात्रा से पहले APSRTC से पुष्टि करें।",
    nelloreText: "ये कसुमुरु से प्रस्थान के लिए दिए गए समय हैं। पुष्टि करें कि बस कसुमुरु में रुकती है।",
    kavaliText: "हम कसुमुरु से कवली के लिए विश्वसनीय बस समय एकत्र कर रहे हैं।",
    reverseDirection: "वेंकटचलम → कसुमुरु",
    referenceNotice: "ये अनुमानित वापसी समय हैं, APSRTC द्वारा पुष्टि किए गए समय नहीं।",
    morning: "सुबह",
    afternoon: "दोपहर",
    evening: "शाम",
    reverseTitle: "अनुमानित वापसी समय-सारणी",
    noTimes: "अभी कोई पुष्टि किया गया समय उपलब्ध नहीं है।",
    kasumuruNotice: "ये 27 समय दिए गए संदर्भ समय हैं। यात्रा से पहले कसुमुरु से प्रस्थान की पुष्टि करें।",
    nelloreNotice: "APSRTC पेज इन समयों को नेल्लोर–कसुमुर दरगाह सेवा के लिए दिखाता है। यह कसुमुरु गाँव से सटीक प्रस्थान की पुष्टि नहीं करता।"
  }
};


/* =========================================
   PAGE ELEMENTS
   ========================================= */

let currentLanguage = "en";

function getElement(id) {
  return document.getElementById(id);
}

function translate(key) {
  return translations[currentLanguage][key] ||
         translations.en[key] ||
         key;
}


/* =========================================
   LANGUAGE FUNCTION
   ========================================= */

function updateLanguage() {
  const languageSelect = getElement("languageSelect");

  if (languageSelect) {
    currentLanguage = languageSelect.value || "en";
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.innerHTML = translate(key);
  });

  updateRoute();
}


/* =========================================
   TIME DISPLAY FUNCTIONS
   ========================================= */

function createTimeGroup(title, times) {
  const group = document.createElement("div");
  group.className = "time-group";

  const heading = document.createElement("h3");
  heading.textContent = title;

  const list = document.createElement("div");
  list.className = "time-list";

  times.forEach((time) => {
    const chip = document.createElement("span");
    chip.className = "time-chip";
    chip.textContent = time;
    list.appendChild(chip);
  });

  group.append(heading, list);
  return group;
}


function renderTimeGroups(times) {
  const morning = times.filter(time =>
    Number(time.slice(0, 2)) < 12
  );

  const afternoon = times.filter(time => {
    const hour = Number(time.slice(0, 2));
    return hour >= 12 && hour < 17;
  });

  const evening = times.filter(time =>
    Number(time.slice(0, 2)) >= 17
  );

  const container = document.createElement("div");
  container.className = "time-groups";

  container.append(
    createTimeGroup(translate("morning"), morning),
    createTimeGroup(translate("afternoon"), afternoon),
    createTimeGroup(translate("evening"), evening)
  );

  return container;
}


function showNotice(headingText, paragraphText) {
  const notice = document.createElement("div");
  notice.className = "schedule-message";

  const icon = document.createElement("span");
  icon.className = "message-icon";
  icon.textContent = "ℹ️";

  const message = document.createElement("div");

  const heading = document.createElement("h3");
  heading.textContent = headingText;

  const paragraph = document.createElement("p");
  paragraph.textContent = paragraphText;

  message.append(heading, paragraph);
  notice.append(icon, message);

  return notice;
}


/* =========================================
   ROUTE DISPLAY FUNCTIONS
   ========================================= */

function renderVenkatachalamTimes() {
  const content = getElement("scheduleContent");

  content.replaceChildren();
  content.className = "";

  content.append(
    showNotice(
      translate("venkatachalamTitle"),
      translate("kasumuruNotice")
    )
  );

  content.append(
    renderTimeGroups(kasumuruToVenkatachalamTimes)
  );

  const returnHeading = document.createElement("h3");
  returnHeading.textContent = translate("reverseTitle");
  returnHeading.style.margin = "24px 0 10px";

  const returnNotice = document.createElement("p");
  returnNotice.textContent = translate("referenceNotice");

  content.append(
    returnHeading,
    returnNotice,
    renderTimeGroups(venkatachalamToKasumuruEstimatedTimes)
  );
}


function renderNelloreTimes() {
  const content = getElement("scheduleContent");

  content.replaceChildren();
  content.className = "";

  content.append(
    showNotice(
      translate("nelloreTitle"),
      translate("nelloreNotice")
    )
  );

  content.append(
    showNotice(
      translate("kasumuruNotice"),
      translate("nelloreText")
    )
  );

  content.append(
    renderTimeGroups(kasumuruToNelloreTimes)
  );
}


function renderUnverifiedMessage(textKey) {
  const content = getElement("scheduleContent");

  content.replaceChildren();
  content.className = "schedule-message";

  const icon = document.createElement("span");
  icon.className = "message-icon";
  icon.textContent = "📝";

  const message = document.createElement("div");

  const heading = document.createElement("h3");
  heading.textContent = translate("collectingTitle");

  const paragraph = document.createElement("p");
  paragraph.textContent = translate(textKey);

  message.append(heading, paragraph);
  content.append(icon, message);
}


/* =========================================
   MAIN ROUTE UPDATE FUNCTION
   ========================================= */

function updateRoute() {
  const destinationSelect = getElement("destination");

  if (!destinationSelect) {
    console.error("Destination selector not found.");
    return;
  }

  const destination = destinationSelect.value;

  const routeInfo = {
    Venkatachalam: {
      title: "venkatachalamTitle",
      schedule: "venkatachalamSchedule",
      description: "venkatachalamText"
    },

    Nellore: {
      title: "nelloreTitle",
      schedule: "nelloreSchedule",
      description: "nelloreText"
    },

    Kavali: {
      title: "kavaliTitle",
      schedule: "kavaliSchedule",
      description: "kavaliText"
    }
  };

  const selectedRoute = routeInfo[destination] ||
                        routeInfo.Venkatachalam;

  const routeTitle = getElement("routeTitle");
  const scheduleTitle = getElement("scheduleTitle");
  const destinationValue = getElement("destinationValue");
  const serviceValue = getElement("serviceValue");
  const timetableValue = getElement("timetableValue");
  const statusPill = getElement("statusPill");
  const routeDescription = getElement("routeDescription");

  if (routeTitle) {
    routeTitle.textContent = translate(selectedRoute.title);
  }

  if (scheduleTitle) {
    scheduleTitle.textContent = translate(selectedRoute.schedule);
  }

  if (destinationValue) {
    destinationValue.textContent = destination;
  }

  if (serviceValue) {
    serviceValue.textContent = "APSRTC Pallevelugu";
  }

  if (timetableValue) {
    timetableValue.textContent =
      destination === "Kavali" ? translate("noTimes") : "27 listed times";
  }

  if (statusPill) {
    statusPill.textContent = translate("notVerified");
    statusPill.className = "status-pill reference";
  }

  if (routeDescription) {
    routeDescription.textContent =
      translate(selectedRoute.description);
  }

  if (destination === "Venkatachalam") {
    renderVenkatachalamTimes();

  } else if (destination === "Nellore") {
    renderNelloreTimes();

  } else {
    renderUnverifiedMessage("kavaliText");
  }
}


/* =========================================
   START THE WEBSITE
   ========================================= */

function initialiseGramRoute() {
  const destinationSelect = getElement("destination");
  const languageSelect = getElement("languageSelect");

  if (destinationSelect) {
    destinationSelect.addEventListener("change", updateRoute);
  }

  if (languageSelect) {
    languageSelect.addEventListener("change", updateLanguage);
  }

  updateLanguage();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialiseGramRoute);
} else {
  initialiseGramRoute();
}
