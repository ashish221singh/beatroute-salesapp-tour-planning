export default function Frame() {
  return (
    <div className="relative size-full">
      <div className="absolute bg-[#edf4f0] h-[20px] left-0 rounded-bl-[5px] rounded-tr-[10px] top-0 w-[57px]" />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto:Medium',sans-serif] font-medium h-[11px] leading-[1.4] left-[28.5px] text-[#27ae60] text-[10px] text-center top-[4px] w-[35px]" style={{ fontVariationSettings: '"wdth" 100' }}>
        Visited
      </p>
    </div>
  );
}