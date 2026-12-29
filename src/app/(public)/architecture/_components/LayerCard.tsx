import { Layer } from '@/shared/domain/architecture/types';
import {
  activeChipStyle,
  activeOutlineStyle,
  bgStyle,
  borderStyle,
  cardBase,
  chipBase,
  chipStyle,
  layoutStyle,
  selectedRingStyle,
  subTitleStyle,
  titleStyle,
} from './layerCard.styles';
import type { CardVariant, CardLayout } from './layerCard.styles';
import cn from '@/shared/utils/cn';

type LayerCardProps = {
  variant: CardVariant; // 명암 전환용
  layer: Layer; // layer Id로 버튼 스타일과 border 스타일 전환용
  layout: CardLayout; //레이아웃 배치를 전환
  selected: boolean;
  onSelect: () => void;
  active: boolean;
  activeChip: string | null;
};

const LayerCard = ({ variant, layer, layout, selected, onSelect, active, activeChip }: LayerCardProps) => {
  return (
    <button
      className={cn(
        cardBase,
        borderStyle[layer.id],
        bgStyle[variant],
        selected && selectedRingStyle[layer.id],
        active && activeOutlineStyle[layer.id]
      )}
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
    >
      <span className={layoutStyle[layout]}>
        <span className="flex flex-col gap-1">
          <span className={cn(titleStyle[variant], 'text-base font-bold')}>{layer.title}</span>
          <span className={cn(subTitleStyle[variant], 'text-xs')}>{layer.subTitle}</span>
        </span>
        <span className="flex items-center flex-wrap gap-2">
          {layer.chips.map((chip) => {
            const isActiveChip = chip === activeChip;
            return (
              <span key={chip} className={cn(isActiveChip ? activeChipStyle[layer.id] : chipStyle[variant], chipBase)}>
                {chip}
              </span>
            );
          })}
        </span>
      </span>
    </button>
  );
};

export default LayerCard;
