/* Виджет «Соцсети» — подвал страницы и демо-окружение конструктора. */
(function () {
  'use strict';

  const dpr = () => window.devicePixelRatio || 1;
  const $ = (id) => document.getElementById(id);
  const scroller = $('pageScroll');
  const inner = $('pageInner');

  /* Шапка: режим редактирования страницы сайта */
  const header = BuilderHeader.mount($('header'), {
    title: 'Реферальная программа',
    mode: 'edit',
    history: { undo: true, redo: false, reset: true, layout: true, preview: true },
    zoom: 100,
    revision: { date: '29 сен', editing: true, image: 'assets/avatar.png' },
    onUndo: undoDemoChange,
    onReset: resetDemo,
    onZoom: (z) => {                      // масштаб страницы: кнопки «−» и «+» в шапке
      inner.style.zoom = z / 100;
      positionSocialPopups();
    },
    onClose: () => false,                 // в демо окно не закрывается
    onSave: () => false,                  // и режим чтения не включается
  });

  /* Размеры экрана: наведение остаётся, клик по планшету и «Другим размерам» ничего не делает */
  $('header').addEventListener('click', (e) => {
    if (e.target.closest('[data-bhd-device]')) e.stopPropagation();
  }, true);

  /* Структура: секция → стеки → стеки → кнопки/текст/виджет. Рамка — обычный border на самом стеке (.stk).
     Выбран виджет «Соцсети»: у каждого стека-предка пунктир success (у ближайшего ярче), а между соседними стеками
     внутри предка — разделитель (border одного из соседей). Здесь только расставляются классы-состояния. */
  const sel = $('socialSlot');
  const socialStyleToggle = $('socialStyleToggle');
  const socialStyleToolbarPreview = socialStyleToggle.querySelector('.social-toolbar-style__preview');
  const socialStyle = $('socialStyle');
  const socialStyleToolbar = socialStyle.parentElement;
  const socialStylePreviews = $('socialStylePreviews');
  const socialStyleSwitchPresets = $('socialStyleSwitchPresets');
  const socialStyleBrandSwitch = $('socialStyleBrandSwitch');
  const socialStyleCustomSwatch = $('socialStyleCustomSwatch');
  const socialStyleSingleColorSwatch = $('socialStyleSingleColorSwatch');
  const socialStyleGroupedPresets = $('socialStyleGroupedPresets');
  const socialStyleColorModes = $('socialStyleColorModes');
  const socialStyleContentModes = $('socialStyleContentModes');
  const socialStyleIconPositions = $('socialStyleIconPositions');
  const socialButtonPresets = $('socialButtonPresets');
  const socialAdd = $('socialAdd');
  const constructor = $('app');
  const sizeExamples = $('sizeExamples');
  function placeInProperties(panel) {
    if (sizeExamples.hidden) return false;
    const area = $('propertyExample');
    panel.style.left = area.offsetLeft + (area.clientWidth - panel.offsetWidth) / 2 + 'px';
    panel.style.top = Math.max(8, (area.clientHeight - panel.offsetHeight) / 2) + 'px';
    return true;
  }
  const socialList = $('socialList');
  const socialListHead = socialList.querySelector('.pe__head');
  const socialListToggle = $('socialListToggle');
  const socialListToggleIcon = socialListToggle.querySelector('.tb__icon');
  const socialListToggleCaption = socialListToggle.querySelector('.tb__caption');
  const socialGeneralToggle = $('socialGeneralToggle');
  const socialGeneralFields = $('socialGeneralFields');
  const socialItemStyle = $('socialItemStyle');
  const socialCompactStyleToggle = $('socialCompactStyleToggle');
  const buttonStylePreviews = [socialItemStyle, socialCompactStyleToggle];
  const formPreviews = [socialItemStyle, ...socialButtonPresets.querySelectorAll('.btn')];
  for (const preview of formPreviews.slice(1)) {
    preview.replaceChildren(...Array.from(socialItemStyle.children, (element) => element.cloneNode(true)));
  }
  const socialAppearance = $('socialAppearance');
  const socialAppearanceToggle = $('socialAppearanceToggle');
  const socialAppearanceSpacing = $('socialAppearanceSpacing');
  const widgetAppearanceChips = socialAppearance.querySelector('.social-appearance__chips');
  const widgetProperties = $('socialWidgetProperties');
  const socialAppearanceGap = $('socialAppearanceGap');
  const socialAppearanceGapRow = [...socialAppearanceSpacing.children];
  const socialColor = $('socialColor');
  const socialShadow = $('socialShadow');
  const shadowColorButton = $('socialShadowColor');
  const socialColorToggle = $('socialColorToggle');
  const socialItemColorControls = socialColorToggle.parentElement;
  const socialItemColorLabel = $('socialItemColorLabel');
  const socialToolbarColorToggle = $('socialToolbarColorToggle');
  const socialColorModeToggle = $('socialColorModeToggle');
  const socialItemColorModeToggle = $('socialItemColorModeToggle');
  const socialSettingsLayout = $('socialSettingsLayout');
  const directionControls = [...socialSettingsLayout.querySelectorAll('.social-settings__direction')];
  const socialDirectionControl = directionControls[1];
  const socialContentToggle = $('socialContentToggle');
  const socialContentControls = $('socialContentControls');
  const socialContentRow = [$('socialContentLabel'), socialContentControls];
  const socialIconPositionToggle = $('socialIconPositionToggle');
  const socialContentCaption = $('socialContentCaption');
  const socialContentTumbler = $('socialContentTumbler');
  const socialLayoutLabel = $('socialLayoutLabel');
  const socialLayoutStyle = socialColorModeToggle.parentElement;
  const socialWidgetDimensions = $('socialWidgetDimensions');
  const socialAppearanceCaption = socialColorModeToggle.querySelector('.btn__caption');
  const socialItemShapeToggle = $('socialItemShapeToggle');
  const socialItemToolbar = $('socialItemToolbar');
  const socialItemFontTool = $('socialItemFontTool');
  const itemToolbarDelete = socialItemToolbar.querySelector('[data-item-command="delete"]');
  const itemToolbarStyle = socialItemToolbar.querySelector('[data-item-command="style"]');
  const itemToolbarColor = socialItemToolbar.querySelector('[data-item-command="color"]');
  const itemToolbarSize = socialItemToolbar.querySelector('[data-item-command="size"]');
  const socialItemGeneralToggle = $('socialItemGeneralToggle');
  const socialItemMore = $('socialItemMore');
  const socialItemLink = $('socialItemLink');
  const socialShapeSettings = $('socialShapeSettings');
  const socialShapeForm = $('socialShapeForm');
  const shapeChips = socialShapeSettings.querySelector('.social-shape__chips');
  const openedShapeProperties = new Set();
  const socialWidgetSizeToggle = $('socialWidgetSizeToggle');
  const socialColorForm = $('socialColorForm');
  const socialListRows = $('socialListRows');
  const socialListManual = $('socialListManual');
  const socialListContext = $('socialListContext');
  const socialListContextValue = $('socialListContextValue');
  const socialListContextPicker = $('socialListContextPicker');
  const socialListClearContext = $('socialListClearContext');
  const footerAdd = socialList.querySelector('.social-list__add');
  const headerAdd = $('socialHeadAdd');
  const listBinding = socialListContext.closest('.social-list__context');
  const bindingCard = listBinding.parentElement;
  let socialListAdd = footerAdd;
  const demoContext = 'Контрагент.Контакты.Соцсети';
  const socialSize = $('socialSize');
  const dimensionMenu = $('socialDimensionMenu');
  const socialSizeHeaderSteps = $('socialSizeHeaderSteps');
  const itemSizeButtons = [...document.querySelectorAll('[data-social-size-step]')];
  const socialSizeToggle = $('socialSizeToggle');
  const socialItemSizeToggle = $('socialItemSizeToggle');
  const socialItemSizeRow = [$('socialItemSizeLabel'), socialItemSizeToggle.parentElement];
  const socialSizeForm = $('socialSizeForm');
  const socialListBody = $('socialListBody');
  const socialListBack = socialList.querySelector('.pe__back');
  const socialListReset = socialList.querySelector('.pe__reset');
  const socialItems = sel.querySelector('.social-items');
  let contextWidgetItems = [...socialItems.children];
  constructor.append(socialList, socialAdd, socialSize, socialShadow, socialColor, socialItemToolbar, dimensionMenu);
  let selectedSocialItem = null;
  let widgetShape = {};
  let initialWidgetAppearance;
  let initialWidgetGap;
  let initialWidgetSpacing;
  let initialWidgetShape;
  let listDraft = [];
  let removedItem = null;
  let draftRemovedItem = null;
  let savedWidgetItems = null;
  let activeListTrigger = socialListToggle;
  let pinnedListLeft = null;
  let settingsTop = Infinity;
  let draggedListEntry = null;
  let activeSizeTrigger = socialSizeToggle;
  let activeColorTrigger = socialColorToggle;
  let activeStyleTrigger = socialStyleToggle;
  let previousButtonStyle = null;
  const itemSizes = ['m', 'xl', '5xl'];
  const legacyItemHeights = { m: 24, xl: 32, '5xl': 48 };
  function socialToken(name) {
    return getComputedStyle(document.documentElement).getPropertyValue('--social-' + name).trim();
  }
  function itemSizePixels(size) {
    return parseFloat(socialToken('height-' + size)) || legacyItemHeights[size];
  }
  let itemSize = 'xl';
  let draftItemSize = itemSize;
  const itemLayouts = new Map();
  let draftItemLayouts = null;
  const itemShapes = new Map();
  let draftItemShapes = null;
  let shapeState = 'rest';
  let shapeEntry;
  let shapeEntryColor;
  let shapeLayoutEntry;
  let activeShapeTrigger = socialItemShapeToggle;
  const shapeStates = ['rest', 'hover', 'active'];
  const shapeCorners = ['topLeft', 'topRight', 'bottomRight', 'bottomLeft'];
  const shapeSides = ['top', 'right', 'bottom', 'left'];
  const shapeProperties = {
    border: '', background: '', shadow: '',
    family: '', fontSize: 'px', text: '', icon: '', iconSize: 'px', gap: 'px',
  };
  const shapeColorProperties = new Set(['border', 'background', 'shadow', 'text', 'icon']);
  let itemColor = null;
  let draftItemColor = itemColor;
  let itemColorMode = 'custom';
  let draftItemColorMode = itemColorMode;
  let itemScenario = 'always-visible';
  updateSocialListToggle(sel.dataset.context ?? demoContext);
  let appearanceScenario;
  let styleScenario = 'mixed';

  function hasCommonAppearanceWindow() {
    return appearanceScenario === 'appearance-window';
  }

  function hasInPlaceEditing() {
    return appearanceScenario === 'in-place';
  }

  function hasAdvancedStyle() {
    return appearanceScenario === 'advanced' || appearanceScenario === 'advanced-v2';
  }

  function hasWidgetAppearance() {
    return hasInPlaceEditing() || hasCommonAppearanceWindow() || appearanceScenario === 'flexbe';
  }

  function editingWidgetAppearance() {
    return hasWidgetAppearance() && !socialAppearance.hidden;
  }

  function hasInlineDirection() {
    return appearanceScenario === 'grouped' || appearanceScenario === 'advanced-v2';
  }

  function usesV2BrandBorder() {
    return appearanceScenario === 'advanced-v2' && sel.dataset.colorMode === 'brand';
  }
  const socialAddExtra = $('socialAddExtra');
  const socialAddMore = socialAdd.querySelector('.social-add__more');
  const socialPresets = [
    { label: 'Цветные иконки', shortLabel: 'Цветные иконки', classes: 'btn--link' },
    { label: 'Иконки в цветах соцсетей', shortLabel: 'Ссылка · бренд', classes: 'btn--link social-button--brand' },
    { label: 'Круглые с акцентной заливкой', shortLabel: 'Круглая', classes: 'btn--filled social-button--round' },
    { label: 'Круглые с заливкой в цветах соцсетей', shortLabel: 'Круглая · бренд', classes: 'btn--filled social-button--round social-button--brand' },
    { label: 'Скруглённые с акцентным контуром', shortLabel: 'Контурная', classes: 'btn--outlined social-button--rounded' },
    { label: 'Скруглённые квадратные в цветах соцсетей', shortLabel: 'Скруглённая · бренд', classes: 'btn--outlined social-button--rounded social-button--tinted social-button--brand' },
  ];
  const styleClasses = (option) => option.dataset.styleClasses
    ? option.dataset.styleClasses.split(' ')
    : [...option.firstElementChild.classList].filter((name) => name !== 'btn' && name !== 'btn--icon' && !name.startsWith('btn--size-'));
  const selectedStyle = () => socialStyle.querySelector(':scope > :not([hidden]) .social-style__option[aria-pressed="true"]');
  function addStyleOptions(group, presets, layout) {
    for (const { label, shortLabel = label, classes } of presets) {
      const option = document.createElement('button');
      option.type = 'button';
      option.classList.add('social-style__option', layout);
      option.dataset.styleClasses = classes;
      option.dataset.shortLabel = shortLabel;
      option.title = label;
      option.setAttribute('aria-label', label);
      option.setAttribute('aria-pressed', 'false');
      group.append(option);
    }
  }

  const shapePresets = [
    { label: 'Цветные иконки', shortLabel: 'Цветные иконки', classes: 'btn--link' },
    { label: 'Контурная круглая', classes: 'btn--outlined social-button--round' },
    { label: 'Контурная квадратная', classes: 'btn--outlined social-button--rounded' },
    { label: 'Залитая круглая', classes: 'btn--filled social-button--round' },
    { label: 'Залитая квадратная', classes: 'btn--filled social-button--rounded' },
  ];
  addStyleOptions(socialStylePreviews, socialPresets, 'social-style__preview-row');
  markSocialStyle(socialStylePreviews, socialStylePreviews.firstElementChild);
  const squarePreset = { label: 'Квадратная', classes: 'btn--square' };
  const widgetStylePresets = [
    { ...shapePresets[0] },
    shapePresets[3],
    shapePresets[1],
    shapePresets[4],
    shapePresets[2],
    squarePreset,
  ];
  addStyleOptions($('socialStyleSwitchButtons'), widgetStylePresets, 'social-style__tile');
  const groupedPresets = [
    { ...shapePresets[0] },
    { ...shapePresets[1], label: 'Свой цвет, контурная', shortLabel: 'Контурная' },
    { ...shapePresets[3], label: 'Свой цвет, залитая', shortLabel: 'Залитая' },
    { ...squarePreset, label: 'Свой цвет, квадратная', shortLabel: 'Квадратная' },
  ];
  addStyleOptions($('socialStyleCustomGroup'), widgetStylePresets, 'social-style__tile');
  addStyleOptions($('socialStyleBrandGroup'), groupedPresets.map((preset) => ({
    ...preset, classes: preset.classes + ' social-button--brand',
    label: preset.label.replace('Свой цвет', 'Брендированный цвет'),
  })), 'social-style__tile');
  let appliedStyle = selectedStyle();
  let draftStyle = appliedStyle;
  let displayedStyle = appliedStyle;

  function renderSocialStylePreviews(group, branded = false, content = hasInlineDirection() || hasWidgetAppearance() ? itemContent : 'icon') {
    const items = Array.from(socialItems.children).filter((item) => !item.hidden).slice(0, content === 'icon' ? 3 : 1);
    for (const option of group.querySelectorAll('.social-style__option')) {
      if (!items.length) {
        option.textContent = option.title;
        continue;
      }
      const samples = items.map((item) => {
        const sample = document.createElement('span');
        sample.classList.add('btn', 'btn--size-xl', 'social-style__sample', ...styleClasses(option));
        if (branded) sample.classList.add('social-button--brand');
        sample.dataset.network = item.dataset.network;
        sample.dataset.iconPosition = itemIconPosition;
        sample.setAttribute('aria-hidden', 'true');
        sample.append(item.querySelector('.btn__icon').cloneNode(true), item.querySelector('.btn__caption').cloneNode(true));
        renderItemContent(sample, content);
        return sample;
      });
      option.replaceChildren(...samples);
    }
  }

  function renderStyleToolbarPreview(content = currentItemContent()) {
    const variant = socialStyleToggle.dataset.styleButton;
    const items = variant === 'items' ? Array.from(socialItems.children).filter((item) => !item.hidden).slice(0, 3)
      : variant === 'button' ? [socialItemStyle] : [];
    const branded = sel.dataset.colorMode === 'brand';
    const classes = styleClasses(displayedStyle).filter((name) => name !== 'social-button--brand');
    const samples = items.map((item) => {
      const sample = document.createElement('span');
      sample.classList.add('btn', 'btn--size-m', 'social-style__sample', 'social-toolbar-style__sample', ...classes);
      sample.append(item.querySelector('.btn__icon').cloneNode(true));
      if (variant === 'items') {
        sample.classList.add('btn--icon', 'social-toolbar-style__item');
        sample.classList.toggle('social-button--brand', branded);
        sample.dataset.network = item.dataset.network;
        sample.firstElementChild.hidden = false;
        applyShapeStyle(sample, displayedStyle);
      } else {
        sample.dataset.colorMode = branded ? 'brand' : 'custom';
        sample.dataset.iconPosition = socialItems.dataset.iconPosition;
        sample.append(item.querySelector('.btn__caption').cloneNode(true));
        renderItemContent(sample, content);
      }
      return sample;
    });
    socialStyleToolbarPreview.replaceChildren(...samples);
    if (activeStyleTrigger === socialStyleToggle) positionSocialStyle();
    if (activeColorTrigger === socialToolbarColorToggle) positionSocialColor();
  }

  new MutationObserver((changes) => {
    if (socialStyleToggle.dataset.styleButton === 'items' &&
        changes.some(({ target }) => target === socialItems || target.parentElement === socialItems)) {
      renderStyleToolbarPreview();
    }
  }).observe(socialItems, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });

  function renderWidgetStyle(option) {
    const nextClasses = styleClasses(option);
    const previousClasses = styleClasses(displayedStyle);
    const items = new Set([...socialItems.children, ...contextWidgetItems, ...listDraft.map(({ button }) => button)]);
    if (removedItem) items.add(removedItem.entry.button);
    if (draftRemovedItem) items.add(draftRemovedItem.entry.button);
    for (const item of items) {
      item.classList.remove(...previousClasses);
      item.classList.add(...nextClasses);
      item.classList.toggle('social-button--brand', sel.dataset.colorMode === 'brand');
      applyItemPresentation(item, option);
    }
    displayedStyle = option;
    renderStyleToolbarPreview();
    socialToolbarColorToggle.hidden = sel.dataset.colorMode === 'brand' && !hasWidgetAppearance();
    itemToolbarColor.hidden = socialToolbarColorToggle.hidden;
    updateWidgetDimensions();
    positionItemToolbar();
  }

  function applySocialStyle(option) {
    renderWidgetStyle(option);
    appliedStyle = option;
  }

  function showStyleMenu(group) {
    for (const menu of [socialStylePreviews, socialStyleSwitchPresets, socialStyleGroupedPresets, socialStyleColorModes, socialStyleContentModes, socialStyleIconPositions, socialButtonPresets]) {
      menu.hidden = menu !== group;
    }
    socialStyle.classList.toggle('social-style--networks', group === socialStylePreviews);
    socialStyle.classList.toggle('social-style--switch', group === socialStyleSwitchPresets);
    socialStyle.classList.toggle('social-style--grouped', group === socialStyleGroupedPresets);
    socialStyle.classList.toggle('social-style--single-color', group === socialStyleGroupedPresets && hasWidgetAppearance() && styleScenario === 'mixed');
    socialStyle.classList.toggle('social-style--color-modes', group.classList.contains('social-style__mode-menu'));
  }

  function matchStyleOption(group, style, brand = styleClasses(style).includes('social-button--brand')) {
    const classes = styleClasses(style).filter((name) => name !== 'social-button--brand');
    if (brand && group !== socialButtonPresets && group !== socialStyleSwitchPresets) classes.push('social-button--brand');
    return [...group.querySelectorAll('.social-style__option')].find((option) =>
      styleClasses(option).join(' ') === classes.join(' '));
  }

  function markSocialStyle(group, option) {
    group.querySelector('.social-style__option[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
    option?.setAttribute('aria-pressed', 'true');
  }

  function selectSocialStyle(option) {
    for (const group of [socialStylePreviews, socialButtonPresets]) {
      const equivalent = matchStyleOption(group, option, itemColorMode === 'brand');
      if (equivalent) markSocialStyle(group, equivalent);
    }
    applySocialStyle(option);
  }

  function selectToolbarStyle(option) {
    itemColorMode = styleOptionColorMode(option);
    sel.dataset.colorMode = itemColorMode;
    selectSocialStyle(option);
  }

  function renderToolbarStyleMenu() {
    if (hasWidgetAppearance()) {
      renderAppearanceStyleMenu(appliedStyle, itemColorMode);
    } else if (appearanceScenario === 'grouped') {
      showStyleMenu(socialStyleGroupedPresets);
      renderSocialStylePreviews(socialStyleGroupedPresets);
      markSocialStyle(socialStyleGroupedPresets, matchStyleOption(socialStyleGroupedPresets, appliedStyle, itemColorMode === 'brand'));
    } else {
      showStyleMenu(socialStylePreviews);
      renderSocialStylePreviews(socialStylePreviews);
      markSocialStyle(socialStylePreviews, matchStyleOption(socialStylePreviews, appliedStyle, itemColorMode === 'brand'));
    }
  }

  function renderAppearanceStyleMenu(style, colorMode) {
    if (styleScenario === 'switch') {
      socialStyleSwitchPresets.querySelector(`[value="${colorMode}"]`).checked = true;
      showStyleMenu(socialStyleSwitchPresets);
      renderSwitchedStylePreviews(style);
    } else {
      showStyleMenu(socialStyleGroupedPresets);
      const branded = colorMode === 'brand';
      socialStyleSingleColorSwatch.classList.toggle('social-style__switch-swatch--brand', branded);
      renderSocialStylePreviews(socialStyleGroupedPresets, branded, 'icon');
      markSocialStyle(socialStyleGroupedPresets, matchStyleOption(socialStyleGroupedPresets, style, false));
    }
  }

  function renderSwitchedStylePreviews(style) {
    const branded = socialStyleBrandSwitch.checked;
    renderSocialStylePreviews(socialStyleSwitchPresets, branded, 'icon');
    markSocialStyle(socialStyleSwitchPresets, matchStyleOption(socialStyleSwitchPresets, style));
  }

  function styleOptionColorMode(option) {
    if (socialStyle.classList.contains('social-style--single-color') && socialStyleGroupedPresets.contains(option)) {
      return sel.dataset.colorMode;
    }
    const branded = socialStyleSwitchPresets.contains(option)
      ? socialStyleBrandSwitch.checked : styleClasses(option).includes('social-button--brand');
    return branded ? 'brand' : 'custom';
  }

  socialStyleSwitchPresets.addEventListener('change', () => {
    const toolbar = activeStyleTrigger === socialStyleToggle;
    const colorMode = socialStyleBrandSwitch.checked ? 'brand' : 'custom';
    sel.dataset.colorMode = colorMode;
    if (toolbar) itemColorMode = colorMode;
    else {
      draftItemColorMode = colorMode;
      updateColorModeControls();
    }
    renderWidgetStyle(toolbar ? appliedStyle : draftStyle);
    renderSwitchedStylePreviews(toolbar ? appliedStyle : draftStyle);
    positionSocialStyle();
  });

  function itemLayoutKey(option) {
    return styleClasses(option).filter((name) => name !== 'social-button--brand').join(' ');
  }

  function applyItemPresentation(item, option = displayedStyle) {
    item.tabIndex = appearanceScenario === 'flexbe' ? -1 : 0;
    if (!item.querySelector('.social-item__selection')) {
      const selection = document.createElement('span');
      selection.className = 'social-item__selection';
      selection.setAttribute('aria-hidden', 'true');
      item.append(selection);
    }
    item.classList.remove(...itemSizes.map((size) => 'btn--size-' + size));
    item.classList.add('btn--size-' + (draftItemLayouts ? draftItemSize : itemSize));
    const layout = (draftItemLayouts ?? itemLayouts).get(itemLayoutKey(option));
    for (const property of itemLayoutProperties) item.style[property] = layout?.[property] ?? '';
    applyShapeStyle(item, option);
  }

  function applyShapeStyle(item, option) {
    const shape = (draftItemShapes ?? itemShapes).get(itemLayoutKey(option));
    for (const state of shapeStates) {
      const values = shape?.[state] ?? {};
      const radius = values.radiusCorners?.map((value) => value + 'px').join(' ')
        ?? (values.radius !== undefined && values.radius !== '' ? (values.radius ?? 0) + 'px' : '');
      const border = values.borderEnabled;
      const borderWidths = border === undefined ? '' : shapeBorderWidths(values, 1).map((value) => value + 'px').join(' ');
      item.style.setProperty(`--shape-${state}-radius`, radius);
      item.style.setProperty(`--shape-${state}-borderWidth`, borderWidths);
      item.style.setProperty(`--shape-${state}-stroke`, border === undefined ? '' : values.stroke || 'solid');
      item.style.setProperty(`--shape-${state}-presetBorder`, border === undefined ? '' : 'transparent');
      for (const [name, unit] of Object.entries(shapeProperties)) {
        const colorProperty = shapeColorProperties.has(name);
        const inherited = colorProperty && state !== 'rest' && values[name] === undefined;
        const value = sel.dataset.colorMode === 'brand' && colorProperty ? undefined :
          inherited ? shape?.rest?.[name] : values[name];
        const color = typeof value === 'object' && value ? socialColorValue(value) : value;
        let cssValue = color;
        if (color && inherited) {
          const tone = `oklch(from ${color} clamp(0, calc((.30 - l) * 1000), 1) 0 0 / alpha)`;
          cssValue = `color-mix(in srgb, ${color} 87.5%, ${tone})`;
          if (state === 'active') cssValue = `color-mix(in srgb, ${cssValue} 80%, transparent)`;
        }
        if (name === 'background' && value === null) cssValue = 'transparent';
        if (name === 'shadow') cssValue = value === null ? '0 0 transparent' : cssValue && shadowCSS(value, cssValue);
        item.style.setProperty(`--shape-${state}-${name}`, cssValue ? cssValue + unit : '');
      }
      const background = values.background === undefined ? shape?.rest?.background : values.background;
      const contrast = sel.dataset.colorMode !== 'brand' ? shapeFillContrast(background) : '';
      item.style.setProperty(`--shape-${state}-fillContrast`, contrast);
      item.style.setProperty(`--shape-${state}-weight`, values.bold === undefined ? '' : values.bold ? '700' : '400');
      item.style.setProperty(`--shape-${state}-italic`, values.italic === undefined ? '' : values.italic ? 'italic' : 'normal');
      const decoration = [values.underline && 'underline', values.strike && 'line-through'].filter(Boolean).join(' ');
      const hasDecoration = values.underline !== undefined || values.strike !== undefined;
      item.style.setProperty(`--shape-${state}-decoration`, hasDecoration ? decoration || 'none' : '');
    }
  }

  function shapeBorderWidths(values, fallback) {
    if (values.borderEnabled === false) return [0, 0, 0, 0];
    return values.borderSides?.map(Number) ?? Array(4).fill(Number(values.borderWidth ?? fallback));
  }

  function shapeFillContrast(background) {
    const hex = typeof background === 'string' ? background : background?.hex;
    const opacity = (background?.opacity ?? 100) / 100;
    if (!hex || !opacity) return '';
    const channels = [1, 3, 5].map((index) => {
      const color = parseInt(hex.slice(index, index + 2), 16);
      // The widget sits on the demo footer's #f7f7f7 background.
      const channel = (color * opacity + 247 * (1 - opacity)) / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    const luminance = channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
    return luminance <= 0.179 ? '#fff' : '#000';
  }

  function positionSocialStyle() {
    if (socialStyle.hidden) return;
    const popup = socialStyle;
    popup.classList.remove('is-above');
    if (activeStyleTrigger === socialStyleToggle && placeInProperties(popup)) return;
    const panel = popup.getBoundingClientRect();
    if (activeStyleTrigger === itemToolbarStyle) {
      const toolbar = socialItemToolbar.getBoundingClientRect();
      const top = Math.max(4, toolbar.top - panel.height - 4);
      const center = toolbar.left + (toolbar.width - panel.width) / 2;
      const left = Math.max(4, Math.min(center, window.innerWidth - panel.width - 4));
      popup.style.left = window.scrollX + left + 'px';
      popup.style.top = window.scrollY + top + 'px';
      return;
    }
    if (activeStyleTrigger !== socialStyleToggle) {
      if (activeStyleTrigger === socialItemColorModeToggle || activeStyleTrigger === socialContentToggle ||
          activeStyleTrigger === socialIconPositionToggle) {
        const iconPosition = activeStyleTrigger === socialIconPositionToggle;
        const anchor = activeStyleTrigger.querySelector(iconPosition ? '.social-icon-position__preview' : '.btn__caption').getBoundingClientRect();
        const alignedElement = popup.querySelector(':scope > :not([hidden]) .social-style__option')
          .querySelector(iconPosition ? 'img' : '.social-style__mode-label');
        const aligned = alignedElement.getBoundingClientRect();
        const left = anchor.left - (aligned.left - panel.left);
        const top = anchor.top + (anchor.height - aligned.height) / 2 - (aligned.top - panel.top);
        popup.style.left = window.scrollX + Math.max(4, Math.min(left, window.innerWidth - panel.width - 4)) + 'px';
        popup.style.top = window.scrollY + Math.max(4, Math.min(top, window.innerHeight - panel.height - 4)) + 'px';
        return;
      }
      const anchor = (activeStyleTrigger === socialColorModeToggle ? socialAppearanceCaption : activeStyleTrigger).getBoundingClientRect();
      const first = popup.querySelector(':scope > :not([hidden]) .social-style__option');
      const sample = (first.firstElementChild ?? first).getBoundingClientRect();
      const centeredLeft = anchor.left + (anchor.width - sample.width) / 2 - (sample.left - panel.left);
      const left = activeStyleTrigger === socialColorModeToggle
        ? Math.min(centeredLeft, activeStyleTrigger.getBoundingClientRect().left - 8) : centeredLeft;
      const top = anchor.top + (anchor.height - sample.height) / 2 - (sample.top - panel.top);
      popup.style.left = window.scrollX + Math.max(4, Math.min(left, window.innerWidth - panel.width - 4)) + 'px';
      popup.style.top = window.scrollY + Math.max(4, Math.min(top, window.innerHeight - panel.height - 4)) + 'px';
      return;
    }
    const toolbar = popup.parentElement.getBoundingClientRect();
    const anchor = socialStyleToggle.getBoundingClientRect();
    const scale = toolbar.width / popup.parentElement.offsetWidth || 1;
    popup.style.left = (anchor.left + anchor.width / 2 - toolbar.left) / scale - popup.offsetWidth / 2 + 'px';
    const page = scroller.getBoundingClientRect();
    const spaceAbove = toolbar.top - page.top;
    const spaceBelow = page.bottom - toolbar.bottom;
    const above = panel.bottom > page.bottom && spaceAbove > spaceBelow;
    popup.classList.toggle('is-above', above);
  }

  function positionConstructorPopup(popup, trigger) {
    if (popup.hidden) return;
    const bounds = constructor.getBoundingClientRect();
    const gap = 8;
    if (popup === socialAdd) {
      const plus = trigger.querySelector('.btn__icon').getBoundingClientRect();
      const heading = $('socialAddTitle');
      const title = heading.getBoundingClientRect();
      const panel = popup.getBoundingClientRect();
      const titleInset = title.left - panel.left + parseFloat(getComputedStyle(heading).paddingLeft);
      const titleCenter = title.top - panel.top + title.height / 2;
      const left = Math.min(plus.left - bounds.left - titleInset, constructor.clientWidth - popup.offsetWidth - gap);
      const top = Math.min(plus.top + plus.height / 2 - bounds.top - titleCenter, constructor.clientHeight - popup.offsetHeight - gap);
      popup.style.left = Math.max(gap, left) + 'px';
      popup.style.top = Math.max(gap, top) + 'px';
      return;
    }
    if (popup === socialList) {
      if (placeInProperties(popup)) return;
      const itemPanel = trigger === socialItemGeneralToggle;
      const anchor = (itemPanel ? selectedSocialItem : sel).getBoundingClientRect();
      const toolbar = itemPanel ? anchor : trigger.closest('.wg__toolbar').getBoundingClientRect();
      const left = pinnedListLeft ?? (itemPanel
        ? Math.min(anchor.right - bounds.left + gap, constructor.clientWidth - popup.offsetWidth - gap)
        : sidePopupLeft(popup, toolbar, 6));
      const anchorOffset = itemPanel ? 0 : trigger === socialListToggle ? 12 : 2;
      const anchorTop = toolbar.top - bounds.top - anchorOffset;
      const finalTop = sizeDrilledIn() ? settingsTop : fitSettingsTop(popup, anchorTop);
      const itemToolbar = socialItemToolbar.getBoundingClientRect();
      const overlapsToolbar = itemPanel && pinnedListLeft === null &&
        finalTop + bounds.top < itemToolbar.bottom && finalTop + bounds.top + popup.offsetHeight > itemToolbar.top &&
        left + bounds.left < itemToolbar.right && left + bounds.left + popup.offsetWidth > itemToolbar.left;
      popup.style.left = (overlapsToolbar ? sidePopupLeft(popup, itemToolbar) : Math.max(gap, left)) + 'px';
      popup.style.top = finalTop + 'px';
      return;
    }
  }

  function positionSocialPopups() {
    positionItemToolbar();
    positionConstructorPopup(socialList, activeListTrigger);
    positionSocialStyle();
    positionConstructorPopup(socialAdd, socialListAdd);
    positionSocialSize();
    positionSocialShadow();
    positionSocialColor();
    positionDimensionMenu();
  }

  function setPopupTrigger(trigger, open) {
    trigger.setAttribute('aria-expanded', String(open));
    if (trigger.classList.contains('tb__btn')) trigger.classList.toggle('is-selected', open);
  }

  function sizeDrilledIn() {
    return activeSizeTrigger === socialItemSizeToggle || activeSizeTrigger === socialWidgetSizeToggle;
  }

  function measureGeneralSettingsHeight() {
    const classes = socialList.className;
    const visibility = socialList.style.visibility;
    const fieldsHidden = socialGeneralFields.hidden;
    const linkRow = $('socialItemLinkRow');
    const linkHidden = linkRow.hidden;
    socialList.style.visibility = 'hidden';
    socialList.classList.remove('social-list--networks', 'social-list--item', 'social-list--style-only');
    socialList.hidden = false;
    socialGeneralFields.hidden = false;
    linkRow.hidden = true;
    const height = socialList.offsetHeight;
    linkRow.hidden = linkHidden;
    socialGeneralFields.hidden = fieldsHidden;
    socialList.hidden = true;
    socialList.className = classes;
    socialList.style.visibility = visibility;
    return height;
  }

  function positionSocialSize() {
    if (socialSize.hidden) return;
    if (placeInProperties(socialSize)) return;
    if (activeSizeTrigger === itemToolbarSize) {
      positionItemPopup(socialSize);
      return;
    }
    const bounds = constructor.getBoundingClientRect();
    if (sizeDrilledIn()) {
      socialSize.style.left = socialList.style.left;
      socialSize.style.top = fitSettingsTop(socialSize) + 'px';
      socialList.style.top = socialSize.style.top;
      return;
    }
    const toolbar = activeSizeTrigger.closest('.wg__toolbar').getBoundingClientRect();
    socialSize.style.left = sidePopupLeft(socialSize, toolbar, 6) + 'px';
    if (appearanceScenario === 'flexbe') {
      const anchorTop = Number.isFinite(settingsTop) ? settingsTop
        : fitPopupTop(socialSize, toolbar.top - bounds.top - 2, measureGeneralSettingsHeight());
      socialSize.style.top = fitSettingsTop(socialSize, anchorTop) + 'px';
      return;
    }
    socialSize.style.top = fitSettingsTop(socialSize, sel.getBoundingClientRect().top - bounds.top) + 'px';
  }

  function fitSettingsTop(popup, anchorTop = settingsTop) {
    settingsTop = fitPopupTop(popup, Number.isFinite(settingsTop) ? settingsTop : anchorTop);
    return settingsTop;
  }

  function fitPopupTop(popup, top, height = popup.offsetHeight) {
    return Math.max(8, Math.min(top, constructor.clientHeight - height - 8));
  }

  function sidePopupLeft(popup, anchor, gap = 8) {
    const bounds = constructor.getBoundingClientRect();
    const left = anchor.left - bounds.left - popup.offsetWidth - gap;
    const right = anchor.right - bounds.left + gap;
    const limit = constructor.clientWidth - popup.offsetWidth - 8;
    return left >= 8 ? left : right <= limit ? right : Math.max(8, Math.min(left, limit));
  }

  function positionItemPopup(popup) {
    const bounds = constructor.getBoundingClientRect();
    const item = selectedSocialItem.getBoundingClientRect();
    const anchorTop = item.top - bounds.top;
    const top = popup === socialSize ? fitSettingsTop(popup, anchorTop) : keepColorTop(fitPopupTop(popup, anchorTop));
    const toolbar = socialItemToolbar.getBoundingClientRect();
    const anchor = top + bounds.top < toolbar.bottom ? toolbar : item;
    popup.style.left = sidePopupLeft(popup, anchor) + 'px';
    popup.style.top = top + 'px';
  }

  const spacingProperties = {
    paddingInline: ['paddingLeft', 'paddingRight'],
    paddingBlock: ['paddingTop', 'paddingBottom'],
    marginInline: ['marginLeft', 'marginRight'],
    marginBlock: ['marginTop', 'marginBottom'],
  };
  const itemLayoutProperties = ['width', 'height', ...Object.values(spacingProperties).flat()];
  const sizeFields = Object.fromEntries([...socialSizeForm.elements].filter((field) => field.name).map((field) => [field.name, field]));
  const spacingGrid = $('socialSpacingGrid');
  const widgetGapField = $('socialWidgetSizeGap');
  const widgetSpacing = $('widgetSpacing');
  function refreshWidgetSpacing() {
    resetSpacingFields(getComputedStyle(sel));
    widgetGapField.value = parseFloat(getComputedStyle(socialItems).gap) || 0;
  }
  widgetGapField.addEventListener('input', () => {
    if (widgetSpacing.parentElement === socialWidgetDimensions && widgetGapField.validity.valid) {
      socialItems.style.gap = widgetGapField.value + 'px';
      updateWidgetDimensions();
    }
  });
  const sizeDimensions = socialSizeForm.querySelector('.social-size__dimensions');
  const sizeAxes = ['width', 'height'];
  const dimensionModeLabels = { auto: 'по контенту', fill: 'заполнить', px: 'px' };
  let activeDimensionTrigger = null;
  const sizeDimensionFields = Object.fromEntries([...sizeDimensions.querySelectorAll('input, select')].map((field) => [field.name, field]));
  const sizeReset = socialSize.querySelector('.pe__reset');
  const spacingToggles = Array.from(socialSizeForm.querySelectorAll('[data-spacing]'));
  let initialSize = new Map();

  // Changing a tab, preset or expanding an editor can change the panel's height.
  const settingsResize = new ResizeObserver(() => {
    positionConstructorPopup(socialList, activeListTrigger);
    positionSocialSize();
  });
  settingsResize.observe(socialList);
  settingsResize.observe(socialSize);

  function readSpacingPair(value) {
    const [first, ...rest] = value.trim().split(/\s*\/\s*/);
    return [first, rest.length ? rest.join(' / ') : first];
  }

  function writeSpacingPair(field, first, second) {
    sizeFields[field].value = first === second ? first : first + ' / ' + second;
  }

  for (const toggle of spacingToggles) {
    toggle.addEventListener('click', () => {
      const group = toggle.dataset.spacing;
      const sides = $(toggle.getAttribute('aria-controls'));
      const expanded = sides.hidden;
      for (const axis of ['Inline', 'Block']) {
        const field = group + axis;
        const [start, end] = spacingProperties[field].map((name) => sizeFields[name]);
        if (expanded) [start.value, end.value] = readSpacingPair(sizeFields[field].value);
        else writeSpacingPair(field, start.value, end.value);
        [start, end, sizeFields[field]].forEach((input) => input.setCustomValidity(''));
      }
      sides.hidden = !expanded;
      sides.previousElementSibling.hidden = expanded;
      toggle.setAttribute('aria-expanded', String(expanded));
      positionSocialSize();
    });
  }

  const placementDirection = $('placementDirection');
  let originalDirection;
  placementDirection.addEventListener('change', previewSocialContent);

  function resetSocialSize() {
    if (!placementDirection.hidden) {
      originalDirection.checked = true;
      previewSocialContent();
    }
    const itemSettings = activeSizeTrigger === socialItemSizeToggle || activeSizeTrigger === itemToolbarSize;
    const target = itemSettings ? itemSizeTarget() : sel;
    const computed = target ? getComputedStyle(target) : null;
    const layout = activeSizeTrigger === itemToolbarSize ? itemLayouts.get(itemLayoutKey(appliedStyle))
      : itemSettings ? draftItemLayouts.get(itemLayoutKey(draftStyle)) : null;
    resetSizeDimensions(target, layout);
    widgetGapField.value = parseFloat(getComputedStyle(socialItems).gap) || 0;
    resetSpacingFields(computed, layout);
    initialSize = new Map(new FormData(socialSizeForm));
    for (const axis of sizeAxes) initialSize.set(axis + 'Mode', sizeDimensionFields[axis + 'Mode'].value);
    sizeReset.disabled = true;
  }

  function resetSpacingFields(computed, layout) {
    for (const [field, [start, end]] of Object.entries(spacingProperties)) {
      const first = String(parseFloat(computed?.[start] ?? layout?.[start]) || 0);
      const second = String(parseFloat(computed?.[end] ?? layout?.[end]) || 0);
      sizeFields[start].value = first;
      sizeFields[end].value = second;
      writeSpacingPair(field, first, second);
      [start, end, field].forEach((name) => sizeFields[name].setCustomValidity(''));
    }
  }

  function resetSizeDimensions(target, layout) {
    for (const axis of sizeAxes) {
      const field = sizeDimensionFields[axis];
      field.value = (axis === 'width' ? target?.offsetWidth : target?.offsetHeight)
        ?? (parseFloat(layout?.[axis]) || itemSizePixels(draftItemSize));
      const value = target?.style[axis] || layout?.[axis];
      const mode = value === '100%' ? 'fill' : value ? 'px' : 'auto';
      const modeField = sizeDimensionFields[axis + 'Mode'];
      modeField.value = mode;
      renderDimensionMode(modeField.nextElementSibling, mode);
      field.closest('.pe__dim').classList.toggle('pe__dim--auto', mode !== 'px');
    }
  }

  function renderDimensionMode(button, mode) {
    button.dataset.mode = mode;
    button.textContent = dimensionModeLabels[mode];
  }

  function closeDimensionMenu(restoreFocus) {
    if (!activeDimensionTrigger) return;
    dimensionMenu.hidden = true;
    setPopupTrigger(activeDimensionTrigger, false);
    if (restoreFocus) activeDimensionTrigger.focus({ preventScroll: true });
    activeDimensionTrigger = null;
  }

  function positionDimensionMenu() {
    if (!activeDimensionTrigger) return;
    const bounds = constructor.getBoundingClientRect();
    const trigger = activeDimensionTrigger.getBoundingClientRect();
    const panel = dimensionMenu.getBoundingClientRect();
    const label = dimensionMenu.querySelector('button.social-style__option').firstElementChild.getBoundingClientRect();
    const left = trigger.left - bounds.left - (label.left - panel.left);
    const top = trigger.top + (trigger.height - label.height) / 2 - bounds.top - (label.top - panel.top);
    dimensionMenu.style.left = Math.max(8, Math.min(left, constructor.clientWidth - dimensionMenu.offsetWidth - 8)) + 'px';
    dimensionMenu.style.top = fitPopupTop(dimensionMenu, top) + 'px';
  }

  function openDimensionMenu(trigger) {
    if (activeDimensionTrigger === trigger) {
      closeDimensionMenu(true);
      return;
    }
    closeDimensionMenu(false);
    closeSocialStyle(false);
    closeSocialColor(false);
    closeSocialShadow(false);
    const width = trigger.dataset.sizeMode === 'width';
    const options = [['px', 'фиксированная (px)'], ['auto', 'по контенту (auto)']];
    if (width) {
      options.splice(1, 0, ['percent', 'относительная (%)']);
      options.push(['fill', 'заполнить']);
    }
    const axisLabel = width ? 'ширину' : 'высоту';
    const createOption = ([mode, text]) => {
      const option = document.createElement('button');
      option.className = 'social-style__option';
      option.type = 'button';
      option.setAttribute('aria-disabled', 'true');
      option.setAttribute('aria-pressed', String(mode === trigger.dataset.mode));
      const label = document.createElement('span');
      label.textContent = text;
      option.append(label);
      return option;
    };
    const heading = document.createElement('div');
    heading.className = 'social-dimension-menu__heading';
    heading.textContent = 'Добавить';
    dimensionMenu.lastElementChild.replaceChildren(...options.map(createOption), heading,
      createOption(['min', 'Min ' + axisLabel]), createOption(['max', 'Max ' + axisLabel]));
    dimensionMenu.setAttribute('aria-label', width ? 'Режим ширины' : 'Режим высоты');
    activeDimensionTrigger = trigger;
    dimensionMenu.hidden = false;
    setPopupTrigger(trigger, true);
    positionDimensionMenu();
    dimensionMenu.querySelector('.social-style__close').focus({ preventScroll: true });
  }

  for (const trigger of constructor.querySelectorAll('[data-size-mode]')) {
    trigger.addEventListener('click', () => openDimensionMenu(trigger));
  }
  dimensionMenu.querySelector('.social-style__close').addEventListener('click', () => closeDimensionMenu(true));

  function readSizeDimensions(layout, initial) {
    for (const axis of sizeAxes) {
      const mode = sizeDimensionFields[axis + 'Mode'].value;
      const value = sizeDimensionFields[axis].value;
      if (mode === initial.get(axis + 'Mode') && value === initial.get(axis)) continue;
      layout[axis] = mode === 'fill' ? '100%' : mode === 'px' ? value + 'px' : '';
    }
  }

  function itemSizeTarget() {
    return activeSizeTrigger === itemToolbarSize || activeListTrigger === socialItemGeneralToggle
      ? selectedSocialItem : socialItems.querySelector('.social-item:not([hidden])');
  }

  function closeSocialSize(restoreFocus, save = true) {
    if (socialSize.hidden) return;
    closeDimensionMenu(false);
    const drilledIn = sizeDrilledIn();
    if (save && socialSizeForm.checkValidity()) saveSocialSize(false);
    if (!placementDirection.hidden) {
      socialWidgetDimensions.prepend(...directionControls);
      socialWidgetDimensions.append(widgetSpacing);
      placementDirection.hidden = true;
      directionControls[0].textContent = 'Расположение';
      $('socialSizeTitle').textContent = 'Размер';
      refreshWidgetSpacing();
    }
    socialSize.hidden = true;
    setPopupTrigger(activeSizeTrigger, false);
    socialList.style.visibility = '';
    if (restoreFocus) activeSizeTrigger.focus({ preventScroll: true });
    activeSizeTrigger = socialSizeToggle;
    if (drilledIn) positionConstructorPopup(socialList, activeListTrigger);
    else settingsTop = Infinity;
  }

  function openSocialSize({ currentTarget: trigger }) {
    if (!socialSize.hidden && trigger === activeSizeTrigger) {
      closeSocialSize(true);
      return;
    }
    closeSocialSize(false);
    closeSocialStyle(false);
    closeSocialAdd(false);
    closeSocialColor();
    const drilledIn = trigger === socialItemSizeToggle || trigger === socialWidgetSizeToggle;
    if (drilledIn) socialList.style.visibility = 'hidden';
    else closeSocialList(false);
    activeSizeTrigger = trigger;
    if (trigger === socialWidgetSizeToggle && socialWidgetDimensions.classList.contains('is-proposal')) {
      originalDirection = socialDirectionControl.querySelector(':checked');
      $('socialSizeTitle').textContent = 'Расположение';
      directionControls[0].textContent = 'Направление';
      placementDirection.append(...directionControls);
      placementDirection.hidden = false;
      socialSizeForm.append(widgetSpacing);
    }
    const showWidgetGap = appearanceScenario === 'flexbe' &&
      (trigger === socialWidgetSizeToggle || trigger === socialSizeToggle);
    widgetGapField.closest('.social-size__gap').hidden = !showWidgetGap;
    widgetGapField.disabled = !showWidgetGap;
    if (trigger === itemToolbarSize) {
      draftItemSize = itemSize;
      updateItemSizeButtons();
    }
    socialSizeHeaderSteps.hidden = trigger !== socialItemSizeToggle && trigger !== itemToolbarSize;
    socialSize.querySelector('.pe__back').hidden = trigger === itemToolbarSize;
    resetSocialSize();
    socialSize.classList.toggle('is-drilled-in', drilledIn);
    socialSize.hidden = false;
    setPopupTrigger(trigger, true);
    positionSocialSize();
    socialSize.focus({ preventScroll: true });
  }
  socialSizeToggle.addEventListener('click', openSocialSize);
  socialItemSizeToggle.addEventListener('click', openSocialSize);
  socialWidgetSizeToggle.addEventListener('click', openSocialSize);
  socialSize.querySelector('.pe__back').addEventListener('click', () => {
    if (sizeDrilledIn()) {
      closeSocialSize(true);
      return;
    }
    const left = parseFloat(socialSize.style.left);
    const top = parseFloat(socialSize.style.top);
    openSocialList({ currentTarget: socialGeneralToggle }, { left, top });
  });
  socialSize.querySelector('.pe__close').addEventListener('click', () => closeSocialSize(true));
  sizeReset.addEventListener('click', resetSocialSize);
  socialSizeForm.addEventListener('input', ({ target }) => {
    target.setCustomValidity('');
    sizeReset.disabled = false;
  });
  sizeDimensions.addEventListener('input', ({ target }) => {
    if (sizeAxes.includes(target.name)) sizeDimensionFields[target.name + 'Mode'].value = 'px';
    for (const axis of sizeAxes) {
      const modeField = sizeDimensionFields[axis + 'Mode'];
      renderDimensionMode(modeField.nextElementSibling, modeField.value);
      sizeDimensionFields[axis].closest('.pe__dim').classList.toggle('pe__dim--auto', modeField.value !== 'px');
    }
  });
  socialSizeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!saveSocialSize(true)) return;
    const widgetDrill = activeSizeTrigger === socialWidgetSizeToggle;
    closeSocialSize(true, false);
    if (!widgetDrill) toBottom();
  });

  function saveSocialSize(reportErrors) {
    const spacing = [];
    for (const [field, properties] of Object.entries(spacingProperties)) {
      const group = field.startsWith('padding') ? 'padding' : 'margin';
      const expanded = spacingToggles.find((toggle) => toggle.dataset.spacing === group).getAttribute('aria-expanded') === 'true';
      const inputs = expanded ? properties.map((name) => sizeFields[name]) : [sizeFields[field]];
      const parts = expanded ? inputs.map((input) => input.value.trim()) : readSpacingPair(inputs[0].value);
      if (parts.every((part, index) => part === initialSize.get(properties[index]))) continue;
      const values = parts.map(Number);
      const invalid = values.findIndex((value, index) => !parts[index] || !Number.isFinite(value) || (group === 'padding' && value < 0));
      if (invalid !== -1) {
        const input = expanded ? inputs[invalid] : inputs[0];
        if (reportErrors) {
          input.setCustomValidity(expanded ? 'Введите число.' : 'Введите одно число или два числа через «/».');
          input.reportValidity();
        }
        return false;
      }
      spacing.push([properties, values]);
    }
    const fromItemToolbar = activeSizeTrigger === itemToolbarSize;
    const layouts = fromItemToolbar ? itemLayouts : draftItemLayouts;
    const style = fromItemToolbar ? appliedStyle : draftStyle;
    const key = fromItemToolbar || activeSizeTrigger === socialItemSizeToggle ? itemLayoutKey(style) : null;
    const layout = key ? { ...layouts.get(key) } : sel.style;
    for (const [properties, [first, second = first]] of spacing) {
      layout[properties[0]] = first + 'px';
      layout[properties[1]] = second + 'px';
    }
    readSizeDimensions(layout, initialSize);
    if (key) {
      layouts.set(key, layout);
      renderWidgetStyle(style);
    } else {
      if (!widgetGapField.disabled && widgetGapField.value !== initialSize.get('gap')) {
        socialItems.style.gap = widgetGapField.value + 'px';
      }
      updateWidgetDimensions();
    }
    return true;
  }

  const colorFields = socialColorForm.elements;
  const colorReset = socialColor.querySelector('.pe__reset');
  const defaultShadow = { hex: '#000000', opacity: 6, x: 0, y: 0, blur: 8, spread: 0 };
  const customColorPanel = $('socialColorCustom');
  const colorPreviewButton = socialColor.querySelector('.social-color__current');
  const colorPlane = customColorPanel.querySelector('.social-color__plane');
  const hueSlider = customColorPanel.querySelector('.social-color__hue');
  const alphaSlider = customColorPanel.querySelector('.social-color__alpha');
  const recentColors = [];
  let pickerHue = 0;
  let pickerSaturation = 0;
  let pickerValue = 0;
  const defaultSocialColor = getComputedStyle(sel).getPropertyValue('--social-default-color').trim();
  const colorPresets = [
    { hex: '#f6733c', token: 'primary' }, { hex: '#313d74' }, { hex: '#0ca52b' },
    { hex: '#edb64b' }, { hex: '#dc190e' }, { hex: '#6554b6' }, { hex: '#333333', token: 'ink' },
    { hex: defaultSocialColor }, { hex: '#2562aa', token: 'link' },
    { hex: '#000000', opacity: 50 },
    { hex: '#fff7f2', pastel: true }, { hex: '#f3f6fe', pastel: true }, { hex: '#f2fff5', pastel: true },
    { hex: '#fffaf0', pastel: true }, { hex: '#fff4f4', pastel: true }, { hex: '#f6f2ff', pastel: true },
    { hex: '#ffffff', token: 'surface' },
  ];

  function socialColorValue(color) {
    if (!color) return '';
    if (color.opacity === 100) return color.hex;
    return `color-mix(in srgb, ${color.hex} ${color.opacity}%, transparent)`;
  }

  function renderSocialColor(element, color) {
    element.style.setProperty('--social-color-preview', socialColorValue(color));
  }

  function renderItemColor(color) {
    const opacity = (color?.opacity ?? 100) + '%';
    constructor.style.setProperty('--brand-opacity', opacity);
    socialStyle.style.setProperty('--brand-opacity', opacity);
    const value = socialColorValue(color);
    for (const element of [sel, ...buttonStylePreviews, socialStyle]) {
      element.style.setProperty('--social-item-color', value);
    }
    renderSocialColor(socialToolbarColorToggle, color);
    renderSocialColor(socialItemToolbar, color);
  }

  function updateColorModeControls() {
    const branded = draftItemColorMode === 'brand';
    socialColorToggle.hidden = branded && !hasWidgetAppearance();
    socialItemColorLabel.hidden = branded && appearanceScenario !== 'advanced-v2' && !hasWidgetAppearance();
    updateAppearanceCaption();
    socialItemColorModeToggle.querySelector('.btn__caption').textContent = branded ? 'Брендированный' : 'Свой';
    for (const preview of buttonStylePreviews) preview.dataset.colorMode = draftItemColorMode;
    socialButtonPresets.dataset.colorMode = draftItemColorMode;
  }

  function updateAppearanceCaption() {
    const branded = draftItemColorMode === 'brand';
    if (hasWidgetAppearance()) {
      const preset = matchStyleOption(socialStyleGroupedPresets, draftStyle, branded)
        ?? matchStyleOption(socialStyleSwitchPresets, draftStyle);
      const label = preset?.dataset.shortLabel ?? draftStyle.getAttribute('aria-label');
      socialAppearanceCaption.textContent = label;
    } else {
      socialAppearanceCaption.textContent = branded ? 'Брендированное' : 'Свое';
    }
  }

  let socialColorTop = Infinity;
  let draggedColorPosition = null;
  const socialColorHead = socialColor.querySelector('.pe__head');

  socialColorHead.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || event.target.closest('button, input, a')) return;
    event.preventDefault();
    const { pointerId, clientX, clientY } = event;
    const scale = socialColor.getBoundingClientRect().width / socialColor.offsetWidth || 1;
    const left = parseFloat(socialColor.style.left);
    const top = parseFloat(socialColor.style.top);
    socialColorHead.setPointerCapture(pointerId);
    socialColorHead.classList.add('is-dragging');
    const move = (pointer) => {
      draggedColorPosition = {
        left: left + (pointer.clientX - clientX) / scale,
        top: top + (pointer.clientY - clientY) / scale,
      };
      positionSocialColor();
    };
    socialColorHead.addEventListener('pointermove', move);
    socialColorHead.addEventListener('lostpointercapture', () => {
      socialColorHead.removeEventListener('pointermove', move);
      socialColorHead.classList.remove('is-dragging');
    }, { once: true });
  });

  function keepColorTop(top) {
    socialColorTop = Math.min(socialColorTop, top);
    return socialColorTop;
  }

  function positionSocialColor() {
    if (socialColor.hidden) return;
    if (!draggedColorPosition && activeColorTrigger === socialToolbarColorToggle && placeInProperties(socialColor)) return;
    if (draggedColorPosition) {
      const inBody = socialColor.parentElement === document.body;
      const x = inBody ? window.scrollX : 0;
      const y = inBody ? window.scrollY : 0;
      const width = inBody ? window.innerWidth : constructor.clientWidth;
      const height = inBody ? window.innerHeight : constructor.clientHeight;
      const { left, top } = draggedColorPosition;
      socialColor.style.left = Math.max(x + 4, Math.min(left, x + width - socialColor.offsetWidth - 4)) + 'px';
      draggedColorPosition.top = Math.max(y + 4, Math.min(top, y + height - socialColor.offsetHeight - 4));
      socialColor.style.top = draggedColorPosition.top + 'px';
      return;
    }
    const bounds = constructor.getBoundingClientRect();
    const styleSwatch = activeColorTrigger === socialStyleCustomSwatch || activeColorTrigger === socialStyleSingleColorSwatch;
    const anchor = activeColorTrigger.getBoundingClientRect();
    const offset = 4;
    if (activeColorTrigger.dataset.widgetColor) {
      const bottom = Math.min(bounds.bottom, document.documentElement.clientHeight);
      socialColor.style.left = anchor.left - bounds.left + 'px';
      socialColor.style.top = keepColorTop(Math.min(anchor.top, bottom - socialColor.offsetHeight) - bounds.top) + 'px';
      return;
    }
    if (styleSwatch) {
      const current = socialColor.querySelector('.social-color__current').getBoundingClientRect();
      const panel = socialColor.getBoundingClientRect();
      const left = anchor.left + anchor.width / 2 - (current.left - panel.left) - current.width / 2;
      const top = anchor.top + anchor.height / 2 - (current.top - panel.top) - current.height / 2;
      if (socialColor.parentElement === document.body) {
        socialColor.style.left = window.scrollX + Math.max(4, Math.min(left, window.innerWidth - panel.width - 4)) + 'px';
        socialColor.style.top = keepColorTop(window.scrollY + Math.max(4, Math.min(top, window.innerHeight - panel.height - 4))) + 'px';
        return;
      }
      socialColor.style.left = Math.max(0, Math.min(left - bounds.left, constructor.clientWidth - socialColor.offsetWidth)) + 'px';
      socialColor.style.top = keepColorTop(Math.max(0, Math.min(top - bounds.top, constructor.clientHeight - socialColor.offsetHeight))) + 'px';
      return;
    }
    if (activeColorTrigger === itemToolbarColor) {
      positionItemPopup(socialColor);
      return;
    }
    if (activeColorTrigger === socialToolbarColorToggle) {
      const toolbar = activeColorTrigger.closest('.wg__toolbar').getBoundingClientRect();
      const left = Math.min(anchor.left - bounds.left, constructor.clientWidth - socialColor.offsetWidth);
      const top = toolbar.top - bounds.top - socialColor.offsetHeight - 4;
      socialColor.style.left = Math.max(0, left) + 'px';
      socialColor.style.top = keepColorTop(Math.max(0, top)) + 'px';
      return;
    }
    const left = Math.min(anchor.left - bounds.left - offset, constructor.clientWidth - socialColor.offsetWidth);
    const top = Math.min(anchor.top - bounds.top - offset, constructor.clientHeight - socialColor.offsetHeight);
    socialColor.style.left = Math.max(0, left) + 'px';
    socialColor.style.top = keepColorTop(Math.max(0, top)) + 'px';
  }

  let initialSocialColor;

  function closeSocialColor(restoreFocus, save = true) {
    if (socialColor.hidden) return;
    const color = save ? readSocialColorFields() : null;
    if (color && (color.hex !== initialSocialColor?.hex || color.opacity !== initialSocialColor?.opacity)) {
      applySocialColor(normalizeSocialColor(color), restoreFocus);
      return;
    }
    socialColor.hidden = true;
    socialColorTop = Infinity;
    draggedColorPosition = null;
    showCustomColor(false);
    if (socialColor.parentElement !== constructor) constructor.append(socialColor);
    setPopupTrigger(activeColorTrigger, false);
    if (restoreFocus) (activeColorTrigger === socialStyleCustomSwatch || activeColorTrigger === socialStyleSingleColorSwatch ? activeStyleTrigger : activeColorTrigger).focus({ preventScroll: true });
    activeColorTrigger = socialColorToggle;
  }

  function setPickerBrand(branded) {
    socialColor.dataset.brand = String(branded);
    colorFields.hex.disabled = branded;
    colorFields.hex.placeholder = branded ? '' : '#';
  }

  function updateSocialColorFields(color, branded = false) {
    setPickerBrand(branded);
    colorFields.hex.value = branded ? '#00000' : color.hex.toUpperCase();
    colorFields.opacity.value = color.opacity;
    previewSocialColorFields();
    if (!customColorPanel.hidden && !branded) syncCustomColor(color);
  }

  function readSocialColorFields() {
    const hex = '#' + colorFields.hex.value.trim().replace(/^#/, '').toLowerCase();
    const opacity = colorFields.opacity.valueAsNumber;
    if (colorFields.hex.disabled) return colorFields.opacity.validity.valid ? { hex: null, opacity } : null;
    if (!/^#[0-9a-f]{6}$/.test(hex) || !colorFields.opacity.validity.valid) return null;
    return { hex, opacity };
  }

  function previewSocialColorFields() {
    const color = readSocialColorFields();
    colorFields.hex.setCustomValidity('');
    if (!color) return;
    if (color.hex) renderSocialColor(socialColor, color);
    socialColor.style.setProperty('--preview-opacity', color.opacity / 100);
    const reset = socialColorResetValue();
    colorReset.disabled = color.hex === reset.hex && color.opacity === reset.opacity;
  }

  function socialColorResetValue() {
    const widgetProperty = activeColorTrigger.dataset.widgetColor;
    if (activeColorTrigger === shadowColorButton || (widgetProperty ?? activeColorTrigger.dataset.shapePicker) === 'shadow') return defaultShadow;
    if (widgetProperty) return { hex: widgetProperty === 'border' ? '#d0d4d7' : socialToken('surface') || '#ffffff', opacity: 100 };
    return activeColorTrigger.dataset.shapePicker && draftItemColor
      ? draftItemColor : { hex: defaultSocialColor, opacity: 100 };
  }

  function normalizeSocialColor(color) {
    return color.hex === defaultSocialColor && color.opacity === 100 &&
      activeColorTrigger !== shadowColorButton && !activeColorTrigger.dataset.shapePicker && !activeColorTrigger.dataset.widgetColor ? null : color;
  }

  function setSocialColorMode(mode, toolbar) {
    draftItemColorMode = mode;
    if (toolbar) itemColorMode = mode;
    sel.dataset.colorMode = mode;
    updateColorModeControls();
    renderWidgetStyle(toolbar ? appliedStyle : draftStyle);
  }

  function applySocialColor(color, restoreFocus = true) {
    if (!customColorPanel.hidden && color?.hex) {
      const previous = recentColors.findIndex(({ hex, opacity }) => hex === color.hex && opacity === color.opacity);
      if (previous !== -1) recentColors.splice(previous, 1);
      recentColors.unshift(color);
      recentColors.length = Math.min(recentColors.length, 6);
    }
    if (activeColorTrigger === shadowColorButton) {
      closeSocialColor(restoreFocus, false);
      applyShadowEditor({ ...shadowEditorValue, ...color });
      return;
    }
    const widgetProperty = activeColorTrigger.dataset.widgetColor;
    if (widgetProperty) {
      closeSocialColor(false, false);
      widgetShape = { ...widgetShape, [widgetProperty]: color };
      if (widgetProperty === 'border' && !widgetShape.borderEnabled) {
        widgetShape = { ...widgetShape, borderEnabled: true, borderWidth: '1', borderSides: undefined };
      }
      renderWidgetProperties();
      applyWidgetAppearance();
      if (restoreFocus) widgetProperties.querySelector(`[data-widget-color="${widgetProperty}"]`).focus({ preventScroll: true });
      return;
    }
    const property = activeColorTrigger.dataset.shapePicker;
    if (property) {
      const changes = { [property]: color };
      if (property === 'border' && activeColorTrigger.dataset.borderEnabled === 'true') {
        Object.assign(changes, { borderEnabled: true, borderWidth: '1', borderSides: undefined });
      }
      const restoreBorderFocus = activeColorTrigger.dataset.borderEnabled === 'true';
      closeSocialColor(restoreFocus && !restoreBorderFocus, false);
      if (property === 'icon' && shapeState === 'rest' && draftItemColorMode === 'custom' &&
          !editingWidgetAppearance() && styleClasses(draftStyle).includes('btn--link')) {
        // У стиля без заливки и рамки иконка задаёт общий цвет.
        setDraftItemColor(color);
      } else {
        editShapeFields(changes);
      }
      openedShapeProperties.delete(property);
      renderShapeFields();
      if (!socialShapeSettings.hidden) positionConstructorPopup(socialList, activeListTrigger);
      if (restoreFocus && restoreBorderFocus) socialShapeForm.querySelector('.social-shape__swatch[data-shape-picker="border"]').focus({ preventScroll: true });
      return;
    }
    const styleSwatch = activeColorTrigger === socialStyleCustomSwatch || activeColorTrigger === socialStyleSingleColorSwatch;
    const toolbar = activeColorTrigger === socialToolbarColorToggle || activeColorTrigger === itemToolbarColor ||
      (styleSwatch && activeStyleTrigger === socialStyleToggle);
    if (hasWidgetAppearance()) {
      const branded = color?.hex === null;
      if (branded) color = { hex: (toolbar ? itemColor : draftItemColor)?.hex ?? defaultSocialColor, opacity: color.opacity };
      setSocialColorMode(branded ? 'brand' : 'custom', toolbar);
      if (styleSwatch && !socialStyle.hidden) {
        renderAppearanceStyleMenu(toolbar ? appliedStyle : draftStyle, draftItemColorMode);
      }
    }
    if (toolbar) {
      itemColor = color;
      renderSocialColor(socialColorToggle, color);
      renderItemColor(color);
    } else setDraftItemColor(color);
    closeSocialColor(restoreFocus, false);
  }

  function setDraftItemColor(color) {
    draftItemColor = color;
    renderSocialColor(socialColorToggle, color);
    renderItemColor(color);
  }

  function renderColorPresets(property) {
    const presets = property === 'text'
      ? colorPresets.filter(({ opacity, pastel }) => opacity === undefined && !pastel)
      : colorPresets;
    $('socialColorPalette').replaceChildren(...presets.map(({ hex: fallback, opacity, token }) => {
      const value = token && socialToken(token);
      const hex = /^#[\da-f]{6}$/i.test(value) ? value : fallback;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'pe__pal';
      button.setAttribute('aria-label', opacity === undefined ? hex : `${hex}, ${opacity}%`);
      if (opacity !== undefined) {
        const preview = document.createElement('span');
        preview.className = 'pe__swatch--alpha social-color__preset-alpha';
        preview.setAttribute('aria-hidden', 'true');
        preview.style.setProperty('--pe-color', hex);
        preview.style.setProperty('--pe-alpha', opacity + '%');
        button.append(preview);
      } else {
        button.style.setProperty('--pe-color', hex);
      }
      button.addEventListener('click', () => {
        applySocialColor({ hex, opacity: opacity ?? readSocialColorFields()?.opacity ?? 100 });
      });
      return button;
    }));
  }

  function openSocialColor({ currentTarget: trigger }) {
    if (!socialColor.hidden && activeColorTrigger === trigger) {
      closeSocialColor(true);
      return;
    }
    closeSocialColor(false);
    const styleSwatch = trigger === socialStyleCustomSwatch || trigger === socialStyleSingleColorSwatch;
    if (!styleSwatch) closeSocialStyle(false);
    closeSocialAdd(false);
    closeSocialSize(false);
    const fromToolbar = trigger === socialToolbarColorToggle || trigger === itemToolbarColor ||
      (styleSwatch && activeStyleTrigger === socialStyleToggle);
    if (fromToolbar) closeSocialList(false);
    activeColorTrigger = trigger;
    const widgetProperty = trigger.dataset.widgetColor;
    const property = trigger.dataset.shapePicker || widgetProperty;
    renderColorPresets(property);
    const shapeTitles = { border: 'Границы', background: 'Фон', shadow: 'Тень', text: 'Текст', icon: 'Иконка' };
    $('socialColorTitle').textContent = shapeTitles[property] ?? 'Цвет';
    const activeColor = trigger === shadowColorButton ? shadowEditorValue :
      widgetProperty ? widgetShape[widgetProperty] ?? socialColorResetValue() : property
      ? { hex: trigger.dataset.hex || socialColorResetValue().hex, opacity: Number(trigger.dataset.opacity ?? 100) }
      : (fromToolbar ? itemColor : draftItemColor) ?? socialColorResetValue();
    const brandAvailable = hasWidgetAppearance() && !property && trigger !== shadowColorButton;
    $('socialColorBrand').hidden = !brandAvailable;
    updateSocialColorFields(activeColor, brandAvailable && sel.dataset.colorMode === 'brand');
    initialSocialColor = readSocialColorFields();
    if (styleSwatch && socialStyle.parentElement === document.body) document.body.append(socialColor);
    socialColor.hidden = false;
    setPopupTrigger(trigger, true);
    positionSocialColor();
    (colorFields.hex.disabled ? colorFields.opacity : colorFields.hex).focus({ preventScroll: true });
  }
  socialToolbarColorToggle.addEventListener('click', openSocialColor);
  function activateCustomStyleSwatch() {
    const customMode = socialStyleSwitchPresets.querySelector('[name="socialStylePreviewColor"][value="custom"]');
    if (!customMode.checked) {
      customMode.checked = true;
      customMode.dispatchEvent(new Event('change', { bubbles: true }));
      return;
    }
    openSocialColor({ currentTarget: socialStyleCustomSwatch });
  }
  socialStyleCustomSwatch.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    activateCustomStyleSwatch();
  });
  socialStyleCustomSwatch.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    activateCustomStyleSwatch();
  });
  socialStyleSingleColorSwatch.addEventListener('click', openSocialColor);
  socialColorToggle.addEventListener('click', openSocialColor);
  for (const trigger of socialShapeForm.querySelectorAll('.social-shape__swatch')) {
    trigger.addEventListener('click', trigger.dataset.shapePicker === 'shadow' ? openSocialShadow : openSocialColor);
  }
  socialColor.querySelector('.pe__close').addEventListener('click', () => closeSocialColor(true));
  colorReset.addEventListener('click', () => updateSocialColorFields(socialColorResetValue()));
  $('socialColorBrand').addEventListener('click', () => applySocialColor({ hex: null, opacity: colorFields.opacity.validity.valid ? colorFields.opacity.valueAsNumber : 100 }));
  function showCustomColor(open) {
    customColorPanel.hidden = !open;
    socialColor.querySelector('.social-color__presets').hidden = open;
    colorPreviewButton.setAttribute('aria-expanded', String(open));
    if (!open) return;
    const current = readSocialColorFields();
    const color = current?.hex ? current : {
      hex: draftItemColor?.hex ?? itemColor?.hex ?? defaultSocialColor,
      opacity: current?.opacity ?? 100,
    };
    if (colorFields.hex.disabled) updateSocialColorFields(color);
    syncCustomColor(color);
    const history = customColorPanel.querySelector('.social-color__history');
    history.hidden = recentColors.length === 0;
    history.querySelector('.pe__palette').replaceChildren(...recentColors.map((recent) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'pe__swatch';
      button.setAttribute('aria-label', `${recent.hex.toUpperCase()}, ${recent.opacity}%`);
      button.style.setProperty('--pe-color', socialColorValue(recent));
      button.addEventListener('click', () => updateSocialColorFields(recent));
      return button;
    }));
    positionSocialColor();
    colorPlane.focus({ preventScroll: true });
  }

  function drawCustomColor(hex, opacity) {
    customColorPanel.style.setProperty('--picker-hue', `hsl(${pickerHue} 100% 50%)`);
    customColorPanel.style.setProperty('--picker-color', hex);
    customColorPanel.style.setProperty('--picker-x', `${pickerSaturation * 100}%`);
    customColorPanel.style.setProperty('--picker-y', `${(1 - pickerValue) * 100}%`);
    hueSlider.value = Math.min(359, Math.round(pickerHue));
    alphaSlider.value = opacity;
  }

  function syncCustomColor({ hex, opacity }) {
    const [red, green, blue] = hex.slice(1).match(/../g).map((channel) => parseInt(channel, 16) / 255);
    pickerValue = Math.max(red, green, blue);
    const spread = pickerValue - Math.min(red, green, blue);
    pickerSaturation = pickerValue ? spread / pickerValue : 0;
    if (spread) {
      const sector = pickerValue === red ? (green - blue) / spread
        : pickerValue === green ? 2 + (blue - red) / spread : 4 + (red - green) / spread;
      pickerHue = (sector * 60 + 360) % 360;
    }
    drawCustomColor(hex, opacity);
  }

  function changeCustomColor() {
    const channel = (offset) => {
      const sector = (offset + pickerHue / 60) % 6;
      const coefficient = Math.max(0, Math.min(sector, 4 - sector, 1));
      return Math.round(255 * pickerValue * (1 - pickerSaturation * coefficient)).toString(16).padStart(2, '0');
    };
    const hex = '#' + [5, 3, 1].map(channel).join('');
    colorFields.hex.value = hex.toUpperCase();
    colorFields.opacity.value = alphaSlider.value;
    drawCustomColor(hex, alphaSlider.value);
    previewSocialColorFields();
  }

  $('socialColorOther').addEventListener('click', () => showCustomColor(true));
  colorPreviewButton.addEventListener('click', () => {
    if (customColorPanel.hidden) showCustomColor(true);
  });
  customColorPanel.querySelector('.pe__back').addEventListener('click', () => {
    showCustomColor(false);
    positionSocialColor();
    $('socialColorOther').focus({ preventScroll: true });
  });
  const clampColor = (value) => Math.min(1, Math.max(0, value));
  function selectPlaneColor(event) {
    const bounds = colorPlane.getBoundingClientRect();
    pickerSaturation = clampColor((event.clientX - bounds.left) / bounds.width);
    pickerValue = clampColor(1 - (event.clientY - bounds.top) / bounds.height);
    changeCustomColor();
  }
  colorPlane.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    colorPlane.setPointerCapture(event.pointerId);
    selectPlaneColor(event);
  });
  colorPlane.addEventListener('pointermove', (event) => {
    if (colorPlane.hasPointerCapture(event.pointerId)) selectPlaneColor(event);
  });
  colorPlane.addEventListener('keydown', (event) => {
    const steps = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowDown: [0, -1], ArrowUp: [0, 1] };
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    pickerSaturation = clampColor(pickerSaturation + step[0] / 100);
    pickerValue = clampColor(pickerValue + step[1] / 100);
    changeCustomColor();
  });
  hueSlider.addEventListener('input', () => {
    pickerHue = hueSlider.valueAsNumber;
    changeCustomColor();
  });
  alphaSlider.addEventListener('input', () => {
    const color = readSocialColorFields();
    colorFields.opacity.value = alphaSlider.value;
    if (color?.hex) drawCustomColor(color.hex, alphaSlider.value);
    previewSocialColorFields();
  });
  socialColorForm.addEventListener('input', ({ target }) => {
    if (target !== colorFields.hex && target !== colorFields.opacity) return;
    previewSocialColorFields();
    const color = readSocialColorFields();
    if (color?.hex && !customColorPanel.hidden) syncCustomColor(color);
  });
  socialColorForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const color = readSocialColorFields();
    if (!color) {
      colorFields.hex.setCustomValidity('Введите HEX-код из шести символов.');
      colorFields.hex.reportValidity();
      return;
    }
    applySocialColor(normalizeSocialColor(color));
  });

  function closeSocialAdd(restoreFocus) {
    socialAdd.hidden = true;
    setPopupTrigger(socialListAdd, false);
    if (restoreFocus) socialListAdd.focus({ preventScroll: true });
  }

  function openSocialAdd() {
    if (!socialAdd.hidden) {
      closeSocialAdd(true);
      return;
    }
    closeSocialStyle(false);
    closeSocialSize(false);
    socialAdd.hidden = false;
    setPopupTrigger(socialListAdd, true);
    positionConstructorPopup(socialAdd, socialListAdd);
    socialAdd.querySelector('.social-add__item').focus({ preventScroll: true });
  }
  socialAdd.querySelector('.social-add__close').addEventListener('click', () => closeSocialAdd(true));
  socialAddMore.addEventListener('click', () => {
    const expanded = socialAddExtra.hidden;
    socialAddExtra.hidden = !expanded;
    socialAddMore.setAttribute('aria-expanded', String(expanded));
    socialAddMore.setAttribute('aria-label', expanded ? 'Скрыть дополнительные соцсети' : 'Показать ещё соцсети');
    socialAddMore.firstElementChild.hidden = expanded;
    socialAddMore.lastElementChild.hidden = !expanded;
    if (expanded) {
      positionConstructorPopup(socialAdd, socialListAdd);
      socialAddExtra.querySelector('.social-add__item').focus({ preventScroll: true });
    }
  });

  socialAdd.addEventListener('click', (event) => {
    const option = event.target.closest('[data-network]');
    if (!option || socialList.hidden) return;
    const label = option.lastElementChild.textContent;
    const button = document.createElement('button');
    button.type = 'button';
    button.classList.add('btn', 'btn--size-xl', 'social-item', ...styleClasses(displayedStyle));
    button.classList.toggle('social-button--brand', sel.dataset.colorMode === 'brand');
    button.setAttribute('aria-label', label);
    button.dataset.network = option.dataset.network;
    button.dataset.manual = 'true';

    const icon = document.createElement('span');
    icon.className = 'btn__icon';
    icon.setAttribute('aria-hidden', 'true');
    const path = 'assets/iconsSocial/' + option.dataset.network + '.svg';
    if (location.protocol === 'file:') {
      const image = document.createElement('img');
      image.src = path;
      image.alt = '';
      icon.append(image);
    } else {
      icon.classList.add('social-item__mask');
      icon.style.setProperty('--social-icon', 'url("' + path + '")');
    }
    const caption = document.createElement('span');
    caption.className = 'btn__caption';
    caption.hidden = true;
    caption.textContent = label;
    button.append(icon, caption);
    renderItemContent(button, currentItemContent());
    applyItemPresentation(button);
    const entry = { button, value: '', hidden: false, manual: true };
    listDraft.push(entry);
    renderSocialList();
    closeSocialAdd(false);
    socialListRows.lastElementChild.querySelector('.social-list__link').click();
  });

  function resetSocialList() {
    restoreWidgetItems();
    draftRemovedItem = removedItem;
    listDraft = readListEntries(socialItems.children);
    socialListContext.value = sel.dataset.context ?? demoContext;
    setSocialListContext(socialListContext.value, true);
  }

  function readListEntries(buttons) {
    return Array.from(buttons, (button) => ({
      button, value: button.dataset.link || '', hidden: button.hidden,
      newTab: button.dataset.newTab === 'true',
      name: button.dataset.name, manual: button.dataset.manual === 'true',
    }));
  }

  function restoreWidgetItems() {
    if (!savedWidgetItems) return;
    const current = [...socialItems.children];
    if (current.length !== savedWidgetItems.length || current.some((button, index) => button !== savedWidgetItems[index])) {
      socialItems.replaceChildren(...savedWidgetItems);
    }
  }

  function removeListItem(entry) {
    if (socialListContext.value) {
      if (draftRemovedItem) return;
      draftRemovedItem = takeListItem(listDraft, entry);
    } else {
      takeListItem(listDraft, entry);
    }
    renderSocialList();
    updateWidgetDimensions();
    socialListAdd.focus({ preventScroll: true });
  }

  function takeListItem(entries, entry) {
    const index = entries.indexOf(entry);
    entries.splice(index, 1);
    entry.button.remove();
    return { entry, index };
  }

  function addListItem() {
    if (!draftRemovedItem || socialListContext.value) {
      openSocialAdd();
      return;
    }
    const { entry, index } = draftRemovedItem;
    draftRemovedItem = null;
    listDraft.splice(index, 0, entry);
    if (savedWidgetItems.includes(entry.button) || removedItem?.entry.button === entry.button) {
      const originalIndex = savedWidgetItems.indexOf(entry.button);
      const next = originalIndex >= 0 ? savedWidgetItems[originalIndex + 1] : socialItems.children[index];
      socialItems.insertBefore(entry.button, next ?? null);
      applyItemPresentation(entry.button);
    }
    renderSocialList();
  }

  function setSocialListContext(value, reposition = false) {
    closeSocialAdd(false);
    draggedListEntry = null;
    const bound = Boolean(value);
    const hadContext = Boolean(socialListContext.value);
    socialListContext.value = value;
    socialListContext.disabled = bound;
    socialListContextValue.textContent = bound ? `[${value}]` : '';
    socialListContextValue.hidden = !bound;
    socialListContextPicker.disabled = bound;
    socialListClearContext.hidden = !bound;
    socialList.classList.toggle('has-list-context', bound);
    $('socialHeadValue').textContent = bound ? `[${value.split('.').at(-1)}]` : '';
    $('socialHeadValue').title = value;
    if (hadContext && !bound) {
      const manualNetworks = new Set(['vkontakte', 'max', 'ok']);
      listDraft = listDraft
        .filter((entry) => manualNetworks.has(entry.button.dataset.network))
        .map((entry) => ({ ...entry, button: entry.button.cloneNode(true) }));
      draftRemovedItem = null;
    }
    if (!hadContext && bound) {
      listDraft = readListEntries(contextWidgetItems);
      draftRemovedItem = null;
      socialItems.replaceChildren(...contextWidgetItems);
      const content = currentItemContent();
      for (const button of contextWidgetItems) {
        applyItemPresentation(button);
        renderItemContent(button, content);
      }
      updateWidgetDimensions();
    }
    updateSocialListToggle(value);
    renderSocialList(reposition);
  }

  function updateSocialListToggle(value) {
    socialListToggleIcon.textContent = value ? '\uEA6E' : '\uE708';
    socialListToggleIcon.classList.toggle('social-context-icon', Boolean(value));
    socialListToggleCaption.textContent = value.split('.').at(-1).trim() || 'Соцсети';
  }

  function selectSocialListContext() {
    setSocialListContext(demoContext);
  }

  socialListContext.addEventListener('click', selectSocialListContext);
  socialListContext.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    selectSocialListContext();
  });
  socialListContextPicker.addEventListener('click', selectSocialListContext);
  function bindListContext() {
    setSocialListContext(demoContext, true);
    (socialList.classList.contains('social-list--header') ? $('socialHeadClear') : socialListClearContext).focus({ preventScroll: true });
  }
  $('socialHeadPicker').addEventListener('click', bindListContext);
  $('socialFooterPicker').addEventListener('click', bindListContext);
  $('socialHeadClear').addEventListener('click', () => {
    setSocialListContext('', true);
    socialListAdd.focus({ preventScroll: true });
  });
  socialListClearContext.addEventListener('click', () => {
    setSocialListContext('', true);
    socialListAdd.focus({ preventScroll: true });
  });

  function renderSocialList(reposition = true) {
    const bound = Boolean(socialListContext.value);
    if (!bound) {
      socialItems.replaceChildren(...listDraft.map((entry) => entry.button));
      const content = currentItemContent();
      for (const entry of listDraft) {
        entry.button.hidden = entry.hidden;
        applyItemPresentation(entry.button);
        renderItemContent(entry.button, content);
      }
    }
    const allowContextAdd = bound && itemScenario === 'always-add';
    socialListManual.hidden = bound && itemScenario === 'hide-with-context';
    footerAdd.hidden = socialListAdd === headerAdd || (bound && (!allowContextAdd || socialList.classList.contains('social-list--footer')));
    footerAdd.setAttribute('aria-haspopup', !bound && draftRemovedItem ? 'false' : 'dialog');
    $('socialListEmpty').hidden = bound || listDraft.length > 0;
    socialListRows.replaceChildren();
    listDraft.forEach((entry) => {
      const readonly = bound && !(entry.manual && allowContextAdd);
      const label = entry.name || entry.button.getAttribute('aria-label');
      const network = entry.button.dataset.network;
      const row = document.createElement('div');
      row.className = 'social-list__row';
      row.classList.toggle('is-readonly', readonly);
      row.classList.toggle('is-disabled', entry.hidden);
      const icon = document.createElement('img');
      const listIcon = ['vkontakte', 'ok', 'telegram'].includes(network);
      icon.src = (listIcon ? 'assets/social-list/' : 'assets/iconsSocial/') + network + '.svg';
      icon.alt = '';
      icon.draggable = false;
      const iconSlot = document.createElement('span');
      iconSlot.className = 'social-list__icon';
      iconSlot.append(icon);
      const link = document.createElement(readonly ? 'span' : 'button');
      link.className = 'social-list__link';
      link.textContent = entry.value;
      link.title = entry.value;
      row.append(iconSlot, link);
      socialListRows.append(row);
      if (readonly) return;
      link.type = 'button';
      link.draggable = !bound;
      if (!bound) link.setAttribute('aria-keyshortcuts', 'ArrowUp ArrowDown');
      link.addEventListener('keydown', (event) => {
        if (bound) return;
        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
        event.preventDefault();
        const index = listDraft.indexOf(entry) + (event.key === 'ArrowUp' ? -1 : 1);
        if (index >= 0 && index < listDraft.length) {
          moveListEntry(entry, index);
          link.focus({ preventScroll: true });
        }
      });
      link.addEventListener('dragstart', ({ dataTransfer }) => {
        if (bound) return;
        draggedListEntry = entry;
        dataTransfer.effectAllowed = 'move';
        dataTransfer.setData('application/x-social-list-item', String(listDraft.indexOf(entry)));
        dataTransfer.setDragImage(row, 12, row.offsetHeight / 2);
      });
      link.addEventListener('dragend', () => { draggedListEntry = null; });
      row.addEventListener('dragover', (event) => {
        if (!draggedListEntry) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
        if (draggedListEntry === entry) return;
        const from = listDraft.indexOf(draggedListEntry);
        const to = listDraft.indexOf(entry);
        const { top, height } = row.getBoundingClientRect();
        const lowerHalf = event.clientY >= top + height / 2;
        if ((from < to) === lowerHalf) moveListEntry(draggedListEntry, to);
      });
      row.addEventListener('drop', (event) => {
        if (!draggedListEntry) return;
        event.preventDefault();
        draggedListEntry = null;
      });
      setupListLinkEditor(row, link, entry, label);
    });
    if (reposition) positionConstructorPopup(socialList, activeListTrigger);
  }

  function setupListLinkEditor(row, link, entry, label) {
    const input = document.createElement('input');
    input.className = 'social-list__input';
    input.type = 'text';
    input.inputMode = 'url';
    input.placeholder = 'https://';
    input.spellcheck = false;
    input.setAttribute('aria-label', 'Ссылка · ' + label);
    input.hidden = true;

    const actions = document.createElement('div');
    actions.className = 'social-list__actions';
    const open = document.createElement('a');
    open.textContent = '\uE63C';
    open.setAttribute('aria-label', 'Открыть ссылку · ' + label);
    open.target = '_blank';
    open.rel = 'noopener noreferrer';

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'social-list__remove';
    remove.textContent = '\uE65C';
    remove.setAttribute('aria-label', 'Удалить · ' + label);
    remove.disabled = Boolean(socialListContext.value && draftRemovedItem);
    remove.addEventListener('click', () => removeListItem(entry));
    actions.append(open);
    actions.append(remove);

    const editActions = document.createElement('div');
    editActions.className = 'social-list__actions social-list__actions--edit';
    editActions.hidden = true;
    const done = document.createElement('button');
    done.type = 'button';
    done.className = 'pe__done pe__done--m';
    done.textContent = '\uE75E';
    done.setAttribute('aria-label', 'Сохранить ссылку · ' + label);
    const paleDone = done.cloneNode(true);
    paleDone.classList.add('social-list__done-pale');
    done.hidden = true;
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.textContent = '\uE66C';
    cancel.setAttribute('aria-label', 'Отменить редактирование · ' + label);
    editActions.append(done, paleDone, cancel);
    row.append(input, actions, editActions);

    let originalValue;
    function updateLink() {
      link.textContent = entry.value || 'https://';
      link.title = entry.value;
      link.setAttribute('aria-label', ['Изменить ссылку', label, entry.value].filter(Boolean).join(' · '));
      link.classList.toggle('is-empty', !entry.value);
      const url = URL.canParse(entry.value) ? new URL(entry.value) : null;
      if (url && ['https:', 'http:'].includes(url.protocol)) {
        open.href = url.href;
        open.removeAttribute('aria-disabled');
      } else {
        open.removeAttribute('href');
        open.setAttribute('aria-disabled', 'true');
      }
    }

    function finishEdit(save, restoreFocus) {
      if (input.hidden) return;
      entry.value = save ? input.value.trim() : originalValue;
      updateLink();
      input.hidden = editActions.hidden = true;
      link.hidden = actions.hidden = false;
      if (restoreFocus) link.focus({ preventScroll: true });
    }

    updateLink();
    link.addEventListener('click', () => {
      originalValue = entry.value;
      input.value = entry.value;
      link.hidden = actions.hidden = true;
      input.hidden = editActions.hidden = false;
      input.focus({ preventScroll: true });
    });
    input.addEventListener('input', () => { entry.value = input.value; });
    for (const button of [done, paleDone]) {
      button.addEventListener('click', () => finishEdit(true, true));
    }
    cancel.addEventListener('click', () => finishEdit(false, true));
    row.addEventListener('focusout', (event) => {
      if (!row.contains(event.relatedTarget)) finishEdit(true, false);
    });
    row.addEventListener('keydown', (event) => {
      if (input.hidden) return;
      if (event.key === 'Escape' || (event.key === 'Enter' && event.target === input)) {
        event.preventDefault();
        event.stopPropagation();
        finishEdit(event.key === 'Enter', true);
      }
    });
  }

  function moveListEntry(entry, index) {
    const from = listDraft.indexOf(entry);
    const rows = socialListRows.children;
    const source = rows[from];
    // Keep the native drag source connected while its neighbours move around it.
    if (from < index) {
      for (let position = from; position < index; position++) source.before(source.nextElementSibling);
    } else {
      for (let position = from; position > index; position--) source.after(source.previousElementSibling);
    }
    listDraft.splice(from, 1);
    listDraft.splice(index, 0, entry);
    socialItems.replaceChildren(...listDraft.map((item) => item.button));
  }

  function generalSettingsTitle() {
    if (activeListTrigger === socialItemGeneralToggle) return selectedSocialItem.getAttribute('aria-label');
    if (activeListTrigger !== socialStyleToggle) return 'Соцсети';
    return appearanceScenario === 'advanced-v2' || hasWidgetAppearance() ? 'Оформление' : 'Стиль';
  }

  function renderShapeFields() {
    const widget = editingWidgetAppearance();
    if (!widget) {
      socialItems.dataset.shapePreview = shapeState;
      socialShapeSettings.dataset.shapePreview = shapeState;
      for (const item of socialItems.children) {
        item.classList.toggle('is-hover', shapeState === 'hover');
        item.classList.toggle('is-active', shapeState === 'active');
      }
    }
    const values = widget ? widgetShape : draftItemShapes.get(itemLayoutKey(draftStyle))?.[shapeState] ?? {};
    const sample = socialItems.querySelector('.social-item:not([hidden])') ?? socialItemStyle;
    const css = getComputedStyle(widget ? socialItems : sample);
    const icon = getComputedStyle(sample.querySelector('.btn__icon'));
    const caption = getComputedStyle(sample.querySelector('.btn__caption'));
    const square = sample.classList.contains('btn--square');
    const edges = getComputedStyle(sample, '::after');
    const fill = !widget && square ? getComputedStyle(sample, '::before') : css;
    const presetBorder = readShapeColor((square ? edges : css).boxShadow.match(/(?:rgba?|color)\([^)]+\)/)?.[0] ?? '',
      square ? Number(edges.opacity) : 1);
    const hasPresetBorder = Boolean(presetBorder);
    const widths = shapeBorderWidths(values, (values.borderEnabled ?? hasPresetBorder) ? 1 : 0);
    const borderEnabled = usesV2BrandBorder() || (values.borderEnabled ?? widths.some((width) => width > 0));
    const accent = draftItemColor?.hex ?? defaultSocialColor;
    const corners = shapeCorners.map((corner) => parseFloat(css['border' + corner[0].toUpperCase() + corner.slice(1) + 'Radius']) || 0);
    const defaults = {
      radius: corners.every((value) => value === corners[0]) ? corners[0] : '',
      border: borderEnabled ? (widget || values.borderEnabled
        ? readShapeColor(widget ? css.borderTopColor : edges.borderTopColor) : presetBorder) ?? accent : '',
      borderWidth: widths.every((value) => value === widths[0]) ? widths[0] : '',
      background: readShapeColor(fill.backgroundColor, Number(fill.opacity)),
      shadow: readShapeColor(css.boxShadow.match(/(?:rgba?|color)\([^)]+\)/g)?.at(-1) ?? ''),
      family: css.fontFamily.split(',')[0].trim().replace(/["']/g, ''),
      fontSize: parseFloat(css.fontSize),
      iconSize: parseFloat(icon.width),
      gap: parseFloat(css.columnGap) || 0,
      text: readShapeColor(css.color) ?? accent,
      icon: readShapeColor(icon.color) ?? accent,
      bold: Number(css.fontWeight) >= 600,
      italic: css.fontStyle === 'italic',
      underline: caption.textDecorationLine.includes('underline'),
      strike: caption.textDecorationLine.includes('line-through'),
    };
    shapeCorners.forEach((corner, index) => { defaults[corner] = corners[index]; });
    shapeSides.forEach((side, index) => { defaults[side] = widths[index]; });

    for (const field of socialShapeForm.elements) {
      if (!field.name) continue;
      const value = values[field.name] ?? defaults[field.name];
      if (field.type === 'checkbox') field.checked = Boolean(value);
      else {
        field.value = value ?? '';
        if (field.type === 'select-one' && field.selectedIndex === -1) field.value = '';
      }
    }
    for (const swatch of socialShapeForm.querySelectorAll('.social-shape__swatch')) {
      const property = swatch.dataset.shapePicker;
      const value = values[property] || defaults[property];
      const color = typeof value === 'string' ? { hex: value, opacity: 100 } : value;
      renderPropertySwatch(swatch, color, property);
    }
    for (const button of socialShapeSettings.querySelectorAll('[data-shape-state]')) {
      button.setAttribute('aria-pressed', String(button.dataset.shapeState === shapeState));
    }
    renderShapeGeometry(socialShapeForm, borderEnabled, values.stroke || 'solid');
    const populated = {
      radius: values.radius != null || corners.some((value) => value > 0),
      border: borderEnabled,
      background: Boolean(values.background || defaults.background),
      shadow: Boolean(values.shadow || defaults.shadow),
    };
    for (const chip of shapeChips.children) {
      const { shapeChip: property } = chip.dataset;
      const colorHidden = draftItemColorMode === 'brand' && (property === 'background' || property === 'shadow');
      const optional = !widget && !colorHidden && !populated[property] && !openedShapeProperties.has(property);
      socialShapeForm.querySelector(`[data-shape-property="${property}"]`).hidden = optional || (!widget && colorHidden);
      chip.hidden = !optional;
    }
    shapeChips.hidden = [...shapeChips.children].every((chip) => chip.hidden);
  }

  function renderPropertySwatch(swatch, color, property) {
    swatch.classList.toggle('is-empty', !color);
    swatch.dataset.hex = color?.hex ?? '';
    swatch.dataset.opacity = color?.opacity ?? 100;
    const circle = swatch.querySelector('.social-shape__color');
    const alpha = Boolean(color && property === 'shadow' && color.opacity < 100);
    circle.classList.toggle('pe__swatch--alpha', alpha);
    circle.style.setProperty('--pe-color', alpha ? color.hex : socialColorValue(color));
    circle.style.setProperty('--pe-alpha', alpha ? color.opacity + '%' : '');
    const code = swatch.querySelector('.social-shape__hex');
    if (!code) return;
    swatch.style.setProperty('--swatch-selected-color', socialColorValue(color));
    const opacity = alpha ? ', ' + color.opacity / 100 : '';
    code.textContent = color ? color.hex.toUpperCase() + opacity : '';
    code.hidden = !color;
  }

  let activeShadowTrigger = null;
  let shadowEditorValue;
  let initialShadow;
  const shadowSliders = [...socialShadow.querySelectorAll('[data-shadow-range]')];
  const shadowNumbers = Object.fromEntries([...socialShadow.querySelectorAll('[data-shadow-value]')]
    .map((input) => [input.dataset.shadowValue, input]));
  const shadowReset = socialShadow.querySelector('.pe__reset');

  function shadowCSS(shadow, color = socialColorValue(shadow)) {
    const { x = 0, y = 0, blur = 8, spread = 0 } = shadow;
    return `${x}px ${y}px ${blur}px ${spread}px ${color}`;
  }

  function positionSocialShadow() {
    if (!activeShadowTrigger || socialShadow.hidden) return;
    const bounds = constructor.getBoundingClientRect();
    const anchor = activeShadowTrigger.getBoundingClientRect();
    const panel = socialShadow.getBoundingClientRect();
    const swatch = shadowColorButton.getBoundingClientRect();
    const left = Math.min(anchor.left - bounds.left - (swatch.left - panel.left),
      constructor.clientWidth - socialShadow.offsetWidth - 8);
    socialShadow.style.left = Math.max(8, left) + 'px';
    socialShadow.style.top = fitPopupTop(socialShadow, anchor.top - bounds.top - (swatch.top - panel.top)) + 'px';
  }

  function renderShadowEditor(editing = null) {
    renderPropertySwatch(shadowColorButton, shadowEditorValue, 'shadow');
    for (const slider of shadowSliders) {
      const { shadowRange: name } = slider.dataset;
      const number = shadowNumbers[name];
      slider.value = shadowEditorValue[name];
      const min = Number(slider.min);
      slider.style.setProperty('--p', (slider.valueAsNumber - min) / (Number(slider.max) - min) * 100 + '%');
      if (number !== editing) number.value = shadowEditorValue[name];
    }
    shadowReset.disabled = Object.keys(defaultShadow).every((key) => shadowEditorValue[key] === initialShadow[key]);
  }

  function openSocialShadow({ currentTarget: trigger }) {
    if (trigger === activeShadowTrigger) {
      closeSocialShadow(true);
      return;
    }
    closeSocialShadow(false);
    closeSocialColor(false);
    closeSocialStyle(false);
    const widget = trigger.dataset.widgetColor || editingWidgetAppearance();
    const states = draftItemShapes?.get(itemLayoutKey(draftStyle));
    const value = widget ? widgetShape.shadow : states?.[shapeState]?.shadow ?? states?.rest?.shadow;
    const color = trigger.dataset.hex
      ? { hex: trigger.dataset.hex, opacity: Number(trigger.dataset.opacity) } : defaultShadow;
    activeShadowTrigger = trigger;
    initialShadow = { ...defaultShadow, ...value, hex: color.hex, opacity: color.opacity };
    shadowEditorValue = initialShadow;
    renderShadowEditor();
    socialShadow.hidden = false;
    setPopupTrigger(trigger, true);
    positionSocialShadow();
    shadowColorButton.focus({ preventScroll: true });
  }

  function applyShadowEditor(shadow, editing) {
    shadowEditorValue = shadow;
    if (activeShadowTrigger.dataset.widgetColor) {
      widgetShape = { ...widgetShape, shadow };
      renderWidgetProperties();
      applyWidgetAppearance();
    } else {
      editShapeFields({ shadow });
      renderShapeFields();
    }
    renderShadowEditor(editing);
  }

  function closeSocialShadow(restoreFocus) {
    if (!activeShadowTrigger) return;
    if (activeColorTrigger === shadowColorButton) closeSocialColor(false);
    socialShadow.hidden = true;
    setPopupTrigger(activeShadowTrigger, false);
    if (restoreFocus) activeShadowTrigger.focus({ preventScroll: true });
    activeShadowTrigger = null;
  }

  shadowColorButton.addEventListener('click', openSocialColor);
  socialShadow.querySelector('.pe__done').addEventListener('click', () => closeSocialShadow(true));
  socialShadow.querySelector('.pe__close').addEventListener('click', () => closeSocialShadow(true));
  shadowReset.addEventListener('click', () => applyShadowEditor(initialShadow));
  socialShadow.addEventListener('input', ({ target }) => {
    const key = target.dataset.shadowRange ?? target.dataset.shadowValue;
    if (!key || !target.validity.valid || !Number.isFinite(target.valueAsNumber)) return;
    applyShadowEditor({ ...shadowEditorValue, [key]: target.valueAsNumber }, target);
  });
  socialShadow.addEventListener('change', ({ target }) => {
    if (target.dataset.shadowValue) renderShadowEditor();
  });

  function readShapeColor(color, opacity = 1) {
    if (/^#[0-9a-f]{6}$/i.test(color)) return { hex: color, opacity: Math.round(opacity * 100) };
    const rgb = color.match(/^rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)\s*(?:,\s*([\d.]+))?\)$/);
    const srgb = color.match(/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\)$/);
    const channels = rgb ?? srgb;
    if (!channels || Number(channels[4]) === 0) return undefined;
    const hex = '#' + channels.slice(1, 4).map((part) => Math.round(Number(part) * (srgb ? 255 : 1)).toString(16).padStart(2, '0')).join('');
    return { hex, opacity: Math.round(Number(channels[4] ?? 1) * opacity * 100) };
  }

  function renderShapeGeometry(root, borderEnabled, stroke) {
    const radius = root.querySelector('[data-shape-property="radius"]');
    const border = root.querySelector('.social-shape__border');
    const cornersOpen = radius.querySelector('.social-shape__expand').getAttribute('aria-expanded') === 'true';
    const sidesToggle = border.querySelector('.social-shape__expand');
    const sidesOpen = sidesToggle.getAttribute('aria-expanded') === 'true';
    radius.querySelector('.social-shape__radius').hidden = cornersOpen;
    radius.querySelector('.social-shape__corners').hidden = !cornersOpen;
    border.querySelector('.social-shape__swatch').hidden = !borderEnabled;
    border.querySelector('.social-shape__stroke').hidden = !borderEnabled;
    border.querySelector('[data-border-enabled="false"]').hidden = !borderEnabled || (root === socialShapeForm && usesV2BrandBorder());
    border.querySelector('.social-shape__border-width').hidden = !borderEnabled || sidesOpen;
    border.querySelector('.social-shape__sides').hidden = !borderEnabled || !sidesOpen;
    sidesToggle.hidden = !borderEnabled;
    const lineButton = border.querySelector('.social-shape__line-button');
    lineButton.querySelector('img').hidden = stroke !== 'dashed';
    lineButton.querySelector('span').hidden = stroke === 'dashed';
    lineButton.setAttribute('aria-label', stroke === 'dashed' ? 'Тип границы: пунктир' : 'Тип границы: сплошная линия');
    for (const option of border.querySelectorAll('[data-stroke]')) {
      option.setAttribute('aria-pressed', String(option.dataset.stroke === stroke));
    }
  }

  function openSocialShape({ currentTarget: trigger }) {
    closeSocialStyle(false);
    closeSocialColor();
    activeShapeTrigger = trigger;
    if (trigger === socialAppearanceToggle) {
      const common = $('socialShapeCommon');
      common.append($('socialCompactStyle'), ...socialContentRow);
      common.hidden = false;
      shapeChips.before(sizeDimensions, spacingGrid);
      spacingGrid.classList.add('pe__card');
      shapeLayoutEntry = new Map(draftItemLayouts);
      refreshShapeSize();
    }
    socialShapeForm.querySelector('[data-shape-picker="shadow"]').disabled = false;
    resetGeometryControls();
    socialShapeSettings.dataset.colorMode = draftItemColorMode;
    shapeEntry = draftItemShapes.get(itemLayoutKey(draftStyle));
    shapeEntryColor = draftItemColor;
    renderShapeFields();
    socialListBody.hidden = true;
    socialShapeSettings.hidden = false;
    socialListBack.hidden = false;
    $('socialListTitle').textContent = trigger === socialAppearanceToggle ? 'Оформление' : 'Кнопка';
    setPopupTrigger(trigger, true);
    positionConstructorPopup(socialList, activeListTrigger);
    socialListBack.focus({ preventScroll: true });
  }

  function resetGeometryControls() {
    shapeState = 'rest';
    openedShapeProperties.clear();
    $('shapeStrokeMenu').hidden = true;
    for (const control of socialShapeForm.querySelectorAll('.social-shape__expand, .social-shape__line-button')) {
      control.setAttribute('aria-expanded', 'false');
    }
  }

  function applyWidgetAppearance() {
    const { radius, radiusCorners, borderEnabled, stroke, border, background, shadow } = widgetShape;
    const style = socialItems.style;
    style.borderRadius = radiusCorners?.map((corner) => corner + 'px').join(' ') || (radius ? radius + 'px' : '');
    style.borderStyle = borderEnabled ? stroke || 'solid' : '';
    style.borderWidth = borderEnabled ? shapeBorderWidths(widgetShape, 1).map((width) => width + 'px').join(' ') : '';
    style.borderColor = borderEnabled && border ? socialColorValue(border) : '';
    style.backgroundColor = background ? socialColorValue(background) : '';
    style.boxShadow = shadow ? shadowCSS(shadow) : '';
    updateColorModeControls();
    updateWidgetDimensions();
    positionSocialPopups();
  }

  for (const source of socialShapeForm.querySelectorAll('[data-shape-property]')) {
    const row = source.cloneNode(true);
    row.dataset.widgetProperty = source.dataset.shapeProperty;
    for (const control of row.querySelectorAll('[id]')) {
      row.querySelector(`[aria-controls="${control.id}"]`).setAttribute('aria-controls', control.id + 'Widget');
      control.id += 'Widget';
    }
    const swatch = row.querySelector('[data-shape-picker]');
    if (swatch) {
      swatch.dataset.widgetColor = swatch.dataset.shapePicker;
      delete swatch.dataset.shapePicker;
      if (row.dataset.widgetProperty === 'shadow') swatch.disabled = false;
    }
    row.querySelector('.social-shape__clear').dataset.widgetClear = row.dataset.widgetProperty;
    widgetProperties.append(row);
  }

  function renderWidgetProperties() {
    const corners = widgetShape.radiusCorners ?? Array(4).fill(widgetShape.radius ?? 0);
    const sides = shapeBorderWidths(widgetShape, 1);
    const uniformValue = (values) => values.every((value) => value === values[0]) ? values[0] : '';
    const values = { radius: uniformValue(corners), borderWidth: uniformValue(sides) };
    shapeCorners.forEach((corner, index) => { values[corner] = corners[index]; });
    shapeSides.forEach((side, index) => { values[side] = sides[index]; });
    for (const field of widgetProperties.querySelectorAll('input')) field.value = values[field.name];
    renderShapeGeometry(widgetProperties, Boolean(widgetShape.borderEnabled), widgetShape.stroke || 'solid');
    let hasProperties = false;
    for (const row of widgetProperties.children) {
      const property = row.dataset.widgetProperty;
      const enabled = property === 'border' ? widgetShape.borderEnabled : widgetShape[property] !== undefined ||
        (property === 'radius' && Boolean(widgetShape.radiusCorners));
      row.hidden = !enabled;
      widgetAppearanceChips.querySelector(`[data-widget-chip="${property}"]`).hidden = Boolean(enabled) && appearanceScenario === 'flexbe';
      const swatch = row.querySelector('[data-widget-color]');
      if (swatch) renderPropertySwatch(swatch, widgetShape[property], property);
      hasProperties ||= Boolean(enabled);
    }
    widgetProperties.hidden = appearanceScenario !== 'flexbe' || !hasProperties;
    widgetAppearanceChips.hidden = !widgetAppearanceChips.querySelector('[data-widget-chip]:not([hidden])');
  }

  widgetAppearanceChips.addEventListener('click', ({ target }) => {
    const chip = target.closest('[data-widget-chip]');
    if (!chip || appearanceScenario !== 'flexbe') return;
    if (chip.dataset.widgetColor) {
      openSocialColor({ currentTarget: chip });
      return;
    }
    const { widgetChip: property } = chip.dataset;
    widgetShape = { ...widgetShape, [property]: property === 'shadow' ? defaultShadow : '0' };
    renderWidgetProperties();
    applyWidgetAppearance();
    widgetProperties.querySelector(property === 'shadow' ? '[data-widget-color="shadow"]' : '[name="radius"]').focus({ preventScroll: true });
  });

  widgetProperties.addEventListener('click', ({ target }) => {
    const button = target.closest('button');
    if (!button) return;
    const lineButton = button.matches('.social-shape__line-button');
    updateShapeStrokeMenu(widgetProperties, lineButton);
    if (lineButton) return;
    if (button.dataset.widgetColor) {
      const open = button.dataset.widgetColor === 'shadow' ? openSocialShadow : openSocialColor;
      open({ currentTarget: button });
      return;
    }
    if (button.matches('.social-shape__expand')) {
      toggleShapeEdges(button);
      renderWidgetProperties();
      positionConstructorPopup(socialList, activeListTrigger);
      return;
    }
    if (button.dataset.stroke) {
      widgetShape = { ...widgetShape, stroke: button.dataset.stroke };
      renderWidgetProperties();
      applyWidgetAppearance();
      widgetProperties.querySelector('.social-shape__line-button').focus({ preventScroll: true });
      return;
    }
    const property = button.closest('[data-widget-property]').dataset.widgetProperty;
    widgetShape = { ...widgetShape, ...clearShapeProperty(property, true) };
    const expand = button.closest('[data-widget-property]').querySelector('.social-shape__expand');
    expand?.setAttribute('aria-expanded', 'false');
    renderWidgetProperties();
    applyWidgetAppearance();
    widgetAppearanceChips.querySelector(`[data-widget-chip="${property}"]`).focus({ preventScroll: true });
  });

  widgetProperties.addEventListener('input', ({ target }) => {
    if (!target.name || !target.validity.valid || target.value === '') return;
    widgetShape = { ...widgetShape, ...readShapeField(widgetProperties, target) };
    applyWidgetAppearance();
  });

  widgetProperties.addEventListener('change', ({ target }) => {
    if (target.name) renderWidgetProperties();
  });

  function closeSocialShape(restoreFocus) {
    if (socialShapeSettings.hidden) return;
    closeDimensionMenu(false);
    closeSocialShadow(false);
    if (activeColorTrigger.dataset.shapePicker || activeColorTrigger === socialColorToggle) closeSocialColor(false);
    if (activeShapeTrigger === socialAppearanceToggle) {
      closeSocialStyle(false);
      socialLayoutStyle.append($('socialCompactStyle'));
      socialAppearanceToggle.after(...socialContentRow);
      $('socialShapeCommon').hidden = true;
      socialSizeForm.prepend(sizeDimensions);
      widgetGapField.closest('.social-size__gap').before(spacingGrid);
      spacingGrid.classList.remove('pe__card');
      if (widgetSpacing.parentElement === socialWidgetDimensions) refreshWidgetSpacing();
    }
    socialShapeForm.querySelector('[data-shape-picker="shadow"]').disabled = true;
    socialShapeSettings.hidden = true;
    socialListBody.hidden = false;
    socialListBack.hidden = true;
    $('socialListTitle').textContent = generalSettingsTitle();
    delete socialItems.dataset.shapePreview;
    delete socialShapeSettings.dataset.shapePreview;
    for (const item of socialItems.children) item.classList.remove('is-hover', 'is-active');
    setPopupTrigger(activeShapeTrigger, false);
    if (restoreFocus) {
      positionConstructorPopup(socialList, activeListTrigger);
      activeShapeTrigger.focus({ preventScroll: true });
    }
    activeShapeTrigger = socialItemShapeToggle;
  }

  function editShapeFields(changes) {
    if (editingWidgetAppearance()) {
      widgetShape = { ...widgetShape, ...changes };
      applyWidgetAppearance();
      return;
    }
    const key = itemLayoutKey(draftStyle);
    const shape = draftItemShapes.get(key);
    const values = { ...shape?.[shapeState], ...changes };
    draftItemShapes.set(key, { ...shape, [shapeState]: values });
    renderWidgetStyle(draftStyle);
  }

  function clearShapeProperty(property, widget = editingWidgetAppearance()) {
    if (property === 'radius') return { radius: widget ? undefined : null, radiusCorners: undefined };
    if (property === 'border') return { borderEnabled: false, border: undefined, borderWidth: undefined, borderSides: undefined, stroke: undefined };
    return { [property]: widget ? undefined : null };
  }

  function refreshShapeSize() {
    const target = itemSizeTarget();
    const layout = draftItemLayouts.get(itemLayoutKey(draftStyle));
    resetSizeDimensions(target, layout);
    resetSpacingFields(target ? getComputedStyle(target) : null, layout);
  }

  spacingGrid.addEventListener('input', ({ target }) => {
    const widget = spacingGrid.parentElement === widgetSpacing && widgetSpacing.parentElement === socialWidgetDimensions;
    if ((!widget && spacingGrid.parentElement !== socialShapeSettings) || !target.name) return;
    const properties = spacingProperties[target.name] ?? [target.name];
    const raw = properties.length === 2 ? readSpacingPair(target.value) : [target.value.trim()];
    const values = raw.map(Number);
    const isPadding = target.name.startsWith('padding');
    if (values.some((value, index) => !raw[index] || !Number.isFinite(value) || (isPadding && value < 0))) return;
    if (widget) {
      properties.forEach((property, index) => { sel.style[property] = values[index] + 'px'; });
      updateWidgetDimensions();
      return;
    }
    const key = itemLayoutKey(draftStyle);
    const layout = { ...draftItemLayouts.get(key) };
    properties.forEach((property, index) => { layout[property] = values[index] + 'px'; });
    draftItemLayouts.set(key, layout);
    renderWidgetStyle(draftStyle);
    resetSizeDimensions(itemSizeTarget(), layout);
  });
  spacingGrid.addEventListener('change', () => {
    if (spacingGrid.parentElement === socialShapeSettings) refreshShapeSize();
  });

  sizeDimensions.addEventListener('input', ({ target }) => {
    if (sizeDimensions.parentElement !== socialShapeSettings || !target.validity.valid) return;
    const key = itemLayoutKey(draftStyle);
    const layout = { ...draftItemLayouts.get(key) };
    const axis = target.name.replace(/Mode$/, '');
    layout[axis] = sizeDimensionFields[axis + 'Mode'].value === 'px' ? sizeDimensionFields[axis].value + 'px' : '';
    draftItemLayouts.set(key, layout);
    renderWidgetStyle(draftStyle);
  });

  function toggleShapeEdges(button) {
    button.setAttribute('aria-expanded', String(button.getAttribute('aria-expanded') !== 'true'));
  }

  function updateShapeStrokeMenu(root, toggle = false) {
    const menu = root.querySelector('.social-shape__stroke-menu');
    const lineButton = root.querySelector('.social-shape__line-button');
    menu.hidden = !toggle || !menu.hidden;
    lineButton.setAttribute('aria-expanded', String(!menu.hidden));
  }

  function readShapeField(root, field) {
    const { name, value } = field;
    const read = (key) => root.querySelector(`[name="${key}"]`);
    if (shapeCorners.includes(name)) return { radiusCorners: shapeCorners.map((key) => read(key).value || '0') };
    if (shapeSides.includes(name)) return { borderEnabled: true, borderSides: shapeSides.map((key) => read(key).value || '0') };
    if (name === 'radius') return { radius: value, radiusCorners: undefined };
    if (name === 'borderWidth') return { borderWidth: value, borderEnabled: true, borderSides: undefined };
    if (name === 'underline' || name === 'strike') return { underline: read('underline').checked, strike: read('strike').checked };
    return { [name]: field.type === 'checkbox' ? field.checked : value };
  }

  function handleShapeClick(event) {
    const tab = event.target.closest('[data-shape-state]');
    const clear = event.target.closest('[data-clear]');
    const expand = event.target.closest('.social-shape__expand');
    const borderClear = event.target.closest('[data-border-enabled="false"]');
    const lineButton = event.target.closest('.social-shape__line-button');
    const stroke = event.target.closest('[data-stroke]');
    updateShapeStrokeMenu(socialShapeForm, Boolean(lineButton));
    if (tab) {
      shapeState = tab.dataset.shapeState;
      openedShapeProperties.clear();
      renderShapeFields();
    } else if (clear || borderClear) {
      const property = clear?.dataset.clear ?? 'border';
      openedShapeProperties.delete(property);
      event.target.closest('[data-shape-property]').querySelector('.social-shape__expand')?.setAttribute('aria-expanded', 'false');
      editShapeFields(clearShapeProperty(property));
      renderShapeFields();
      shapeChips.querySelector(`[data-shape-chip="${property}"]:not([hidden])`)?.focus({ preventScroll: true });
    } else if (expand) {
      toggleShapeEdges(expand);
      renderShapeFields();
    } else if (stroke) {
      editShapeFields({ borderEnabled: true, stroke: stroke.dataset.stroke });
      renderShapeFields();
      socialShapeForm.querySelector('.social-shape__line-button').focus({ preventScroll: true });
    }
    if (!socialShapeSettings.hidden) positionConstructorPopup(socialList, activeListTrigger);
  }
  socialShapeForm.addEventListener('click', handleShapeClick);
  socialShapeSettings.querySelector('.social-shape__states').addEventListener('click', handleShapeClick);
  shapeChips.addEventListener('click', ({ target }) => {
    const chip = target.closest('[data-shape-chip]');
    if (!chip) return;
    const { shapeChip: property } = chip.dataset;
    if (property === 'background') {
      openSocialColor({ currentTarget: chip });
      return;
    }
    if (property === 'shadow') editShapeFields({ shadow: defaultShadow });
    if (property === 'border') {
      if (draftItemColorMode !== 'brand') {
        openSocialColor({ currentTarget: chip });
        return;
      }
      editShapeFields({ borderEnabled: true, borderWidth: '1' });
    }
    openedShapeProperties.add(property);
    renderShapeFields();
    positionConstructorPopup(socialList, activeListTrigger);
    const row = socialShapeForm.querySelector(`[data-shape-property="${property}"]`);
    if (property === 'radius') socialShapeForm.elements.radius.focus({ preventScroll: true });
    else row.querySelector(property === 'border' ? '.social-shape__line-button' : 'button').focus({ preventScroll: true });
  });
  socialShapeForm.addEventListener('input', ({ target }) => {
    if (!target.name || !target.validity.valid) return;
    editShapeFields(readShapeField(socialShapeForm, target));
  });
  socialShapeForm.addEventListener('submit', (event) => event.preventDefault());
  socialShapeForm.addEventListener('change', ({ target }) => {
    if (target.name === 'radius' || shapeCorners.includes(target.name)) {
      openedShapeProperties.delete('radius');
      renderShapeFields();
    }
    if (target.name === 'borderWidth' || shapeSides.includes(target.name)) renderShapeFields();
  });

  function openSocialAppearance() {
    closeSocialColor();
    closeSocialStyle(false);
    $('socialListTitle').textContent = 'Оформление';
    socialAppearance.prepend(socialSettingsLayout);
    socialAppearanceToggle.hidden = true;
    for (const control of directionControls) control.hidden = false;
    socialListBody.hidden = true;
    socialListBack.hidden = false;
    socialListReset.disabled = true;
    socialAppearance.hidden = false;
    if (editingWidgetAppearance()) {
      initialWidgetAppearance = { shape: widgetShape, gap: socialItems.style.gap };
      if (hasCommonAppearanceWindow()) {
        socialSettingsLayout.after(socialAppearanceSpacing);
        socialAppearanceSpacing.prepend(...directionControls);
      } else {
        socialAppearance.prepend(socialAppearanceSpacing);
        socialAppearanceSpacing.prepend(socialLayoutLabel, socialLayoutStyle);
        socialAppearanceSpacing.append(...socialContentRow);
        socialSettingsLayout.prepend(...directionControls, ...socialAppearanceGapRow);
      }
      socialLayoutLabel.textContent = 'Стиль';
      socialAppearanceSpacing.hidden = false;
      socialAppearanceGap.value = parseFloat(getComputedStyle(socialItems).gap) || 0;
      socialAppearance.append(socialShapeForm);
      socialShapeForm.querySelector('[data-shape-picker="shadow"]').disabled = false;
      resetGeometryControls();
      socialListReset.disabled = false;
      updateColorModeControls();
      renderShapeFields();
    }
    positionConstructorPopup(socialList, activeListTrigger);
    setPopupTrigger(socialAppearanceToggle, true);
    socialListBack.focus({ preventScroll: true });
  }

  function closeSocialAppearance(restoreFocus) {
    if (socialAppearance.hidden) return;
    closeSocialShadow(false);
    if (isAppearanceStyleTrigger(activeStyleTrigger) || [socialContentToggle, socialIconPositionToggle].includes(activeStyleTrigger)) closeSocialStyle(false);
    closeSocialColor();
    $('socialListTitle').textContent = generalSettingsTitle();
    socialWidgetDimensions.before(socialSettingsLayout);
    $('socialItemLinkRow').after(socialLayoutLabel, socialLayoutStyle, socialAppearanceToggle, ...directionControls, ...socialContentRow);
    socialAppearance.prepend(socialAppearanceSpacing);
    socialAppearanceSpacing.append(...socialAppearanceGapRow);
    socialLayoutLabel.textContent = hasInlineDirection() ? 'Направление' : 'Оформление';
    socialAppearanceToggle.hidden = false;
    updateDirectionVisibility();
    socialAppearanceSpacing.hidden = true;
    shapeChips.before(socialShapeForm);
    socialShapeForm.querySelector('[data-shape-picker="shadow"]').disabled = true;
    socialAppearance.hidden = true;
    socialListBack.hidden = true;
    socialListBody.hidden = false;
    socialListReset.disabled = false;
    updateColorModeControls();
    positionConstructorPopup(socialList, activeListTrigger);
    setPopupTrigger(socialAppearanceToggle, false);
    if (restoreFocus) socialAppearanceToggle.focus({ preventScroll: true });
  }

  socialAppearanceGap.addEventListener('input', () => {
    if (!socialAppearanceGap.validity.valid || socialAppearanceGap.value === '') return;
    socialItems.style.gap = socialAppearanceGap.value + 'px';
    updateWidgetDimensions();
    positionSocialPopups();
  });

  function closeSocialList(restoreFocus) {
    if (socialList.hidden) return;
    closeDimensionMenu(false);
    closeSocialAdd(false);
    closeSocialColor();
    closeSocialShadow(false);
    closeSocialAppearance(false);
    closeSocialShape(false);
    if (activeStyleTrigger !== socialStyleToggle) closeSocialStyle(false);
    if (sizeDrilledIn()) closeSocialSize(false);
    saveSocialList();
    savedWidgetItems = null;
    renderItemColor(itemColor);
    applyWidgetContent(itemContent, itemDirection);
    const hadDraftLayouts = draftItemLayouts !== null;
    draftItemLayouts = null;
    draftItemShapes = null;
    if (hadDraftLayouts || displayedStyle !== appliedStyle || sel.dataset.colorMode !== itemColorMode) {
      sel.dataset.colorMode = itemColorMode;
      renderWidgetStyle(appliedStyle);
    }
    socialList.hidden = true;
    pinnedListLeft = null;
    settingsTop = Infinity;
    draggedListEntry = null;
    updateSocialListToggle(sel.dataset.context ?? demoContext);
    setPopupTrigger(activeListTrigger, false);
    if (restoreFocus) activeListTrigger.focus({ preventScroll: true });
  }

  let itemContent = 'icon';
  let itemDirection = 'row';
  let itemIconPosition = 'left';

  function currentItemContent() {
    return socialSettingsLayout.querySelector('[name="socialContent"]:checked').value;
  }

  function contentModeOption(value) {
    return socialStyleContentModes.querySelector(`[data-content-mode="${value}"]`);
  }

  function selectItemContent(value) {
    socialSettingsLayout.querySelector(`[name="socialContent"][value="${value}"]`).checked = true;
    socialContentCaption.textContent = contentModeOption(value).textContent;
  }

  function applyWidgetContent(content, direction, iconPosition = itemIconPosition) {
    socialItems.dataset.direction = direction;
    socialItems.dataset.iconPosition = iconPosition;
    socialItemFontTool.hidden = content !== 'caption';
    for (const item of socialItems.children) renderItemContent(item, content);
    renderStyleToolbarPreview(content);
    updateWidgetDimensions();
  }

  function renderItemContent(item, content) {
    item.classList.toggle('btn--icon', content === 'icon');
    item.querySelector('.btn__icon').hidden = content === 'name';
    item.querySelector('.btn__caption').hidden = content === 'icon';
  }

  function updateWidgetDimensions() {
    for (const axis of ['Width', 'Height']) {
      const summary = $('social' + axis + 'Summary');
      const value = sel.style[axis.toLowerCase()];
      summary.firstElementChild.textContent = sel['offset' + axis];
      renderDimensionMode(summary.lastElementChild, value === '100%' ? 'fill' : value ? 'px' : 'auto');
    }
  }

  function updateItemSizeButtons() {
    const index = itemSizes.indexOf(draftItemSize);
    for (const button of itemSizeButtons) {
      button.disabled = !itemSizes[index + Number(button.dataset.socialSizeStep)];
    }
  }

  function setDraftStyle(option) {
    const previousClasses = draftStyle ? styleClasses(draftStyle) : [];
    const nextClasses = styleClasses(option).filter((name) => name !== 'social-button--brand');
    for (const preview of buttonStylePreviews) {
      preview.classList.remove(...previousClasses);
      preview.classList.add(...nextClasses);
    }
    draftStyle = option;
    const label = option.getAttribute('aria-label');
    socialItemStyle.setAttribute('aria-label', 'Стиль пунктов: ' + label);
    socialCompactStyleToggle.setAttribute('aria-label', 'Стиль виджета: ' + label);
    updateAppearanceCaption();
    updateSocialStylePreview();
  }

  function updateSocialStylePreview() {
    const content = currentItemContent();
    const position = socialSettingsLayout.querySelector('[name="socialIconPosition"]:checked').value;
    socialIconPositionToggle.dataset.iconPosition = position;
    socialIconPositionToggle.setAttribute('aria-label', 'Положение иконки: ' + (position === 'right' ? 'справа' : 'слева'));
    socialItemStyle.dataset.iconPosition = position;
    socialButtonPresets.dataset.iconPosition = position;
    for (const preview of formPreviews) renderItemContent(preview, content);
  }

  function resetSocialGeneral() {
    closeSocialStyle(false);
    draftItemColorMode = itemColorMode;
    draftItemLayouts = new Map(itemLayouts);
    draftItemShapes = new Map(itemShapes);
    draftItemSize = itemSize;
    selectItemContent(itemContent);
    socialDirectionControl.querySelector(`[value="${itemDirection}"]`).checked = true;
    socialSettingsLayout.querySelector(`[name="socialIconPosition"][value="${itemIconPosition}"]`).checked = true;
    if (usesFlexbeButtonSettings()) {
      socialItems.style.gap = initialWidgetGap;
      if (widgetSpacing.parentElement === socialWidgetDimensions) {
        Object.assign(sel.style, initialWidgetSpacing);
        refreshWidgetSpacing();
      }
      widgetShape = initialWidgetShape;
      renderWidgetProperties();
      applyWidgetAppearance();
    }
    applyWidgetContent(itemContent, itemDirection);
    setDraftStyle(appliedStyle);
    sel.dataset.colorMode = itemColorMode;
    renderWidgetStyle(appliedStyle);
    updateColorModeControls();
    setDraftItemColor(itemColor);
    updateItemSizeButtons();
  }

  function saveSocialGeneral() {
    closeSocialStyle(false);
    itemColor = draftItemColor;
    itemColorMode = draftItemColorMode;
    itemSize = draftItemSize;
    itemContent = currentItemContent();
    itemDirection = socialDirectionControl.querySelector(':checked').value;
    itemIconPosition = socialSettingsLayout.querySelector('[name="socialIconPosition"]:checked').value;
    for (const [key, layout] of draftItemLayouts) itemLayouts.set(key, layout);
    for (const [key, shape] of draftItemShapes) itemShapes.set(key, shape);
    selectSocialStyle(draftStyle);
  }

  function previewSocialContent() {
    updateSocialStylePreview();
    applyWidgetContent(currentItemContent(),
      socialDirectionControl.querySelector(':checked').value,
      socialSettingsLayout.querySelector('[name="socialIconPosition"]:checked').value);
    if (sizeDimensions.parentElement === socialShapeSettings) {
      refreshShapeSize();
      renderShapeFields();
    }
    positionSocialPopups();
  }
  socialList.addEventListener('change', ({ target }) => {
    if (['socialDirection', 'socialContent', 'socialIconPosition'].includes(target.name)) previewSocialContent();
  });
  for (const button of itemSizeButtons) {
    button.addEventListener('click', () => {
      const standalone = activeSizeTrigger === itemToolbarSize;
      const previousSize = standalone ? itemSize : draftItemSize;
      const index = itemSizes.indexOf(previousSize) + Number(button.dataset.socialSizeStep);
      draftItemSize = itemSizes[index];
      if (standalone) itemSize = draftItemSize;
      if (appearanceScenario === 'flexbe') {
        const gap = parseFloat(getComputedStyle(socialItems).gap) || 0;
        socialItems.style.gap = gap * itemSizePixels(draftItemSize) / itemSizePixels(previousSize) + 'px';
      }
      renderWidgetStyle(standalone ? appliedStyle : draftStyle);
      updateItemSizeButtons();
      if (socialSizeHeaderSteps.contains(button)) {
        const target = itemSizeTarget();
        for (const axis of ['width', 'height']) {
          const mode = axis + 'Mode';
          if (initialSize.get(mode) !== 'auto' || sizeFields[mode].value !== 'auto') continue;
          sizeFields[axis].value = (axis === 'width' ? target?.offsetWidth : target?.offsetHeight) ?? itemSizePixels(draftItemSize);
          initialSize.set(axis, sizeFields[axis].value);
        }
      }
    });
  }

  socialListHead.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || event.target.closest('button, input, a')) return;
    event.preventDefault();
    closeSocialStyle(false);
    closeSocialColor(false);
    const { pointerId, clientX, clientY } = event;
    const bounds = constructor.getBoundingClientRect();
    const scale = bounds.width / constructor.offsetWidth;
    const left = socialList.offsetLeft;
    const top = socialList.offsetTop;
    socialListHead.setPointerCapture(pointerId);
    socialListHead.classList.add('is-dragging');
    const move = (pointer) => {
      pinnedListLeft = Math.max(8, Math.min(left + (pointer.clientX - clientX) / scale, constructor.clientWidth - socialList.offsetWidth - 8));
      settingsTop = fitPopupTop(socialList, top + (pointer.clientY - clientY) / scale);
      positionSocialPopups();
    };
    socialListHead.addEventListener('pointermove', move);
    socialListHead.addEventListener('lostpointercapture', () => {
      socialListHead.removeEventListener('pointermove', move);
      socialListHead.classList.remove('is-dragging');
    }, { once: true });
  });

  function openSocialList(event, position = null) {
    const trigger = event.currentTarget;
    if (!socialList.hidden && trigger === activeListTrigger) {
      closeSocialList(true);
      return;
    }
    closeSocialAdd(false);
    closeSocialStyle(false);
    closeSocialSize(false);
    closeSocialList(false);
    activeListTrigger = trigger;
    pinnedListLeft = position?.left ?? null;
    settingsTop = position?.top ?? Infinity;
    const general = trigger !== socialListToggle;
    socialList.classList.toggle('social-list--networks', !general);
    socialList.classList.toggle('social-list--style-only', trigger === socialStyleToggle);
    const itemPanel = trigger === socialItemGeneralToggle;
    socialList.classList.toggle('social-list--item', itemPanel);
    placeCompactAppearanceControls(itemPanel);
    $('socialItemLinkRow').hidden = !itemPanel;
    if (itemPanel) resetItemLink();
    $('socialListTitle').textContent = general ? generalSettingsTitle() : 'Соцсети';
    socialGeneralFields.hidden = !general;
    if (general) {
      initialWidgetGap = socialItems.style.gap;
      initialWidgetSpacing = Object.fromEntries(Object.values(spacingProperties).flat().map(name => [name, sel.style[name]]));
      initialWidgetShape = widgetShape;
      resetSocialGeneral();
    }
    socialList.hidden = false;
    setPopupTrigger(trigger, true);
    savedWidgetItems = [...socialItems.children];
    if (itemPanel) positionConstructorPopup(socialList, trigger);
    else resetSocialList();
    socialList.querySelector('.pe__close').focus({ preventScroll: true });
  }
  socialListToggle.addEventListener('click', openSocialList);
  socialGeneralToggle.addEventListener('click', openSocialList);
  socialList.querySelector('.pe__close').addEventListener('click', () => closeSocialList(true));
  socialAppearanceToggle.addEventListener('click', (event) => {
    if (usesFlexbeButtonSettings()) openSocialShape(event);
    else openSocialAppearance();
  });
  socialItemShapeToggle.addEventListener('click', openSocialShape);
  socialListBack.addEventListener('click', () => {
    if (!socialShapeSettings.hidden) closeSocialShape(true);
    else closeSocialAppearance(true);
  });
  socialListReset.addEventListener('click', () => {
    closeSocialColor();
    if (editingWidgetAppearance()) {
      widgetShape = initialWidgetAppearance.shape;
      socialItems.style.gap = initialWidgetAppearance.gap;
      socialAppearanceGap.value = parseFloat(getComputedStyle(socialItems).gap) || 0;
      applyWidgetAppearance();
      renderShapeFields();
    } else if (!socialShapeSettings.hidden) {
      openedShapeProperties.clear();
      draftItemShapes.set(itemLayoutKey(draftStyle), shapeEntry);
      if (draftItemColor !== shapeEntryColor) setDraftItemColor(shapeEntryColor);
      if (sizeDimensions.parentElement === socialShapeSettings) draftItemLayouts = new Map(shapeLayoutEntry);
      renderWidgetStyle(draftStyle);
      renderShapeFields();
      if (sizeDimensions.parentElement === socialShapeSettings) refreshShapeSize();
    } else {
      if (activeListTrigger !== socialListToggle) resetSocialGeneral();
      if (activeListTrigger === socialItemGeneralToggle) resetItemLink();
      else resetSocialList();
    }
  });
  footerAdd.addEventListener('click', addListItem);
  $('socialListEmptyAdd').addEventListener('click', openSocialAdd);
  headerAdd.addEventListener('click', openSocialAdd);
  socialList.querySelector('.pe__done').addEventListener('click', () => {
    if (!socialShapeSettings.hidden) {
      closeSocialShape(true);
      return;
    }
    if (!socialAppearance.hidden) {
      closeSocialAppearance(true);
      return;
    }
    const styleOnly = activeListTrigger === socialStyleToggle;
    closeSocialList(true);
    if (!styleOnly) toBottom();
  });

  function saveSocialList() {
    if (activeListTrigger === socialItemGeneralToggle) {
      if (!socialItemLink.readOnly) selectedSocialItem.dataset.link = socialItemLink.value.trim();
      saveSocialGeneral();
      return;
    }
    if (activeListTrigger === socialStyleToggle) {
      saveSocialGeneral();
      return;
    }
    sel.dataset.context = socialListContext.value;
    const buttons = listDraft.map(({ button, value, hidden, newTab, name, manual }) => {
      button.dataset.link = value.trim();
      button.dataset.newTab = String(Boolean(newTab));
      if (manual) button.dataset.manual = 'true';
      if (name !== undefined) {
        button.dataset.name = name;
        button.querySelector('.btn__caption').textContent = name;
      }
      button.hidden = hidden;
      applyItemPresentation(button);
      return button;
    });
    if (buttons.length !== socialItems.children.length ||
        buttons.some((button, index) => button !== socialItems.children[index])) {
      socialItems.replaceChildren(...buttons);
    }
    if (socialListContext.value) contextWidgetItems = [...socialItems.children];
    removedItem = draftRemovedItem;
    savedWidgetItems = null;
    if (activeListTrigger !== socialListToggle) saveSocialGeneral();
  }

  function resetItemLink() {
    socialItemLink.value = selectedSocialItem.dataset.link || '';
    socialItemLink.readOnly = Boolean(sel.dataset.context ?? demoContext);
    const icon = selectedSocialItem.querySelector('.btn__icon').cloneNode(true);
    icon.hidden = false;
    $('socialItemLinkIcon').replaceChildren(icon);
  }

  function positionItemToolbar() {
    const item = selectedSocialItem;
    if (!item || socialItemToolbar.hidden) return;
    const bounds = constructor.getBoundingClientRect();
    const anchor = sel.querySelector('.wg__toolbar').getBoundingClientRect();
    socialItemToolbar.style.left = anchor.left - bounds.left + 'px';
    socialItemToolbar.style.top = anchor.top - bounds.top + 'px';
  }

  function dismissItemMore() {
    socialItemMore.hidden = true;
    socialItemToolbar.querySelector('[data-item-command="more"]').setAttribute('aria-expanded', 'false');
  }

  function showItemToolbar(item) {
    selectedSocialItem?.classList.remove('is-selected-item');
    selectedSocialItem = item;
    item?.classList.add('is-selected-item');
    sel.classList.toggle('has-selected-social-item', Boolean(item));
    socialItemToolbar.hidden = !item;
    dismissItemMore();
    if (!item) return;
    itemToolbarDelete.hidden = Boolean(sel.dataset.context ?? demoContext);
    itemToolbarDelete.disabled = Boolean(removedItem);
    socialItemToolbar.querySelector('[data-item-command="color"]').hidden = sel.dataset.colorMode === 'brand';
    positionItemToolbar();
  }

  function closeWidgetEditors() {
    closeSocialSize(false);
    closeSocialList(false);
    closeSocialAdd(false);
    closeSocialStyle(false);
    closeSocialColor(false);
    showItemToolbar(null);
  }

  const widgetShopToggle = $('widgetShopToggle');
  const widgetShopPanel = $('widgetShopPanel');
  const widgetShopList = $('widgetShopList');
  const widgetShopSearch = $('widgetShopSearch');
  const widgetShopPointer = document.createElement('span');
  widgetShopPointer.className = 'shop__pointer';
  widgetShopPointer.setAttribute('aria-hidden', 'true');
  const widgetGroups = [
    ['', [['Колонки', 0xEAEE], ['Строки', 0xEAC3], ['Сетка', 0xEA80]]],
    ['Базовые', [
      ['Текст', 0xEAC9], ['Изображение', 0xE9A3], ['Видео', 0xE929], ['Заголовок', 0xEBD3],
      ['Кнопка', 0xEB7E], ['Разделитель', 0xEAE5],
    ]],
    ['Контакты', [
      ['Телефон', 0xE636], ['E-mail', 0xE65E], ['Соцсети', 0xEB5C, 'social'],
      ['Ссылки на мобильные приложения', 0xE637],
    ]],
    ['Сайт', [
      ['Логотип', 0xEABA], ['Навигация', 0xEA90], ['Смена языка', 0xEBA0], ['Поле ввода', 0xEC11],
      ['Выбор региона', 0xEA95], ['Бонусы пользователя', 0xEB57], ['Пользовательские данные', 0xEA44],
      ['Персональные данные', 0xE91D], ['Авторизация', 0xEAAA], ['Профиль', 0xE632],
      ['Вставка HTML', 0xE6C5], ['Карта', 0xEA95],
    ]],
    ['Элементы ввода', [
      ['Время', 0xE68D], ['Дата', 0xE6C4], ['Дата и время', 0xE6C4], ['Деньги', 0xE641],
      ['Период', 0xE9EB], ['СНИЛС', 0xEAA2], ['Текст', 0xEC12], ['Телефон', 0xE636],
      ['ФИО', 0xE6F7], ['Число', 0xEAAF], ['Радиогруппа', 0xE6C7], ['Группа флагов', 0xE66D],
    ]],
  ];

  for (const [title, widgets] of widgetGroups) {
    const section = document.createElement('section');
    const grid = document.createElement('div');
    grid.className = 'shop__grid shop__grid--' + (title ? 'medium' : 'small');
    if (title) {
      section.className = 'shop__section';
      const heading = document.createElement('h3');
      heading.className = 'shop__section-title';
      heading.textContent = title;
      section.append(heading);
    }
    for (const [name, glyph, widget] of widgets) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'shop__widget shop__widget--' + (title ? 'medium' : 'small');
      button.title = name;
      button.setAttribute('aria-label', name);
      if (widget) button.dataset.shopWidget = widget;
      else button.setAttribute('aria-disabled', 'true');
      const icon = document.createElement('span');
      icon.className = 'shop__widget-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = String.fromCodePoint(glyph);
      const caption = document.createElement('span');
      caption.className = 'shop__widget-name';
      caption.textContent = name;
      button.append(icon, caption);
      if (widget === 'social') button.append(widgetShopPointer);
      grid.append(button);
    }
    section.append(grid);
    widgetShopList.append(section);
  }

  let widgetShopTrigger = null;

  function filterWidgetShop() {
    const normalize = (value) => value.toLocaleLowerCase('ru').replace(/[\s.]+/g, '');
    const query = normalize(widgetShopSearch.value);
    const sections = widgetShopList.querySelectorAll('section');
    for (const section of sections) {
      const widgets = [...section.querySelectorAll('.shop__widget')];
      for (const widget of widgets) widget.hidden = !normalize(widget.title).includes(query);
      section.hidden = widgets.every((widget) => widget.hidden);
    }
    $('widgetShopEmpty').hidden = [...sections].some((section) => !section.hidden);
  }

  function closeWidgetShop(restoreFocus) {
    if (!widgetShopTrigger) return;
    widgetShopPanel.classList.remove('is-open');
    widgetShopPointer.classList.remove('is-near');
    widgetShopToggle.classList.remove('is-active');
    widgetShopToggle.setAttribute('aria-expanded', 'false');
    widgetShopTrigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) widgetShopTrigger.focus({ preventScroll: true });
    widgetShopTrigger = null;
  }

  function toggleWidgetShop({ currentTarget: trigger }) {
    if (widgetShopTrigger) {
      closeWidgetShop(false);
      trigger.focus({ preventScroll: true });
      return;
    }
    closeWidgetEditors();
    widgetShopTrigger = trigger;
    widgetShopToggle.classList.add('is-active');
    widgetShopToggle.setAttribute('aria-expanded', 'true');
    trigger.setAttribute('aria-expanded', 'true');
    widgetShopPanel.classList.add('is-open');
    widgetShopSearch.value = '';
    filterWidgetShop();
    widgetShopSearch.focus({ preventScroll: true });
  }

  widgetShopToggle.addEventListener('click', toggleWidgetShop);
  document.addEventListener('pointermove', ({ clientX, clientY, pointerType }) => {
    if (!widgetShopTrigger || pointerType === 'touch' || !widgetShopPointer.offsetWidth) return;
    const bounds = widgetShopPointer.getBoundingClientRect();
    const padding = 18 * bounds.width / widgetShopPointer.offsetWidth;
    widgetShopPointer.classList.toggle('is-near',
      clientX >= bounds.left - padding && clientX <= bounds.right + padding &&
      clientY >= bounds.top - padding && clientY <= bounds.bottom + padding);
  });
  widgetShopSearch.addEventListener('input', filterWidgetShop);
  widgetShopList.addEventListener('click', ({ target }) => {
    if (!target.closest('[data-shop-widget="social"]') || sel.isConnected) return;
    closeWidgetShop(false);
    restoreDemoState(defaultDemoState);
    socialGeneralToggle.focus({ preventScroll: true });
  });

  function removeSocialWidget() {
    if (!sel.isConnected) return;
    closeWidgetShop(false);
    closeWidgetEditors();
    setSizeExamples(false);
    const cell = $('emptyCellTemplate').content.firstElementChild.cloneNode(true);
    cell.querySelector('.wg__action--widget').addEventListener('click', toggleWidgetShop);
    sel.replaceWith(cell);
    cell.focus({ preventScroll: true });
  }
  $('socialDelete').addEventListener('click', removeSocialWidget);

  socialItems.addEventListener('click', ({ target, detail }) => {
    const item = target.closest('.social-item');
    if (!hasInPlaceEditing() || !item) return;
    if (detail > 1 && item === selectedSocialItem) return;
    closeSocialList(false);
    showItemToolbar(item);
    socialItemGeneralToggle.focus({ preventScroll: true });
  });
  socialItems.addEventListener('dblclick', ({ target }) => {
    const item = target.closest('.social-item');
    if (!hasInPlaceEditing() || !item || item !== selectedSocialItem) return;
    if (!socialList.hidden && activeListTrigger === socialItemGeneralToggle) return;
    openSocialList({ currentTarget: socialItemGeneralToggle });
  });
  socialItemToolbar.addEventListener('click', (event) => {
    const button = event.target.closest('[data-item-command]');
    if (!button) return;
    const item = selectedSocialItem;
    if (!item) return;
    const { itemCommand: command } = button.dataset;
    if (command === 'back') {
      closeSocialList(false);
      showItemToolbar(null);
      socialGeneralToggle.focus({ preventScroll: true });
    } else if (command === 'more') {
      const expand = socialItemMore.hidden;
      const link = item.dataset.link?.trim();
      const anchor = socialItemMore.querySelector('a');
      const available = Boolean(link && URL.canParse(link) && ['http:', 'https:'].includes(new URL(link).protocol));
      if (available) anchor.href = link;
      else anchor.removeAttribute('href');
      socialItemMore.hidden = !expand;
      button.setAttribute('aria-expanded', String(expand));
    } else if (command === 'delete') {
      closeSocialList(false);
      if (removedItem || (sel.dataset.context ?? demoContext)) return;
      const entries = readListEntries(socialItems.children);
      removedItem = takeListItem(entries, entries.find((entry) => entry.button === item));
      showItemToolbar(null);
      if (socialItems.firstElementChild) socialItems.firstElementChild.focus({ preventScroll: true });
      else socialListToggle.focus({ preventScroll: true });
      updateWidgetDimensions();
    } else if (command === 'settings') openSocialList({ currentTarget: socialItemGeneralToggle });
    else if (command === 'style') toggleSocialStyle({ currentTarget: button });
    else if (command === 'color') openSocialColor({ currentTarget: button });
    else if (command === 'size') openSocialSize({ currentTarget: button });
  });

  function closeSocialStyle(restoreFocus) {
    if (socialStyle.hidden) return;
    socialStyle.hidden = true;
    if (socialStyle.parentElement === constructor) {
      socialStyleToolbar.append(socialStyle);
      socialStyle.style.removeProperty('top');
      socialStyle.style.removeProperty('left');
    }
    if (activeStyleTrigger !== socialStyleToggle) {
      if (activeStyleTrigger === socialItemStyle || activeStyleTrigger === itemToolbarStyle) markSocialStyle(socialButtonPresets, previousButtonStyle);
      previousButtonStyle = null;
      showStyleMenu(socialStylePreviews);
      socialStyle.classList.remove('social-style--settings');
      socialStyle.style.removeProperty('left');
      socialStyle.style.removeProperty('top');
      socialStyleToolbar.append(socialStyle);
    }
    setPopupTrigger(activeStyleTrigger, false);
    if (restoreFocus) activeStyleTrigger.focus({ preventScroll: true });
    activeStyleTrigger = socialStyleToggle;
  }

  function toggleSocialStyle({ currentTarget: trigger }) {
    if (!socialStyle.hidden && activeStyleTrigger === trigger) {
      closeSocialStyle(true);
      return;
    }
    openSocialStyle(trigger);
  }
  socialStyleToggle.addEventListener('click', (event) => {
    if (hasAdvancedStyle()) openSocialList(event);
    else toggleSocialStyle(event);
  });
  socialColorModeToggle.addEventListener('click', toggleSocialStyle);
  socialCompactStyleToggle.addEventListener('click', toggleSocialStyle);
  socialItemColorModeToggle.addEventListener('click', toggleSocialStyle);
  socialContentToggle.addEventListener('click', toggleSocialStyle);
  socialIconPositionToggle.addEventListener('click', toggleSocialStyle);
  socialItemStyle.addEventListener('click', toggleSocialStyle);

  function isAppearanceStyleTrigger(trigger) {
    return trigger === socialColorModeToggle || trigger === socialCompactStyleToggle;
  }

  function openSocialStyle(trigger) {
    closeSocialStyle(false);
    closeSocialColor();
    closeSocialAdd(false);
    closeSocialSize(false);
    if (trigger !== socialStyleToggle) {
      if (trigger === itemToolbarStyle) closeSocialList(false);
      socialStyle.classList.add('social-style--settings');
      document.body.append(socialStyle);
      if (trigger === socialContentToggle) {
        showStyleMenu(socialStyleContentModes);
        markSocialStyle(socialStyleContentModes, contentModeOption(currentItemContent()));
      } else if (trigger === socialIconPositionToggle) {
        showStyleMenu(socialStyleIconPositions);
        markSocialStyle(socialStyleIconPositions, socialStyleIconPositions.querySelector(`[data-icon-position="${trigger.dataset.iconPosition}"]`));
      } else if (trigger === socialItemColorModeToggle) {
        showStyleMenu(socialStyleColorModes);
        const selected = socialStyleColorModes.querySelector(`[data-color-mode="${draftItemColorMode}"]`);
        markSocialStyle(socialStyleColorModes, selected);
      } else if (isAppearanceStyleTrigger(trigger)) {
        if (hasWidgetAppearance()) renderAppearanceStyleMenu(draftStyle, draftItemColorMode);
        else {
          showStyleMenu(socialStyleGroupedPresets);
          renderSocialStylePreviews(socialStyleGroupedPresets, false, 'icon');
          markSocialStyle(socialStyleGroupedPresets, matchStyleOption(socialStyleGroupedPresets, draftStyle, draftItemColorMode === 'brand'));
        }
      } else {
        previousButtonStyle = socialButtonPresets.querySelector('.social-style__option[aria-pressed="true"]');
        showStyleMenu(socialButtonPresets);
        if (trigger === itemToolbarStyle) {
          for (const preview of formPreviews) renderItemContent(preview, itemContent);
        }
        markSocialStyle(socialButtonPresets, matchStyleOption(socialButtonPresets, trigger === itemToolbarStyle ? appliedStyle : draftStyle));
      }
    } else {
      closeSocialList(false);
      renderToolbarStyleMenu();
    }
    activeStyleTrigger = trigger;
    if (!sizeExamples.hidden && trigger === socialStyleToggle) constructor.append(socialStyle);
    socialStyle.hidden = false;
    setPopupTrigger(trigger, true);
    positionSocialStyle();
    const option = selectedStyle() ?? socialStyle.querySelector(':scope > :not([hidden]) .social-style__option');
    option.focus({ preventScroll: true });
  }

  socialStyle.querySelector('.social-style__close').addEventListener('click', () => closeSocialStyle(true));
  socialStyle.addEventListener('click', (event) => {
    const option = event.target.closest('.social-style__option');
    if (!option) return;
    if (activeStyleTrigger === socialIconPositionToggle) {
      socialSettingsLayout.querySelector(`[name="socialIconPosition"][value="${option.dataset.iconPosition}"]`).checked = true;
      closeSocialStyle(true);
      previewSocialContent();
      return;
    }
    if (activeStyleTrigger === socialContentToggle) {
      selectItemContent(option.dataset.contentMode);
      closeSocialStyle(true);
      previewSocialContent();
      return;
    }
    if (activeStyleTrigger === itemToolbarStyle) selectSocialStyle(option);
    else if (activeStyleTrigger !== socialStyleToggle) {
      if (isAppearanceStyleTrigger(activeStyleTrigger) || activeStyleTrigger === socialItemColorModeToggle) {
        draftItemColorMode = option.dataset.colorMode ?? styleOptionColorMode(option);
        sel.dataset.colorMode = draftItemColorMode;
        updateColorModeControls();
      }
      if (!option.dataset.colorMode) setDraftStyle(option);
      renderWidgetStyle(draftStyle);
      if (sizeDimensions.parentElement === socialShapeSettings) {
        refreshShapeSize();
        renderShapeFields();
      }
    }
    else selectToolbarStyle(option);
    closeSocialStyle(true);
  });

  document.addEventListener('pointerdown', (event) => {
    if (event.target.closest('#exampleCard')) return;
    if (activeDimensionTrigger) {
      if (dimensionMenu.contains(event.target)) return;
      if (!activeDimensionTrigger.contains(event.target)) closeDimensionMenu(false);
    }
    if (widgetShopTrigger && !event.target.closest('#widgetShopPanel, #widgetShopToggle, .foot__cell .wg__action--widget, #socialScenarioGroups')) {
      closeWidgetShop(false);
    }
    if (!event.target.closest('.social-shape__stroke')) {
      updateShapeStrokeMenu(widgetProperties);
      updateShapeStrokeMenu(socialShapeForm);
    }
    if (event.target.closest('.social-scenarios, .demo-version')) return;
    const insideColor = !socialColor.hidden && socialColor.contains(event.target);
    if (!insideColor && !activeColorTrigger.contains(event.target)) closeSocialColor();
    const insideShadow = !socialShadow.hidden && socialShadow.contains(event.target);
    if (!insideShadow && !insideColor && !activeShadowTrigger?.contains(event.target)) closeSocialShadow(false);
    const insideStyle = !socialStyle.hidden && socialStyle.contains(event.target);
    if (!insideStyle && !insideColor && !activeStyleTrigger.contains(event.target)) {
      closeSocialStyle(false);
    }
    if (!socialAdd.hidden && !socialAdd.contains(event.target) && !socialListAdd.contains(event.target)) {
      closeSocialAdd(false);
    }
    const insideSize = !socialSize.hidden && socialSize.contains(event.target);
    const insideDrillIn = sizeDrilledIn() && insideSize;
    const selectsItem = hasInPlaceEditing() && socialItems.contains(event.target) && event.target.closest('.social-item');
    if (!socialList.hidden && !socialList.contains(event.target) && !activeListTrigger.contains(event.target) &&
        !socialAdd.contains(event.target) && !insideShadow && !insideColor && !insideStyle && !insideDrillIn &&
        !socialItemToolbar.contains(event.target) && !selectsItem) {
      closeSocialList(false);
    }
    if (!socialSize.hidden && !socialSize.contains(event.target) && !activeSizeTrigger.contains(event.target)) {
      closeSocialSize(false);
    }
    if (!socialItems.contains(event.target) && !event.target.closest('.social-item-toolbar') &&
        !insideShadow && !insideColor && !insideStyle && !insideSize && !socialList.contains(event.target)) {
      showItemToolbar(null);
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (activeDimensionTrigger) {
      event.preventDefault();
      closeDimensionMenu(true);
      return;
    }
    if (widgetShopTrigger) {
      event.preventDefault();
      closeWidgetShop(true);
      return;
    }
    if (socialColor.hidden && socialShadow.hidden && socialStyle.hidden && socialAdd.hidden && socialList.hidden && socialSize.hidden) {
      if (!socialItemToolbar.hidden) showItemToolbar(null);
      return;
    }
    event.preventDefault();
    if (!socialColor.hidden) closeSocialColor(true);
    else if (!socialShadow.hidden) closeSocialShadow(true);
    else if (!socialSize.hidden) closeSocialSize(true);
    else if (!socialStyle.hidden) closeSocialStyle(true);
    else if (!socialAdd.hidden) closeSocialAdd(true);
    else if (!socialAppearance.hidden) closeSocialAppearance(true);
    else if (!socialShapeSettings.hidden) closeSocialShape(true);
    else closeSocialList(true);
  });
  window.addEventListener('resize', positionSocialPopups);
  scroller.addEventListener('scroll', positionSocialPopups);

  const chain = [];
  for (let c = sel.parentElement && sel.parentElement.closest('.stk'); c; c = c.parentElement && c.parentElement.closest('.stk')) chain.push(c);
  chain.forEach((c, n) => {
    c.classList.add('is-ctx');
    if (n === 0) c.classList.add('is-ctx-near');
    const horiz = c.classList.contains('stk--h');
    const kids = Array.from(c.children).filter((k) => k.classList.contains('stk') && !k.classList.contains('foot__apps'));
    const padStart = parseFloat(getComputedStyle(c)[horiz ? 'paddingLeft' : 'paddingTop']) || 0;
    kids.forEach((k, i) => {
      if (chain.includes(k)) return;                            // у стека из цепочки своя полная рамка
      const prev = kids[i - 1];
      if (i === 0 ? padStart > 0 : !chain.includes(prev)) k.classList.add(horiz ? 'is-div-h' : 'is-div-v');
    });
  });

  const stackToolbar = $('stackToolbar');
  const socialBack = sel.querySelector('.wg__toolbar [aria-label="Назад"]');
  function selectStack(selected) {
    stackToolbar.parentElement.classList.toggle('is-stack-selected', selected);
    stackToolbar.hidden = !selected;
    sel.classList.toggle('is-active', !selected);
    if (selected) {
      closeWidgetEditors();
      stackToolbar.focus({ preventScroll: true });
    }
  }
  socialBack.addEventListener('click', () => selectStack(true));
  sel.addEventListener('click', (event) => {
    if (stackToolbar.hidden) return;
    event.stopPropagation();
    selectStack(false);
    socialBack.focus({ preventScroll: true });
  }, true);

  /* Ресайзеры ширины страницы (только ховер, без перетаскивания) */
  const page = $('page'), canvas = page.parentElement;
  const setPw = (w) => { page.style.width = w + 'px'; canvas.style.setProperty('--pw', w + 'px'); };
  setPw(page.offsetWidth);
  /* Тянуть края пока не нужно: остаётся только ховер (стили .drag:hover) */

  /* Левый сайдбар «Страницы»: линии у края, панель выезжает по наведению */
  LeftSidebar.mount($('lsb'), {
    pages: [
      { id: 1, name: 'Главная', home: true },
      { id: 2, name: 'Тарифы' },
      { id: 3, name: 'Контакты' },
      { id: 4, name: 'Материалы' },
      { id: 5, name: 'Поддержка' },
    ],
    active: 1,
  });

  /* Клики в левом сайдбаре не нужны: остаётся только ховер */
  ['click', 'dblclick', 'mousedown', 'contextmenu', 'keydown'].forEach((t) =>
    $('lsb').addEventListener(t, (e) => { if (!e.target.closest('.lsb__toggle')) { e.stopPropagation(); e.preventDefault(); } }, true));

  /* Страница открыта на подвале: прокручена вниз, как в макете */
  const toBottom = () => { scroller.scrollTop = scroller.scrollHeight; };
  toBottom();
  window.addEventListener('load', toBottom);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(toBottom);

  /* Рамка demo-frame: сцена 1600×900 в натуральную величину, панель сценариев справа */
  const frame = DemoFrame.mount({
    stage: $('stage'),
    head: {
      title: 'Виджет "Соцсети"',
      href: '#',
      version: '27.2100',
      status: 'Запущено эл. согласование 10.12.26',
    },
    headHeight: 104,
    top: 4,
    devices: [{ id: 'monitor', icon: 'monitor', size: '1600×900', name: 'монитор' }],
    fixedScale: 1,   // демо всегда 1:1 — одинаково в любом браузере; в маленьком окне страница прокручивается
    onScale: () => {
      // сдвиг сцены — в целые физические пиксели, чтобы тонкие линии не размывались
      const st = $('stage');
      st.style.transform = st.style.transform.replace(/translate\(([-\d.]+)px,\s*([-\d.]+)px\)/, (m, a, b) =>
        'translate(' + Math.round(a * dpr()) / dpr() + 'px, ' + Math.round(b * dpr()) / dpr() + 'px)');
    },
    team: [
      {
        label: 'Design',
        name: 'Авдеев Даниил',
        links: [
          {
            title: 'Описание',
            href: 'https://online.sbis.ru/page/kbase_entity/e21d444a-6582-4d78-a5b9-575d34825fd3?folderId=c81d61b1-4c0f-4306-ba3e-e907713fece4',
          },
          {
            title: 'Конкуренты (настройка)',
            href: 'https://www.figma.com/proto/Cak6hfSHCqF9He4GEkK7CM/%D0%92%D0%B8%D0%B4%D0%B6%D0%B5%D1%82-%D0%A1%D0%BE%D1%86%D1%81%D0%B5%D1%82%D0%B8?node-id=2004-73571&p=f&t=wXy5HFpzgHZ1iUbl-8&scaling=min-zoom&content-scaling=fixed&page-id=2001%3A70141&starting-point-node-id=2004%3A73571&hide-ui=1',
          },
          {
            title: 'Конкуренты (runtime)',
            href: 'https://online.sbis.ru/page/kbase_entity/e21d444a-6582-4d78-a5b9-575d34825fd3?folderId=d3833cfc-eca0-4b59-908b-c091f6677ed9',
          },
        ],
      },
      {
        label: 'Develop',
        name: 'Сухоручкин Андрей',
        links: [
          {
            title: 'Согласование макета',
            href: 'https://online.saby.ru/opendoc.html?guid=01a1b06f-2bc3-762b-a7f9-e9bf7451deb8&client=3',
          },
        ],
      },
    ],
  });
  const scenarios = $('socialScenarioTemplate').content.cloneNode(true);
  const backLink = frame.head.querySelector('.df-head__link');
  backLink.title = 'Назад';
  backLink.addEventListener('click', event => {
    event.preventDefault();
    window.history.back();
  });
  const description = document.createElement('p');
  description.className = 'df-head__sub';
  description.style.color = 'var(--text-text-color)';
  description.textContent = 'Виджет позволяет выводить ссылки на соцсети в формате кнопок. Список соцсетей настраивается вручную или из контекста.';
  frame.head.append(description);
  const scenarioPanelTop = frame.panel.querySelector('.df-panel__top');
  const scenarioCard = scenarios.querySelector('#socialScenarioGroups');
  scenarioCard.prepend(scenarios.querySelector('#exampleCard'));
  scenarioPanelTop.append(scenarioCard);
  scenarioPanelTop.after(scenarios);

  $('showExample').addEventListener('change', ({ target }) => {
    constructor.classList.toggle('is-skeleton', !target.checked);
  });

  const previousVersion = $('previousVersion');
  function updateDemoVersion() {
    const previous = previousVersion.checked;
    const advanced = !socialShapeSettings.hidden;
    if (!socialSize.hidden) closeSocialSize(false);
    if (advanced) closeSocialShape(false);
    socialWidgetDimensions.classList.toggle('is-proposal', !previous);
    directionControls[0].textContent = previous ? 'Направление' : 'Расположение';
    socialWidgetSizeToggle.setAttribute('aria-label', previous ? 'Размер виджета' : 'Расположение');
    constructor.classList.toggle('previous-version', previous);
    socialSizeToggle.hidden = !previous;
    frame.panel.querySelector('[value="socialSizeToggle"]').closest('label').hidden = !previous;
    (previous ? socialSizeForm : socialWidgetDimensions).append(widgetSpacing);
    widgetGapField.closest('.social-size__gap').hidden = previous;
    widgetGapField.disabled = previous;
    if (!previous) refreshWidgetSpacing();
    if (advanced) socialAppearanceToggle.click();
    positionSocialPopups();
  }
  previousVersion.addEventListener('change', () => {
    updateDemoVersion();
    syncDemoScenarios();
  });
  updateDemoVersion();

  function updateDirectionVisibility() {
    const commonWindow = hasCommonAppearanceWindow();
    const compact = appearanceScenario === 'flexbe';
    widgetAppearanceChips.inert = !compact;
    directionControls[0].hidden = !commonWindow && !compact;
    socialDirectionControl.hidden = !commonWindow && !hasInlineDirection() && !compact;
    if (compact) {
      socialWidgetDimensions.prepend(...directionControls);
      socialGeneralFields.append(widgetAppearanceChips);
    } else {
      socialContentRow[0].before(...directionControls);
      socialAppearanceSpacing.append(...socialAppearanceGapRow);
      socialAppearanceSpacing.after(widgetAppearanceChips);
    }
    renderWidgetProperties();
  }

  function usesFlexbeButtonSettings() {
    return appearanceScenario === 'flexbe' && activeListTrigger !== socialItemGeneralToggle;
  }

  function placeCompactAppearanceControls(itemPanel) {
    const compact = appearanceScenario === 'flexbe' && !itemPanel;
    const colorContainer = compact ? $('socialCompactStyle') : socialItemColorControls;
    const sizeContainer = compact ? $('socialCompactSize') : $('socialItemSettings');
    if (socialColorToggle.parentElement !== colorContainer) colorContainer.append(socialColorToggle);
    if (socialItemSizeRow[0].parentElement !== sizeContainer) sizeContainer.append(...socialItemSizeRow);
    socialAppearanceToggle.setAttribute('aria-label', compact ? 'Оформление кнопок' : 'Настройки оформления');
    socialAppearanceToggle.setAttribute('aria-controls', compact ? 'socialShapeSettings' : 'socialAppearance');
  }

  function setAppearanceScenario(scenario) {
    if (!socialAppearance.hidden) closeSocialAppearance(false);
    closeSocialShape(false);
    if (!socialList.hidden && activeListTrigger === socialItemGeneralToggle) closeSocialList(false);
    if (sizeDrilledIn()) closeSocialSize(false);
    showItemToolbar(null);
    closeSocialColor(false);
    appearanceScenario = scenario;
    socialStyle.classList.toggle('social-style--without-color', scenario === 'flexbe');
    if (activeListTrigger === socialStyleToggle && !socialList.hidden) closeSocialList(false);
    if (hasAdvancedStyle() || activeStyleTrigger !== socialStyleToggle) closeSocialStyle(false);
    socialStyleToggle.setAttribute('aria-controls', hasAdvancedStyle() ? 'socialList' : 'socialStyle');
    socialList.dataset.appearanceScenario = hasCommonAppearanceWindow() ? 'appearance-window' : scenario;
    constructor.classList.toggle('has-brand-picker', hasWidgetAppearance());
    const inlineDirection = hasInlineDirection();
    const widgetAppearance = hasWidgetAppearance();
    directionControls[0].textContent = widgetAppearance && previousVersion.checked ? 'Направление' : 'Расположение';
    const hasContentMenu = inlineDirection || widgetAppearance;
    socialContentControls.hidden = !hasContentMenu;
    socialContentTumbler.hidden = hasContentMenu;
    socialList.classList.toggle('social-list--inline-direction', inlineDirection);
    socialList.classList.toggle('social-list--widget-appearance', widgetAppearance);
    sel.classList.toggle('has-widget-appearance', widgetAppearance);
    sel.classList.toggle('has-in-place-editing', hasInPlaceEditing());
    placeCompactAppearanceControls(false);
    $('socialItemSettings').querySelector('.social-settings__item-heading').hidden = !hasCommonAppearanceWindow();
    socialLayoutLabel.textContent = inlineDirection ? 'Направление' : 'Оформление';
    updateDirectionVisibility();
    if (!hasContentMenu && itemContent === 'name') itemContent = 'caption';
    if (!hasContentMenu && currentItemContent() === 'name') {
      selectItemContent('caption');
      if (draftItemLayouts) previewSocialContent();
      else applyWidgetContent(itemContent, itemDirection);
    }
    renderWidgetStyle(displayedStyle);
    if (!socialList.hidden) {
      if (draftItemLayouts) updateColorModeControls();
      if (!socialShapeSettings.hidden) renderShapeFields();
      positionConstructorPopup(socialList, activeListTrigger);
    }
    if (!socialStyle.hidden && activeStyleTrigger === socialStyleToggle) {
      renderToolbarStyleMenu();
      positionSocialStyle();
    }
  }

  setAppearanceScenario(frame.panel.querySelector('[name="socialAppearanceScenario"]:checked').value);
  const archive = $('socialScenarioArchive');
  archive.addEventListener('toggle', () => {
    if (archive.open) return;
    const itemOption = archive.querySelector('[name="socialItemScenario"]:checked');
    const appearanceOption = archive.querySelector('[name="socialAppearanceScenario"]:checked');
    const defaultStyle = archive.querySelector('[name="socialStyleScenario"][checked]');
    if (styleScenario !== defaultStyle.value) {
      defaultStyle.checked = true;
      setStyleScenario(defaultStyle.value);
    }
    if (!itemOption && !appearanceOption) return;
    if (itemOption) {
      itemOption.checked = false;
      itemScenario = 'always-visible';
      if (!socialList.hidden && activeListTrigger !== socialItemGeneralToggle) renderSocialList();
      if (!socialAdd.hidden && socialListAdd.hidden) closeSocialAdd(false);
    }
    const defaultScenario = scenarioPanelTop.querySelector('[name="socialAppearanceScenario"][checked]');
    defaultScenario.checked = true;
    setAppearanceScenario(defaultScenario.value);
  });

  function setStyleScenario(scenario) {
    closeSocialColor(false);
    styleScenario = scenario;
    if (!socialStyle.hidden && hasWidgetAppearance() &&
        (activeStyleTrigger === socialStyleToggle || isAppearanceStyleTrigger(activeStyleTrigger))) {
      if (activeStyleTrigger === socialStyleToggle) renderToolbarStyleMenu();
      else renderAppearanceStyleMenu(draftStyle, draftItemColorMode);
      positionSocialStyle();
    }
  }

  frame.panel.addEventListener('change', ({ target }) => {
    if (target.name === 'socialItemScenario') {
      itemScenario = target.value;
      updateSocialListToggle(socialList.hidden ? (sel.dataset.context ?? demoContext) : socialListContext.value);
      if (!socialList.hidden) renderSocialList(!socialListBody.hidden);
      if (!socialAdd.hidden) {
        if (socialListAdd.hidden) closeSocialAdd(false);
        else positionConstructorPopup(socialAdd, socialListAdd);
      }
    } else if (target.name === 'socialAppearanceScenario') {
      setAppearanceScenario(target.value);
    } else if (target.name === 'socialStyleScenario') {
      setStyleScenario(target.value);
    }
  });

  const widgetColumn = sel.parentElement;
  const originalColumnParent = widgetColumn.parentElement;

  let minimumVk;
  function refreshSizeExamples() {
    const copy = sel.cloneNode(false);
    copy.removeAttribute('id');
    copy.className = 'foot__social size-example-copy';
    const items = socialItems.cloneNode(true);
    copy.append(items);
    for (const button of items.querySelectorAll('button')) {
      const link = document.createElement('a');
      for (const attr of button.attributes) link.setAttribute(attr.name, attr.value);
      if (/^https?:\/\//i.test(button.dataset.link)) {
        link.href = button.dataset.link;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      link.append(...button.childNodes);
      button.replaceWith(link);
    }
    $('runtimeExample').querySelector('.size-example-copy')?.remove();
    $('runtimeExample').append(copy);
    const natural = copy.cloneNode(true);
    natural.style.width = natural.style.height = '';
    $('naturalExample').replaceChildren(natural);
    const minimum = natural.cloneNode(false);
    const single = items.cloneNode(false);
    minimumVk = items.querySelector('[data-network="vkontakte"]') ?? minimumVk;
    if (minimumVk) single.append(minimumVk.cloneNode(true));
    minimum.append(single);
    minimum.style.padding = '0';
    $('minimumExample').replaceChildren(minimum);
  }

  const sizeObserver = new MutationObserver(refreshSizeExamples);
  function setSizeExamples(enabled) {
    if (enabled === !sizeExamples.hidden) return;
    sizeExamples.hidden = !enabled;
    $('stage').scrollTop = 0;
    if (enabled) {
      $('designExample').append(widgetColumn);
      refreshSizeExamples();
      sizeObserver.observe(socialItems, { attributes: true, childList: true, subtree: true, characterData: true });
      sizeObserver.observe(sel, { attributes: true });
    } else {
      sizeObserver.disconnect();
      originalColumnParent.append(widgetColumn);
      toBottom();
    }
  }
  $('designExample').addEventListener('scroll', positionItemToolbar);
  const scenarioGroups = $('socialScenarioGroups');
  function setSocialListVariant(value) {
    const inHeader = value === 'header';
    const inFooter = value === 'footer';
    const aboveItems = value === 'items' || value === 'below';
    const heading = $('socialItemsHeading');
    heading.hidden = !aboveItems;
    heading.classList.toggle('binding-below', value === 'below');
    socialListAdd = inFooter ? footerAdd : headerAdd;
    socialList.classList.toggle('social-list--items', aboveItems);
    socialList.classList.toggle('social-list--header', inHeader);
    socialList.classList.toggle('social-list--footer', inFooter);
    bindingCard.hidden = !inHeader;
    if (aboveItems) {
      heading.append(headerAdd, $('socialFooterPicker'), listBinding);
    } else {
      $('socialHeadPicker').before(headerAdd);
      footerAdd.after($('socialFooterPicker'));
      if (inFooter) footerAdd.after(listBinding);
      else bindingCard.append(listBinding);
    }
  }
  setSocialListVariant(scenarioGroups.querySelector('[name="socialListVariant"]:checked').value);
  scenarioGroups.addEventListener('change', () => {
    if (!stackToolbar.hidden) selectStack(false);
  }, true);
  const emptyScenarios = $('socialEmptyScenarios');
  const typicalScenarios = $('socialTypicalScenarios');
  const typicalGroups = scenarioGroups.querySelectorAll('[data-social-typical-group]');
  const shortcutOptions = scenarioGroups.querySelectorAll('[name="socialDemoShortcut"]');

  function currentDemoShortcut() {
    if (!sel.isConnected) return widgetShopTrigger ? widgetShopToggle : null;
    if (!socialSize.hidden) return placementDirection.hidden ? socialSizeToggle : socialGeneralToggle;
    if (!socialColor.hidden && activeColorTrigger === socialToolbarColorToggle) return socialToolbarColorToggle;
    if (!socialStyle.hidden && activeStyleTrigger === socialStyleToggle) return socialStyleToggle;
    if (socialList.hidden) return null;
    if (activeListTrigger === socialGeneralToggle && (!socialShapeSettings.hidden || !socialAppearance.hidden)) {
      return socialAppearanceToggle;
    }
    return activeListTrigger;
  }

  function syncDemoScenarios() {
    const preview = !$('widgetPreview').hidden;
    const cell = !sel.isConnected;
    const shortcut = currentDemoShortcut();
    const context = shortcut === socialListToggle ? socialListContext.value : sel.dataset.context ?? demoContext;
    const empty = cell || (!context && socialItems.children.length === 0);

    const dimensions = !sizeExamples.hidden;
    emptyScenarios.hidden = preview || dimensions || !cell;
    typicalScenarios.hidden = preview || dimensions || cell;
    for (const group of typicalGroups) group.hidden = preview || dimensions || cell;
    const state = dimensions ? 'dimensions' : preview ? 'preview' : empty ? 'empty' : 'typical';
    scenarioGroups.querySelector(`[name="socialDemoState"][value="${state}"]`).checked = true;
    for (const option of shortcutOptions) option.checked = option.value === shortcut?.id;
    $('socialListVariants').hidden = shortcut !== socialListToggle;


    const listMode = context ? 'context' : 'manual';
    const colorMode = sel.dataset.colorMode === 'brand' ? 'brand' : 'custom';
    scenarioGroups.querySelector(`[name="socialDemoListMode"][value="${listMode}"]`).checked = true;
    scenarioGroups.querySelector(`[name="socialDemoColorMode"][value="${colorMode}"]`).checked = true;
  }

  function openDemoShortcut(trigger) {
    const current = currentDemoShortcut();
    if (!placementDirection.hidden) closeSocialSize(false);
    if (current === trigger) return;
    if (trigger === socialAppearanceToggle) {
      if (current !== socialGeneralToggle) openDemoShortcut(socialGeneralToggle);
      trigger.click();
      return;
    }
    if (trigger === socialGeneralToggle && current === socialAppearanceToggle) {
      socialListBack.click();
      return;
    }
    closeWidgetShop(false);
    closeWidgetEditors();
    trigger.click();
  }

  scenarioGroups.addEventListener('change', ({ target }) => {
    if (target.name !== 'socialDemoState') return;
    $('widgetPreview').hidden = target.value !== 'preview';
    $('stage').classList.toggle('is-widget-preview', target.value === 'preview');
    closeWidgetShop(false);
    closeWidgetEditors();
    setSizeExamples(false);
    restoreDemoState(defaultDemoState);
    if (target.value === 'dimensions') {
      setSizeExamples(true);
      openDemoShortcut(socialGeneralToggle);
    }
    if (target.value === 'empty') {
      socialItems.replaceChildren();
      sel.dataset.context = '';
      updateSocialListToggle('');
      updateWidgetDimensions();
      socialListToggle.click();
    }
    syncDemoScenarios();
    target.focus({ preventScroll: true });
  });
  scenarioGroups.addEventListener('click', ({ target }) => {
    if (target.closest('[hidden]')) return;
    if (target.name === 'socialDemoState' && target.value === 'empty' && sel.isConnected &&
        sel.dataset.context === '' && socialItems.children.length === 0) {
      openDemoShortcut(socialListToggle);
    } else if (target.name === 'socialDemoShortcut') {
      openDemoShortcut($(target.value));
    } else if (target.name === 'socialListVariant') {
      closeSocialAdd(false);
      setSocialListVariant(target.value);
      renderSocialList(true);
    } else if (target.name === 'socialDemoListMode') {
      openDemoShortcut(socialListToggle);
      setSocialListContext(target.value === 'context' ? demoContext : '', true);
    } else if (target.name === 'socialDemoColorMode') {
      if (hasWidgetAppearance() && target.value !== sel.dataset.colorMode) {
        closeWidgetEditors();
        setSocialColorMode(target.value, true);
        renderSocialColor(socialColorToggle, itemColor);
        renderItemColor(itemColor);
      }
      openDemoShortcut(socialStyleToggle);
    } else return;
    syncDemoScenarios();
  });

  const scenarioObserver = new MutationObserver(syncDemoScenarios);
  scenarioObserver.observe(widgetColumn, { childList: true });
  scenarioObserver.observe(socialItems, { childList: true });
  scenarioObserver.observe(sel, { attributes: true, attributeFilter: ['data-context', 'data-color-mode'] });
  scenarioObserver.observe(widgetShopToggle, { attributes: true, attributeFilter: ['aria-expanded'] });
  for (const element of [socialList, socialStyle, socialSize, socialColor, socialAppearance, socialShapeSettings, socialListClearContext]) {
    scenarioObserver.observe(element, { attributes: true, attributeFilter: ['hidden'] });
  }
  syncDemoScenarios();

  const presetClasses = [...new Set([...socialStyle.querySelectorAll('.social-style__option')]
    .filter((option) => option.dataset.styleClasses || option.firstElementChild?.classList.contains('btn'))
    .flatMap(styleClasses))];
  const defaultDemoState = readDemoState();
  const demoHistory = [defaultDemoState];

  function readDemoState() {
    const listOpen = !socialList.hidden && activeListTrigger !== socialItemGeneralToggle && activeListTrigger !== socialStyleToggle;
    const itemOpen = !socialList.hidden && activeListTrigger === socialItemGeneralToggle;
    const context = listOpen ? socialListContext.value : sel.dataset.context ?? demoContext;
    const entries = (listOpen ? listDraft : readListEntries(socialItems.children)).map((entry) => ({
      ...entry,
      network: entry.button.dataset.network,
      value: (itemOpen && selectedSocialItem === entry.button ? socialItemLink.value : entry.value).trim(),
    }));
    const removed = listOpen ? draftRemovedItem : removedItem;
    const draft = Boolean(draftItemLayouts);
    const style = draft ? draftStyle : appliedStyle;
    return {
      entries,
      context,
      contextEntries: context ? entries : readListEntries(contextWidgetItems).map((entry) => ({
        ...entry, network: entry.button.dataset.network,
      })),
      removed: removed && { index: removed.index, entry: { ...removed.entry, network: removed.entry.button.dataset.network } },
      cell: widgetColumn.querySelector('.foot__cell'),
      style,
      styleKey: styleClasses(style).join(' '),
      color: draft ? draftItemColor : itemColor,
      colorMode: draft ? draftItemColorMode : itemColorMode,
      size: draft ? draftItemSize : itemSize,
      content: draft ? currentItemContent() : itemContent,
      direction: draft ? socialDirectionControl.querySelector(':checked').value : itemDirection,
      iconPosition: draft ? socialSettingsLayout.querySelector('[name="socialIconPosition"]:checked').value : itemIconPosition,
      layouts: structuredClone([...(draftItemLayouts ?? itemLayouts)]),
      shapes: structuredClone([...(draftItemShapes ?? itemShapes)]),
      containerShape: structuredClone(widgetShape),
      containerLayout: itemLayoutProperties.map((property) => sel.style[property]),
      gap: socialItems.style.gap,
      appearanceScenario,
      styleScenario,
      itemScenario,
    };
  }

  function recordDemoChange(event) {
    if (event?.type === 'keydown' && event.key !== 'Escape' && event.key !== 'Enter' &&
        !(event.target.matches('.social-list__link') && ['ArrowUp', 'ArrowDown'].includes(event.key))) return;
    const current = readDemoState();
    if (JSON.stringify(current) !== JSON.stringify(demoHistory.at(-1))) demoHistory.push(current);
  }

  function restoreDemoEntries(entries) {
    return entries.map(({ button, value, hidden, newTab, name, manual }) => {
      button.classList.remove(...presetClasses, 'is-hover', 'is-active', 'is-selected-item');
      button.dataset.link = value;
      button.dataset.newTab = String(Boolean(newTab));
      if (manual) button.dataset.manual = 'true';
      else delete button.dataset.manual;
      if (name === undefined) delete button.dataset.name;
      else button.dataset.name = name;
      button.querySelector('.btn__caption').textContent = name ?? button.getAttribute('aria-label');
      button.hidden = hidden;
      return button;
    });
  }

  function restoreDemoState(state) {
    const mountedCell = widgetColumn.querySelector('.foot__cell');
    const mountedWidget = mountedCell ?? sel;
    const desiredWidget = state.cell ?? sel;
    if (mountedWidget !== desiredWidget) mountedWidget.replaceWith(desiredWidget);

    sel.dataset.context = state.context;
    contextWidgetItems = restoreDemoEntries(state.contextEntries);
    socialItems.replaceChildren(...restoreDemoEntries(state.entries));
    removedItem = state.removed && { index: state.removed.index, entry: { ...state.removed.entry } };
    if (removedItem) restoreDemoEntries([removedItem.entry]);
    listDraft = [];
    draftRemovedItem = null;
    itemLayouts.clear();
    for (const [key, layout] of state.layouts) itemLayouts.set(key, structuredClone(layout));
    itemShapes.clear();
    for (const [key, shape] of state.shapes) itemShapes.set(key, structuredClone(shape));
    widgetShape = structuredClone(state.containerShape);
    itemLayoutProperties.forEach((property, index) => { sel.style[property] = state.containerLayout[index]; });
    socialItems.style.gap = state.gap;
    itemSize = draftItemSize = state.size;
    itemColor = draftItemColor = state.color;
    itemColorMode = draftItemColorMode = state.colorMode;
    sel.dataset.colorMode = state.colorMode;
    itemContent = state.content;
    itemDirection = state.direction;
    itemIconPosition = state.iconPosition;
    selectItemContent(itemContent);
    socialDirectionControl.querySelector(`[value="${itemDirection}"]`).checked = true;
    socialSettingsLayout.querySelector(`[name="socialIconPosition"][value="${itemIconPosition}"]`).checked = true;

    itemScenario = state.itemScenario;
    for (const radio of frame.panel.querySelectorAll('[name="socialItemScenario"]')) {
      radio.checked = radio.value === itemScenario;
    }
    frame.panel.querySelector(`[name="socialAppearanceScenario"][value="${state.appearanceScenario}"]`).checked = true;
    frame.panel.querySelector(`[name="socialStyleScenario"][value="${state.styleScenario}"]`).checked = true;
    setStyleScenario(state.styleScenario);
    setDraftStyle(state.style);
    selectSocialStyle(state.style);
    setAppearanceScenario(state.appearanceScenario);
    applyWidgetContent(itemContent, itemDirection, itemIconPosition);
    updateSocialListToggle(state.context);
    renderSocialColor(socialColorToggle, itemColor);
    renderItemColor(itemColor);
    renderWidgetProperties();
    applyWidgetAppearance();
  }

  function undoDemoChange() {
    closeWidgetShop(false);
    closeWidgetEditors();
    recordDemoChange();
    if (demoHistory.length < 2) return;
    demoHistory.pop();
    restoreDemoState(demoHistory.at(-1));
  }

  function resetDemo() {
    closeWidgetShop(false);
    closeWidgetEditors();
    restoreDemoState(defaultDemoState);
    recentColors.length = 0;
    archive.open = false;
    syncDemoScenarios();
    header.setZoom(100);
    toBottom();
    demoHistory.splice(1);
  }

  for (const event of ['click', 'change', 'keydown', 'dragend']) {
    document.addEventListener(event, recordDemoChange);
  }
  archive.addEventListener('toggle', recordDemoChange);
})();
