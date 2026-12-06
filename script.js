
/* =========================================
   GRAMROUTE - COMPLETE JAVASCRIPT
   Includes Next Bus feature
   ========================================= */


/* =========================================
   1. BUS TIMETABLE DATA
   ========================================= */

/* Supplied Kasumuru departure references.
   These are NOT independently verified live timings. */

const kasumuruToVenkatachalamTimes = [
  "05:00", "06:00", "07:00", "07:30", "08:00",
  "08:40", "09:00", "10:15", "10:45", "11:00",
  "11:45", "12:30", "13:15", "13:30", "14:00",
  "14:15", "15:00", "16:00", "16:30", "16:50",
  "17:45", "18:30", "19:00", "20:00", "20:50",
  "21:30", "21:45"
];


/* Nellore reference times supplied by the project owner.
   Confirm actual Kasumuru boarding times with APSRTC. */

const kasumuruToNelloreTimes = [
  "05:00", "06:00", "07:00", "07:30", "08:00",
  "08:40", "09:00", "10:15", "10:45", "11:00",
  "11:45", "12:30", "13:15", "13:30", "14:00",
  "14:15", "15:00", "16:00", "16:30", "16:50",
  "17:45", "18:30", "19:00", "20:00", "20:50",
  "21:30", "21:45"
];


/* Estimated return times only.
   NOT confirmed APSRTC departure times. */

const venkatachalamToKasumuruEstimatedTimes = [
  "05:25", "06:25", "07:25", "07:55", "08:25",
  "09:05", "09:25", "10:40", "11:10", "11:25",
  "12:10", "12:55", "13:40", "13:55", "14:25",
  "14:40", "15:25", "16:25", "16:55", "17:15",
  "18:10", "18:55", "19:25", "20:25", "21:15",
  "21:55", "22:10"
];


/* =========================================
   2. LANGUAGE TRANSLATIONS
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
    nelloreNotice: "The APSRTC page lists these times for the Nellore–Kasumur Darga service. It does not independently confirm the exact boarding time at Kasumuru village.",

    nextBusHeading: "Next Bus from Kasumuru",
    nextDeparture: "Next listed departure",
    followingDeparture: "Following listed departure",
    noMoreBuses: "No more listed departures today.",
    noRouteTimes: "No timetable references are available for this route.",
    nextBusNotice: "These are timetable references, not live bus tracking."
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
    nelloreNotice: "APSRTC పేజీలో ఈ సమయాలు నెల్లూరు–కసుమూరు దర్గా సర్వీస్ కోసం ఉన్నాయి. కసుమూరు గ్రామంలో ఖచ్చితమైన బోర్డింగ్ సమయాన్ని అవి నిర్ధారించవు.",

    nextBusHeading: "కసుమూరు నుంచి తదుపరి బస్సు",
    nextDeparture: "తదుపరి సూచించిన బయలుదేరు సమయం",
    followingDeparture: "ఆ తర్వాతి సూచించిన సమయం",
    noMoreBuses: "ఈరోజు మరిన్ని సూచించిన బస్సు సమయాలు లేవు.",
    noRouteTimes: "ఈ మార్గానికి సమయాల సమాచారం అందుబాటులో లేదు.",
    nextBusNotice: "ఇవి సమయ పట్టిక సూచనలు మాత్రమే. ప్రత్యక్ష బస్సు ట్రాకింగ్ కాదు."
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
    nelloreNotice: "APSRTC पेज इन समयों को नेल्लोर–कसुमुर दरगाह सेवा के लिए दिखाता है। यह कसुमुरु गाँव से सटीक प्रस्थान की पुष्टि नहीं करता।",

    nextBusHeading: "कसुमुरु से अगली बस",
    nextDeparture: "अगला सूचीबद्ध प्रस्थान",
    followingDeparture: "उसके बाद का प्रस्थान",
    noMoreBuses: "आज के लिए कोई और सूचीबद्ध बस समय नहीं है।",
    noRouteTimes: "इस मार्ग के लिए समय-सारणी उपलब्ध नहीं है।",
    nextBusNotice: "ये समय-सारणी संदर्भ हैं, लाइव बस ट्रैकिंग नहीं।"
  }

};


/* =========================================
   3. PAGE ELEMENT HELPERS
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
   4. LANGUAGE FUNCTION
   ========================================= */

