import React from "react";

export const ShimmerLine: React.FC<{ width?: string; height?: string; className?: string }> = ({ 
  width = "w-full", 
  height = "h-4", 
  className = "" 
}) => {
  return (
    <div className={`bg-stone-200/80 animate-pulse rounded-md ${width} ${height} ${className}`} />
  );
};

export const StudySkeleton: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Explanation skeleton */}
      <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm space-y-3">
        <div className="flex items-center space-x-2">
          <ShimmerLine width="w-5" height="h-5" className="rounded-full bg-amber-100" />
          <ShimmerLine width="w-24" height="h-5" />
        </div>
        <ShimmerLine width="w-full" height="h-4" />
        <ShimmerLine width="w-[95%]" height="h-4" />
        <ShimmerLine width="w-[85%]" height="h-4" />
        <div className="pt-2"></div>
        <ShimmerLine width="w-full" height="h-4" />
        <ShimmerLine width="w-[90%]" height="h-4" />
      </div>

      {/* Practical Application skeleton */}
      <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm space-y-3">
        <div className="flex items-center space-x-2">
          <ShimmerLine width="w-5" height="h-5" className="rounded-full bg-emerald-100" />
          <ShimmerLine width="w-32" height="h-5" />
        </div>
        <ShimmerLine width="w-full" height="h-4" />
        <ShimmerLine width="w-[92%]" height="h-4" />
        <ShimmerLine width="w-[75%]" height="h-4" />
      </div>

      {/* Historical Context skeleton */}
      <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm space-y-3">
        <div className="flex items-center space-x-2">
          <ShimmerLine width="w-5" height="h-5" className="rounded-full bg-blue-100" />
          <ShimmerLine width="w-28" height="h-5" />
        </div>
        <ShimmerLine width="w-full" height="h-4" />
        <ShimmerLine width="w-[88%]" height="h-4" />
      </div>
    </div>
  );
};
