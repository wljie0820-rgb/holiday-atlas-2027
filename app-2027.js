const YEAR = 2027;
const DB = window.HOLIDAY_DB_2027;

if (!DB || DB.metadata?.year !== YEAR) {
  throw new Error("2027 holiday database is missing or invalid.");
}

const LANG = document.documentElement.lang === "en" ? "en" : "zh";
const WEEKDAYS = LANG === "en" ? ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] : ["一", "二", "三", "四", "五", "六", "日"];
const WEEKDAY_FULL = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MONTHS = LANG === "en"
  ? ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  : ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const GEO_EN = {
  "吉隆坡": "Kuala Lumpur", "吉兰丹": "Kelantan", "槟城": "Penang", "玻璃市": "Perlis",
  "登嘉楼": "Terengganu", "吉打": "Kedah", "马六甲": "Malacca", "彭亨": "Pahang",
  "霹雳": "Perak", "柔佛": "Johor", "森美兰": "Negeri Sembilan", "沙巴": "Sabah",
  "砂拉越": "Sarawak", "雪兰莪": "Selangor", "慕尼黑": "Munich", "杜塞": "Düsseldorf",
  "马德里": "Madrid", "穆尔西亚": "Murcia", "巴塞罗那": "Barcelona", "马德里+穆尔西亚": "Madrid + Murcia",
};
const REGION_EN = {
  "中国大陆": "Chinese mainland",
  "南亚": "South Asia",
  "东亚": "East Asia", "东北欧": "Northeast Europe", "东南亚": "Southeast Asia", "中东": "Middle East",
  "印尼": "Indonesia", "拉美": "Latin America", "独联体": "CIS", "西欧": "Western Europe", "非洲": "Africa",
};
const KIND_EN = { "替代休息日": "Substitute Holiday", "调休上班": "Make-up Workday", "公共假期（法定性未标注）": "Public Holiday (legality unspecified)" };
const T = LANG === "en" ? {
  pending: "To be confirmed",
  partialLabel: "Partial applicability",
  hintRegional: "Regional and employee-scope differences are marked on the dates.",
  noRecordsDay: "No records on this date.",
  noCountryMatch: "No matching countries/regions in the current region.",
  noRegionMatch: "No matching regions.",
  regionOption: "Region option",
  allCountries: "All countries/regions",
  regionPrefix: "Region: ",
} : {
  pending: "待确认",
  partialLabel: "部分员工适用",
  hintRegional: "区域差异和员工范围显示在日期标记上",
  noRecordsDay: "这一天没有记录。",
  noCountryMatch: "当前地区没有匹配的国家 / 地区。",
  noRegionMatch: "没有匹配的地区。",
  regionOption: "区域选项",
  allCountries: "全部国家/地区",
  regionPrefix: "区域：",
};
const countryName = (country) => (LANG === "en" ? country.en : country.zh);
const recCountryName = (item) => (LANG === "en" ? item.country_en : item.country_zh);
const geoName = (geo) => (LANG === "en" ? (GEO_EN[geo] || geo) : geo);
const regionPlain = (region) => (LANG === "en" ? (REGION_EN[region] || region) : region);
const regionLabel = (region) => (region === "全球"
  ? (LANG === "en" ? "Global (all countries/regions)" : "全球（全部国家/地区）")
  : regionPlain(region));
