import { GITHUB_BLOB_URL, PORTFOLIO_BASE_URL } from '@/shared/domain/architecture/layers';
import { Layer } from '@/shared/domain/architecture/types';
import { CodeXml, FileText } from 'lucide-react';
type LayerDetailProps = {
  layer: Layer;
};

const LayerDetail = ({ layer }: LayerDetailProps) => {
  return (
    <div
      className={`bg-white py-4 px-5 rounded-md box-border shadow-[3px_3px_5px_3px_rgba(166,166,166,0.25)] border h-full`}
    >
      <div className="flex items-baseline gap-3 font-bold">
        <h3 className={`text-base`}>{layer.title}</h3>
        <div className="flex flex-col items-start sm:items-center sm:flex-row gap-2">
          {layer.refs.map((ref) => {
            return (
              <a
                key={ref.href}
                href={PORTFOLIO_BASE_URL + ref.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-main underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main/40 rounded-sm"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span className="whitespace-nowrap">{ref.label}</span>
              </a>
            );
          })}
        </div>
      </div>
      <div aria-label="규칙 설명" className="mt-1">
        <p className="text-xs">{layer.desc}</p>
      </div>
      <div className="mt-4 flex flex-col items-start sm:items-center sm:flex-row gap-2">
        {layer.codeLinks.map((link) => {
          return (
            <a
              key={link.path}
              target="_blank"
              rel="noopener noreferrer"
              href={GITHUB_BLOB_URL + encodeURI(link.path)}
              className="inline-flex items-center gap-1 rounded-md border border-[#E5E5E5] bg-[#F7F7F7] px-2 py-1 text-[0.7rem] text-[#4A4A4A] transition-colors hover:bg-[#EEEEEE] hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main/40"
            >
              <CodeXml className="w-4 h-4" aria-hidden="true" />
              <span className="whitespace-nowrap">{link.label}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default LayerDetail;
