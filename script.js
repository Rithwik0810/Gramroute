
const busTimes = [
  "05:00", "06:00", "07:00", "07:30",
  "08:00", "08:40", "09:00", "10:15",
  "10:45", "11:00", "11:45", "12:30",
  "13:15", "13:30", "14:00", "14:15",
  "15:00", "16:00", "16:30", "16:50",
  "17:45", "18:30", "19:00", "20:00",
  "20:50", "21:30", "21:45"
];

const translations = {
  en: {
    pilot: "YOUR VILLAGE TRANSPORT GUIDE",
    hero: "Your journey<br>starts here.",
    heroText: "Find bus timings between Nellore and Kasumuru.",
    from: "FROM",
    to: "TO",
    adult: "Adult fare",
    child: "Child fare",
    distance: "Listed distance",
    info: "BUS INFORMATION",
    schedule: "Daily bus timings",
    search: "Search a time, e.g. 08:00",
    morning: "🌅 Morning",
    afternoon: "☀️ Afternoon",
    evening: "🌙 Evening",
    verification: "Timetable verification",
    status: "Awaiting fresh verification",
    warning: "These timings were entered from the APSRTC timetable information supplied for this project. They have not yet been freshly checked against the current schedule. Actual services may change.",
    checked: "Last checked:",
    notChecked: "Not yet verified",
    official: "Check official APSRTC timetable ↗",
    disclaimer: "GramRoute is an independent student project and is not affiliated with APSRTC. This page does not provide live bus tracking or guarantee bus availability.",
    footer: "Connecting villages through technology.",
    noResults: "No matching bus timings found.",
    buses: "bus timings"
  },

  te: {
    pilot: "మీ గ్రామ రవాణా మార్గదర్శి",
    hero: "మీ ప్రయాణం<br>ఇక్కడ మొదలవుతుంది.",
    heroText: "నెల్లూరు నుండి కసుమూరు బస్సు సమయాలను చూడండి.",
    from: "ఎక్కడి నుండి",
    to: "ఎక్కడికి",
    adult: "పెద్దల ఛార్జీ",
    child: "పిల్లల ఛార్జీ",
    distance: "సూచించిన దూరం",
    info: "బస్సు సమాచారం",
    schedule: "రోజువారీ బస్సు సమయాలు",
    search: "సమయం వెతకండి. ఉదా: 08:00",
    morning: "🌅 ఉదయం",
    afternoon: "☀️ మధ్యాహ్నం",
    evening: "🌙 సాయంత్రం",
    verification: "టైమ్‌టేబుల్ ధృవీకరణ",
    status: "తాజా ధృవీకరణ కోసం వేచి ఉంది",
    warning: "ఈ సమయాలు ఈ ప్రాజెక్ట్ కోసం అందించిన APSRTC టైమ్‌టేబుల్ సమాచారం ఆధారంగా నమోదు చేయబడ్డాయి. ప్రస్తుత షెడ్యూల్‌తో ఇంకా తాజాగా తనిఖీ చేయలేదు. బస్సు సేవలు మారవచ్చు.",
    checked: "చివరిగా తనిఖీ:",
    notChecked: "ఇంకా ధృవీకరించలేదు",
    official: "అధికారిక APSRTC టైమ్‌టేబుల్ చూడండి ↗",
    disclaimer: "GramRoute ఒక స్వతంత్ర విద్యార్థి ప్రాజెక్ట్. ఇది APSRTCతో అనుబంధం కలిగి లేదు. ఇది ప్రత్యక్ష బస్సు ట్రాకింగ్ లేదా బస్సు లభ్యతకు హామీ ఇవ్వదు.",
    footer: "సాంకేతికతతో గ్రామాలను కలుపుతూ.",
    noResults: "సరిపోలే బస్సు సమయాలు కనబడలేదు.",
    buses: "బస్సు సమయాలు"
  },

  hi: {
    pilot: "आपके गांव की परिवहन मार्गदर्शिका",
    hero: "आपका सफर<br>यहाँ से शुरू होता है।",
    heroText: "नेल्लोर से कासुमुरु तक बस का समय देखें।",
    from: "कहाँ से",
    to: "कहाँ तक",
    adult: "वयस्क किराया",
    child: "बच्चों का किराया",
    distance: "सूचीबद्ध दूरी",
    info: "बस की जानकारी",
    schedule: "दैनिक बस समय",
    search: "समय खोजें, जैसे 08:00",
    morning: "🌅 सुबह",
    afternoon: "☀️ दोपहर",
    evening: "🌙 शाम",
    verification: "समय-सारणी सत्यापन",
    status: "नए सत्यापन की प्रतीक्षा",
    warning: "ये समय इस परियोजना के लिए दी गई APSRTC समय-सारणी की जानकारी से दर्ज किए गए हैं। वर्तमान समय-सारणी से इनकी नई जाँच अभी नहीं हुई है। बस सेवाएँ बदल सकती हैं।",
    checked: "आखिरी जाँच:",
    notChecked: "अभी सत्यापित नहीं",
    official: "आधिकारिक APSRTC समय-सारणी देखें ↗",
    disclaimer: "GramRoute एक स्वतंत्र छात्र परियोजना है और APSRTC से संबद्ध नहीं है। यह लाइव बस ट्रैकिंग या बस उपलब्धता की गारंटी नहीं देता।",
    footer: "तकनीक के माध्यम से गांवों को जोड़ना।",
    noResults: "कोई मेल खाता बस समय नहीं मिला।",
    buses: "बस समय"
  }
};

