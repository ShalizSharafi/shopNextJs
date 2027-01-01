import Skeleton from "@mui/material/Skeleton";

export default function CategorySkeleton() {
  return (
    <div className="grid grid-cols-1 gap-3 px-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 lg:px-7">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="flex aspect-[386/468] w-full flex-col justify-between overflow-hidden rounded-[10px] bg-[#f5f5f5] p-5 sm:p-[25px]"
        >
          {/* Product image area */}
          <Skeleton
            variant="rectangular"
            animation="wave"
            className="!h-[65%] !w-full !rounded-lg"
          />

          {/* Product information */}
          <div className="mt-auto space-y-2">
            <Skeleton
              variant="text"
              animation="wave"
              width="75%"
              height={26}
            />
            <Skeleton
              variant="text"
              animation="wave"
              width="50%"
              height={22}
            />
          </div>
        </div>
      ))}
    </div>
  );
}