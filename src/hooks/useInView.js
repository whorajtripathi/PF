// ============================================================
// 🚀 REACT CONCEPT: CUSTOM HOOKS
// Custom hooks let you extract and SHARE stateful logic.
// Rules of hooks:
//   1. Name must start with `use`
//   2. Only call hooks at the TOP LEVEL (not in ifs/loops)
//   3. Only call hooks from React functions / other hooks
//
// This hook returns `true` when the given element is visible
// in the viewport — great for scroll animations!
// ============================================================
import { useState, useEffect } from "react";

function useInView(ref, threshold = 0.15) {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          // Once visible, stop observing (animation plays once)
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );

    const element = ref.current;
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, [ref, threshold]);

  return isInView;
}

export { useInView };