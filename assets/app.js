(function () {
  'use strict';

  var STORAGE_KEY = 'keg_guide_lang';
  var DATA = window.EXHIBITION_GUIDE_DATA || { site: {}, exhibitions: [] };

  var UI = {
    en: {
      siteName: 'Korea Exhibition Guide',
      brandTag: 'Curated for International Visitors',
      homeCrumb: 'All Exhibitions',
      heroEyebrow: 'Korea Exhibition Guide · Edition 01 (Gwangju)',
      heroTitle: 'Korea Exhibition Guide',
      heroSub: 'Fact-checked exhibitions across Korea, prioritized by new openings, Korean craft & ink heritage, and major international showcases — with practical checks for international visitors.',
      verifiedLabel: 'Fact-checked 13 Dec 2026',
      priorityLegend: 'Priority: ① Newly Opening · ② Korean Heritage & Special · ③ Featured',
      heroCountTag: 'Gwangju Edition · 6 Exhibitions',
      filterLabel: 'Venue',
      filterAll: 'All',
      filterAcc: 'ACC (Asian Culture Center)',
      filterGmaMain: 'GMA Main Building',
      filterGmaHjw: 'Ha Jung-woong Museum',
      showingCount: function (n) {
        return 'Showing ' + n + (n === 1 ? ' exhibition' : ' exhibitions');
      },
      statusUpcoming: 'Opening Soon',
      statusNew: 'Just Opened',
      statusOnView: 'On View',
      officialEnLabel: 'Official EN Title',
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
      labelOfficialUrl: 'Official Page',
      labelPoster: 'Poster / Image Source',
      posterPendingTag: 'Poster Image · Pending (v1)',
      posterPendingNote: 'Poster image intentionally omitted in Edition 1 pending verified image source credit.',
      cardBadgeCardPrefix: 'Card/On-site: ',
      cardBadgeAuthPrefix: 'KR Phone Auth: ',
      btnDetail: 'View Details',
      btnOfficial: 'Official Page ↗',
      btnOfficialPending: 'Official: Not confirmed',
      btnMap: 'Google Map ↗',
      relatedCardLabel: 'Related Exhibitions',
      detailPracticalHeading: 'Foreign Visitor Practical Check',
      detailOverviewHeading: 'Exhibition Overview',
      detailInfoHeading: 'Essential Information',
      detailTipHeading: 'Visitor Note',
      detailRelatedEyebrow: 'Continue Exploring',
      detailRelatedTitle: 'Related Exhibitions',
      detailRelatedCta: 'Open detail guide →',
      partnerEyebrow: 'Seoul Data Integration Ready',
      partnerTitle: 'Connected with Seoul Pop Guide public JSON feeds',
      partnerNote: 'Authorized to reference seoulpopguide.com (events.json / events_ko.json) for consistent formatting and upcoming Seoul related exhibition links. Official dates, fees, and links are always verified against primary museum sources.',
      footerTitle: 'Korea Exhibition Guide',
      footerNote: 'Only fact-checked details are published. Any item not yet verified on an official page is explicitly marked “Not confirmed” rather than guessed.',
      backToTop: 'Back to top ↑',
      backToList: '← Back to all exhibitions'
    },
    ko: {
      siteName: '한국 전시 가이드',
      brandTag: '외국인 방문객을 위한 영문 전시 가이드',
      homeCrumb: '전체 전시',
      heroEyebrow: '한국 전시 가이드 · 1차본 (광주)',
      heroTitle: '한국 전시 가이드',
      heroSub: '새롭게 시작하는 전시, 한국적인 전통공예·수묵·특별전, 주목할 기획전 순으로 정리한 팩트체크 전시 안내입니다. 외국인 방문객을 위한 실전 체크 항목을 함께 제공합니다.',
      verifiedLabel: '2026.12.13 팩트체크 기준',
      priorityLegend: '우선순위: ① 신규 개막 · ② 한국적·특별 전시 · ③ 주요 기획전',
      heroCountTag: '광주 1차본 · 총 6건',
      filterLabel: '관람 기관',
      filterAll: '전체',
      filterAcc: '국립아시아문화전당 (ACC)',
      filterGmaMain: '광주시립미술관 본관',
      filterGmaHjw: '하정웅미술관',
      showingCount: function (n) {
        return '표시 중인 전시 ' + n + '건';
      },
      statusUpcoming: '개막 예정',
      statusNew: '신규 개막',
      statusOnView: '전시 중',
      officialEnLabel: '공식 영문명',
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
      labelOfficialUrl: '공식 링크',
      labelPoster: '포스터·이미지 출처',
      posterPendingTag: '포스터 이미지 · 1차본 미삽입',
      posterPendingNote: '1차본에서는 구조·문구·디자인 완성에 집중하여 포스터 이미지를 넣지 않았으며, 출처 확인 후 반영 예정입니다.',
      cardBadgeCardPrefix: '결제: ',
      cardBadgeAuthPrefix: '휴대폰 인증: ',
      btnDetail: '상세 보기',
      btnOfficial: '공식 안내 ↗',
      btnOfficialPending: '공식 링크: 확인 안 됨',
      btnMap: '지도 ↗',
      relatedCardLabel: '연관 전시',
      detailPracticalHeading: '외국인 방문객 실전 체크',
      detailOverviewHeading: '전시 소개',
      detailInfoHeading: '기본 관람 정보',
      detailTipHeading: '방문 메모',
      detailRelatedEyebrow: '함께 보기',
      detailRelatedTitle: '연관 전시',
      detailRelatedCta: '상세 페이지 보기 →',
      partnerEyebrow: '서울 전시 연계 준비 완료',
      partnerTitle: '서울팝가이드(seoulpopguide.com) 공개 JSON 피드 연계',
      partnerNote: '서울팝가이드 공개 피드(events_ko.json / events.json)를 참고해 표기 형식을 맞추고 향후 서울 연관 전시를 함께 연결할 수 있도록 구성했습니다. 기간·장소·요금·공식 링크는 공식 페이지 확인을 원칙으로 합니다.',
      footerTitle: '한국 전시 가이드',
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
      // Ignore storage access restrictions
    }
    return (DATA.site && DATA.site.defaultLang) || 'en';
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Ignore storage access restrictions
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

  function displayTitle(item, lang) {
    if (lang === 'ko') {
      return { text: item.titleKo, isEnConfirmed: false };
    }
    if (item.officialTitleEn) {
      return { text: item.officialTitleEn, isEnConfirmed: true };
    }
    return { text: item.titleKo, isEnConfirmed: false };
  }

  function statusLabel(item, lang) {
    var t = UI[lang];
    if (item.status === 'upcoming') return t.statusUpcoming;
    if (item.status === 'new') return t.statusNew;
    return t.statusOnView;
  }

  var state = {
    lang: getSavedLang(),
    filter: 'all'
  };

  var pageType = document.body.getAttribute('data-page') || 'home';
  var currentSlug = document.body.getAttribute('data-slug') || '';
  var rootPrefix = document.body.getAttribute('data-root') || './';

  function updateHeaderAndStatic() {
    var t = UI[state.lang];
    document.documentElement.lang = state.lang;

    if (pageType === 'home') {
      document.title = state.lang === 'en'
        ? 'Korea Exhibition Guide — Gwangju & Korea Curated Art Exhibitions'
        : '한국 전시 가이드 — 영문 한국 전시 안내 (1차본)';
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

  function renderHome() {
    var t = UI[state.lang];
    var grid = document.getElementById('exhibitionGrid');
    var statusEl = document.getElementById('filterStatus');
    if (!grid) return;

    var filterBtns = document.querySelectorAll('.filter-btn');
    for (var i = 0; i < filterBtns.length; i++) {
      var isSelected = filterBtns[i].getAttribute('data-filter') === state.filter;
      filterBtns[i].setAttribute('aria-pressed', String(isSelected));
    }

    var list = DATA.exhibitions.filter(function (item) {
      if (state.filter === 'all') return true;
      return item.institutionKey === state.filter;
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

      var statusTag = item.status === 'upcoming'
        ? '<span class="card-status-upcoming">' + escapeHtml(statusLabel(item, lang)) + '</span>'
        : '';

      var officialEnPill = (!item.officialTitleEn && lang === 'en')
        ? ' <span class="unconfirmed-inline">' + escapeHtml(t.officialEnLabel + ': ' + t.unconfirmed) + '</span>'
        : '';

      var cardBadgeClass = item.foreignCardStatus === 'na_free' ? 'badge-ok' : 'badge-unconfirmed';

      var officialBtnHtml = item.officialUrl
        ? '<a class="btn btn-official" href="' + escapeHtml(item.officialUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.btnOfficial) + '</a>'
        : '<span class="btn btn-official is-disabled" aria-disabled="true">' + escapeHtml(t.btnOfficialPending) + '</span>';

      var relatedHtml = (item.relatedSlugs || []).slice(0, 2).map(function (rSlug) {
        var rel = findBySlug(rSlug);
        if (!rel) return '';
        var rTitle = displayTitle(rel, lang).text;
        return '<a class="related-chip" href="' + rootPrefix + 'exhibitions/' + escapeHtml(rel.slug) + '/index.html">' +
          '<span>' + escapeHtml(rTitle) + '</span><span aria-hidden="true">→</span></a>';
      }).join('');

      var hoursClosedDisplay = (hours || closed)
        ? escapeHtml([hours, closed].filter(Boolean).join(' · '))
        : '<span class="val-unconfirmed">' + escapeHtml(t.unconfirmed) + '</span>';

      return (
        '<article class="ex-card" id="card-' + escapeHtml(item.slug) + '">' +
          '<div class="card-plate">' +
            '<div class="card-plate-top">' +
              '<span class="card-kicker">' + escapeHtml(kicker) + '</span>' +
              '<span class="card-rank">No. 0' + escapeHtml(item.rank) + '</span>' +
            '</div>' +
            (statusTag ? '<div>' + statusTag + '</div>' : '') +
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
              '<span class="badge ' + cardBadgeClass + '">' + escapeHtml(t.cardBadgeCardPrefix + foreignCard) + '</span>' +
              '<span class="badge badge-unconfirmed">' + escapeHtml(t.cardBadgeAuthPrefix + phoneAuth) + '</span>' +
            '</div>' +
            '<dl class="meta-list">' +
              '<div class="meta-row"><dt>' + escapeHtml(t.labelPeriod) + '</dt><dd>' + escapeHtml(period) + '</dd></div>' +
              '<div class="meta-row"><dt>' + escapeHtml(t.labelVenue) + '</dt><dd>' + escapeHtml(venue) + '</dd></div>' +
              '<div class="meta-row"><dt>' + escapeHtml(t.labelHours) + '</dt><dd>' + hoursClosedDisplay + '</dd></div>' +
              '<div class="meta-row"><dt>' + escapeHtml(t.labelFee) + '</dt><dd>' + escapeHtml(fee) + '</dd></div>' +
              '<div class="meta-row"><dt>' + escapeHtml(t.officialEnLabel) + '</dt><dd>' + valOrUnconfirmed(item.officialTitleEn, lang) + '</dd></div>' +
            '</dl>' +
            '<p class="card-summary">' + escapeHtml(summary) + '</p>' +
            '<div class="card-actions">' +
              '<a class="btn btn-detail" href="' + detailHref + '">' + escapeHtml(t.btnDetail) + '</a>' +
              officialBtnHtml +
              '<a class="btn btn-outline" href="' + escapeHtml(mapUrl(item.mapQuery)) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.btnMap) + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="card-related">' +
            '<span class="card-related-label">' + escapeHtml(t.relatedCardLabel) + '</span>' +
            '<div class="card-related-links">' + relatedHtml + '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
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
    var summary = lang === 'ko' ? item.summaryKo : item.summaryEn;
    var tip = lang === 'ko' ? item.tipKo : item.tipEn;

    var officialBtnHtml = item.officialUrl
      ? '<a class="btn btn-official" href="' + escapeHtml(item.officialUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.btnOfficial) + '</a>'
      : '<span class="btn btn-official is-disabled" aria-disabled="true">' + escapeHtml(t.btnOfficialPending) + '</span>';

    var relatedCardsHtml = (item.relatedSlugs || []).map(function (rSlug) {
      var rel = findBySlug(rSlug);
      if (!rel) return '';
      var rTitleInfo = displayTitle(rel, lang);
      var rPeriod = lang === 'ko' ? rel.periodKo : rel.periodEn;
      var rVenue = lang === 'ko' ? rel.venueKo : rel.venueEn;
      var rFeeBadge = lang === 'ko' ? rel.feeBadgeKo : rel.feeBadgeEn;
      return (
        '<a class="related-card" href="' + rootPrefix + 'exhibitions/' + escapeHtml(rel.slug) + '/index.html">' +
          '<div><span class="badge ' + (rel.isFree ? 'badge-free' : 'badge-paid') + '">' + escapeHtml(rFeeBadge) + '</span></div>' +
          '<h3 class="related-card-title ' + (rTitleInfo.isEnConfirmed ? 'is-en-confirmed' : 'is-en-unconfirmed') + '">' +
            escapeHtml(rTitleInfo.text) +
          '</h3>' +
          '<div class="related-card-meta">' + escapeHtml(rPeriod) + '<br />' + escapeHtml(rVenue) + '</div>' +
          '<span class="related-card-cta">' + escapeHtml(t.detailRelatedCta) + '</span>' +
        '</a>'
      );
    }).join('');

    var cardUnconfirmed = item.foreignCardStatus !== 'na_free';

    root.innerHTML =
      '<div class="container">' +
        '<nav class="breadcrumb-bar" aria-label="Breadcrumb">' +
          '<a class="breadcrumb-link" href="' + rootPrefix + 'index.html">' + escapeHtml(t.homeCrumb) + '</a>' +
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
            (item.status === 'upcoming' ? '<span class="card-status-upcoming">' + escapeHtml(statusLabel(item, lang)) + '</span>' : '') +
            '<span class="badge ' + (item.isFree ? 'badge-free' : 'badge-paid') + '">' + escapeHtml(feeBadge) + '</span>' +
          '</div>' +
        '</section>' +

        '<div class="detail-grid">' +
          '<div>' +
            '<div class="poster-placeholder">' +
              '<span class="poster-placeholder-tag">' + escapeHtml(t.posterPendingTag) + '</span>' +
              '<p class="poster-placeholder-note">' + escapeHtml(t.posterPendingNote) + '</p>' +
            '</div>' +

            '<div class="panel-box">' +
              '<h2 class="panel-heading">' + escapeHtml(t.detailPracticalHeading) + '</h2>' +
              '<div class="check-matrix">' +
                '<div class="check-cell">' +
                  '<span class="check-cell-label">' + escapeHtml(t.labelFee) + '</span>' +
                  '<span class="check-cell-value ' + (item.isFree ? 'is-blue' : '') + '">' + escapeHtml(fee) + '</span>' +
                '</div>' +
                '<div class="check-cell ' + (cardUnconfirmed ? 'is-unconfirmed' : '') + '">' +
                  '<span class="check-cell-label">' + escapeHtml(t.labelForeignCard) + '</span>' +
                  '<span class="check-cell-value ' + (cardUnconfirmed ? 'is-unconfirmed' : 'is-blue') + '">' + escapeHtml(foreignCard) + '</span>' +
                '</div>' +
                '<div class="check-cell is-unconfirmed">' +
                  '<span class="check-cell-label">' + escapeHtml(t.labelPhoneAuth) + '</span>' +
                  '<span class="check-cell-value is-unconfirmed">' + escapeHtml(phoneAuth) + '</span>' +
                '</div>' +
              '</div>' +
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
                '<div class="meta-row"><dt>' + escapeHtml(t.labelTransit) + '</dt><dd>' + valOrUnconfirmed(transit, lang) + '</dd></div>' +
                '<div class="meta-row"><dt>' + escapeHtml(t.labelOfficialUrl) + '</dt><dd>' +
                  (item.officialUrl
                    ? '<a class="footer-link" href="' + escapeHtml(item.officialUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.btnOfficial) + '</a>'
                    : '<span class="val-unconfirmed">' + escapeHtml(t.unconfirmed) + '</span>') +
                '</dd></div>' +
                '<div class="meta-row"><dt>' + escapeHtml(t.labelPoster) + '</dt><dd>' + valOrUnconfirmed(item.posterSource, lang) + '</dd></div>' +
              '</dl>' +
              '<div class="detail-actions">' +
                officialBtnHtml +
                '<a class="btn btn-outline" href="' + escapeHtml(mapUrl(item.mapQuery)) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.btnMap) + '</a>' +
                '<a class="btn btn-outline" href="' + rootPrefix + 'index.html">' + escapeHtml(t.backToList) + '</a>' +
              '</div>' +
            '</div>' +
          '</aside>' +
        '</div>' +

        '<section class="related-section">' +
          '<span class="eyebrow-blue">' + escapeHtml(t.detailRelatedEyebrow) + '</span>' +
          '<h2 class="display-red display-red-section" style="margin-top:0.55rem;">' + escapeHtml(t.detailRelatedTitle) + '</h2>' +
          '<div class="related-grid">' + relatedCardsHtml + '</div>' +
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

  var filterBtns = document.querySelectorAll('.filter-btn');
  for (var k = 0; k < filterBtns.length; k++) {
    filterBtns[k].addEventListener('click', function () {
      var next = this.getAttribute('data-filter');
      if (state.filter !== next) {
        state.filter = next;
        renderHome();
      }
    });
  }

  renderAll();
})();