function updateLanguage() {

  const languageSelect = getElement("languageSelect");

  if (languageSelect) {
    currentLanguage = translations[languageSelect.value]
      ? languageSelect.value
      : "en";
  }

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.innerHTML = translate(key);
  });

  updateRoute();
}


/* =========================================
   5. TIME DISPLAY FUNCTIONS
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
   6. Venkatachalam TIMETABLE
   ========================================= */

function renderVenkatachalamTimes() {

  const content = getElement("scheduleContent");

  if (!content) return;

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


/* =========================================
   7. NELLORE TIMETABLE
   ========================================= */

function renderNelloreTimes() {

  const content = getElement("scheduleContent");

  if (!content) return;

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


/* =========================================
   8. UNVERIFIED ROUTE MESSAGE
   ========================================= */

function renderUnverifiedMessage(textKey) {

  const content = getElement("scheduleContent");

  if (!content) return;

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
   9. NEXT BUS FEATURE
   ========================================= */

/* Convert HH:MM into minutes after midnight. */

function timeToMinutes(time) {

  const parts = time.split(":");

  const hours = Number(parts[0]);
  const minutes = Number(parts[1]);

  return hours * 60 + minutes;
}


/* Convert 24-hour time into 12-hour display. */

function formatBusTime(time) {

  const parts = time.split(":");

  let hours = Number(parts[0]);
  const minutes = parts[1];

  const period = hours >= 12 ? "PM" : "AM";

  hours = hours % 12 || 12;

  return `${hours}:${minutes} ${period}`;
}


/* Find and display upcoming departures. */

function updateNextBus() {

  const content = getElement("nextBusContent");
  const destinationSelect = getElement("destination");

  if (!content || !destinationSelect) return;

  const destination = destinationSelect.value;

  let times = [];

  if (destination === "Venkatachalam") {

    times = kasumuruToVenkatachalamTimes;

  } else if (destination === "Nellore") {

    times = kasumuruToNelloreTimes;

  } else {

    content.innerHTML = `
      <div class="next-bus-empty">
        ${translate("noRouteTimes")}
      </div>
    `;

    return;
  }

  /* Get current local time from visitor's device. */

  const now = new Date();

  const currentMinutes =
    now.getHours() * 60 +
    now.getMinutes();

  /* Find departures that have not yet passed. */

  const upcomingTimes = times.filter(time =>
    timeToMinutes(time) > currentMinutes
  );

  content.replaceChildren();

  /* If no more departures remain today. */

  if (upcomingTimes.length === 0) {

    const emptyMessage = document.createElement("div");
    emptyMessage.className = "next-bus-empty";
    emptyMessage.textContent = translate("noMoreBuses");

    content.appendChild(emptyMessage);

    return;
  }

  const nextTime = upcomingTimes[0];
  const followingTime = upcomingTimes[1];

  const result = document.createElement("div");
  result.className = "next-bus-result";

  /* Next departure card. */

  const nextCard = document.createElement("div");
  nextCard.className = "next-bus-item next";

  const nextLabel = document.createElement("p");
  nextLabel.textContent = translate("nextDeparture");

  const nextValue = document.createElement("strong");
  nextValue.textContent = formatBusTime(nextTime);

  nextCard.append(nextLabel, nextValue);

  result.appendChild(nextCard);

  /* Following departure card. */

  const followingCard = document.createElement("div");
  followingCard.className = "next-bus-item";

  const followingLabel = document.createElement("p");
  followingLabel.textContent = translate("followingDeparture");

  const followingValue = document.createElement("strong");

  if (followingTime) {

    followingValue.textContent = formatBusTime(followingTime);

  } else {

    followingValue.textContent = "--";
  }

  followingCard.append(followingLabel, followingValue);

  result.appendChild(followingCard);

  content.appendChild(result);

  /* Add a clear reference-data warning. */

  const notice = document.createElement("p");
  notice.style.marginTop = "12px";
  notice.style.fontSize = "11px";
  notice.style.color = "#718096";
  notice.textContent = translate("nextBusNotice");

  content.appendChild(notice);
}


/* =========================================
   10. MAIN ROUTE UPDATE FUNCTION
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
    destinationValue.textContent = translate(selectedRoute.title)
      .split("→")[1]
      ?.trim() || destination;
  }

  if (serviceValue) {
    serviceValue.textContent = "APSRTC Pallevelugu";
  }

  if (timetableValue) {

    timetableValue.textContent =
      destination === "Kavali"
        ? translate("noTimes")
        : "27 reference times";
  }

  if (statusPill) {
    statusPill.textContent = translate("notVerified");
    statusPill.className = "status-pill reference";
  }

  if (routeDescription) {
    routeDescription.textContent =
      translate(selectedRoute.description);
  }

  /* Display the selected route's timetable. */

  if (destination === "Venkatachalam") {

    renderVenkatachalamTimes();

  } else if (destination === "Nellore") {

    renderNelloreTimes();

  } else {

    renderUnverifiedMessage("kavaliText");
  }

  /* Update Next Bus whenever destination changes. */

  updateNextBus();
}


/* =========================================
   11. INITIALISE GRAMROUTE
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

  /* Refresh Next Bus information every minute. */

  setInterval(updateNextBus, 60000);
}


/* =========================================
   12. START WEBSITE
   ========================================= */

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initialiseGramRoute
  );

} else {

  initialiseGramRoute();

}


