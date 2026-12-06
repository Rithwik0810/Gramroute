
// GRAMROUTE - Main JavaScript

// Kasumuru to Venkatachalam: times supplied by the project owner.
const kasumuruToVenkatachalamTimes = [
  "05:00", "06:00", "07:00", "07:30", "08:00",
  "08:40", "09:00", "10:15", "10:45", "11:00",
  "11:45", "12:30", "13:15", "13:30", "14:00",
  "14:15", "15:00", "16:00", "16:30", "16:50",
  "17:45", "18:30", "19:00", "20:00", "20:50",
  "21:30", "21:45"
];

// Estimated return times, not confirmed APSRTC departures.
const venkatachalamToKasumuruEstimatedTimes = [
  "05:25", "06:25", "07:25", "07:55", "08:25",
  "09:05", "09:25", "10:40", "11:10", "11:25",
  "12:10", "12:55", "13:40", "13:55", "14:25",
  "14:40", "15:25", "16:25", "16:55", "17:15",
  "18:10", "18:55", "19:25", "20:25", "21:15",
  "21:55", "22:10"
];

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
    collectingTitle: "Timetable not yet verified",
    venkatachalamText: "The times below were supplied for this route. Please confirm them with APSRTC before travelling.",
    nelloreText: "A confirmed timetable for Kasumuru to Nellore is not currently available here.",
    kavaliText: "A confirmed timetable for Kasumuru to Kavali is not currently available here.",
    morning: "Morning",
    afternoon: "Afternoon",
    evening: "Evening",
    outboundTitle: "Kasumuru → Venkatachalam",
    outboundNote: "27 times supplied for Kasumuru departures. Confirm the latest schedule with APSRTC.",
    returnTitle: "Venkatachalam → Kasumuru (estimated)",
    returnNote: "These are estimated times based on an approximate 25–30 minute journey from Nellore. They are not confirmed APSRTC departure times.",
    listedTimes: "27 listed times",
    scheduleReference: "User-provided schedule",
    noTimes: "No timings available."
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
    collectingTitle: "సమయ పట్టిక ఇంకా ధృవీకరించబడలేదు",
    venkatachalamText: "క్రింద ఉన్న సమయాలు ఈ మార్గం కోసం అందించబడ్డాయి. ప్రయాణానికి ముందు APSRTCతో నిర్ధారించండి.",
    nelloreText: "కసుమూరు నుంచి నెల్లూరుకు నిర్ధారిత సమయ పట్టిక ప్రస్తుతం అందుబాటులో లేదు.",
    kavaliText: "కసుమూరు నుంచి కావలికి నిర్ధారిత సమయ పట్టిక ప్రస్తుతం అందుబాటులో లేదు.",
    morning: "ఉదయం",
    afternoon: "మధ్యాహ్నం",
    evening: "సాయంత్రం",
    outboundTitle: "కసుమూరు → వెంకటాచలం",
    outboundNote: "కసుమూరు నుంచి బయలుదేరే 27 సమయాలు అందించబడ్డాయి. APSRTCతో తాజా సమయాలను నిర్ధారించండి.",
    returnTitle: "వెంకటాచలం → కసుమూరు (అంచనా)",
    returnNote: "నెల్లూరు నుంచి సుమారు 25–30 నిమిషాల ప్రయాణాన్ని ఆధారంగా చేసుకున్న అంచనా సమయాలు. ఇవి APSRTC నిర్ధారించిన బయలుదేరు సమయాలు కావు.",
    listedTimes: "27 సమయాలు",
    scheduleReference: "వినియోగదారు అందించిన సమయాలు",
    noTimes: "సమయాలు అందుబాటులో లేవు."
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
    collectingTitle: "समय-सारणी अभी सत्यापित नहीं है",
    venkatachalamText: "नीचे दिए गए समय इस मार्ग के लिए उपलब्ध कराए गए हैं। यात्रा से पहले APSRTC से पुष्टि करें।",
    nelloreText: "कसुमुरु से नेल्लोर के लिए पुष्टि की गई समय-सारणी अभी उपलब्ध नहीं है।",
    kavaliText: "कसुमुरु से कवली के लिए पुष्टि की गई समय-सारणी अभी उपलब्ध नहीं है।",
    morning: "सुबह",
    afternoon: "दोपहर",
    evening: "शाम",
    outboundTitle: "कसुमुरु → वेंकटचलम",
    outboundNote: "कसुमुरु से प्रस्थान के 27 समय उपलब्ध कराए गए हैं। APSRTC से नवीनतम समय की पुष्टि करें।",
    returnTitle: "वेंकटचलम → कसुमुरु (अनुमानित)",
    returnNote: "ये नेल्लोर से लगभग 25–30 मिनट की यात्रा के आधार पर अनुमानित समय हैं। ये APSRTC के पुष्ट प्रस्थान समय नहीं हैं।",
    listedTimes: "27 दिए गए समय",
    scheduleReference: "उपयोगकर्ता द्वारा दिया गया समय",
    noTimes: "समय उपलब्ध नहीं हैं।"
  }
};

