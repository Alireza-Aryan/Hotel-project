import { useEffect } from "react";

export default function useOutsideClick(ref, cb, exeptionId) {
  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        ref.current &&
        !ref.current.contains(event.target) &&
        event.target.id !== exeptionId
      ) {
        cb();
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
  }, [ref, cb, exeptionId]);
}
