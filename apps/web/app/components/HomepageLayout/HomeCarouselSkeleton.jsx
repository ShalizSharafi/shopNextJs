import Skeleton from "@mui/material/Skeleton";

export default function HomeCarouselSkeleton() {
  return (
    <ul className="flex snap-x snap-mandatory gap-3 overflow-hidden px-3 sm:gap-9 lg:px-7">
      {Array.from({ length: 4 }).map((_, index) => (
        <li
          key={index}
          className="w-[82%] shrink-0 sm:w-[calc((100%-36px)/2)] lg:w-[calc((100%-72px)/3)]"
        >
          <div className="flex aspect-[386/468] flex-col justify-between overflow-hidden rounded-[10px] bg-[#f5f5f5] p-5 sm:p-[25px]">
            <Skeleton
              variant="rectangular"
              animation="wave"
              className="!h-[65%] !w-full !rounded-lg"
            />

            <div className="mt-auto space-y-2">
              <Skeleton variant="text" animation="wave" width="75%" height={26} />
              <Skeleton variant="text" animation="wave" width="50%" height={22} />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}