const APPLICABILITY_EN = {"东正教员工适用": "Orthodox Christian employees", "仅办公室人员适用（包括新零售办公室人员）": "Office staff only (including new retail office staff)", "仅母亲员工适用（包括新零售和非新零售）": "Employees who are mothers only (including new retail and non-new retail)", "伊斯兰教员工适用": "Muslim employees", "吉兰丹新零售员工适用": "Kelantan new retail employees", "吉打新零售员工适用": "Kedah new retail employees", "吉隆坡办公室+新零售员工适用": "Kuala Lumpur office & new retail employees", "吉隆坡办公室员工适用": "Kuala Lumpur office employees", "基督教员工适用": "Christian employees", "天主教、基督教员工适用": "Catholic and Christian employees", "天主教员工适用": "Catholic employees", "巴塞罗那地区员工适用": "Employees in the Barcelona region", "彭亨新零售员工适用": "Pahang new retail employees", "慕尼黑地区员工适用": "Employees in the Munich region", "柔佛新零售员工适用": "Johor new retail employees", "森美兰新零售员工适用": "Negeri Sembilan new retail employees", "槟城新零售员工适用": "Penang new retail employees", "沙巴新零售员工适用": "Sabah new retail employees", "犹太教员工适用": "Jewish employees", "玻璃市新零售员工适用": "Perlis new retail employees", "登嘉楼新零售员工适用": "Terengganu new retail employees", "砂拉越新零售员工适用": "Sarawak new retail employees", "穆尔西亚地区员工适用": "Employees in the Murcia region", "里斯本地区法定假期": "Statutory holiday in the Lisbon region", "集体协议要求放假": "Day off required by collective agreement", "雪兰莪新零售员工适用": "Selangor new retail employees", "霹雳新零售员工适用": "Perak new retail employees", "马六甲新零售员工适用": "Malacca new retail employees", "马德里+穆尔西亚地区员工使用": "Employees in the Madrid & Murcia regions", "马德里地区员工适用": "Employees in the Madrid region"};
const applicabilityKey = (item) => String(item.scope_detail || "").trim();
const applicabilityDisplay = (key) => {
  if (!key) return LANG === "en" ? "All Employees" : "全部员工适用";
  return LANG === "en" ? (APPLICABILITY_EN[key] || key) : key;
};
const applicabilityText = (item) => applicabilityDisplay(applicabilityKey(item));
const kindLabel = (kind) => (LANG === "en"
  ? ((kind === "替代休息日" || kind === "调休上班" || kind === "公共假期（法定性未标注）") ? (KIND_EN[kind] || kind) : "")
  : cleanText(kind));
const $ = (selector) => document.querySelector(selector);
const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#039;",
})[character]);
const dateObj = (date) => new Date(`${date}T00:00:00`);
const dateLabel = (date) => {
  const value = dateObj(date);
  return LANG === "en" ? `${MONTHS_SHORT[value.getMonth()]} ${value.getDate()}` : `${value.getMonth() + 1}月${value.getDate()}日`;
};
const fullDateLabel = (date) => {
  const value = dateObj(date);
  return LANG === "en"
    ? `${MONTHS[value.getMonth()]} ${value.getDate()}, ${value.getFullYear()}`
    : `${value.getFullYear()}年${value.getMonth() + 1}月${value.getDate()}日`;
};
const weekdayLabel = (date) => (LANG === "en"
  ? WEEKDAY_FULL[(dateObj(date).getDay() + 6) % 7].slice(0, 3)
  : `周${WEEKDAYS[(dateObj(date).getDay() + 6) % 7]}`);
