"use client";

interface TBDProps {
  label: string;
  children?: React.ReactNode;
}

export default function TBD({ label, children }: TBDProps) {
  return (
    <div className="tbd-block">
      <span className="tbd-label">[TBD: {label}]</span>
      {children && <div className="text-[#a3a3a3] text-sm">{children}</div>}
    </div>
  );
}
