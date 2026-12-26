export default function PageProgress({ currPage, finalPage }: { currPage: number; finalPage: number }) {
  return (
    <div className="w-full">
      <label htmlFor="page-progress" className="mb-2 block text-sm font-black uppercase tracking-wide text-white">
        Page {currPage} of {finalPage}
      </label>
      <progress
        id="page-progress"
        value={currPage}
        max={finalPage}
        className="
          h-4 w-full appearance-none overflow-hidden border-2 border-white bg-black
          [&::-webkit-progress-bar]:bg-black
          [&::-webkit-progress-value]:bg-acid
          [&::-moz-progress-bar]:bg-acid
        "
      />
    </div>
  );
}
