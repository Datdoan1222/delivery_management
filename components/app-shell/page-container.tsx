import React from 'react';

export default function PageContainer({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-1 flex-col  md:px-6">{children}</div>;
}
