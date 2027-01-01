import BagSummary from "./BagSummary";
import BagItem from "./BagItem";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useSelector } from "react-redux";
import Notification from "../notifications/Notifications";


const TRANSITION_MS = 300;

export default function BagLayout({ onClose }) {
  const dialogRef = useRef(null);
  const closeTimer = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;

    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      dialogRef.current.getBoundingClientRect();
      setIsVisible(true);
    });

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(closeTimer.current);
    };
  }, []);

  function handleClose() {
    setIsVisible(false);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(onClose, TRANSITION_MS);
  }

  const items = useSelector((state)=>state.bag.items)

  const totalItems = items.reduce((total,item) => total +item.quantity, 0)
console.log("Bag items:", items);
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="bag-title"
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
      onClose={() => {
        if (!dialogRef.current?.open) onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 font-[Helvetica,Arial,sans-serif] text-[#67645f] backdrop:bg-transparent"
    >
      <div
        aria-hidden="true"
        onClick={handleClose}
        className={`absolute inset-0 bg-white transition-opacity duration-300 lg:bg-black/75 lg:backdrop-blur-sm ${isVisible ? "opacity-100" : "opacity-0"}`}
      />

      <div
        className={`absolute inset-4 flex flex-col overflow-hidden rounded-xl bg-[#f1f0ec] transition-transform duration-300 ease-out lg:inset-y-0 lg:left-auto lg:right-0 lg:w-1/2 lg:rounded-none ${isVisible ? "translate-x-0" : "translate-x-[calc(100%+1rem)]"}`}
      >
        <header className="shrink-0 px-4 pt-4 text-center lg:px-7">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center">
            <h2 id="bag-title" className="col-start-2 text-lg">
               {totalItems} {totalItems === 1 ? "item" : "items"}
            </h2>
            <button type="button" onClick={handleClose} aria-label="Close bag" className="justify-self-end cursor-pointer p-1">
              <X aria-hidden="true" className="size-7" strokeWidth={1.5} />
            </button>
          </div>
          {/* Text sits above the bar on mobile, below it on desktop */}
          <div className="flex flex-col gap-2 pb-4 lg:flex-col-reverse lg:gap-4">
            <p className="text-sm lg:text-base">add $0.00 more for <strong>FREE</strong> shipping</p>
            <div aria-hidden="true" className="w-full overflow-hidden rounded-full border border-[#85827d] lg:mx-auto lg:w-3/4">
              <div className="w-[56%] bg-[#85827d] py-1" />
            </div>
          </div>
        </header>

       { items.length > 0 ?( <ul className="mx-4 max-h-[40%] shrink-0 overflow-y-auto border-t border-dotted border-[#cfcdc9] lg:mx-7">
          {items.map((val)=>{
              return(
                     <BagItem key={val.variantId} item={val}/>
              )
          })}
        </ul>) :(
               <p className="py-10 text-center text-sm">
    Your bag is currently empty.
  </p>
        )}

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4 lg:px-5">
          <BagSummary />
        </div>
      </div>
      <Notification />
    </dialog>
  );
}