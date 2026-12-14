export function AudioStreamDisplay({ progress = 45 }: { progress?: number }) {
  // Dense array of heights (10% to 100%) to mimic a continuous audio stream
  const heights = [
    15, 25, 40, 30, 55, 70, 45, 85, 60, 35, 20, 50, 75, 95, 65, 40, 80, 100, 70, 45,
    30, 60, 85, 50, 25, 40, 65, 90, 75, 55, 35, 20, 45, 70, 85, 60, 40, 75, 95, 80,
    50, 30, 65, 85, 55, 35, 25, 50, 70, 45, 80, 60, 35, 20, 40, 65, 50, 30, 20, 15
  ];

  return (
    <div className="flex items-center justify-between w-full h-10 gap-[2px]">
      {heights.map((height, index) => {
        const barPercentage = (index / heights.length) * 100;
        const isPlayed = barPercentage <= progress;

        // Alternates or splits red and blue based on playback progress
        const barColor = isPlayed
          ? 'bg-red-500' // Active/played stream portion
          : 'bg-blue-500/40'; // Unplayed stream portion (or use 'bg-blue-500' for solid)

        return (
          <div
            key={index}
            style={{ height: `${height}%` }}
            className={`w-[1.5px] shrink-0 rounded-full transition-colors duration-200 ${barColor}`}
          />
        );
      })}
    </div>
  );
}
