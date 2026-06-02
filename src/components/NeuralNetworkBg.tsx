import React from 'react';

const NeuralNetworkBg: React.FC = () => {
  const nodes = [
    { cx: 30, cy: 25 }, { cx: 30, cy: 50 }, { cx: 30, cy: 75 },
    { cx: 60, cy: 20 }, { cx: 60, cy: 45 }, { cx: 60, cy: 70 }, { cx: 60, cy: 95 },
    { cx: 90, cy: 30 }, { cx: 90, cy: 60 }, { cx: 90, cy: 85 },
    { cx: 120, cy: 25 }, { cx: 120, cy: 55 }, { cx: 120, cy: 80 },
  ];

  const connections = [
    [0,3],[0,4],[1,3],[1,4],[1,5],[2,4],[2,5],[2,6],
    [3,7],[4,7],[4,8],[5,8],[5,9],[6,8],[6,9],
    [7,10],[7,11],[8,10],[8,11],[8,12],[9,11],[9,12],
  ];

  return (
    <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 150 110" preserveAspectRatio="xMidYMid meet">
      {connections.map(([a, b], i) => (
        <line
          key={i}
          className="neural-line"
          x1={nodes[a].cx} y1={nodes[a].cy}
          x2={nodes[b].cx} y2={nodes[b].cy}
          stroke="hsl(199, 89%, 48%)"
          strokeWidth="0.5"
        />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.cx} cy={n.cy} r="2" fill="hsl(199, 89%, 48%)" opacity="0.4" />
      ))}
    </svg>
  );
};

export default NeuralNetworkBg;