/* =========================================
   13. GRAMROUTE JOURNEY PLANNER
========================================= */

function initialiseJourneyPlanner() {
  const origin = getElement("plannerOrigin");
  const destination = getElement("plannerDestination");
  const findButton = getElement("findJourney");
  const swapButton = getElement("swapLocations");
  const results = getElement("journeyResults");

  if (!origin || !destination || !findButton || !swapButton || !results) {
    console.error(
      "GramRoute Planner: One or more planner HTML elements are missing."
    );
    return;
  }

  const routes = {
    "Kasumuru|Venkatachalam": {
      status: "Timetable references — verify before travel",
      note: "These are supplied Nellore-bound bus departure references reported to pass through Venkatachalam. Confirm the stop and latest schedule before travelling.",
      times: kasumuruToVenkatachalamTimes
    },

    "Kasumuru|Nellore": {
      status: "Supplied timetable references — boarding point unconfirmed",
      note: "These are supplied Nellore-bound timetable references. The exact departure time at Kasumuru village has not been independently confirmed.",
      times: kasumuruToNelloreTimes
    },

    "Venkatachalam|Kasumuru": {
      status: "Estimated return times — not APSRTC-confirmed",
      note: "These are estimated return times, not confirmed APSRTC departures.",
      times: venkatachalamToKasumuruEstimatedTimes
    }
  };

  function showPlannerMessage(message) {
    results.replaceChildren();

    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    results.appendChild(paragraph);
  }

  function findJourney() {
    const from = origin.value;
    const to = destination.value;

    if (from === to) {
      showPlannerMessage("Please choose two different locations.");
      return;
    }

    const route = routes[`${from}|${to}`];

    if (!route) {
      showPlannerMessage(
        `No timetable information is currently available for ${from} to ${to}.`
      );
      return;
    }

    results.replaceChildren();

    const card = document.createElement("article");
    card.className = "journey-option";

    const heading = document.createElement("h3");
    heading.textContent = `${from} → ${to}`;

    const status = document.createElement("p");
    status.className = "journey-status";
    status.textContent = route.status;

    const note = document.createElement("p");
    note.textContent = route.note;

    const timeHeading = document.createElement("p");
    timeHeading.className = "journey-time-heading";
    timeHeading.textContent = "Available timetable references:";

    const timeList = document.createElement("p");
    timeList.className = "journey-time-list";
    timeList.textContent = route.times.map(formatBusTime).join("  •  ");

    card.append(heading, status, note, timeHeading, timeList);
    results.appendChild(card);
  }

  function swapLocations() {
    const previousOrigin = origin.value;

    origin.value = destination.value;
    destination.value = previousOrigin;

    showPlannerMessage(
      "Locations swapped. Click Find my journey to search again."
    );
  }

  if (findButton.dataset.plannerReady !== "true") {
    findButton.addEventListener("click", findJourney);
    findButton.dataset.plannerReady = "true";
  }

  if (swapButton.dataset.plannerReady !== "true") {
    swapButton.addEventListener("click", swapLocations);
    swapButton.dataset.plannerReady = "true";
  }

  console.log("GramRoute Planner: Buttons connected successfully.");
}

/* Start the journey planner after the HTML is ready. */

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialiseJourneyPlanner);
} else {
  initialiseJourneyPlanner();
}

/* =========================================
   14. GRAMROUTE MAP AND ROAD DIRECTIONS
========================================= */

