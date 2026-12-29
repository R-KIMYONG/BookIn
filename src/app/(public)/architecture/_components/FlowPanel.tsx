import { flows } from '@/shared/domain/architecture/flows';
import { FlowId } from '@/shared/domain/architecture/types';
import FlowTabs from './FlowTabs';
import FlowStepList from './FlowStepList';
import Button from '@/components/common/ui/Button';

type FlowPanelProps = {
  selectedFlowId: FlowId;
  onSelectFlow: (id: FlowId) => void;
  stepIndex: number | null;
  onPlay: () => void;
  onReset: () => void;
  onPause: () => void;
  isPlaying: boolean;
};

const FlowPanel = ({
  selectedFlowId,
  onSelectFlow,
  stepIndex,
  isPlaying,
  onPlay,
  onReset,
  onPause,
}: FlowPanelProps) => {
  const flow = flows[selectedFlowId];

  return (
    <section
      aria-label="데이터 흐름"
      className="flex flex-col gap-3 rounded-xl border border-[#6D6D6D] bg-white p-4 shadow-[3px_3px_5px_3px_rgba(166,166,166,0.25)] lg:flex-1 lg:min-h-0"
    >
      <FlowTabs selectedFlowId={selectedFlowId} onSelect={onSelectFlow} />

      <p className="text-[0.7rem] leading-4">{flow.summary}</p>

      <FlowStepList flow={flow} stepIndex={stepIndex} />
      <div className="flex items-center gap-3">
        <Button
          variant="primary"
          className="flex-1 !rounded-md"
          label={isPlaying ? '일시 정지' : '흐름 재생'}
          onClick={() => (isPlaying ? onPause() : onPlay())}
        />
        <Button variant="outline" label="처음으로" className="!rounded-md" onClick={() => onReset()} />
      </div>
    </section>
  );
};

export default FlowPanel;
