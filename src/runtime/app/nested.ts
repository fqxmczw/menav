import type { NestedStructureNode } from '../types';

const { SELECTORS, byId, qs, qsa } =
  require('../dom/selectors.ts') as typeof import('../dom/selectors');

// 多层级嵌套书签功能
function getActiveHeaders(): HTMLElement[] {
  const page = qs(SELECTORS.pageActive);
  return page ? qsa(SELECTORS.nestedCollapsibleHeader, page) : [];
}

const panelAnimations = new WeakMap<HTMLElement, Animation>();

function setCollapsed(header: HTMLElement, content: HTMLElement, collapsed: boolean): void {
  if (collapsed && content.contains(document.activeElement)) {
    header.focus();
  }
  header.parentElement?.classList.toggle('collapsed', collapsed);
  header.setAttribute('aria-expanded', String(!collapsed));
  content.inert = collapsed;
}

function setNestedState(headers: HTMLElement[], collapsed: boolean): void {
  const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 先读取当前帧，再一次性切换所有层级，避免父容器量到子项的旧高度。
  const panels = headers.flatMap((header) => {
    const container = header.parentElement;
    const content = header.nextElementSibling;
    if (!container || !(content instanceof HTMLElement)) return [];
    const from = animate ? content.getBoundingClientRect().height : 0;
    return [{ container, header, content, from }];
  });

  for (const { container, header, content } of panels) {
    panelAnimations.get(content)?.cancel();
    setCollapsed(header, content, collapsed);
    localStorage.setItem(toggleStateKey(container), collapsed ? 'collapsed' : 'expanded');
  }
  syncCategoryToggle();
  if (!animate) return;

  // 子标题的间距和内容高度可能仍在变化，支持时让展开终点跟随自然高度。
  const autoHeight = !collapsed && CSS.supports('height', 'calc-size(auto, size)');
  if (!collapsed && !autoHeight && panels.length > 1) {
    // 只能使用像素终点时，先让嵌套标题的下边距到位，避免父层在动画结束时跳动。
    for (const { header } of panels) {
      if (!header.closest('.category-content, .group-content')) continue;
      for (const transition of header.getAnimations()) {
        if (
          transition instanceof CSSTransition &&
          transition.transitionProperty === 'margin-bottom'
        ) {
          transition.finish();
        }
      }
    }
  }
  const heights = panels.map(({ content }) =>
    collapsed ? 0 : content.getBoundingClientRect().height
  );
  panels.forEach(({ content, from }, index) => {
    const to = heights[index];
    if (from === to) return;
    const animation = content.animate(
      [
        { height: `${from}px`, overflow: 'clip' },
        { height: autoHeight ? 'calc-size(auto, size)' : `${to}px`, overflow: 'clip' },
      ],
      { duration: 300, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }
    );
    panelAnimations.set(content, animation);
  });
}

// 更新分类切换按钮图标
function updateCategoryToggleIcon(state: 'up' | 'down'): void {
  const toggleBtn = byId(SELECTORS.categoryToggle);
  if (!toggleBtn) return;

  const icon = qs('i', toggleBtn);
  if (!icon) return;

  if (state === 'up') {
    icon.className = 'fas fa-angle-double-up';
    toggleBtn.setAttribute('aria-label', '收起分类');
  } else {
    icon.className = 'fas fa-angle-double-down';
    toggleBtn.setAttribute('aria-label', '展开分类');
  }
  toggleBtn.title = toggleBtn.getAttribute('aria-label') || '';
}

// 切换嵌套元素
function toggleNestedElement(header: HTMLElement): void {
  const container = header.parentElement;
  if (!container) return;
  const collapsed = !container.classList.contains('collapsed');
  setNestedState([header], collapsed);

  // 触发自定义事件
  const event = new CustomEvent('nestedToggle', {
    detail: {
      element: container,
      type: container.dataset.type,
      name: container.dataset.name,
      isCollapsed: collapsed,
    },
  });
  document.dispatchEvent(event);
}

function toggleStateKey(element: HTMLElement): string {
  const { type, name, level } = element.dataset;
  return `menav-toggle-${type}-${level || '1'}-${name}`;
}

