import type { Setter } from '@/lib/utils';
import { useState } from 'react';

export function StepperSlider<T>({
  name,
  steps,
  initialState,
  setState,
}: {
  name: string;
  steps: readonly T[];
  initialState: T;
  setState: Setter<T>;
}) {
  const [stateIndex, setStateIndex] = useState(steps.indexOf(initialState));

  return (
    <div className="w-full flex flex-col items-center">
      <input
        type="range"
        name={name}
        min={0}
        max={steps.length - 1}
        value={stateIndex}
        step={1}
        className="box-border w-full h-2 appearance-none cursor-pointer rounded-lg focus:outline-none
            [&::-moz-range-track]:bg-muted focus:[&::-moz-range-track]:bg-primary
            [&::-moz-range-track]:h-2 [&::-moz-range-track]:rounded-full
            [&::-moz-range-thumb]:bg-muted-foreground focus:[&::-moz-range-thumb]:bg-foreground [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full

            [&::-webkit-slider-runnable-track]:bg-muted focus:[&::-webkit-slider-runnable-track]:bg-primary
            [&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:rounded-full
            [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-muted-foreground focus:[&::-webkit-slider-thumb]:bg-foreground [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:-mt-1"
        onChange={(e) => {
          const newStateIndex = Number(e.target.value);
          console.log('helo');
          setState(steps[newStateIndex]);
          setStateIndex(newStateIndex);
        }}
      />
    </div>
  );
}
