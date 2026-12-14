import { useCallback, useRef } from "react";

type ScrollTarget = Window | HTMLElement;
function scrollParent(el: HTMLElement | null): ScrollTarget {
  for (let node=el?.parentElement; node; node=node.parentElement) {
    const overflow=getComputedStyle(node).overflowY;
    if (/(auto|scroll)/.test(overflow) && node.scrollHeight>node.clientHeight) return node;
  }
  return window;
}
export function useScrollFocus() {
  const snapshots=useRef<Array<{target:ScrollTarget;top:number}>>([]);
  const save=useCallback((origin?:HTMLElement|null)=>{
    const target=scrollParent(origin??null);
    snapshots.current.push({target,top:target===window?window.scrollY:(target as HTMLElement).scrollTop});
  },[]);
  const restore=useCallback(()=>{
    const data=snapshots.current.pop();
    if (!data)return;

    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if(data.target===window) window.scrollTo({top:data.top,behavior:"auto"});
      else if((data.target as HTMLElement).isConnected)(data.target as HTMLElement).scrollTop=data.top;
    }));
  },[]);
  const focus=useCallback((element:HTMLElement|null,offset=96)=>{
    if(!element)return;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if(!element.isConnected)return;
      const target=scrollParent(element);
      if(target===window)window.scrollTo({top:Math.max(0,window.scrollY+element.getBoundingClientRect().top-offset),behavior:"smooth"});
      else {const box=(target as HTMLElement).getBoundingClientRect();(target as HTMLElement).scrollTo({top:Math.max(0,(target as HTMLElement).scrollTop+element.getBoundingClientRect().top-box.top-offset),behavior:"smooth"});}
    }));
  },[]);
  return {save,restore,focus};
}
