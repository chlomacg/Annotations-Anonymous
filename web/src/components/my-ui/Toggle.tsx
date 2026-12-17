export function Toggle({ state, onToggle }: { state: boolean; onToggle: () => void }) {
  return (
    <div className="relative inline-block w-11 h-5">
      <input
        id="justify-switch"
        type="checkbox"
        onClick={onToggle}
        checked={state}
        className="peer appearance-none w-11 h-5 bg-muted rounded-full checked:bg-primary cursor-pointer transition-colors duration-300"
      />
      <label
        htmlFor="justify-switch"
        className="absolute top-0 left-0 w-5 h-5 bg-muted-foreground peer-checked:bg-foreground rounded-full border shadow-sm transition duration-300 peer-checked:translate-x-6 peer-checked:border-primary cursor-pointer"
      ></label>
    </div>
  );
}
