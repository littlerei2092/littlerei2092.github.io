(function () {
  'use strict';

  var STORAGE_KEY = 'keg_guide_lang';
  var DATA = window.EXHIBITION_GUIDE_DATA || { site: {}, exhibitions: [] };

  function parsePeriodDate(value) {
    if (!value) return '';
    var m = String(value).match(/(\d{4})\.(\d{2})\.(\d{2})/);
    return m ? m[1] + '-' + m[2] + '-' + m[3] : '';
  }

  function periodBounds(item) {
    var start = item.startDate || '';
    var end = item.endDate || '';
    if (!start || !end) {
      var matches = String(item.periodKo || item.periodEn || '').match(/\d{4}\.\d{2}\.\d{2}/g) || [];
      if (matches.length >= 2) {
        if (!start) start = parsePeriodDate(matches[0]);
        if (!end) end = parsePeriodDate(matches[matches.length - 1]);
      }
    }
    return { start: start || '0000-01-01', end: end || '9999-12-31' };
  }

  function compareByPeriod(a, b) {
    var pa = periodBounds(a);
    var pb = periodBounds(b);
    if (pa.end !== pb.end) return pa.end < pb.end ? -1 : 1;
    if (pa.start !== pb.start) return pa.start < pb.start ? -1 : 1;
    var sa = String(a.slug || '');
    var sb = String(b.slug || '');
    return sa < sb ? -1 : (sa > sb ? 1 : 0);
  }

  // Exhibition list is always shown in period order: closing date soonest first, ties by opening date.
  var sortedExhibitions = DATA.exhibitions.slice().sort(compareByPeriod);
  var totalCount = sortedExhibitions.length;
  var gwangjuCount = sortedExhibitions.filter(function (e) { return e.regionKey === 'gwangju'; }).length;
  var seoulCount = sortedExhibitions.filter(function (e) { return e.regionKey === 'seoul'; }).length;

  var UI = {
    en: {
      siteName: 'Korea Exhibition Guide',
      brandTag: 'Edition 03 · Gwangju & Seoul',
      homeCrumb: 'All Exhibitions',
      regionGwangju: 'Gwangju',
      regionSeoul: 'Seoul',
      heroEyebrow: 'Korea Exhibition Guide · Edition 03 (Gwangju & Seoul)',
      heroTitle: 'Korea Exhibition Guide',
      heroSub: 'Fact-checked exhibitions in Gwangju and Seoul — listed by closing date, soonest first — with practical ticketing, card, and phone-verification checks for international visitors.',
      verifiedLabel: (DATA.site && DATA.site.verifiedLabelEn) || 'Fact-checked 16 Dec 2026',
      priorityLegend: 'Sorted by closing date (soonest first)',
      heroCountTag: 'Gwangju & Seoul · ' + totalCount + ' Exhibitions (Gwangju ' + gwangjuCount + ' · Seoul ' + seoulCount + ')',
      regionFilterLabel: 'Region',
      regionAll: 'All',
      filterLabel: 'Venue',
      filterAll: 'All',
      filterAcc: 'ACC (Asian Culture Center)',
      filterGmaMain: 'GMA Main Building',
      filterGmaHjw: 'Ha Jung-woong Museum',
      filterSacHangaram: 'Seoul Arts Center · Hangaram Art Museum',
      filterSacDesign: 'Seoul Arts Center · Hangaram Design Museum',
      filterGmpk: 'National Palace Museum of Korea',
      filterMmcaDeok: 'MMCA Deoksugung',
      filterSemaSeosomun: 'Seoul Museum of Art · Seosomun',
      showingCount: function (n) {
        return 'Showing ' + n + (n === 1 ? ' exhibition' : ' exhibitions');
      },
      statusUpcoming: 'Opening Soon',
      statusNew: 'On View · New',
      statusOnView: 'On View',
      officialEnLabel: 'Official EN Title',
      officialEnUrlLabel: 'Official EN Page',
      officialEnEmpty: 'Empty (Not confirmed — lang=eng page has no content)',
      officialEnEmptyShort: 'Empty (Not confirmed)',
      unconfirmed: 'Not confirmed',
      labelPeriod: 'Dates',
      labelVenue: 'Venue',
      labelAddress: 'Address',
      labelHours: 'Hours',
      labelClosed: 'Closed',
      labelFee: 'Admission',
      labelForeignCard: 'Foreign Card / On-site',
      labelPhoneAuth: 'KR Phone Auth',
      labelTransit: 'Nearest Transit',
      labelContact: 'Inquiry',
      labelArtists: 'Artists & Works',
      labelOrganizer: 'Organizer',
      labelOfficialUrl: 'Official Page (KR)',
      labelPoster: 'Poster / Image Source',
      posterSourcePrefix: 'Source: ',
      posterPendingTag: 'Official Poster Image · Pending',
      posterPendingNote: 'Only institution-distributed exhibition posters/promotional images are published (museum collection artwork images are never reused). Source credit will be captioned once an official poster image is added.',
      cardBadgeCardPrefix: 'Payment: ',
      cardBadgeAuthPrefix: 'KR Phone Auth: ',
      btnDetail: 'View Details',
      btnOfficial: 'Official Page ↗',
      btnOfficialEn: 'Official EN Page ↗',
      btnOfficialPending: 'Official: Not confirmed',
      btnMap: 'Google Map ↗',
      relatedCardLabel: 'Related Exhibitions',
      sameBuildingCardLabel: 'Also in the Same Building',
      detailPracticalHeading: 'Foreign Visitor Practical Check',
      detailOverviewHeading: 'Exhibition Overview',
      detailInfoHeading: 'Essential Information',
      detailTipHeading: 'Visitor Note',
      sameBuildingEyebrow: 'Same Building · One-Visit Route',
      sameBuildingTitle: 'Also in the Same Building',
      sameBuildingNoteHangaram: 'From 28 January 2027, all three reopening exhibitions across 1F, 2F, and 3F of Hangaram Art Museum can be visited together in a single day.',
      sameBuildingNoteSema: 'Both exhibitions run inside Seosomun Main Branch (1F and 2F–3F) with free, walk-in admission — easy to pair in one visit.',
      sameBuildingNoteDefault: 'These exhibitions are held inside the same museum complex and can easily be combined in one visit.',
      detailRelatedEyebrow: 'Continue Exploring',
      detailRelatedTitle: 'Related Exhibitions',
      detailRelatedCta: 'Open detail guide →',
      partnerEyebrow: 'Seoul Data Integration Ready',
      partnerTitle: 'Connected with Seoul Pop Guide public JSON feeds',
      partnerNote: 'Authorized to reference seoulpopguide.com (events.json / events_ko.json) for consistent formatting and Seoul exhibition linking. Official dates, fees, and links are always verified against primary museum sources.',
      footerTitle: 'Korea Exhibition Guide — Edition 03 (Gwangju & Seoul)',
      footerNote: 'Only fact-checked details are published. Any item not yet verified on an official page is explicitly marked “Not confirmed” rather than guessed.',
      backToTop: 'Back to top ↑',
      backToList: '← Back to all exhibitions'
    },
    ko: {
      siteName: '한국 전시 가이드',
      brandTag: 'Edition 03 · 광주·서울',
      homeCrumb: '전체 전시',
      regionGwangju: '광주',
      regionSeoul: '서울',
      heroEyebrow: '한국 전시 가이드 · Edition 03 (광주·서울)',
      heroTitle: '한국 전시 가이드',
      heroSub: '광주와 서울의 주요 전시를 마감이 빠른 순으로 정리한 팩트체크 가이드입니다. 외국인 방문객을 위한 해외카드 결제·한국 휴대폰 본인인증·교통편 실전 체크를 함께 제공합니다.',
      verifiedLabel: (DATA.site && DATA.site.verifiedLabelKo) || '2026.12.16 팩트체크 기준',
      priorityLegend: '마감 빠른 순 정렬 (종료일 기준)',
      heroCountTag: '광주·서울 · 총 ' + totalCount + '건 (광주 ' + gwangjuCount + ' · 서울 ' + seoulCount + ')',
      regionFilterLabel: '지역',
      regionAll: '전체',
      filterLabel: '관람 기관',
      filterAll: '전체',
      filterAcc: '국립아시아문화전당 (ACC)',
      filterGmaMain: '광주시립미술관 본관',
      filterGmaHjw: '하정웅미술관',
      filterSacHangaram: '예술의전당 한가람미술관',
      filterSacDesign: '예술의전당 한가람디자인미술관',
      filterGmpk: '국립고궁박물관',
      filterMmcaDeok: '국립현대미술관 덕수궁',
      filterSemaSeosomun: '서울시립미술관 서소문본관',
      showingCount: function (n) {
        return '표시 중인 전시 ' + n + '건';
      },
      statusUpcoming: '개막 예정',
      statusNew: '전시 중 · 신규',
      statusOnView: '전시 중',
      officialEnLabel: '공식 영문명',
      officialEnUrlLabel: '공식 영문 링크',
      officialEnEmpty: '내용 없음 (Not confirmed — lang=eng 페이지 비어 있음)',
      officialEnEmptyShort: '내용 없음 (Not confirmed)',
      unconfirmed: '확인 안 됨',
      labelPeriod: '전시기간',
      labelVenue: '전시장소',
      labelAddress: '주소',
      labelHours: '관람시간',
      labelClosed: '휴관일',
      labelFee: '요금',
      labelForeignCard: '해외카드·현장결제',
      labelPhoneAuth: '한국 휴대폰 인증',
      labelTransit: '가까운 역·버스',
      labelContact: '문의',
      labelArtists: '출품작가·구성',
      labelOrganizer: '주최',
      labelOfficialUrl: '공식 링크 (한국어)',
      labelPoster: '포스터·이미지 출처',
      posterSourcePrefix: '출처: ',
      posterPendingTag: '공식 포스터 이미지 · 확인 대기',
      posterPendingNote: '기관이 배포한 전시 포스터·홍보 이미지만 사용하며 소장품 이미지는 복제·사용하지 않습니다. 공식 포스터가 확보되면 출처 캡션과 함께 반영합니다.',
      cardBadgeCardPrefix: '결제: ',
      cardBadgeAuthPrefix: '휴대폰 인증: ',
      btnDetail: '상세 보기',
      btnOfficial: '공식 안내 ↗',
      btnOfficialEn: '공식 영문 안내 ↗',
      btnOfficialPending: '공식 링크: 확인 안 됨',
      btnMap: '지도 ↗',
      relatedCardLabel: '연관 전시',
      sameBuildingCardLabel: '같은 건물 전시',
      detailPracticalHeading: '외국인 방문객 실전 체크',
      detailOverviewHeading: '전시 소개',
      detailInfoHeading: '기본 관람 정보',
      detailTipHeading: '방문 메모',
      sameBuildingEyebrow: '같은 건물 · 한 번에 둘러보기',
      sameBuildingTitle: '같은 건물에서 함께 볼 수 있는 전시',
      sameBuildingNoteHangaram: '2027년 1월 28일부터는 한가람미술관 1·2·3층 재개관 전시 3편을 하루 동선으로 한꺼번에 관람할 수 있습니다.',
      sameBuildingNoteSema: '서소문본관 한 건물(1층 · 2·3층) 안에서 두 전시를 무료·예약 없이 이어서 볼 수 있습니다.',
      sameBuildingNoteDefault: '같은 미술관·문화전당 안에서 함께 둘러볼 수 있는 전시입니다.',
      detailRelatedEyebrow: '함께 보기',
      detailRelatedTitle: '연관 전시',
      detailRelatedCta: '상세 페이지 보기 →',
      partnerEyebrow: '서울 전시 연계 준비 완료',
      partnerTitle: '서울팝가이드(seoulpopguide.com) 공개 JSON 피드 연계',
      partnerNote: '서울팝가이드 공개 피드(events_ko.json / events.json)를 참고해 표기 형식을 맞추고 서울 연관 전시를 함께 연결할 수 있도록 구성했습니다. 기간·장소·요금·공식 링크는 공식 페이지 확인을 원칙으로 합니다.',
      footerTitle: '한국 전시 가이드 — Edition 03 (광주·서울)',
      footerNote: '팩트체크가 완료된 정보만 수록하며, 공식 페이지에서 확인되지 않은 항목은 추측하지 않고 “확인 안 됨”으로 표기합니다.',
      backToTop: '맨 위로 ↑',
      backToList: '← 전체 전시 목록으로'
    }
  };

  function getSavedLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'ko' || saved === 'en') {
        return saved;
      }
    } catch (e) {
      // Ignore storage restrictions
    }
    return (DATA.site && DATA.site.defaultLang) || 'en';
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Ignore storage restrictions
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatPlateRank(rank) {
    return 'No. ' + (rank < 10 ? '0' + rank : String(rank));
  }

  function mapUrl(query) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
  }

  function findBySlug(slug) {
    for (var i = 0; i < DATA.exhibitions.length; i++) {
      if (DATA.exhibitions[i].slug === slug) {
        return DATA.exhibitions[i];
      }
    }
    return null;
  }

  function valOrUnconfirmed(val, lang) {
    var t = UI[lang];
    if (val === null || val === undefined || val === '') {
      return '<span class="val-unconfirmed">' + escapeHtml(t.unconfirmed) + '</span>';
    }
    return escapeHtml(val);
  }

  function renderOfficialEnUrlValue(item, lang) {
    var t = UI[lang];
    if (item.officialUrlEn && item.officialUrlEnStatus === 'confirmed') {
      return '<a class="footer-link" href="' + escapeHtml(item.officialUrlEn) + '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(t.btnOfficialEn) + '</a>';
    }
    if (item.officialUrlEnStatus === 'empty') {
      return '<span class="val-unconfirmed">' + escapeHtml(t.officialEnEmpty) + '</span>';
    }
    return '<span class="val-unconfirmed">' + escapeHtml(t.unconfirmed) + '</span>';
  }

  function displayTitle(item, lang) {
    if (lang === 'ko') {
      return { text: item.titleKo, isEnConfirmed: false };
    }
    if (item.officialTitleEn) {
      return { text: item.officialTitleEn, isEnConfirmed: true };
    }
    return { text: item.titleKo, isEnConfirmed: false };
  }

  function regionLabel(regionKey, lang) {
    var t = UI[lang];
    return regionKey === 'seoul' ? t.regionSeoul : t.regionGwangju;
  }

  function statusTagHtml(item, lang) {
    var t = UI[lang];
    if (item.status === 'upcoming') {
      return '<span class="card-status-upcoming">' + escapeHtml(t.statusUpcoming) + '</span>';
    }
    if (item.status === 'new') {
      return '<span class="card-status-new">' + escapeHtml(t.statusNew) + '</span>';
    }
    return '<span class="card-status-onview">' + escapeHtml(t.statusOnView) + '</span>';
  }

  function cardPaymentClasses(status) {
    if (status === 'na_free') return { badge: 'badge-ok', cell: '', value: 'is-blue' };
    if (status === 'box_office_ok') return { badge: 'badge-box-office', cell: 'is-caution', value: 'is-caution' };
    return { badge: 'badge-unconfirmed', cell: 'is-unconfirmed', value: 'is-unconfirmed' };
  }

  function phoneAuthClasses(status) {
    if (status === 'not_required') return { badge: 'badge-ok', cell: '', value: 'is-blue' };
    if (status === 'korean_phone_required') return { badge: 'badge-phone-req', cell: 'is-warn', value: 'is-warn' };
    return { badge: 'badge-unconfirmed', cell: 'is-unconfirmed', value: 'is-unconfirmed' };
  }

  var state = {
    lang: getSavedLang(),
    region: 'all',
    institution: 'all'
  };

  var pageType = document.body.getAttribute('data-page') || 'home';
  var currentSlug = document.body.getAttribute('data-slug') || '';
  var rootPrefix = document.body.getAttribute('data-root') || './';

  function updateHeaderAndStatic() {
    var t = UI[state.lang];
    document.documentElement.lang = state.lang;

    if (pageType === 'home') {
      document.title = state.lang === 'en'
        ? 'Korea Exhibition Guide — Edition 03 · Gwangju & Seoul'
        : '한국 전시 가이드 — Edition 03 · 광주·서울';
    } else {
      var current = findBySlug(currentSlug);
      if (current) {
        var titleObj = displayTitle(current, state.lang);
        document.title = titleObj.text + ' — ' + t.siteName;
      }
    }

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (typeof t[key] === 'string') {
        nodes[i].textContent = t[key];
      }
    }

    var langBtns = document.querySelectorAll('.lang-btn');
    for (var j = 0; j < langBtns.length; j++) {
      var active = langBtns[j].getAttribute('data-lang') === state.lang;
      langBtns[j].setAttribute('aria-pressed', String(active));
    }
  }

  function syncFilterControls() {
    var regionBtns = document.querySelectorAll('.region-btn');
    for (var r = 0; r < regionBtns.length; r++) {
      var isRegActive = regionBtns[r].getAttribute('data-region-filter') === state.region;
      regionBtns[r].setAttribute('aria-pressed', String(isRegActive));
    }

    var instBtns = document.querySelectorAll('.inst-btn');
    for (var i = 0; i < instBtns.length; i++) {
      var btn = instBtns[i];
      var instKey = btn.getAttribute('data-filter');
      var btnRegion = btn.getAttribute('data-region');
      var visible = state.region === 'all' || instKey === 'all' || btnRegion === state.region;
      btn.classList.toggle('is-hidden', !visible);
      btn.setAttribute('aria-pressed', String(instKey === state.institution));
    }

    var allVenueCount = document.getElementById('countVenueAll');
    if (allVenueCount) {
      if (state.region === 'gwangju') allVenueCount.textContent = String(gwangjuCount);
      else if (state.region === 'seoul') allVenueCount.textContent = String(seoulCount);
      else allVenueCount.textContent = String(totalCount);
    }
  }

  function renderHome() {
    var t = UI[state.lang];
    var grid = document.getElementById('exhibitionGrid');
    var statusEl = document.getElementById('filterStatus');
    if (!grid) return;

    syncFilterControls();

    var list = sortedExhibitions.filter(function (item) {
      var matchRegion = state.region === 'all' || item.regionKey === state.region;
      var matchInst = state.institution === 'all' || item.institutionKey === state.institution;
      return matchRegion && matchInst;
    });

    if (statusEl) {
      statusEl.textContent = t.showingCount(list.length);
    }

    grid.innerHTML = list.map(function (item) {
      var lang = state.lang;
      var titleInfo = displayTitle(item, lang);
      var detailHref = rootPrefix + 'exhibitions/' + item.slug + '/index.html';
      var kicker = lang === 'ko' ? item.categoryKo : item.categoryEn;
      var subtitle = lang === 'ko' ? item.displaySubtitleKo : item.displaySubtitleEn;
      var period = lang === 'ko' ? item.periodKo : item.periodEn;
      var venue = lang === 'ko' ? item.venueKo : item.venueEn;
      var hours = lang === 'ko' ? item.hoursKo : item.hoursEn;
      var closed = lang === 'ko' ? item.closedKo : item.closedEn;
      var fee = lang === 'ko' ? item.feeKo : item.feeEn;
      var feeBadge = lang === 'ko' ? item.feeBadgeKo : item.feeBadgeEn;
      var foreignCard = lang === 'ko' ? item.foreignCardKo : item.foreignCardEn;
      var phoneAuth = lang === 'ko' ? item.phoneAuthKo : item.phoneAuthEn;
      var summary = lang === 'ko' ? item.summaryKo : item.summaryEn;

      var payStyle = cardPaymentClasses(item.foreignCardStatus);
      var authStyle = phoneAuthClasses(item.phoneAuthStatus);

      var officialEnPill = (!item.officialTitleEn && lang === 'en')
        ? ' <span class="unconfirmed-inline">' + escapeHtml(t.officialEnLabel + ': ' + t.unconfirmed) + '</span>'
        : '';

      var officialBtnHtml = item.officialUrl
        ? '<a class="btn btn-official" href="' + escapeHtml(lang === 'en' && item.officialUrlEn && item.officialUrlEnStatus === 'confirmed' ? item.officialUrlEn : item.officialUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.btnOfficial) + '</a>'
        : '<span class="btn btn-official is-disabled" aria-disabled="true">' + escapeHtml(t.btnOfficialPending) + '</span>';

      var relItems = (item.relatedSlugs || []).map(findBySlug).filter(Boolean);
      var hasSameBuilding = relItems.some(function (rel) { return rel.institutionKey === item.institutionKey; });
      var relatedLabel = hasSameBuilding ? t.sameBuildingCardLabel : t.relatedCardLabel;

      var relatedHtml = relItems.slice(0, 2).map(function (rel) {
        var rTitle = displayTitle(rel, lang).text;
        return '<a class="related-chip" href="' + rootPrefix + 'exhibitions/' + escapeHtml(rel.slug) + '/index.html">' +
          '<span>' + escapeHtml(rTitle) + '</span><span aria-hidden="true">→</span></a>';
      }).join('');

      var hoursClosedDisplay = (hours || closed)
        ? escapeHtml([hours, closed].filter(Boolean).join(' · '))
        : '<span class="val-unconfirmed">' + escapeHtml(t.unconfirmed) + '</span>';

      var officialEnDisplay = item.officialTitleEn
        ? escapeHtml(item.officialTitleEn)
        : (item.officialUrlEnStatus === 'empty'
            ? '<span class="val-unconfirmed">' + escapeHtml(t.officialEnEmptyShort) + '</span>'
            : '<span class="val-unconfirmed">' + escapeHtml(t.unconfirmed) + '</span>');

      return (
        '<article class="ex-card" id="card-' + escapeHtml(item.slug) + '">' +
          '<div class="card-plate">' +
            '<div class="card-plate-top">' +
              '<span class="card-kicker">' + escapeHtml(kicker) + '</span>' +
              '<span class="card-rank">' + escapeHtml(formatPlateRank(sortedExhibitions.indexOf(item) + 1)) + '</span>' +
            '</div>' +
            '<div class="card-plate-badges">' +
              '<span class="region-pill ' + (item.regionKey === 'seoul' ? 'is-seoul' : 'is-gwangju') + '">' + escapeHtml(regionLabel(item.regionKey, lang)) + '</span>' +
              statusTagHtml(item, lang) +
            '</div>' +
          '</div>' +
          '<div class="card-body">' +
            '<a class="card-title-link" href="' + detailHref + '">' +
              '<h2 class="card-title ' + (titleInfo.isEnConfirmed ? 'is-en-confirmed' : 'is-en-unconfirmed') + '">' +
                escapeHtml(titleInfo.text) +
              '</h2>' +
            '</a>' +
            '<p class="card-subtitle">' + escapeHtml(subtitle) + officialEnPill + '</p>' +
            '<div class="check-badges">' +
              '<span class="badge ' + (item.isFree ? 'badge-free' : 'badge-paid') + '">' + escapeHtml(feeBadge) + '</span>' +
              '<span class="badge ' + payStyle.badge + '">' + escapeHtml(t.cardBadgeCardPrefix + foreignCard) + '</span>' +
              '<span class="badge ' + authStyle.badge + '">' + escapeHtml(t.cardBadgeAuthPrefix + phoneAuth) + '</span>' +
            '</div>' +
            '<dl class="meta-list">' +
              '<div class="meta-row"><dt>' + escapeHtml(t.labelPeriod) + '</dt><dd>' + escapeHtml(period) + '</dd></div>' +
              '<div class="meta-row"><dt>' + escapeHtml(t.labelVenue) + '</dt><dd>' + escapeHtml(venue) + '</dd></div>' +
              '<div class="meta-row"><dt>' + escapeHtml(t.labelHours) + '</dt><dd>' + hoursClosedDisplay + '</dd></div>' +
              '<div class="meta-row"><dt>' + escapeHtml(t.labelFee) + '</dt><dd>' + escapeHtml(fee) + '</dd></div>' +
              '<div class="meta-row"><dt>' + escapeHtml(t.officialEnLabel) + '</dt><dd>' + officialEnDisplay + '</dd></div>' +
            '</dl>' +
            '<p class="card-summary">' + escapeHtml(summary) + '</p>' +
            '<div class="card-actions">' +
              '<a class="btn btn-detail" href="' + detailHref + '">' + escapeHtml(t.btnDetail) + '</a>' +
              officialBtnHtml +
              '<a class="btn btn-outline" href="' + escapeHtml(mapUrl(item.mapQuery)) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.btnMap) + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="card-related">' +
            '<span class="card-related-label">' + escapeHtml(relatedLabel) + '</span>' +
            '<div class="card-related-links">' + relatedHtml + '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderRelatedCard(rel, lang, t) {
    var rTitleInfo = displayTitle(rel, lang);
    var rPeriod = lang === 'ko' ? rel.periodKo : rel.periodEn;
    var rVenue = lang === 'ko' ? rel.venueKo : rel.venueEn;
    var rFeeBadge = lang === 'ko' ? rel.feeBadgeKo : rel.feeBadgeEn;
    return (
      '<a class="related-card" href="' + rootPrefix + 'exhibitions/' + escapeHtml(rel.slug) + '/index.html">' +
        '<div style="display:flex;flex-wrap:wrap;gap:0.35rem;align-items:center;">' +
          statusTagHtml(rel, lang) +
          '<span class="badge ' + (rel.isFree ? 'badge-free' : 'badge-paid') + '">' + escapeHtml(rFeeBadge) + '</span>' +
        '</div>' +
        '<h3 class="related-card-title ' + (rTitleInfo.isEnConfirmed ? 'is-en-confirmed' : 'is-en-unconfirmed') + '">' +
          escapeHtml(rTitleInfo.text) +
        '</h3>' +
        '<div class="related-card-meta">' + escapeHtml(rPeriod) + '<br />' + escapeHtml(rVenue) + '</div>' +
        '<span class="related-card-cta">' + escapeHtml(t.detailRelatedCta) + '</span>' +
      '</a>'
    );
  }

  function renderDetail() {
    var root = document.getElementById('detailRoot');
    if (!root) return;
    var item = findBySlug(currentSlug);
    if (!item) return;

    var lang = state.lang;
    var t = UI[lang];
    var titleInfo = displayTitle(item, lang);
    var kicker = lang === 'ko' ? item.categoryKo : item.categoryEn;
    var subtitle = lang === 'ko' ? item.displaySubtitleKo : item.displaySubtitleEn;
    var period = lang === 'ko' ? item.periodKo : item.periodEn;
    var venue = lang === 'ko' ? item.venueKo : item.venueEn;
    var address = lang === 'ko' ? item.addressKo : item.addressEn;
    var hours = lang === 'ko' ? item.hoursKo : item.hoursEn;
    var closed = lang === 'ko' ? item.closedKo : item.closedEn;
    var fee = lang === 'ko' ? item.feeKo : item.feeEn;
    var feeBadge = lang === 'ko' ? item.feeBadgeKo : item.feeBadgeEn;
    var foreignCard = lang === 'ko' ? item.foreignCardKo : item.foreignCardEn;
    var phoneAuth = lang === 'ko' ? item.phoneAuthKo : item.phoneAuthEn;
    var transit = lang === 'ko' ? item.transitKo : item.transitEn;
    var artists = lang === 'ko' ? item.artistsKo : item.artistsEn;
    var organizer = lang === 'ko' ? item.organizerKo : item.organizerEn;
    var summary = lang === 'ko' ? item.summaryKo : item.summaryEn;
    var tip = lang === 'ko' ? item.tipKo : item.tipEn;
    var paymentNote = lang === 'ko' ? item.paymentGuideNoteKo : item.paymentGuideNoteEn;

    var payStyle = cardPaymentClasses(item.foreignCardStatus);
    var authStyle = phoneAuthClasses(item.phoneAuthStatus);

    var officialBtnHtml = item.officialUrl
      ? '<a class="btn btn-official" href="' + escapeHtml(item.officialUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.btnOfficial) + '</a>'
      : '<span class="btn btn-official is-disabled" aria-disabled="true">' + escapeHtml(t.btnOfficialPending) + '</span>';

    var officialEnBtnHtml = (item.officialUrlEn && item.officialUrlEnStatus === 'confirmed')
      ? '<a class="btn btn-outline" href="' + escapeHtml(item.officialUrlEn) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.btnOfficialEn) + '</a>'
      : '';

    var posterHtml = item.posterImageUrl
      ? '<figure class="poster-figure">' +
          '<img src="' + escapeHtml(item.posterImageUrl) + '" alt="' + escapeHtml(titleInfo.text) + '" loading="lazy" />' +
          '<figcaption class="poster-caption">' + escapeHtml(t.posterSourcePrefix + (item.posterSource || t.unconfirmed)) + '</figcaption>' +
        '</figure>'
      : '<div class="poster-placeholder">' +
          '<span class="poster-placeholder-tag">' + escapeHtml(t.posterPendingTag) + '</span>' +
          '<p class="poster-placeholder-note">' + escapeHtml(t.posterPendingNote) + '</p>' +
        '</div>';

    var paymentQuoteHtml = paymentNote
      ? '<div class="payment-guide-quote">' + escapeHtml(paymentNote) + '</div>'
      : '';

    var relatedItems = (item.relatedSlugs || []).map(findBySlug).filter(Boolean);
    var sameBuildingItems = relatedItems.filter(function (rel) { return rel.institutionKey === item.institutionKey; });
    var otherRelatedItems = relatedItems.filter(function (rel) { return rel.institutionKey !== item.institutionKey; });

    var sameBuildingNote = t.sameBuildingNoteDefault;
    if (item.institutionKey === 'sac-hangaram') sameBuildingNote = t.sameBuildingNoteHangaram;
    else if (item.institutionKey === 'sema-seosomun') sameBuildingNote = t.sameBuildingNoteSema;

    var sameBuildingHtml = sameBuildingItems.length > 0
      ? '<div class="same-building-block">' +
          '<span class="eyebrow-blue">' + escapeHtml(t.sameBuildingEyebrow) + '</span>' +
          '<h2 class="display-red display-red-section" style="margin-top:0.45rem;">' + escapeHtml(t.sameBuildingTitle) + '</h2>' +
          '<p class="same-building-note">' + escapeHtml(sameBuildingNote) + '</p>' +
          '<div class="related-grid">' + sameBuildingItems.map(function (r) { return renderRelatedCard(r, lang, t); }).join('') + '</div>' +
        '</div>'
      : '';

    var otherRelatedHtml = otherRelatedItems.length > 0
      ? '<div>' +
          '<span class="eyebrow-blue">' + escapeHtml(t.detailRelatedEyebrow) + '</span>' +
          '<h2 class="display-red display-red-section" style="margin-top:0.55rem;">' + escapeHtml(t.detailRelatedTitle) + '</h2>' +
          '<div class="related-grid">' + otherRelatedItems.map(function (r) { return renderRelatedCard(r, lang, t); }).join('') + '</div>' +
        '</div>'
      : '';

    var optionalRows = '';
    if (artists) {
      optionalRows += '<div class="meta-row"><dt>' + escapeHtml(t.labelArtists) + '</dt><dd>' + escapeHtml(artists) + '</dd></div>';
    }
    if (organizer) {
      optionalRows += '<div class="meta-row"><dt>' + escapeHtml(t.labelOrganizer) + '</dt><dd>' + escapeHtml(organizer) + '</dd></div>';
    }
    if (item.contact) {
      optionalRows += '<div class="meta-row"><dt>' + escapeHtml(t.labelContact) + '</dt><dd><a class="footer-link" href="tel:' + escapeHtml(item.contact) + '">' + escapeHtml(item.contact) + '</a></dd></div>';
    }

    root.innerHTML =
      '<div class="container">' +
        '<nav class="breadcrumb-bar" aria-label="Breadcrumb">' +
          '<a class="breadcrumb-link" href="' + rootPrefix + 'index.html">' + escapeHtml(t.homeCrumb) + '</a>' +
          '<span aria-hidden="true">/</span>' +
          '<span>' + escapeHtml(regionLabel(item.regionKey, lang)) + '</span>' +
          '<span aria-hidden="true">/</span>' +
          '<span>' + escapeHtml(lang === 'ko' ? item.institutionKo : item.institutionEn) + '</span>' +
        '</nav>' +

        '<section class="detail-hero">' +
          '<div class="hero-kicker-row">' +
            '<span class="eyebrow-blue">' + escapeHtml(kicker) + '</span>' +
            '<span class="verified-pill"><span class="verified-dot" aria-hidden="true"></span>' + escapeHtml(t.verifiedLabel) + '</span>' +
          '</div>' +
          '<h1 class="detail-title ' + (titleInfo.isEnConfirmed ? 'is-en-confirmed' : 'is-en-unconfirmed') + '">' +
            escapeHtml(titleInfo.text) +
          '</h1>' +
          '<p class="detail-subtitle">' +
            escapeHtml(subtitle) +
            (!item.officialTitleEn ? ' <span class="unconfirmed-inline">' + escapeHtml(t.officialEnLabel + ': ' + t.unconfirmed) + '</span>' : '') +
          '</p>' +
          '<div class="check-badges">' +
            '<span class="region-pill ' + (item.regionKey === 'seoul' ? 'is-seoul' : 'is-gwangju') + '">' + escapeHtml(regionLabel(item.regionKey, lang)) + '</span>' +
            statusTagHtml(item, lang) +
            '<span class="badge ' + (item.isFree ? 'badge-free' : 'badge-paid') + '">' + escapeHtml(feeBadge) + '</span>' +
          '</div>' +
        '</section>' +

        '<div class="detail-grid">' +
          '<div>' +
            posterHtml +

            '<div class="panel-box">' +
              '<h2 class="panel-heading">' + escapeHtml(t.detailPracticalHeading) + '</h2>' +
              '<div class="check-matrix">' +
                '<div class="check-cell">' +
                  '<span class="check-cell-label">' + escapeHtml(t.labelFee) + '</span>' +
                  '<span class="check-cell-value ' + (item.isFree ? 'is-blue' : '') + '">' + escapeHtml(fee) + '</span>' +
                '</div>' +
                '<div class="check-cell ' + payStyle.cell + '">' +
                  '<span class="check-cell-label">' + escapeHtml(t.labelForeignCard) + '</span>' +
                  '<span class="check-cell-value ' + payStyle.value + '">' + escapeHtml(foreignCard) + '</span>' +
                '</div>' +
                '<div class="check-cell ' + authStyle.cell + '">' +
                  '<span class="check-cell-label">' + escapeHtml(t.labelPhoneAuth) + '</span>' +
                  '<span class="check-cell-value ' + authStyle.value + '">' + escapeHtml(phoneAuth) + '</span>' +
                '</div>' +
              '</div>' +
              paymentQuoteHtml +
              '<h2 class="panel-heading">' + escapeHtml(t.detailOverviewHeading) + '</h2>' +
              '<p class="card-summary" style="margin-bottom:0;">' + escapeHtml(summary) + '</p>' +
              '<div class="detail-tip-box">' +
                '<strong>' + escapeHtml(t.detailTipHeading) + '</strong>' +
                '<p>' + escapeHtml(tip) + '</p>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<aside>' +
            '<div class="panel-box">' +
              '<h2 class="panel-heading">' + escapeHtml(t.detailInfoHeading) + '</h2>' +
              '<dl class="meta-list" style="border-top:0;padding-top:0;">' +
                '<div class="meta-row"><dt>' + escapeHtml(t.officialEnLabel) + '</dt><dd>' + valOrUnconfirmed(item.officialTitleEn, lang) + '</dd></div>' +
                '<div class="meta-row"><dt>' + escapeHtml(t.labelPeriod) + '</dt><dd>' + escapeHtml(period) + '</dd></div>' +
                '<div class="meta-row"><dt>' + escapeHtml(t.labelVenue) + '</dt><dd>' + escapeHtml(venue) + '</dd></div>' +
                '<div class="meta-row"><dt>' + escapeHtml(t.labelAddress) + '</dt><dd>' + escapeHtml(address) + '</dd></div>' +
                '<div class="meta-row"><dt>' + escapeHtml(t.labelHours) + '</dt><dd>' + valOrUnconfirmed(hours, lang) + '</dd></div>' +
                '<div class="meta-row"><dt>' + escapeHtml(t.labelClosed) + '</dt><dd>' + valOrUnconfirmed(closed, lang) + '</dd></div>' +
                '<div class="meta-row"><dt>' + escapeHtml(t.labelFee) + '</dt><dd>' + escapeHtml(fee) + '</dd></div>' +
                optionalRows +
                '<div class="meta-row"><dt>' + escapeHtml(t.labelTransit) + '</dt><dd>' + valOrUnconfirmed(transit, lang) + '</dd></div>' +
                '<div class="meta-row"><dt>' + escapeHtml(t.labelOfficialUrl) + '</dt><dd>' +
                  (item.officialUrl
                    ? '<a class="footer-link" href="' + escapeHtml(item.officialUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.btnOfficial) + '</a>'
                    : '<span class="val-unconfirmed">' + escapeHtml(t.unconfirmed) + '</span>') +
                '</dd></div>' +
                '<div class="meta-row"><dt>' + escapeHtml(t.officialEnUrlLabel) + '</dt><dd>' + renderOfficialEnUrlValue(item, lang) + '</dd></div>' +
                '<div class="meta-row"><dt>' + escapeHtml(t.labelPoster) + '</dt><dd>' + valOrUnconfirmed(item.posterSource, lang) + '</dd></div>' +
              '</dl>' +
              '<div class="detail-actions">' +
                officialBtnHtml +
                officialEnBtnHtml +
                '<a class="btn btn-outline" href="' + escapeHtml(mapUrl(item.mapQuery)) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.btnMap) + '</a>' +
                '<a class="btn btn-outline" href="' + rootPrefix + 'index.html">' + escapeHtml(t.backToList) + '</a>' +
              '</div>' +
            '</div>' +
          '</aside>' +
        '</div>' +

        '<section class="related-section">' +
          sameBuildingHtml +
          otherRelatedHtml +
        '</section>' +
      '</div>';
  }

  function renderAll() {
    updateHeaderAndStatic();
    if (pageType === 'home') {
      renderHome();
    } else if (pageType === 'detail') {
      renderDetail();
    }
  }

  var btnKo = document.getElementById('btnLangKo');
  var btnEn = document.getElementById('btnLangEn');
  if (btnKo) {
    btnKo.addEventListener('click', function () {
      if (state.lang !== 'ko') {
        state.lang = 'ko';
        saveLang('ko');
        renderAll();
      }
    });
  }
  if (btnEn) {
    btnEn.addEventListener('click', function () {
      if (state.lang !== 'en') {
        state.lang = 'en';
        saveLang('en');
        renderAll();
      }
    });
  }

  var regionBtns = document.querySelectorAll('.region-btn');
  for (var r = 0; r < regionBtns.length; r++) {
    regionBtns[r].addEventListener('click', function () {
      var nextRegion = this.getAttribute('data-region-filter');
      if (state.region !== nextRegion) {
        state.region = nextRegion;
        state.institution = 'all';
        renderHome();
      }
    });
  }

  var instBtns = document.querySelectorAll('.inst-btn');
  for (var k = 0; k < instBtns.length; k++) {
    instBtns[k].addEventListener('click', function () {
      var nextInst = this.getAttribute('data-filter');
      if (state.institution !== nextInst) {
        state.institution = nextInst;
        renderHome();
      }
    });
  }

  renderAll();
})();