function initialiseGramRouteMap() {
  const mapElement = document.getElementById("gramRouteMap");
  const locationSelect = document.getElementById("mapLocation");
  const showButton = document.getElementById("showMapLocation");

  const routeFrom = document.getElementById("routeFrom");
  const routeTo = document.getElementById("routeTo");
  const directionsButton = document.getElementById("getRoadDirections");
  const routeInfo = document.getElementById("routeInfo");

  if (!mapElement) {
    return;
  }

  if (typeof L === "undefined") {
    console.error("Leaflet did not load.");

    if (routeInfo) {
      routeInfo.textContent =
        "The map library could not load. Check your internet connection.";
    }

    return;
  }

  if (mapElement.dataset.mapReady === "true") {
    return;
  }

  const locations = {
    kasumuru: {
      name: "Kasumuru",
      coordinates: [14.33163, 79.85301]
    },

    venkatachalam: {
      name: "Venkatachalam",
      coordinates: [14.32603, 79.92313]
    },

    nellore: {
      name: "Nellore",
      coordinates: [14.4500, 79.9900]
    },

    kavali: {
      name: "Kavali",
      coordinates: [14.9136, 79.9927]
    }
  };

  const map = L.map("gramRouteMap");

  L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }
  ).addTo(map);

  const markers = {};

  Object.keys(locations).forEach(function (key) {
    const location = locations[key];

    const marker = L.marker(location.coordinates).addTo(map);

    marker.bindPopup(
      "<strong>" + location.name + "</strong><br>Approximate location"
    );

    markers[key] = marker;

    marker.on("click", function () {
      if (locationSelect) {
        locationSelect.value = key;
      }
    });
  });

  const allCoordinates = Object.keys(locations).map(function (key) {
    return locations[key].coordinates;
  });

  map.fitBounds(allCoordinates, {
    padding: [35, 35]
  });

  let routeLayer = null;

  // Show a selected location.
  if (showButton && locationSelect) {
    showButton.addEventListener("click", function () {
      const selected = locationSelect.value;
      const location = locations[selected];

      if (!location) {
        return;
      }

      map.flyTo(location.coordinates, 14);
      markers[selected].openPopup();
    });
  }

  // Format distance.
  function formatDistance(metres) {
    if (metres >= 1000) {
      return (metres / 1000).toFixed(1) + " km";
    }

    return Math.round(metres) + " m";
  }

  // Format estimated travel time.
  function formatDuration(seconds) {
    const totalMinutes = Math.round(seconds / 60);

    if (totalMinutes >= 60) {
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;

      return hours + " hr " + minutes + " min";
    }

    return totalMinutes + " min";
  }

  // Create a readable direction from the routing instructions.
  function describeStep(step) {
    const maneuver = step.maneuver || {};
    const type = maneuver.type || "continue";
    const modifier = maneuver.modifier || "";
    const roadName = step.name || "";

    let instruction = "";

    if (type === "depart") {
      instruction = "Start your journey";
    } else if (type === "arrive") {
      instruction = "You have arrived at your destination";
    } else if (type === "turn" || type === "end of road") {
      instruction = "Turn " + modifier;
    } else if (type === "roundabout" || type === "rotary") {
      instruction = "At the roundabout, continue " + modifier;
    } else if (type === "merge") {
      instruction = "Merge " + modifier;
    } else if (type === "fork") {
      instruction = "At the fork, keep " + modifier;
    } else if (type === "new name") {
      instruction = "Continue";
    } else {
      instruction = "Continue " + modifier;
    }

    if (roadName) {
      instruction += " onto " + roadName;
    }

    return instruction;
  }

  function showRouteMessage(message, isError) {
    if (!routeInfo) {
      return;
    }

    routeInfo.replaceChildren();

    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    if (isError) {
      paragraph.className = "route-error";
    }

    routeInfo.appendChild(paragraph);
  }

  // Request a road route from OSRM.
  async function getRoadDirections() {
    if (!routeFrom || !routeTo || !routeInfo) {
      return;
    }

    const fromKey = routeFrom.value;
    const toKey = routeTo.value;

    if (fromKey === toKey) {
      showRouteMessage(
        "Please select two different locations.",
        true
      );
      return;
    }

    const from = locations[fromKey];
    const to = locations[toKey];

    if (!from || !to) {
      showRouteMessage(
        "Please select valid locations.",
        true
      );
      return;
    }

    showRouteMessage("Finding a road route. Please wait...", false);

    if (directionsButton) {
      directionsButton.disabled = true;
      directionsButton.textContent = "Finding Route...";
    }

    try {
      // OSRM expects longitude first, then latitude.
      const start =
        from.coordinates[1] + "," + from.coordinates[0];

      const end =
        to.coordinates[1] + "," + to.coordinates[0];

      const requestUrl =
        "https://router.project-osrm.org/route/v1/driving/" +
        start + ";" + end +
        "?overview=full&geometries=geojson&steps=true";

      const response = await fetch(requestUrl);

      if (!response.ok) {
        throw new Error("The routing service could not be reached.");
      }

      const data = await response.json();

      if (data.code !== "Ok" || !data.routes || !data.routes.length) {
        throw new Error("No road route was found for these locations.");
      }

      const route = data.routes[0];

      // Remove the previous route line.
      if (routeLayer) {
        map.removeLayer(routeLayer);
      }

      // Draw the new road route.
      routeLayer = L.geoJSON(route.geometry, {
        style: {
          color: "#155eef",
          weight: 6,
          opacity: 0.85
        }
      }).addTo(map);

      // Zoom to show the complete route.
      map.fitBounds(routeLayer.getBounds(), {
        padding: [35, 35]
      });

      // Show route summary.
      routeInfo.replaceChildren();

      const summary = document.createElement("div");
      summary.className = "route-summary";

      const heading = document.createElement("strong");
      heading.textContent = from.name + " → " + to.name;

      const distance = document.createElement("p");
      distance.textContent =
        "Estimated road distance: " + formatDistance(route.distance);

      const duration = document.createElement("p");
      duration.textContent =
        "Estimated travel time: " + formatDuration(route.duration);

      summary.append(heading, distance, duration);

      const note = document.createElement("p");
      note.textContent =
        "Routing estimate only. Actual travel time can vary with traffic, road conditions and stops.";

      routeInfo.append(summary, note);

      // Show turn-by-turn directions.
      const steps = route.legs &&
        route.legs[0] &&
        route.legs[0].steps
        ? route.legs[0].steps
        : [];

      if (steps.length > 0) {
        const stepHeading = document.createElement("h4");
        stepHeading.textContent = "Road directions";

        const list = document.createElement("ol");
        list.className = "route-step-list";

        steps.forEach(function (step) {
          const item = document.createElement("li");

          item.textContent =
            describeStep(step) +
            " — " +
            formatDistance(step.distance);

          list.appendChild(item);
        });

        routeInfo.append(stepHeading, list);
      }

    } catch (error) {
      console.error("GramRoute directions error:", error);

      showRouteMessage(
        error.message ||
        "Could not find directions. Please try again later.",
        true
      );

    } finally {
      if (directionsButton) {
        directionsButton.disabled = false;
        directionsButton.textContent = "Get Road Directions";
      }
    }
  }

  if (directionsButton) {
    directionsButton.addEventListener("click", getRoadDirections);
  }

  mapElement.dataset.mapReady = "true";

  setTimeout(function () {
    map.invalidateSize();
  }, 300);

  console.log("GramRoute Map and Road Directions loaded.");
}

