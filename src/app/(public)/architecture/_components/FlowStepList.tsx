import { Flow, LayerId } from '@/shared/domain/architecture/types';
const layerLabel: Record<LayerId, string> = {
  client: 'Client',
  server: 'Server',
  db: 'DB',
  ext: 'External',
};

const FlowStepList = ({ flow, stepIndex }: { flow: Flow; stepIndex: number | null }) => {
  return (
    <ol
      id="flow-panel"
      role="tabpanel"
      aria-labelledby={`flow-tab-${flow.id}`}
      className="flex flex-col lg:min-h-0 lg:flex-1 lg:overflow-y-auto"
    >
      {flow.steps.map((step, index) => {
        const isLast = index === flow.steps.length - 1;
        const filled = stepIndex !== null && index <= stepIndex;
        const clip = filled ? '[clip-path:inset(0_0_0_0)]' : '[clip-path:inset(0_0_100%_0)]';
        const motion =
          stepIndex === null ? 'transition-none' : 'transition-[clip-path] ease-linear motion-reduce:transition-none';
        return (
          <li
            key={`${flow.id}-${index}`}
            className="relative flex gap-3 pb-1.5 last:pb-0.5 lg:flex-1 lg:last:flex-none"
          >
            {!isLast && (
              <>
                <span aria-hidden="true" className="absolute left-[9px] top-5 bottom-0 w-px bg-[#D9D9D9]" />
                <span
                  aria-hidden="true"
                  className={`absolute left-[9px] top-5 bottom-0 w-px bg-black ${clip} ${motion} delay-200 duration-1000`}
                />
              </>
            )}
            <span aria-hidden="true" className="relative h-5 w-5 shrink-0">
              <span className="absolute inset-0 flex items-center justify-center rounded-full bg-[#D9D9D9] text-xs font-bold text-black">
                {index + 1}
              </span>
              <span
                className={`absolute inset-0 flex items-center justify-center rounded-full bg-black text-xs font-bold text-white ${clip} ${motion} duration-200`}
              >
                {index + 1}
              </span>
            </span>

            <span
              className={`flex origin-left flex-col gap-0.5 leading-tight ${index === stepIndex ? 'motion-safe:animate-step-pop' : ''}`}
            >
              <span className="text-xs">{step.desc}</span>
              <span className="text-[0.5rem] text-[#6D6D6D]">
                {layerLabel[step.layer]}
                {step.chip && ` · ${step.chip}`}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
};

export default FlowStepList;
