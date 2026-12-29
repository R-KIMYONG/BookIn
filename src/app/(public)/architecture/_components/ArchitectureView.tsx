'use client';

import { layers } from '@/shared/domain/architecture/layers';
import LayerCard from './LayerCard';
import LayerDetail from './LayerDetail';
import { useState } from 'react';
import { FlowId, LayerId } from '@/shared/domain/architecture/types';
import FlowPanel from './FlowPanel';
import useFlowPlayback from '@/hooks/architecture/useFlowPlayback';
import { flows } from '@/shared/domain/architecture/flows';
import Link from 'next/link';

const ArchitectureView = () => {
  const [selectedId, setSelectedId] = useState<LayerId>('server');
  const [flowId, setFlowId] = useState<FlowId>('recommend');

  const { stepIndex, play, reset, pause, isPlaying } = useFlowPlayback(flows[flowId].steps.length);

  const currentStep = stepIndex === null ? null : flows[flowId].steps[stepIndex];

  const getCardProps = (id: LayerId) => ({
    selected: selectedId === id,
    onSelect: () => {
      setSelectedId(id);
      pause();
    },
    active: currentStep?.layer === id,
    activeChip: currentStep?.layer === id ? currentStep?.chip : null,
  });

  return (
    <div className="w-full flex flex-col bg-[#fff] bg-[radial-gradient(#e0caaf_1px,transparent_1px)] [background-size:16px_16px] min-h-page lg:h-page px-5 py-3 ">
      <div className="w-full mx-auto max-w-5xl flex-1 min-h-0 flex flex-col">
        <header className="flex items-end justify-between">
          <div className="flex flex-col gap-[2px]">
            <h1 className="text-main font-bold text-lg">
              BookIn <span className="text-black font-light">아키텍처</span>
            </h1>
            <p className="text-gray-600 text-xs font-bold">Next.js App Router, Vercel, Supabase, YES24 API</p>
          </div>
          <Link
            href="/"
            className="inline-flex h-8 items-center justify-center rounded-xl bg-[#af5858] px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#8f4646] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main/40 focus-visible:ring-offset-2"
          >
            홈으로
          </Link>
        </header>
        <div aria-label="아키텍처 바디" className="mt-3 flex flex-1 min-h-0 gap-5 flex-col lg:flex-row">
          <div aria-label="좌측 패널" className="min-w-0 flex flex-col flex-1 min-h-0">
            <div aria-label="client">
              <LayerCard variant="default" layer={layers.client} layout="row" {...getCardProps('client')} />
            </div>
            <div aria-hidden="true" className="relative h-5 my-0">
              <div className="mx-auto h-full w-px bg-gray-600" />
              <span className="absolute left-1/2 top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap text-xs text-gray-600">
                HTTP, SSR HTML, JSON
              </span>
            </div>
            <div aria-label="server">
              <LayerCard variant="dark" layer={layers.server} layout="col" {...getCardProps('server')} />
            </div>
            <div aria-hidden="true" className="h-5 my-0 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="relative h-full">
                <div className="mx-auto h-full w-px bg-gray-600" />
                <span className="absolute left-1/2 top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap text-xs text-gray-600">
                  SQL, RPC
                </span>
              </div>
              <div className="relative h-full hidden sm:block">
                <div className="mx-auto h-full w-px bg-gray-600" />
                <span className="absolute left-1/2 top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap text-xs text-gray-600">
                  Fetch
                </span>
              </div>
            </div>
            <div aria-label="db + ext" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <LayerCard variant="default" layer={layers.db} layout="col" {...getCardProps('db')} />
              <LayerCard variant="default" layer={layers.ext} layout="col" {...getCardProps('ext')} />
            </div>
            <div className="mt-3 flex-1 min-h-0 overflow-y-auto h-full">
              <LayerDetail layer={layers[selectedId]} />
            </div>
          </div>
          <div aria-label="우측 패널" className="w-full lg:w-80 shrink-0 lg:flex lg:flex-col lg:min-h-0">
            <FlowPanel
              selectedFlowId={flowId}
              onSelectFlow={(id) => {
                setFlowId(id);
                reset();
              }}
              stepIndex={stepIndex}
              onPlay={play}
              onReset={reset}
              onPause={pause}
              isPlaying={isPlaying}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureView;
