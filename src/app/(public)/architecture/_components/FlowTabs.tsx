import { flows } from '@/shared/domain/architecture/flows';
import { FlowId } from '@/shared/domain/architecture/types';

type FlowTabsProps = {
  selectedFlowId: FlowId;
  onSelect: (id: FlowId) => void;
};

const tabs = Object.values(flows);

const FlowTabs = ({ selectedFlowId, onSelect }: FlowTabsProps) => {
  return (
    <div role="tablist" aria-label="데이터 흐름" className="grid grid-cols-4 gap-0.5 rounded-full p-0.5 bg-[#F0F0F0]">
      {tabs.map((tab) => {
        const selected = tab.id === selectedFlowId;
        return (
          <button
            key={tab.id}
            id={`flow-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls="flow-panel"
            onClick={() => onSelect(tab.id)}
            className={`rounded-full py-1.5 text-xs whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main/50 ${
              selected ? 'bg-white font-bold text-black shadow-sm' : 'text-[#6D6D6D] hover:text-black'
            }`}
          >
            {tab.title}
          </button>
        );
      })}
    </div>
  );
};

export default FlowTabs;