const isoDate = (year, month, day) => `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
const countries = DB.countries;
const countryById = new Map(countries.map((country) => [country.id, country]));
const sourceRecords = countries.flatMap((country) => country.holidays.map((holiday) => ({
  ...holiday,
  country_id: country.id,
  country_zh: country.zh,
  country_en: country.en,
  region: country.region,
}))).filter((record) => record.off !== false);

function cleanText(value) {
  return String(value ?? "").replace(/法定公共假期|非法定公共假期|法定假期|法定/g, "").replace(/\s*·\s*/g, " · ").trim();
}

function geoLabelFor(record) {
  const country = countryById.get(record.country_id);
  const raw = String(record.country_zh_raw || "").trim();
  const base = String(country?.zh || "").trim();
  if (raw && raw !== base) {
    const suffix = raw.replace(new RegExp(`^${base.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*[-－—]?\\s*`), "").trim();
    if (suffix && suffix !== "全国") return suffix;
  }
  return "";
}

const baseRecords = sourceRecords.map((record) => ({
  ...record,
  geo: geoLabelFor(record),
}));
const profiles = countries.flatMap((country) => {
  const countryRecords = baseRecords.filter((record) => record.country_id === country.id);
  const regionalLabels = [...new Set(countryRecords.map((record) => record.geo).filter(Boolean))];
  const definitions = regionalLabels.length
    ? regionalLabels.map((geo) => ({ key: `${country.id}::${geo}`, geo, label: `${countryName(country)} · ${geoName(geo)}`, type: "regional" }))
    : [{ key: `${country.id}::全国`, geo: "", label: countryName(country), type: "national" }];
  return definitions.map((definition) => ({
    key: definition.key,
    countryId: country.id,
    countryZh: country.zh,
    countryEn: country.en,
    region: country.region,
    geo: definition.geo,
    label: definition.label,
    records: countryRecords
      .filter((record) => definition.type === "national" ? !record.geo : !record.geo || record.geo === definition.geo)
      .map((record) => ({ ...record, profileKey: definition.key, profileLabel: definition.label })),
  }));
});
const allRecords = baseRecords.map((record) => ({
  ...record,
  profileKey: `${record.country_id}::全国`,
  profileLabel: recCountryName(record),
}));
const profileByKey = new Map(profiles.map((profile) => [profile.key, profile]));
const globeLocations = Object.fromEntries(countries.filter((country) => country.location).map((country) => [country.id, country.location]));

let selectedId = countryById.has("cn-hk") ? "cn-hk" : countries[0]?.id;
let selectedProfileKey = `${selectedId}::全国`;
let selectedCountryDate = null;
let selectedRegion = "全球";
let selectedGlobalDate = firstHolidayDate("全球") || `${YEAR}-01-01`;
let selectedGlobalMonth = dateObj(selectedGlobalDate).getMonth();
let detailFilters = { profile: "", month: "", scope: "", query: "" };

function holidayMap(records) {
  const map = new Map();
  records.forEach((item) => {
    if (!map.has(item.date)) map.set(item.date, []);
    map.get(item.date).push(item);
  });
  return map;
}

function regionRecords(region = selectedRegion) {
  return allRecords.filter((record) => region === "全球" || record.region === region);
}

function firstHolidayDate(region = selectedRegion) {
  return regionRecords(region).map((record) => record.date).sort()[0] || null;
}

function profileSearchText(profile) {
  const country = countryById.get(profile.countryId);
  return `${profile.label} ${profile.countryEn} ${profile.region} ${profile.geo} ${profile.countryId} ${(country?.search_terms || []).join(" ")}`.toLowerCase();
}

function profilesForRegion(region = selectedRegion) {
  return profiles.filter((profile) => region === "全球" || profile.region === region);
}

function profileRecords(profileKey = selectedProfileKey) {
  return profileByKey.get(profileKey)?.records || [];
}

function displayDetails(item) {
  return [
    kindLabel(item.kind),
    applicabilityText(item),
  ].filter(Boolean).join(" · ");
}

function recordScopeLabels(item) {
  return [
    applicabilityKey(item) ? applicabilityText(item) : "",
    item.approx ? T.pending : "",
  ].filter(Boolean);
}

function updateStaticCounts() {
  document.querySelectorAll("[data-country-count]").forEach((element) => {
    element.textContent = DB.metadata.country_count;
  });
  document.querySelectorAll("[data-record-count]").forEach((element) => {
    element.textContent = DB.metadata.record_count;
  });
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = YEAR;
  });
  const refreshStatus = window.HOLIDAY_REFRESH_STATUS || {};
  const refreshed = String(refreshStatus.refreshed_at || DB.metadata.refreshed_at || DB.metadata.generated_at || DB.metadata.updated_date || "");
  const match = refreshed.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  const dateOnly = refreshed.slice(0, 10).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const label = match
    ? (LANG === "en" ? `Data refreshed: ${match[1]}-${match[2]}-${match[3]} ${match[4]}:${match[5]}` : `数据刷新：${match[1]}年${match[2]}月${match[3]}日 ${match[4]}:${match[5]}`)
    : dateOnly
      ? (LANG === "en" ? `Data refreshed: ${dateOnly[1]}-${dateOnly[2]}-${dateOnly[3]}` : `数据刷新：${dateOnly[1]}年${dateOnly[2]}月${dateOnly[3]}日`)
      : (LANG === "en" ? "Data refreshed: —" : "数据刷新：—");
  document.querySelectorAll("[data-updated-at]").forEach((element) => {
    element.textContent = label;
  });
}

function renderSuggestions(query) {
  const suggestions = $("#suggestions");
  if (!suggestions) return;
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    suggestions.classList.remove("open");
    return;
  }
  const matches = profilesForRegion(selectedRegion).filter((profile) => profileSearchText(profile).includes(normalized)).slice(0, 8);
  suggestions.innerHTML = matches.length
    ? matches.map((profile) => `<button class="suggestion" type="button" data-profile="${esc(profile.key)}"><span><strong>${esc(profile.label)}</strong><small> · ${esc(profile.countryEn)}</small></span><small>${esc(regionPlain(profile.region))}</small></button>`).join("")
    : `<div class="empty">${T.noCountryMatch}</div>`;
  suggestions.classList.add("open");
  suggestions.querySelectorAll(".suggestion").forEach((button) => {
    button.addEventListener("click", () => selectProfile(button.dataset.profile, { scroll: true }));
  });
}

function renderProfileCalendar(profile) {
  const records = profile.records;
  const map = holidayMap(records);
  $("#calendarCountry").textContent = `${profile.label} · ${YEAR}`;
  $("#calendarProfileHint").textContent = T.hintRegional;
  $("#calendarGrid").innerHTML = MONTHS.map((monthName, month) => {
    const firstDay = new Date(YEAR, month, 1);
    const daysInMonth = new Date(YEAR, month + 1, 0).getDate();
    const offset = (firstDay.getDay() + 6) % 7;
    const blanks = Array.from({ length: offset }, () => '<span class="blank-day"></span>').join("");
    const days = Array.from({ length: daysInMonth }, (_, index) => {
      const date = isoDate(YEAR, month, index + 1);
      const items = map.get(date) || [];
       const classes = ["day", items.length ? "is-holiday" : "", items.some((item) => item.approx || item.optional) ? "is-approx" : "", selectedCountryDate === date ? "is-selected" : ""].filter(Boolean).join(" ");
       const title = items.length ? `${date} · ${items.map((item) => `${item.name}${recordScopeLabels(item).length ? (LANG === "en" ? ` (${recordScopeLabels(item).join("; ")})` : `（${recordScopeLabels(item).join("；")}）`) : ""}`).join(" / ")}` : `${date} · ${LANG === "en" ? `${monthName} ${index + 1}` : `${monthName}${index + 1}日`}`;
       return `<button class="${classes}" data-date="${date}" title="${esc(title)}" aria-label="${esc(title)}">${index + 1}${items.length ? '<i class="dot"></i>' : ""}</button>`;
    }).join("");
    return `<article class="month"><div class="month-head"><strong>${monthName}</strong><span>${YEAR}</span></div><div class="weekdays">${WEEKDAYS.map((day) => `<span class="weekday">${day}</span>`).join("")}</div><div class="month-days">${blanks}${days}</div></article>`;
  }).join("");
  $("#calendarGrid").querySelectorAll(".day").forEach((button) => {
    button.addEventListener("click", () => {
      selectedCountryDate = button.dataset.date;
      const items = map.get(selectedCountryDate) || [];
       const details = items.map((item) => `${item.name}${recordScopeLabels(item).length ? (LANG === "en" ? ` (${recordScopeLabels(item).join("; ")})` : `（${recordScopeLabels(item).join("；")}）`) : ""}`).join("；");
       $("#calendarDetail").innerHTML = items.length
         ? `<strong>${dateLabel(selectedCountryDate)} · ${weekdayLabel(selectedCountryDate)}</strong>　${esc(details)}`
        : `${dateLabel(selectedCountryDate)} · ${weekdayLabel(selectedCountryDate)}　${T.noRecordsDay}`;
       renderProfileCalendar(profile);
    });
  });
}

function selectCountry(id, { scroll = false, syncRegion = true } = {}) {
  if (!countryById.has(id)) return;
  const country = countryById.get(id);
  if (syncRegion && selectedRegion !== country.region) {
    selectedRegion = country.region;
    renderRegionFilter();
  }
  const fallback = profileByKey.get(`${id}::全国`) || profiles.find((profile) => profile.countryId === id);
  if (fallback) selectProfile(fallback.key, { scroll });
}

function selectProfile(profileKey, { scroll = false } = {}) {
  const profile = profileByKey.get(profileKey);
  if (!profile) return;
  selectedProfileKey = profile.key;
  selectedId = profile.countryId;
  selectedCountryDate = null;
  $("#calendarCountrySearch").value = profile.label;
  $("#calendarSuggestions").classList.remove("open");
  renderProfileCalendar(profile);
  detailFilters.profile = profile.key;
  renderDetailFilters();
  renderDetailTable();
  document.querySelectorAll(".map-dot").forEach((dot) => dot.classList.toggle("active", dot.dataset.country === profile.countryId));
  if (typeof drawGlobe === "function") drawGlobe();
  if (scroll) $("#calendar").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderMapDots() {
  $("#mapDots").innerHTML = countries.filter((country) => globeLocations[country.id]).map((country) => `<button class="map-dot" data-country="${country.id}" aria-label="${esc(countryName(country))}"></button>`).join("");
  $("#mapDots").querySelectorAll(".map-dot").forEach((dot) => {
    dot.addEventListener("click", () => selectCountry(dot.dataset.country, { scroll: true }));
  });
}

function regionCountryList(region) {
  return countries.filter((country) => region === "全球" || country.region === region);
}

function renderCalendarSuggestions(query = "", open = true) {
  const normalized = query.trim().toLowerCase();
  const available = profilesForRegion(selectedRegion);
  const matches = normalized ? available.filter((profile) => profileSearchText(profile).includes(normalized)) : available;
  $("#calendarSuggestions").innerHTML = matches.length
    ? matches.map((profile) => `<button class="suggestion" type="button" data-profile="${esc(profile.key)}"><span><strong>${esc(profile.label)}</strong><small> · ${esc(profile.countryEn)}</small></span>${profile.geo ? `<small>${esc(`${T.regionOption} · ${geoName(profile.geo)}`)}</small>` : ""}</button>`).join("")
    : `<div class="empty">${T.noCountryMatch}</div>`;
  $("#calendarSuggestions").classList.toggle("open", open);
  $("#calendarSuggestions").querySelectorAll("[data-profile]").forEach((button) => {
    button.addEventListener("click", () => selectProfile(button.dataset.profile, { scroll: false }));
  });
}

function preparePage() {
  const main = $("#top");
  const rules = $("#rules");
  const explore = $("#explore");
  const calendar = $("#calendar");
  if (main && rules && explore && rules.parentElement === main) {
    main.insertBefore(rules, explore);
  }
  const globe = explore?.querySelector(".globe-wrap");
  const calendarShell = calendar?.querySelector(".calendar-shell");
  if (calendar && globe && calendarShell && !calendar.querySelector(".calendar-map-layout")) {
    const layout = document.createElement("div");
    layout.className = "calendar-map-layout";
    calendarShell.replaceWith(layout);
    layout.append(calendarShell, globe);
  }
  $("#calendarTitle").textContent = LANG === "en" ? "Country/Region Annual Calendar" : "国家年度日历";
  calendar?.querySelector(".calendar-toolbar p")?.remove();
  const legend = calendar?.querySelector(".calendar-legend");
  if (legend) legend.innerHTML = LANG === "en" ? '<span><i></i>Public Holiday</span><span><i class="approx"></i>Partial applicability / To be confirmed</span>' : '<span><i></i>需要放假</span><span><i class="approx"></i>部分员工适用 / 待确认</span>';
  $("#globalFirstHoliday")?.remove();
  const ruleCards = document.querySelectorAll("#rules .rule-card");
  if (ruleCards[0]) ruleCards[0].querySelector("p").innerHTML = ruleCards[0].querySelector("p").innerHTML.replace("IHR 及业务团队", "HR 及业务团队");
  if (ruleCards[2]) ruleCards[2].querySelector("p").innerHTML = LANG === "en" ? "<span>Initiator: Local HRBP / Local  HR Ops</span><span>Approvers: Regional General Manager → IBD HR Head → IBD Chief of Staff</span>" : "<span>发起人：国家HRBP/国家HROPS</span><span>审批人：区总 → 国际部HR Head → 国际部政委</span>";
}

function setupRegionFilter() {
  const select = $("#regionFilter");
  if (!select) return;
  const control = document.createElement("div");
  control.className = "region-filter-control";
  control.innerHTML = '<div class="region-filter-trigger"><input id="regionFilterSearch" type="search" autocomplete="off" placeholder="搜索地区" aria-label="搜索所属地区"><button id="regionFilterToggle" type="button" aria-label="展开地区选项">⌄</button></div><div class="region-filter-current">当前地区：<strong id="regionFilterValue"></strong></div><div class="region-filter-menu" id="regionFilterMenu" role="listbox"></div>';
  select.replaceWith(control);
}

function renderRegionOptions(query = "", open = true) {
  const menu = $("#regionFilterMenu");
  if (!menu) return;
  const regions = ["全球", ...DB.metadata.regions];
  const normalized = query.trim().toLowerCase();
  const matches = normalized ? regions.filter((region) => region.toLowerCase().includes(normalized)) : regions;
  menu.innerHTML = matches.length
    ? matches.map((region) => `<button type="button" class="region-option${region === selectedRegion ? " is-selected" : ""}" data-region="${esc(region)}" role="option" aria-selected="${region === selectedRegion}">${esc(regionLabel(region))}</button>`).join("")
    : `<div class="empty">${T.noRegionMatch}</div>`;
  menu.classList.toggle("open", open);
  menu.querySelectorAll("[data-region]").forEach((button) => {
    button.addEventListener("click", () => {
      applyRegion(button.dataset.region);
      menu.classList.remove("open");
    });
  });
}

function renderRegionFilter() {
  const displayRegion = regionLabel(selectedRegion);
  $("#regionFilterSearch").value = displayRegion;
  const selected = regionCountryList(selectedRegion);
  $("#regionSummary").textContent = LANG === "en"
    ? `Includes ${selected.length} countries/regions: ${selected.map((country) => countryName(country)).join(", ")}`
    : `包含 ${selected.length} 个国家/地区：${selected.map((country) => country.zh).join("、")}`;
  renderRegionOptions("", false);
  renderCalendarSuggestions("", false);
}

function globalDateMap(records = regionRecords()) {
  const map = new Map();
  records.filter((record) => record.off).forEach((record) => {
    if (!map.has(record.date)) map.set(record.date, []);
    map.get(record.date).push(record);
  });
  return map;
}

function intensityClass(count) {
  const limits = selectedRegion === "全球" ? [5, 10, 15, 20] : [3, 6, 9, 12];
  if (!count) return 0;
  if (count <= limits[0]) return 1;
  if (count <= limits[1]) return 2;
  if (count <= limits[2]) return 3;
  if (count <= limits[3]) return 4;
  return 5;
}

function renderGlobalCalendar() {
  const map = globalDateMap();
  const month = selectedGlobalMonth;
  const firstDay = new Date(YEAR, month, 1);
  const daysInMonth = new Date(YEAR, month + 1, 0).getDate();
  const offset = (firstDay.getDay() + 6) % 7;
  $("#globalMonthLabel").textContent = `${MONTHS[month]} ${YEAR}`;
  $("#globalCalendarDays").innerHTML = `${Array.from({ length: offset }, () => '<span class="global-day blank"></span>').join("")}${Array.from({ length: daysInMonth }, (_, index) => {
    const day = index + 1;
    const date = isoDate(YEAR, month, day);
    const items = map.get(date) || [];
    const uniqueCountries = [...new Map(items.map((item) => [item.country_id, item])).values()];
    const names = uniqueCountries.slice(0, 2).map((item) => recCountryName(item));
    const overflow = Math.max(0, uniqueCountries.length - 2);
    const partial = items.some((item) => item.optional);
    const weekend = [0, 6].includes(dateObj(date).getDay());
    const classes = ["global-day", `heat-${intensityClass(uniqueCountries.length)}`, weekend && !items.length ? "is-weekend" : "", selectedGlobalDate === date ? "is-selected" : ""].filter(Boolean).join(" ");
    return `<button class="${classes}" data-date="${date}" aria-label="${esc(LANG === "en" ? `${dateLabel(date)}, ${uniqueCountries.length} countries/regions on holiday` : `${dateLabel(date)}，${uniqueCountries.length} 个国家/地区休假`)}"><span class="global-day-number">${day}</span>${uniqueCountries.length ? `<span class="global-day-count">${uniqueCountries.length}</span>` : ""}${partial ? `<i class="partial-dot" aria-label="${esc(T.partialLabel)}"></i>` : ""}<span class="global-day-names">${names.map(esc).join("<br>")}${overflow ? `<br>+${overflow}` : ""}</span></button>`;
  }).join("")}`;
  $("#globalCalendarDays").querySelectorAll("button[data-date]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedGlobalDate = button.dataset.date;
      renderGlobalCalendar();
      renderGlobalDayDetails();
    });
  });
}

function renderGlobalDayDetails() {
  const items = (globalDateMap().get(selectedGlobalDate) || []).slice().sort((a, b) => ((a.country_id === "cn-mainland" ? 0 : 1) - (b.country_id === "cn-mainland" ? 0 : 1)) || recCountryName(a).localeCompare(recCountryName(b), LANG === "en" ? "en" : "zh-CN"));
  const countryCount = new Set(items.map((item) => item.country_id)).size;
  $("#globalDetailDate").textContent = fullDateLabel(selectedGlobalDate);
  $("#globalDetailStats").textContent = LANG === "en"
    ? `${weekdayLabel(selectedGlobalDate)} · ${countryCount} countries/regions on holiday · ${items.length} holiday records`
    : `${weekdayLabel(selectedGlobalDate)} · ${countryCount} 个国家/地区休假 · ${items.length} 条假期记录`;
  $("#globalDayList").innerHTML = items.length ? items.map((item) => `<article class="global-detail-row"><div class="global-detail-country"><strong>${esc(recCountryName(item))}</strong><span>${esc(regionPlain(item.region))}</span></div><div><h4>${esc(item.name)}</h4><p>${esc(displayDetails(item))}</p></div><div class="global-detail-tags"><span>${esc(applicabilityText(item))}</span></div></article>`).join("") : `<div class="global-empty">${LANG === "en" ? `No public holidays on this date in ${selectedRegion === "全球" ? "Global" : regionPlain(selectedRegion)}` : `${selectedRegion === "全球" ? "全球" : selectedRegion}范围内当日无公共假期`}</div>`;
}

function renderDetailFilters() {
  const scopeSelect = $("#detailScopeFilter");
  const scopeKeys = [...new Set(allRecords.map((item) => applicabilityKey(item)))].filter(Boolean)
    .sort((a, b) => applicabilityDisplay(a).localeCompare(applicabilityDisplay(b), LANG === "en" ? "en" : "zh-CN"));
  scopeSelect.innerHTML = [
    `<option value="">${LANG === "en" ? "All applicability" : "全部适用范围"}</option>`,
    `<option value="__all__">${applicabilityDisplay("")}</option>`,
    ...scopeKeys.map((key) => `<option value="${esc(key)}">${esc(applicabilityDisplay(key))}</option>`),
  ].join("");
  scopeSelect.value = detailFilters.scope;
  const availableProfiles = profilesForRegion(selectedRegion);
  $("#detailCountryFilter").innerHTML = `<option value="">${T.allCountries}</option>${availableProfiles.map((profile) => `<option value="${esc(profile.key)}">${esc(profile.label)}</option>`).join("")}`;
  if (!availableProfiles.some((profile) => profile.key === detailFilters.profile)) detailFilters.profile = "";
  $("#detailCountryFilter").value = detailFilters.profile;
}

function filteredDetailRecords() {
  const query = detailFilters.query.trim().toLowerCase();
  const records = detailFilters.profile ? profileRecords(detailFilters.profile) : regionRecords();
  return records.filter((record) => {
    if (detailFilters.profile && record.profileKey !== detailFilters.profile) return false;
    if (detailFilters.month && dateObj(record.date).getMonth() + 1 !== Number(detailFilters.month)) return false;
    const scopeKey = applicabilityKey(record);
    if (detailFilters.scope === "__all__") {
      if (scopeKey) return false;
    } else if (detailFilters.scope && scopeKey !== detailFilters.scope) {
      return false;
    }
    if (query && !`${record.name} ${record.country_zh} ${record.country_en} ${record.profileLabel} ${record.scope_detail || ""}`.toLowerCase().includes(query)) return false;
    return true;
  }).sort((a, b) => a.date.localeCompare(b.date) || ((a.country_id === "cn-mainland" ? 0 : 1) - (b.country_id === "cn-mainland" ? 0 : 1)) || recCountryName(a).localeCompare(recCountryName(b), LANG === "en" ? "en" : "zh-CN"));
}

function renderDetailTable() {
  const records = filteredDetailRecords();
  const shown = records.slice(0, 200);
  $("#detailCount").textContent = LANG === "en" ? `${records.length} records` : `共 ${records.length} 条`;
  $("#detailTableBody").innerHTML = shown.map((item) => {
    return `<tr><td>${esc(item.profileLabel)}</td><td>${esc(regionPlain(item.region))}</td><td>${esc(item.name)}</td><td>${esc(item.date)}</td><td>${esc(applicabilityText(item))}</td></tr>`;
  }).join("");
  $("#detailOverflow").textContent = records.length > 200 ? (LANG === "en" ? `${records.length - 200} more records not shown — narrow the filters` : `还有 ${records.length - 200} 条，请缩小筛选范围`) : "";
}

function applyRegion(region) {
  selectedRegion = region;
  detailFilters.profile = "";
  selectedGlobalDate = firstHolidayDate(region) || `${YEAR}-01-01`;
  selectedGlobalMonth = dateObj(selectedGlobalDate).getMonth();
  renderRegionFilter();
  renderGlobalCalendar();
  renderGlobalDayDetails();
  renderDetailFilters();
  renderDetailTable();
  const availableProfiles = profilesForRegion(selectedRegion);
  const nextProfile = availableProfiles.find((profile) => profile.countryId === selectedId) || availableProfiles[0];
  if (nextProfile) selectProfile(nextProfile.key);
}

function bindControls() {
  $("#calendarCountrySearch").addEventListener("input", (event) => renderCalendarSuggestions(event.target.value));
  $("#calendarCountrySearch").addEventListener("focus", () => renderCalendarSuggestions("", true));
  $("#calendarCountrySearch").addEventListener("click", () => renderCalendarSuggestions("", true));
  $("#calendarSearchForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const query = $("#calendarCountrySearch").value.trim().toLowerCase();
    const match = profilesForRegion(selectedRegion).find((profile) => profileSearchText(profile).includes(query));
    if (match) selectProfile(match.key, { scroll: false });
    else renderCalendarSuggestions(query);
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".search-box, .region-filter-control")) {
      $("#suggestions")?.classList.remove("open");
      $("#calendarSuggestions")?.classList.remove("open");
      $("#regionFilterMenu")?.classList.remove("open");
    }
  });
  $("#regionFilterSearch").addEventListener("focus", () => renderRegionOptions("", true));
  $("#regionFilterSearch").addEventListener("click", () => renderRegionOptions("", true));
  $("#regionFilterSearch").addEventListener("input", (event) => renderRegionOptions(event.target.value, true));
  $("#regionFilterSearch").addEventListener("keydown", (event) => {
    if (event.key === "Escape") $("#regionFilterMenu").classList.remove("open");
  });
  const regionToggle = $("#regionFilterToggle");
  if (regionToggle) regionToggle.addEventListener("click", () => {
    const menu = $("#regionFilterMenu");
    renderRegionOptions($("#regionFilterSearch").value, !menu.classList.contains("open"));
  });
  $("#globalPrevMonth").addEventListener("click", () => {
    selectedGlobalMonth = (selectedGlobalMonth + 11) % 12;
    renderGlobalCalendar();
  });
  $("#globalNextMonth").addEventListener("click", () => {
    selectedGlobalMonth = (selectedGlobalMonth + 1) % 12;
    renderGlobalCalendar();
  });
  $("#detailCountryFilter").addEventListener("change", (event) => { detailFilters.profile = event.target.value; renderDetailTable(); if (event.target.value) selectProfile(event.target.value); });
  $("#detailMonthFilter").addEventListener("change", (event) => { detailFilters.month = event.target.value; renderDetailTable(); });
  $("#detailScopeFilter").addEventListener("change", (event) => { detailFilters.scope = event.target.value; renderDetailTable(); });
  $("#detailSearch").addEventListener("input", (event) => { detailFilters.query = event.target.value; renderDetailTable(); });
}

preparePage();
setupRegionFilter();
updateStaticCounts();
renderMapDots();
initGlobe();
selectCountry(selectedId, { syncRegion: false });
renderRegionFilter();
renderGlobalCalendar();
renderGlobalDayDetails();
renderDetailFilters();
renderDetailTable();
bindControls();