// Get page controls.
const destinationSelect = document.getElementById("destination");
const languageSelect = document.getElementById("languageSelect");

let currentLanguage = "en";

function translate(key) {
  return translations[currentLanguage][key] || translations.en[key] || key;
}

// Update fixed page text when language changes.
function renderStaticTranslations() {
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translate(key)) {
      element.innerHTML = translate(key);
    }
  });
}

// Route names and headings.
function getRouteDetails(destination) {
  const routes = {
    Venkatachalam: {
      titleKey: "venkatachalamTitle",
      scheduleKey: "venkatachalamSchedule"
    },
    Nellore: {
      titleKey: "nelloreTitle",
      scheduleKey: "nelloreSchedule"
    },
    Kavali: {
      titleKey: "kavaliTitle",
      scheduleKey: "kavaliSchedule"
    }
  };

  return routes[destination] || routes.Venkatachalam;
}

// Create a group of timetable entries.
function createTimeGroup(title, times) {
  const group = document.createElement("div");
  group.className = "time-group";

  const heading = document.createElement("h3");
  heading.textContent = title;

  const list = document.createElement("div");
  list.className = "time-list";

  times.forEach(time => {
    const chip = document.createElement("span");
    chip.className = "time-chip";
    chip.textContent = time;
    list.appendChild(chip);
  });

  group.append(heading, list);
  return group;
}

// Split times into morning, afternoon and evening.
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

// Show both directions for the Venkatachalam route.
function renderVenkatachalamTimes() {
  const content = document.getElementById("scheduleContent");
  content.replaceChildren();
  content.className = "";

  // Outbound direction.
  const outboundNotice = document.createElement("div");
  outboundNotice.className = "schedule-message";

  const outboundIcon = document.createElement("span");
  outboundIcon.className = "message-icon";
  outboundIcon.textContent = "🚌";

  const outboundMessage = document.createElement("div");

  const outboundHeading = document.createElement("h3");
  outboundHeading.textContent = translate("outboundTitle");

  const outboundParagraph = document.createElement("p");
  outboundParagraph.textContent = translate("outboundNote");

  outboundMessage.append(outboundHeading, outboundParagraph);
  outboundNotice.append(outboundIcon, outboundMessage);

  const outboundGroups = renderTimeGroups(
    kasumuruToVenkatachalamTimes
  );

  // Return direction.
  const returnHeading = document.createElement("h3");
  returnHeading.textContent = translate("returnTitle");
  returnHeading.style.margin = "24px 0 8px";

  const returnNotice = document.createElement("p");
  returnNotice.textContent = translate("returnNote");
  returnNotice.style.fontSize = "12px";
  returnNotice.style.lineHeight = "1.7";
  returnNotice.style.color = "#6d7890";
  returnNotice.style.marginBottom = "12px";

  const returnGroups = renderTimeGroups(
    venkatachalamToKasumuruEstimatedTimes
  );

  content.append(
    outboundNotice,
    outboundGroups,
    returnHeading,
    returnNotice,
    returnGroups
  );
}

// Show a message when no timetable is available.
function renderUnverifiedMessage(textKey) {
  const content = document.getElementById("scheduleContent");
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

// Update the page when the destination changes.
function updateRoute() {
  const destination = destinationSelect.value;
  const details = getRouteDetails(destination);

  document.getElementById("routeTitle").textContent =
    translate(details.titleKey);

  document.getElementById("scheduleTitle").textContent =
    translate(details.scheduleKey);

  document.getElementById("destinationValue").textContent =
    destination;

  document.getElementById("serviceValue").textContent = "APSRTC";

  const timetableValue = document.getElementById("timetableValue");
  const status = document.getElementById("statusPill");

  if (destination === "Venkatachalam") {
    document.getElementById("routeDescription").textContent =
      translate("venkatachalamText");

    timetableValue.textContent = translate("listedTimes");
    status.textContent = translate("scheduleReference");
    status.className = "status-pill reference";

    renderVenkatachalamTimes();

  } else if (destination === "Nellore") {
    document.getElementById("routeDescription").textContent =
      translate("collectingDescription");

    timetableValue.textContent = translate("notVerified");
    status.textContent = translate("notVerified");
    status.className = "status-pill pending";

    renderUnverifiedMessage("nelloreText");

  } else {
    document.getElementById("routeDescription").textContent =
      translate("collectingDescription");

    timetableValue.textContent = translate("notVerified");
    status.textContent = translate("notVerified");
    status.className = "status-pill pending";

    renderUnverifiedMessage("kavaliText");
  }
}

// Update the page language.
function updateLanguage() {
  currentLanguage = languageSelect.value;
  document.documentElement.lang = currentLanguage;

  renderStaticTranslations();
  updateRoute();
}

// Listen for user selections.
destinationSelect.addEventListener("change", updateRoute);
languageSelect.addEventListener("change", updateLanguage);

// Initial page display.
renderStaticTranslations();
updateRoute();
