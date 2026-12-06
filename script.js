const busTimes = [
  
const kasumuruToVenkatachalamTimes = [
  "05:00", "06:00", "07:00", "07:30", "08:00",
  "08:40", "09:00", "10:15", "10:45", "11:00",
  "11:45", "12:30", "13:15", "13:30", "14:00",
  "14:15", "15:00", "16:00", "16:30", "16:50",
  "17:45", "18:30", "19:00", "20:00", "20:50",
  "21:30", "21:45"
];

const venkatachalamToKasumuruEstimatedTimes = [
  "05:25", "06:25", "07:25", "07:55", "08:25",
  "09:05", "09:25", "10:40", "11:10", "11:25",
  "12:10", "12:55", "13:40", "13:55", "14:25",
  "14:40", "15:25", "16:25", "16:55", "17:15",
  "18:10", "18:55", "19:25", "20:25", "21:15",
  "21:55", "22:10"
];

];

// These are the translations used by the page.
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
    collectingText: "We are collecting reliable bus timings for Kasumuru to Venkatachalam. Please check the official APSRTC source before travelling.",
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
    nelloreSchedule: "Nellore route information",
    kavaliSchedule: "Kavali route",
    venkatachalamText: "We are collecting reliable bus timings for Kasumuru to Venkatachalam. Please check the official APSRTC source before travelling.",
    kavaliText: "We are collecting reliable bus timings for Kasumuru to Kavali. Please check the official APSRTC source before travelling.",
    nelloreText: "The times currently recorded are for the reverse direction: Nellore → Kasumuru. We do not yet have a confirmed timetable for Kasumuru → Nellore.",
    reverseDirection: "Existing timetable reference: Nellore → Kasumuru",
    referenceNotice: "These 27 times were supplied for the Nellore → Kasumuru direction and are awaiting fresh verification. They are shown as a reference only, not as a confirmed live schedule.",
    morning: "Morning",
    afternoon: "Afternoon",
    evening: "Evening",
    reverseTitle: "Reverse-direction timetable reference",
    noTimes: "No confirmed timings available yet."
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
    collectingText: "కసుమూరు నుంచి వెంకటాచలం మార్గానికి సరైన బస్సు సమయాలను సేకరిస్తున్నాము. ప్రయాణానికి ముందు APSRTC అధికారిక సమాచారాన్ని పరిశీలించండి.",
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
    nelloreSchedule: "నెల్లూరు మార్గ సమాచారం",
    kavaliSchedule: "కావలి మార్గం",
    venkatachalamText: "కసుమూరు నుంచి వెంకటాచలం మార్గానికి సరైన బస్సు సమయాలను సేకరిస్తున్నాము. ప్రయాణానికి ముందు APSRTC అధికారిక సమాచారాన్ని పరిశీలించండి.",
    kavaliText: "కసుమూరు నుంచి కావలి మార్గానికి సరైన బస్సు సమయాలను సేకరిస్తున్నాము. ప్రయాణానికి ముందు APSRTC అధికారిక సమాచారాన్ని పరిశీలించండి.",
    nelloreText: "ప్రస్తుతం నమోదు చేసిన సమయాలు వ్యతిరేక దిశకు సంబంధించినవి: నెల్లూరు → కసుమూరు. కసుమూరు → నెల్లూరు సమయ పట్టిక ఇంకా నిర్ధారించబడలేదు.",
    reverseDirection: "ఇప్పటికే ఉన్న సమయ పట్టిక: నెల్లూరు → కసుమూరు",
    referenceNotice: "ఈ 27 సమయాలు నెల్లూరు → కసుమూరు దిశకు అందించబడ్డాయి. తాజా ధృవీకరణ కోసం ఎదురుచూస్తున్నాయి. ఇవి సూచన కోసం మాత్రమే; నిర్ధారిత ప్రత్యక్ష సమయ పట్టిక కాదు.",
    morning: "ఉదయం",
    afternoon: "మధ్యాహ్నం",
    evening: "సాయంత్రం",
    reverseTitle: "వ్యతిరేక దిశ సమయ పట్టిక సూచన",
    noTimes: "ఇంకా నిర్ధారిత సమయాలు అందుబాటులో లేవు."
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
    collectingText: "हम कसुमुरु से वेंकटचलम के लिए विश्वसनीय बस समय एकत्र कर रहे हैं। यात्रा से पहले APSRTC की आधिकारिक जानकारी देखें।",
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
    nelloreSchedule: "नेल्लोर मार्ग की जानकारी",
    kavaliSchedule: "कवली मार्ग",
    venkatachalamText: "हम कसुमुरु से वेंकटचलम के लिए विश्वसनीय बस समय एकत्र कर रहे हैं। यात्रा से पहले APSRTC की आधिकारिक जानकारी देखें।",
    kavaliText: "हम कसुमुरु से कवली के लिए विश्वसनीय बस समय एकत्र कर रहे हैं। यात्रा से पहले APSRTC की आधिकारिक जानकारी देखें।",
    nelloreText: "वर्तमान में दर्ज समय विपरीत दिशा के हैं: नेल्लोर → कसुमुरु। कसुमुरु → नेल्लोर की पुष्टि की गई समय-सारणी अभी उपलब्ध नहीं है।",
    reverseDirection: "मौजूदा समय-सारणी संदर्भ: नेल्लोर → कसुमुरु",
    referenceNotice: "ये 27 समय नेल्लोर → कसुमुरु दिशा के लिए दिए गए थे और इनकी नई पुष्टि बाकी है। इन्हें केवल संदर्भ के लिए दिखाया गया है, निश्चित लाइव समय-सारणी के रूप में नहीं।",
    morning: "सुबह",
    afternoon: "दोपहर",
    evening: "शाम",
    reverseTitle: "विपरीत दिशा की समय-सारणी का संदर्भ",
    noTimes: "अभी कोई पुष्टि किया गया समय उपलब्ध नहीं है।"
  }
};

