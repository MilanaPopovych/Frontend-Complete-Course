import Icon from '../ui/Icon.jsx';

// Building a Tabbed Component UI.
// Tabs не знає, що всередині вкладок: отримує масив { id, label, icon, content }
// і активну вкладку від батька (контрольований компонент).
export default function Tabs({ tabs, activeId, onChange }) {
  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  return (
    <div className="tabs">
      <div className="tabs__list" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={tab.id === activeTab.id}
            className={`tabs__tab ${tab.id === activeTab.id ? 'is-active' : ''}`}
            onClick={() => onChange(tab.id)}
          >
            {tab.icon && <Icon name={tab.icon} />}
            {tab.label}
            {tab.count !== undefined && <span className="tabs__count">{tab.count}</span>}
          </button>
        ))}
      </div>
      <div className="tabs__panel" role="tabpanel">
        {activeTab.content}
      </div>
    </div>
  );
}
