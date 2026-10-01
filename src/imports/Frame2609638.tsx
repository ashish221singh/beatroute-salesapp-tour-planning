import svgPaths from "./svg-kgivs3bvvw";

function NavigateNextFill1Wght400Grad0Opsz() {
  return (
    <div className="relative size-[32px]" data-name="navigate_next_FILL1_wght400_GRAD0_opsz48 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="navigate_next_FILL1_wght400_GRAD0_opsz48 2">
          <path d={svgPaths.p317aed00} fill="var(--fill-0, #333333)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-[343px]">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg]">
          <NavigateNextFill1Wght400Grad0Opsz />
        </div>
      </div>
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[1.4] relative shrink-0 text-[#333] text-[18px] text-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        My Profile
      </p>
    </div>
  );
}

export default function Frame1() {
  return (
    <div className="content-stretch flex items-center justify-between relative size-full">
      <Frame />
    </div>
  );
}