const destinationSelect = document.getElementById("destination");
const languageSelect = document.getElementById("languageSelect");

let currentLanguage = "en";

function translate(key) {
  return translations[currentLanguage][key] || translations.en[key] || key;
}

function renderStaticTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.innerHTML = translate(key);
  });
}

function getRouteDetails(destination) {
  const routeData = {
    Venkatachalam: {
      titleKey: "venkatachalamTitle",
      scheduleKey: "venkatachalamSchedule",
      descriptionKey: "venkatachalamText"
    },
    Nellore: {
      titleKey: "nelloreTitle",
      scheduleKey: "nelloreSchedule",
      descriptionKey: "nelloreText"
    },
    Kavali: {
      titleKey: "kavaliTitle",
      scheduleKey: "kavaliSchedule",
      descriptionKey: "kavaliText"
    }
  };

  return routeData[destination] || routeData.Venkatachalam;
}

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

  group.appendChild(heading);
  group.appendChild(list);

  return group;
}

function renderTimeGroups(times) {
  const morning = times.filter(time => Number(time.slice(0, 2)) < 12);

  const afternoon = times.filter(time => {
    const hour = Number(time.slice(0, 2));
    return hour >= 12 && hour < 17;
  });

  const evening = times.filter(time => Number(time.slice(0, 2)) >= 17);

  const container = document.createElement("div");
  container.className = "time-groups";

  container.append(
    createTimeGroup(translate("morning"), morning),
    createTimeGroup(translate("afternoon"), afternoon),
    createTimeGroup(translate("evening"), evening)
  );

  return container;
}

function renderVenkatachalamTimes() {
  const content = document.getElementById("scheduleContent");
  content.replaceChildren();
  content.className = "";

  const notice = document.createElement("div");
  notice.className = "schedule-message";

  const icon = document.createElement("span");
  icon.className = "message-icon";
  icon.textContent = "ℹ️";

  const message = document.createElement("div");
  const heading = document.createElement("h3");
  heading.textContent = "Kasumuru → Venkatachalam";

  const paragraph = document.createElement("p");
  paragraph.textContent =
    "27 timetable entries supplied for Kasumuru departures. Please confirm current timings with APSRTC before travelling.";

  message.append(heading, paragraph);
  notice.append(icon, message);

  const returnHeading = document.createElement("h3");
  returnHeading.textContent =
    "Venkatachalam → Kasumuru (estimated times)";
  returnHeading.style.margin = "20px 0 10px";

  const returnNotice = document.createElement("p");
  returnNotice.textContent =
    "These times are estimates based on an approximate 25–30 minute journey from Nellore. They are not confirmed departure times.";

  const returnGroups = renderTimeGroups(
    venkatachalamToKasumuruEstimatedTimes
  );

  content.append(
    notice,
    renderTimeGroups(kasumuruToVenkatachalamTimes),
    returnHeading,
    returnNotice,
    returnGroups
  );
}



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
if (destination === "Venkatachalam") {
  renderVenkatachalamTimes();
} else if (destination === "Nellore") {
  renderUnverifiedMessage("nelloreText");
} else {
  renderUnverifiedMessage("kavaliText");
}
destinationSelect.addEventListener("change", updateRoute);
languageSelect.addEventListener("change", updateLanguage);

// Show the selected destination when the page first opens.
updateRoute();