/* Start map after HTML is ready. */

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initialiseGramRouteMap
  );
} else {
  initialiseGramRouteMap();
} 

/* =========================================
   15. GRAMROUTE PWA REGISTRATION
========================================= */

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker
      .register("./service-worker.js")
      .then(function (registration) {
        console.log(
          "GramRoute PWA is registered:",
          registration.scope
        );
      })
      .catch(function (error) {
        console.error(
          "GramRoute PWA registration failed:",
          error
        );
      });
  });
}

// CONNECTION STATUS
function initialiseConnectionStatus() {
  const status = document.getElementById("connectionStatus");
  const text = document.getElementById("connectionStatusText");

  if (!status || !text) return;

  function updateConnectionStatus() {
    const online = navigator.onLine;

    status.classList.toggle("is-offline", !online);
    status.classList.remove("is-checking");

    text.textContent = online
      ? "Online — internet connection detected"
      : "Offline — saved timetable remains available";
  }

  updateConnectionStatus();

  window.addEventListener("online", updateConnectionStatus);
  window.addEventListener("offline", updateConnectionStatus);
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initialiseConnectionStatus
  );
} else {
  initialiseConnectionStatus();
} 
// LAST UPDATED INFORMATION
function initialiseLastUpdated() {
  const element = document.getElementById("lastUpdatedText");

  if (!element) return;

  element.textContent = "Not yet verified";
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initialiseLastUpdated
  );
} else {
  initialiseLastUpdated();
} 
