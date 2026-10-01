import imgImageSparkleCola330Ml from "figma:asset/79d3d8521c1c12d18fe9d523508508e204795cd3.png";

function ImageSparkleCola330Ml() {
  return (
    <div className="h-[54.768px] relative shrink-0 w-full" data-name="Image (Sparkle Cola 330ml)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageSparkleCola330Ml} />
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-[#f1f5f9] relative rounded-[10px] shrink-0 size-[55.992px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip p-[0.612px] relative rounded-[inherit] size-full">
        <ImageSparkleCola330Ml />
      </div>
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.612px] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Frame() {
  return (
    <div className="h-[38px] relative shrink-0 w-[261px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid font-['Roboto:Medium',sans-serif] font-medium relative size-full">
        <p className="absolute leading-[20px] left-0 text-[#333] text-[16px] top-0 whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
          Sparkle Cola 330ml
        </p>
        <p className="absolute h-[13px] leading-[1.4] left-0 text-[#828282] text-[12px] top-[25px] w-[75px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          ₹3000/Piece
        </p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[55.992px] items-start justify-center left-[16px] top-[16px] w-[326.483px]" data-name="Container">
      <Container2 />
      <Frame />
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-white border-[#e4e7eb] border-[0.612px] border-solid relative rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)] size-full" data-name="Container">
      <Container1 />
    </div>
  );
}