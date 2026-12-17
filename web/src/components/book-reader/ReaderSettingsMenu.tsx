import { shallowEqual, fontSizes, type Setter, fontOptions } from '@/lib/utils';
import { useState } from 'react';
import { Toggle } from '../my-ui/Toggle';
import { StepperSlider } from '../my-ui/StepperSlider';

export function ReaderSettingsMenu({
  menuOpen,
  settings,
  saveSettings,
}: {
  menuOpen: boolean;
  settings: Settings;
  saveSettings: Setter<Settings>;
}) {
  const [unsavedSettings, setUnsavedSettings] = useState(settings);
  const toggleJustifyText = () => setUnsavedSettings({ ...unsavedSettings, justifyText: !unsavedSettings.justifyText });
  const setFontSize = (fontSize: FontSize) => setUnsavedSettings({ ...unsavedSettings, fontSize });
  const setFont = (font: Font) => setUnsavedSettings({ ...unsavedSettings, font });

  const settingsChanged = !shallowEqual(settings, unsavedSettings);

  return (
    <div
      className={`${menuOpen ? 'grid-rows-[1fr] border-b-muted-foreground) mb-4' : 'grid-rows-[0fr] border-b-background mb-0'} grid border-b-2 transition-all duration-500 ease-in-out mt-6 mx-8`}
    >
      <div className="overflow-hidden flex flex-col">
        <div className="flex flex-row-reverse">
          <button
            disabled={!settingsChanged}
            onClick={() => {
              saveSettings(unsavedSettings);
            }}
            className={`${settingsChanged ? 'cursor-pointer' : ''} w-fit px-3 py-1 rounded-sm bg-(--color-primary) text-(--color-foreground) disabled:bg-(--color-muted) disabled:text-(--color-muted-foreground)`}
          >
            Save Settings
          </button>
        </div>
        <div className="my-8">
          <div className="mb-8 flex flex-row justify-between items-center">
            <span className="text-sm text-muted-foreground">A</span>
            <div className="w-[80%] relative">
              <StepperSlider
                steps={fontSizes}
                initialState={settings.fontSize}
                setState={setFontSize}
                name={'font-sizes'}
              />
              <div className="absolute top-4 flex justify-between w-full px-1.5 mt-2 text-xs text-gray-500">
                {fontSizes.map((_, i) => (
                  <span className="w-px h-1.5 bg-muted-foreground mb-1" key={i} />
                ))}
              </div>
            </div>
            <span className="text-lg text-muted-foreground">A</span>
          </div>
          <div className="flex flex-row justify-between">
            <span className="text-muted-foreground text-sm">Font</span>
            <select name="font" id="font" onChange={(e) => setFont(e.target.value as Font)} className="mr-0.5">
              {fontOptions.map((font) => (
                <option value={font} selected={font === settings.font} className="bg-background text-foreground">
                  {font.substring(5)}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col mt-6">
            <div className="flex flex-row justify-between">
              <span className="text-muted-foreground text-sm">Justify text?</span>
              <Toggle state={unsavedSettings.justifyText} onToggle={toggleJustifyText} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export type Font = (typeof fontOptions)[number];
export type FontSize = (typeof fontSizes)[number];

export type Settings = {
  font: Font;
  fontSize: FontSize;
  justifyText: boolean;
};
