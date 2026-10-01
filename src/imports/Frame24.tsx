import imgBeatRoueSymbolTrasparentToBeUsedInsideCircle6401 from "figma:asset/4df59cd46712c3020d263f245fcbeebc01c31f6a.png";

interface Frame24Props {
  onClick?: () => void;
}

export default function Frame({ onClick }: Frame24Props) {
  return (
    <button 
      onClick={onClick}
      className="bg-white border-2 border-[#f78220] border-solid overflow-clip relative rounded-[18px] size-full flex items-center justify-center hover:bg-gray-50 active:bg-gray-100 active:scale-95 transition-all touch-manipulation"
    >
      <div className="size-[24px]" data-name="BeatRoue_symbol_Trasparent-to-be-used-inside-circle-640 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgBeatRoueSymbolTrasparentToBeUsedInsideCircle6401} />
      </div>
    </button>
  );
}