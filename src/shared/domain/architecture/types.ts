export type LayerId = 'client' | 'server' | 'db' | 'ext';

export type Layer = Readonly<{
  id: LayerId;
  title: string;
  subTitle: string;
  chips: readonly string[];
  refs: readonly { label: string; href: string }[];
  codeLinks: readonly { label: string; path: string }[];
  desc: string;
}>;

export type FlowId = 'recommend' | 'guard' | 'like' | 'stream';

export type Flow = Readonly<{
  id: FlowId;
  title: string;
  summary: string;
  steps: readonly { layer: LayerId; desc: string; chip: string | null }[];
}>;
