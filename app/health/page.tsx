"use client";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Progress from "@/components/Progress";
import React from "react";

export default function HealthPage() {
  const [pulse, setPulse] = React.useState(72);
  const [bp, setBp] = React.useState("120/80");
  const [sleep, setSleep] = React.useState(6.5);
  const [calories, setCalories] = React.useState(1450);

  return (
    <div className="space-y-6">
      <div className="grid-auto">
        <Card title="???????? ???????" subtitle="???? ????? ????? ?????">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="card p-4">
              <div className="text-sm text-slate-500 dark:text-slate-400">???</div>
              <div className="text-2xl font-bold">{pulse} bpm</div>
              <input
                type="range"
                min={50}
                max={160}
                value={pulse}
                onChange={(e) => setPulse(parseInt(e.target.value))}
                className="w-full mt-3"
              />
            </div>
            <div className="card p-4">
              <div className="text-sm text-slate-500 dark:text-slate-400">??? ????</div>
              <div className="text-2xl font-bold">{bp}</div>
              <div className="mt-3 flex gap-2">
                <input
                  className="input w-24 rounded-xl border px-3 py-2"
                  defaultValue="120"
                  onChange={(e) => setBp(`${e.target.value}/${bp.split("/")[1]}`)}
                />
                <input
                  className="input w-24 rounded-xl border px-3 py-2"
                  defaultValue="80"
                  onChange={(e) => setBp(`${bp.split("/")[0]}/${e.target.value}`)}
                />
              </div>
            </div>
            <div className="card p-4">
              <div className="flex justify-between text-sm mb-1">
                <span>?????</span>
                <span>{sleep}/8 ?????</span>
              </div>
              <Progress value={(sleep / 8) * 100} />
              <input
                type="range"
                min={0}
                max={10}
                step={0.5}
                value={sleep}
                onChange={(e) => setSleep(parseFloat(e.target.value))}
                className="w-full mt-3"
              />
            </div>
            <div className="card p-4">
              <div className="flex justify-between text-sm mb-1">
                <span>??????? ????????</span>
                <span>{calories}/2200</span>
              </div>
              <Progress value={(calories / 2200) * 100} />
              <div className="mt-3 flex gap-2">
                <Button onClick={() => setCalories((c) => c + 200)}>+200</Button>
                <Button variant="ghost" onClick={() => setCalories((c) => Math.max(0, c - 200))}>
                  -200
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <Card title="??? ????????" subtitle="???? ??? ?????? ???????">
          <div className="space-y-2">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="h-4 w-4" />
              <span>?????? HIIT - 3 ???? ????????</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="h-4 w-4" />
              <span>????? 8,000 ???? ??????</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="h-4 w-4" />
              <span>???? ??????? ????? - 20 ?????</span>
            </label>
          </div>
        </Card>
      </div>
    </div>
  );
}

