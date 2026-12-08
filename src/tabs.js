const { filterByStatus } = require('./filters');
/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const key = typeof current === 'string' ? current.trim().toLowerCase() : '';
  const selected = key === 'active' || key === 'done' ? key : 'all';
  const tabs = [
    { key: 'all', label: 'Tất cả' },
    { key: 'active', label: 'Đang làm' },
    { key: 'done', label: 'Đã xong' },
  ];
  return tabs
    .map(tab => {
      const text = `${tab.label} (${filterByStatus(tasks, tab.key).length})`;
      return tab.key === selected ? `[${text}]` : text;
    })
    .join(' · ');
}
module.exports = { renderTabs };
