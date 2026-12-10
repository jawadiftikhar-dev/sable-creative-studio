export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="border-b border-line">
      <span className="sr-only">Loading page</span>
      <div className="shell animate-pulse py-8">
        <div className="flex items-center justify-between border-b border-line pb-5">
          <div className="h-2 w-24 bg-line" />
          <div className="h-2 w-16 bg-line" />
        </div>
        <div className="py-16 sm:py-24">
          <div className="h-3 w-28 bg-line" />
          <div className="mt-8 space-y-4">
            <div className="h-[clamp(3rem,9vw,8rem)] w-4/5 bg-line" />
            <div className="h-[clamp(3rem,9vw,8rem)] w-3/5 bg-line" />
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-12">
            <div className="h-3 w-full bg-line sm:col-span-5 sm:col-start-4" />
            <div className="h-3 w-2/3 bg-line sm:col-span-4 sm:col-start-4" />
          </div>
        </div>
        <div className="grid gap-6 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item}>
              <div className="aspect-[4/3] w-full bg-line" />
              <div className="mt-4 h-3 w-2/3 bg-line" />
              <div className="mt-2 h-2 w-1/3 bg-line" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
