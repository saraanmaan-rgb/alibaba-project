import React from 'react';

export default function CountdownTimer({ days = '04', hours = '13', minutes = '34', seconds = '56' }) {
  return (
    <div className="flex gap-2 text-white text-center font-bold">
      <div className="bg-brand-gray rounded p-1.5 w-[45px]">
        <div className="text-base">{days}</div>
        <div className="text-[10px] font-normal">Days</div>
      </div>
      <div className="bg-brand-gray rounded p-1.5 w-[45px]">
        <div className="text-base">{hours}</div>
        <div className="text-[10px] font-normal">Hour</div>
      </div>
      <div className="bg-brand-gray rounded p-1.5 w-[45px]">
        <div className="text-base">{minutes}</div>
        <div className="text-[10px] font-normal">Min</div>
      </div>
      <div className="bg-brand-gray rounded p-1.5 w-[45px]">
        <div className="text-base">{seconds}</div>
        <div className="text-[10px] font-normal">Sec</div>
      </div>
    </div>
  );
}
