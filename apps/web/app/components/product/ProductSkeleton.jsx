import Skeleton from "@mui/material/Skeleton";

export default function ProductSkeleton() {
  return (
    <main className="overflow-x-clip pb-6 pt-[var(--header-height,132px)] font-[Helvetica,Arial,sans-serif] lg:pt-[calc(var(--header-height,132px)+24px)] lg:px-7">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,53fr)_minmax(0,47fr)] lg:gap-7">
        <Skeleton
          variant="rectangular"
          animation="wave"
          className="aspect-square w-full"
        />

        <div className="flex flex-col gap-4 rounded-xl bg-[#f1f0ec] px-3 py-6 lg:px-[clamp(1.25rem,2.5vw,3rem)] lg:py-8">
          <Skeleton variant="text" animation="wave" width="70%" height={70} />

          <Skeleton variant="text" animation="wave" width="45%" height={30} />

          <div className="space-y-2">
            <Skeleton variant="text" animation="wave" width="100%" />
            <Skeleton variant="text" animation="wave" width="95%" />
            <Skeleton variant="text" animation="wave" width="80%" />
          </div>

          <div className="mt-4 flex gap-2">
            <Skeleton variant="rounded" animation="wave" width={80} height={42} />
            <Skeleton variant="rounded" animation="wave" width={80} height={42} />
            <Skeleton variant="rounded" animation="wave" width={80} height={42} />
          </div>

          <Skeleton
            variant="rounded"
            animation="wave"
            width="100%"
            height={50}
            className="mt-2"
          />
        </div>
      </div>
    </main>
  );
}