const search = document.getElementById("search");
const language = document.getElementById("language");

function renderTimes() {
  const query = search.value.trim();
  const matches = busTimes.filter(time =>
    time.includes(query)
  );

  const groups = {
    morning: matches.filter(time => time < "12:00"),
    afternoon: matches.filter(time => time >= "12:00" && time < "17:00"),
    evening: matches.filter(time => time >= "17:00")
  };

  const ids = {
    morning: "morningList",
    afternoon: "afternoonList",
    evening: "eveningList"
  };

  for (const group in groups) {
    const container = document.getElementById(ids[group]);
    container.replaceChildren();

    groups[group].forEach(time => {
      const item = document.createElement("div");
      item.className = "bus-time";
      item.textContent = time;
      container.appendChild(item);
    });

    const heading = document.getElementById(
      group + "Title"
    );

    heading.hidden = groups[group].length === 0;
  }

  document.getElementById("emptyMessage").hidden =
    matches.length !== 0;

  document.getElementById("totalCount").textContent =
    `${matches.length} ${translations[language.value].buses}`;
}

function changeLanguage() {
  const t = translations[language.value];

  document.getElementById("pilot").textContent = t.pilot;
  document.getElementById("heroTitle").innerHTML = t.hero;
  document.getElementById("heroText").textContent = t.heroText;
  document.getElementById("fromLabel").textContent = t.from;
  document.getElementById("toLabel").textContent = t.to;
  document.getElementById("adultLabel").textContent = t.adult;
  document.getElementById("childLabel").textContent = t.child;
  document.getElementById("distanceLabel").textContent = t.distance;
  document.getElementById("timetableLabel").textContent = t.info;
  document.getElementById("scheduleTitle").textContent = t.schedule;
  search.placeholder = t.search;

  document.getElementById("morningTitle").textContent = t.morning;
  document.getElementById("afternoonTitle").textContent = t.afternoon;
  document.getElementById("eveningTitle").textContent = t.evening;

  document.getElementById("verificationTitle").textContent = t.verification;
  document.getElementById("verificationStatus").textContent = t.status;
  document.getElementById("verificationText").textContent = t.warning;
  document.getElementById("checkedLabel").textContent = t.checked;
  document.getElementById("checkedDate").textContent = t.notChecked;
  document.getElementById("officialLink").textContent = t.official;
  document.getElementById("disclaimer").textContent = t.disclaimer;
  document.getElementById("footerText").textContent = t.footer;
  document.getElementById("emptyMessage").textContent = t.noResults;

  renderTimes();
}

search.addEventListener("input", renderTimes);
language.addEventListener("change", changeLanguage);

changeLanguage();
