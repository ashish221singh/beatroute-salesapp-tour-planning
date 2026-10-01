import svgPaths from "./svg-q7nh449hia";

function Icon() {
  return (
    <div className="absolute left-0 size-[13.995px] top-[2px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.995 13.995">
        <g clipPath="url(#clip0_6103_233)" id="Icon">
          <path d={svgPaths.pebb2100} id="Vector" stroke="var(--stroke-0, #828282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16625" />
          <path d={svgPaths.p17f4a900} id="Vector_2" stroke="var(--stroke-0, #828282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16625" />
        </g>
        <defs>
          <clipPath id="clip0_6103_233">
            <rect fill="white" height="13.995" width="13.995" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute h-[18px] left-[16.35px] top-[48.35px] w-[124.994px]">
      <Icon />
      <p className="[word-break:break-word] absolute font-['Roboto:Regular',sans-serif] font-normal leading-[18px] left-[20px] text-[#828282] text-[14px] top-0 whitespace-pre" style={{ fontVariationSettings: '"wdth" 100' }}>{`Pune  >  Mumbai`}</p>
    </div>
  );
}

export default function Button() {
  return (
    <div className="bg-white border-[#e4e7eb] border-[0.649px] border-solid relative rounded-[12px] size-full" data-name="Button">
      <p className="[word-break:break-word] absolute font-['Roboto:Medium',sans-serif] font-medium leading-[21px] left-[16.35px] text-[#4f4f4f] text-[16px] top-[17.35px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
        Plan of 01 Jul – 31 Jul 2026
      </p>
      <Frame />
      <div className="absolute bg-[#f9f4ef] h-[20px] left-[258.35px] rounded-bl-[5px] rounded-br-[5px] top-[0.35px] w-[90px]" />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto:Regular',sans-serif] font-normal h-[13px] leading-[1.4] left-[303.35px] text-[#f78200] text-[12px] text-center top-[1.35px] w-[70px]" style={{ fontVariationSettings: '"wdth" 100' }}>
        Current Plan
      </p>
    </div>
  );
}