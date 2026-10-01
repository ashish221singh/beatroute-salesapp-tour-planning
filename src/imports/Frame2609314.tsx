import svgPaths from "./svg-crl9xu7de1";
import imgTheCraftCollective1 from "figma:asset/908c43503a11ac9f2c394af332c07a51bbd7a9b9.png";

function Frame() {
  return (
    <div className="absolute left-[10px] size-[70px] top-[10px]">
      <div className="absolute bg-[rgba(228,231,235,0.4)] left-0 rounded-[10px] size-[70px] top-0">
        <div aria-hidden="true" className="absolute border border-[#e4e7eb] border-solid inset-[-0.5px] pointer-events-none rounded-[10.5px]" />
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute left-0 size-[14px] top-0">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Frame 2609207">
          <g id="Rectangle 7099"></g>
          <path d={svgPaths.p1fb86940} fill="var(--fill-0, #3BBC64)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute left-[90px] size-[14px] top-[66px]">
      <div className="absolute bg-white left-0 rounded-[2px] size-[14px] top-0">
        <div aria-hidden="true" className="absolute border border-[#e4e7eb] border-solid inset-[-0.5px] pointer-events-none rounded-[2.5px]" />
      </div>
      <Frame1 />
    </div>
  );
}

export default function Frame3() {
  return (
    <div className="relative size-full">
      <div className="absolute bg-white h-[155px] left-0 rounded-[10px] top-0 w-[338px]">
        <div aria-hidden="true" className="absolute border border-[#e4e7eb] border-solid inset-[-0.5px] pointer-events-none rounded-[10.5px]" />
      </div>
      <div className="absolute font-['Roboto:Medium',sans-serif] font-medium h-[16px] leading-[1.4] left-[90px] text-[#4f4f4f] text-[16px] top-[10px] w-[202px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="mb-0">Karma Craft Collective</p>
        <p>&nbsp;</p>
      </div>
      <p className="absolute font-['Roboto:Regular',sans-serif] font-normal h-[13px] leading-[1.4] left-[90px] text-[#828282] text-[12px] top-[32px] w-[195px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        2241, Bari, Dehra, Kangra, HP, 17...
      </p>
      <Frame />
      <div className="absolute left-[10px] rounded-[10px] size-[70px] top-[10px]" data-name="the-craft-collective 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" src={imgTheCraftCollective1} />
      </div>
      <p className="absolute font-['Roboto:Regular',sans-serif] font-normal h-[15px] leading-[1.4] left-[109px] text-[#4f4f4f] text-[14px] top-[64px] w-[119px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Pharmacy max l...
      </p>
      <Frame2 />
      <p className="absolute font-['Roboto:Regular',sans-serif] font-normal inset-[61.29%_9.17%_29.03%_2.96%] leading-[1.4] text-[#4f4f4f] text-[0px] text-[14px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <span>{`5 `}</span>A<span>{`ctivities `}</span>
        <span className="text-[#828282]">|</span>
        <span>{` 10:00 AM - 12:00 PM `}</span>
        <span className="text-[#bdbdbd]">|</span>
        <span className="text-[#468847]">{` GPS Verified`}</span>
      </p>
      <p className="absolute font-['Roboto:Regular',sans-serif] font-normal inset-[79.35%_9.17%_10.97%_2.96%] leading-[1.4] text-[#4f4f4f] text-[14px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <span className="text-[#828282]">By:</span>
        <span>{` Ashish Singh`}</span>
      </p>
      <div className="absolute bg-[rgba(245,130,32,0.1)] h-[16px] left-[268px] rounded-bl-[5px] rounded-tr-[10px] top-0 w-[70px]" />
      <p className="absolute font-['Roboto:Medium',sans-serif] font-medium h-[11px] leading-[1.4] left-[303px] text-[#f58220] text-[10px] text-center top-px translate-x-[-50%] w-[56px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Scheduled
      </p>
    </div>
  );
}