// 初始化嵌套分类
function initializeNestedCategories(): void {
  document.addEventListener('menav:pageChanged', syncCategoryToggle);
  qsa(SELECTORS.nestedCollapsibleHeader).forEach((header, index) => {
    const container = header.parentElement;
    const content = header.nextElementSibling;
    if (!container || !(content instanceof HTMLElement)) return;

    content.id ||= `menav-panel-${index}`;
    header.tabIndex = 0;
    header.setAttribute('role', 'button');
    header.setAttribute('aria-controls', content.id);
    setCollapsed(header, content, localStorage.getItem(toggleStateKey(container)) === 'collapsed');

    header.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleNestedElement(header);
    });
    header.addEventListener('keydown', (event) => {
      if (event.target !== header || (event.key !== 'Enter' && event.key !== ' ')) return;
      event.preventDefault();
      if (!event.repeat) header.click();
    });
  });
}

// 提取嵌套数据
function extractNestedData(element: HTMLElement): NestedStructureNode {
  const data: NestedStructureNode = {
    name: element.dataset.name,
    type: element.dataset.type,
    level: element.dataset.level,
    isCollapsed: element.classList.contains('collapsed'),
  };

  // 提取子元素数据
  const subcategories = qsa(SELECTORS.nestedSubcategories, element);
  if (subcategories.length > 0) {
    data.subcategories = Array.from(subcategories).map((sub) => extractNestedData(sub));
  }

  const groups = qsa(SELECTORS.nestedGroups, element);
  if (groups.length > 0) {
    data.groups = Array.from(groups).map((group) => extractNestedData(group));
  }

  const subgroups = qsa(SELECTORS.nestedSubgroups, element);
  if (subgroups.length > 0) {
    data.subgroups = Array.from(subgroups).map((subgroup) => extractNestedData(subgroup));
  }

  const sites = qsa(SELECTORS.nestedSites, element);
  if (sites.length > 0) {
    data.sites = Array.from(sites).map((site) => ({
      name: site.dataset.name,
      url: site.dataset.url,
      icon: site.dataset.icon,
      description: site.dataset.description,
    }));
  }

  return data;
}

function expandAll(): void {
  setNestedState(getActiveHeaders(), false);
}

function collapseAll(): void {
  setNestedState(getActiveHeaders(), true);
}

function shouldCollapseAll(headers: HTMLElement[]): boolean {
  const collapsed = headers.filter((header) =>
    header.parentElement?.classList.contains('collapsed')
  );
  return collapsed.length < headers.length / 2;
}

function syncCategoryToggle(): void {
  const headers = getActiveHeaders();
  updateCategoryToggleIcon(shouldCollapseAll(headers) ? 'up' : 'down');
}

function toggleCategories(): void {
  const headers = getActiveHeaders();
  if (headers.length) setNestedState(headers, shouldCollapseAll(headers));
}

function toggleCategory(
  categoryName: string,
  subcategoryName: string | null = null,
  groupName: string | null = null,
  subgroupName: string | null = null
): void {
  let selector = `[data-name="${categoryName}"]`;

  if (subcategoryName) selector += ` [data-name="${subcategoryName}"]`;
  if (groupName) selector += ` [data-name="${groupName}"]`;
  if (subgroupName) selector += ` [data-name="${subgroupName}"]`;

  const element = qs(selector);
  if (!element) return;
  const header = qs(SELECTORS.nestedHeader, element);
  if (header?.matches(SELECTORS.nestedCollapsibleHeader)) toggleNestedElement(header);
}

function getNestedStructure(): NestedStructureNode[] {
  const categories: NestedStructureNode[] = [];
  qsa(SELECTORS.categoryLevelOne).forEach((cat: HTMLElement) => {
    categories.push(extractNestedData(cat));
  });
  return categories;
}

module.exports = {
  collapseAll,
  expandAll,
  getNestedStructure,
  initializeNestedCategories,
  toggleCategories,
  toggleCategory,
  updateCategoryToggleIcon,
  extractNestedData,
};
