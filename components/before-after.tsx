"use client";

import { useState } from "react";

// A made-up order, shown the same way in both screens.
const order = {
  number: "1042",
  customer: "Corner Bakery",
  items: [
    { name: "Flour, 20 kg", quantity: 12, total: "288.00" },
    { name: "Cake boxes", quantity: 4, total: "126.00" },
  ],
  total: "414.00",
};

const orderList = [
  { number: "1042", customer: "Corner Bakery" },
  { number: "1041", customer: "Harbour Cafe" },
  { number: "1040", customer: "Main St Deli" },
];

function OldRow({ children }: { children: [string, string] }) {
  return (
    <div className="flex justify-between gap-4">
      <span data-retro="text">{children[0]}</span>
      <span data-retro="text">{children[1]}</span>
    </div>
  );
}

function OldField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex">
      <span className="w-20 shrink-0" data-retro="text">
        {label}
      </span>
      <span data-retro="text">{value}</span>
    </div>
  );
}

function OldScreen() {
  return (
    <div className="scanlines absolute inset-0 flex flex-col justify-between bg-screen p-6 font-mono text-sm text-phosphor uppercase sm:p-8 sm:text-base">
      <OldRow>{["Order entry", "Scrn 042"]}</OldRow>
      <div className="space-y-2">
        <OldField label="Ord no" value={order.number} />
        <OldField label="Cust" value={order.customer} />
        <OldField label="Stat cd" value="R" />
      </div>
      <div className="space-y-2">
        {order.items.map((item) => (
          <OldRow key={item.name}>{[`${item.quantity} ${item.name}`, item.total]}</OldRow>
        ))}
        <OldRow>{["Total", order.total]}</OldRow>
      </div>
      <OldRow>{["F3=Exit", "F5=Save"]}</OldRow>
    </div>
  );
}

function NewScreen() {
  return (
    <div className="compare-new absolute inset-0 grid grid-cols-[2fr_3fr] bg-white">
      <div className="bg-slate-100 p-3 sm:p-5">
        <p className="mb-4 text-lg font-bold text-brand-dark">Orders</p>
        {orderList.map((entry) => (
          <div
            className={`rounded-md px-3 py-2.5 text-sm ${
              entry.number === order.number ? "bg-mint text-brand-dark" : "text-slate-600"
            }`}
            key={entry.number}
          >
            <p className="font-semibold">{entry.customer}</p>
            <p>{entry.number}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col justify-between p-4 sm:p-7">
        <div>
          <p className="text-xl leading-7 font-bold text-brand-dark sm:text-2xl">
            {order.customer}
          </p>
          <p className="mt-1 text-slate-600">Ready for pickup</p>
        </div>
        <div>
          {order.items.map((item) => (
            <div
              className="flex justify-between gap-2 border-b border-slate-200 py-3 text-sm text-slate-700 sm:text-base"
              key={item.name}
            >
              <span>
                {item.quantity} × {item.name}
              </span>
              <span className="tabular-nums">${item.total}</span>
            </div>
          ))}
          <div className="flex justify-between gap-2 pt-4 text-lg font-bold text-brand-dark sm:text-xl">
            <span>Total</span>
            <span className="tabular-nums">${order.total}</span>
          </div>
        </div>
        <p className="self-end rounded-md bg-brand px-4 py-2.5 font-semibold text-white">
          Send invoice
        </p>
      </div>
    </div>
  );
}

export function BeforeAfter() {
  const [split, setSplit] = useState(44);
  return (
    <figure>
      <div
        className="compare relative h-[24rem] overflow-hidden rounded-lg border-2 border-brand-dark sm:h-[27rem]"
        data-retro="box"
        style={{ "--split": `${split}%` } as React.CSSProperties}
      >
        <div aria-hidden="true">
          <OldScreen />
          <NewScreen />
          <div className="compare-handle absolute inset-y-0 flex w-11 flex-col items-center justify-end pb-6">
            <div className="absolute inset-y-0 w-1 bg-sun" />
            <svg className="relative size-11" viewBox="0 0 44 44">
              <rect className="fill-sun" height="44" rx="6" width="44" />
              <path
                className="fill-none stroke-brand-dark"
                d="M17 14l-8 8 8 8M27 14l8 8-8 8"
                strokeWidth="3"
              />
            </svg>
          </div>
        </div>
        <input
          aria-label="Compare the old screen with the new one"
          aria-valuetext={`${100 - split}% new screen`}
          className="compare-range absolute inset-0 m-0 h-full w-full"
          max={100}
          min={0}
          onChange={(event) => setSplit(event.target.valueAsNumber)}
          type="range"
          value={split}
        />
      </div>
      <figcaption className="mt-3 text-slate-600" data-retro="text">
        Drag to upgrade this example order screen.
      </figcaption>
    </figure>
  );
}
