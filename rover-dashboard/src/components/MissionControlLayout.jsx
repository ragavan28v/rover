import { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { ResponsiveContainer, AreaChart, Area, LineChart, Line } from 'recharts';
import {
  Battery, Settings, AlertTriangle, CheckCircle, XCircle, Clock,
  Eye, Target, Satellite, Shield, TrendingUp, Monitor, HardDrive,
  Gauge, Signal, Camera, Compass, Route
} from 'lucide-react';

// 3D Scene Components
const PointCloud = () => {
  const meshRef = useRef();
  const [points] = useState(() => {
    const pointsArray = [];
    for (let i = 0; i < 2000; i++) {
      const angle = (i / 2000) * Math.PI * 4;
      const radius = Math.random() * 15 + 3;
      const height = Math.sin(angle * 0.5) * 2 + Math.random() * 3 - 1.5;
      pointsArray.push(
        Math.cos(angle) * radius + (Math.random() - 0.5) * 2,
        height,
        Math.sin(angle) * radius + (Math.random() - 0.5) * 2
      );
    }
    return new Float32Array(pointsArray);
  });

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={points.length / 3}
          array={points}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#00ff99" />
    </points>
  );
};

const RoverModel = ({ position, rotation }) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = rotation;
    }
  });

  return (
    <group position={position} ref={meshRef}>
      <mesh>
        <boxGeometry args={[2, 0.5, 3]} />
        <meshStandardMaterial color="#3b82f6" metalness={0.8} roughness={0.2} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * 1.2, -0.4, 1]}>
            <cylinderGeometry args={[0.3, 0.3, 0.2]} />
            <meshStandardMaterial color="#1f2937" />
          </mesh>
          <mesh position={[side * 1.2, -0.4, -1]}>
            <cylinderGeometry args={[0.3, 0.3, 0.2]} />
            <meshStandardMaterial color="#1f2937" />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.8]} />
        <meshStandardMaterial color="#ef4444" />
      </mesh>
    </group>
  );
};

const Scene3D = ({ roverPosition, roverRotation, pathPoints }) => {
  return (
    <Canvas
      camera={{ position: [15, 15, 15], fov: 60 }}
      style={{ background: 'linear-gradient(to bottom, #0f172a, #1e293b)' }}
    >
      <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade />
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, 5, -10]} intensity={0.5} color="#00ff99" />
      
      <PointCloud />
      <RoverModel position={roverPosition} rotation={roverRotation} />
      
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial 
          color="#1e293b" 
          transparent 
          opacity={0.3}
          wireframe={true}
        />
      </mesh>
      
      <OrbitControls 
        enablePan={true} 
        enableZoom={true} 
        enableRotate={true}
        minDistance={5}
        maxDistance={50}
      />
    </Canvas>
  );
};

const CircularProgress = ({ percentage, size = 100, color = "#10b981" }) => {
  const radius = (size - 10) / 2;
  const strokeWidth = 6;
  const normalizedRadius = radius - strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDasharray = `${circumference} ${circumference}`;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#374151"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-in-out"
        />
      </svg>

    </div>
  );
};

const MissionControlLayout = () => {
  const [roverPosition, setRoverPosition] = useState([0, 0, 0]);
  const [roverRotation, setRoverRotation] = useState(0);

  const powerData = [
    { time: '14:00', total: 45.2, lidar: 12.8, camera: 8.5, cpu: 15.2, other: 8.7 },
    { time: '14:05', total: 47.1, lidar: 13.1, camera: 8.8, cpu: 16.1, other: 9.1 },
    { time: '14:10', total: 44.8, lidar: 12.5, camera: 8.2, cpu: 14.9, other: 9.2 },
    { time: '14:15', total: 46.3, lidar: 12.9, camera: 8.6, cpu: 15.8, other: 9.0 },
    { time: '14:20', total: 48.1, lidar: 13.3, camera: 9.1, cpu: 16.4, other: 9.3 }
  ];

  const temperatureData = [
    { time: '14:00', cpu: 42.1, gpu: 38.5, battery: 35.2 },
    { time: '14:05', cpu: 43.2, gpu: 39.1, battery: 35.8 },
    { time: '14:10', cpu: 41.8, gpu: 38.2, battery: 35.1 },
    { time: '14:15', cpu: 42.5, gpu: 38.8, battery: 35.5 },
    { time: '14:20', cpu: 43.8, gpu: 39.5, battery: 36.1 }
  ];

  const componentStatus = [
    { name: 'Main CPU', status: 'OK', power: 22.6, temp: 42.1, efficiency: 94 },
    { name: 'GPU', status: 'OK', power: 18.3, temp: 55.3, efficiency: 89 },
    { name: 'LIDAR', status: 'OK', power: 12.8, temp: 28.5, efficiency: 98 },
    { name: 'Camera', status: 'OK', power: 8.5, temp: 31.2, efficiency: 96 },
    { name: 'Drive Motor', status: 'OK', power: 28.5, temp: 65.8, efficiency: 92 },
    { name: 'GPS', status: 'OK', power: 2.1, temp: 25.4, efficiency: 99 },
    { name: 'Radio', status: 'WARNING', power: 8.3, temp: 38.9, efficiency: 95 },
    { name: 'IMU', status: 'OK', power: 1.2, temp: 22.1, efficiency: 97 }
  ];

  const alerts = [
    { id: 1, time: '14:23:15', component: 'Radio', type: 'warning', priority: 'medium', message: 'Signal strength degraded' },
    { id: 2, time: '14:18:42', component: 'Drive', type: 'info', priority: 'low', message: 'Route optimization complete' },
    { id: 3, time: '14:15:33', component: 'Power', type: 'success', priority: 'low', message: 'Battery charging cycle complete' },
    { id: 4, time: '14:12:18', component: 'LIDAR', type: 'info', priority: 'low', message: 'Terrain scan complete' }
  ];

  const missionStats = {
    sol: 247,
    missionTime: '72:14:32',
    distanceToday: 1247.8,
    totalDistance: 15.7,
    samplesCollected: 23,
    dataTransmitted: 2.4,
    batteryLevel: 87,
    batteryVoltage: 24.6,
    batteryCurrent: -2.3,
    batteryTemp: 35.6,
    position: { lat: 40.7128, lon: -74.0060, alt: 125.5 },
    heading: 45,
    speed: 2.3,
    slope: 12.5
  };

  return (
    <div className="h-screen mission-control-bg overflow-hidden relative text-white">
      <div className="absolute inset-0 gradient-overlay opacity-20"></div>
      
      {/* Main Grid Layout */}
      <div className="h-full grid grid-cols-24 grid-rows-16 gap-1 p-1 relative z-10">
        
        {/* Top Status Bar */}
        <div className="col-span-24 row-span-1 bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm rounded border border-blue-400/30 p-2">
          <div className="flex items-center justify-evenly h-full text-sm w-full px-2">
            <div className="flex items-center space-x-1">
              <Satellite className="w-4 h-4 text-cyan-400" />
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 font-bold terminal-text">Connected</span>
            </div>
            <span className="text-slate-400">12ms latency • 98% signal</span>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4 text-blue-400" />
              <span className="text-blue-400 font-bold terminal-text">{missionStats.missionTime}</span>
            </div>
            <span className="text-slate-400">Mission Uptime</span>
            <div className="flex items-center space-x-1">
              <Shield className="w-4 h-4 text-green-400" />
              <span className="text-green-400 font-bold terminal-text">All Systems Nominal</span>
            </div>
            <span className="text-slate-400">Status: Operational</span>
            <div className="text-blue-400 font-bold terminal-text">SOL {missionStats.sol}</div>
            <div className="text-slate-400 text-xs">15:25:10 UTC</div>
          </div>
        </div>

        {/* Left Panel - System Monitoring */}
        <div className="col-span-6 row-span-15 row-start-2 space-y-1">

          {/* Power Systems */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm rounded border border-green-400/30 p-2" style={{height: '175px'}}>
            <h3 className="text-green-400 font-bold text-sm mb-2 terminal-text flex items-center">
              <Battery className="w-4 h-4 mr-1" />
              ⚡POWER SYSTEMS
            </h3>
            <div className="grid grid-cols-4 gap-2 text-xs">
              <div className="flex flex-col items-center justify-center h-full">
                <CircularProgress percentage={missionStats.batteryLevel} size={50} />
                <div className="text-green-400 font-mono text-sm mt-1">{missionStats.batteryLevel}%</div>
              </div>
              <div className="space-y-1 tech-readout">
                <div className="text-gray-300">Voltage: <span className="text-green-400 font-mono">{missionStats.batteryVoltage}V</span></div>
                <div className="text-gray-300">Current: <span className="text-cyan-400 font-mono">{missionStats.batteryCurrent}A</span></div>
                <div className="text-gray-300">Temp: <span className="text-yellow-400 font-mono">{missionStats.batteryTemp}°C</span></div>
                <div className="text-gray-300">Time Left: <span className="text-green-400 font-mono">18:45</span></div>
              </div>
              <div className="space-y-1 tech-readout">
                <div className="text-gray-300">Capacity: <span className="text-cyan-400 font-mono">5200Wh</span></div>
                <div className="text-gray-300">Remaining: <span className="text-cyan-400 font-mono">4524Wh</span></div>
                <div className="text-gray-300">Efficiency: <span className="text-green-400 font-mono">94%</span></div>
                <div className="text-gray-300">Cycles: <span className="text-blue-400 font-mono">247</span></div>
              </div>
              <div className="h-28">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={powerData.slice(-5)}>
                    <Area type="monotone" dataKey="total" stroke="#10b981" fill="#10b981" fillOpacity={0.2} strokeWidth={1} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Component Status */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm rounded border border-cyan-400/30 px-2 pt-1 pb-0 flex flex-col" style={{height: '295px'}}>
            <h3 className="text-cyan-400 font-bold text-sm mb-0 terminal-text flex items-center flex-shrink-0">
              <Monitor className="w-4 h-4 mr-1" />
              📊COMPONENT STATUS
            </h3>
            <div className="flex flex-col gap-1 flex-1 text-xs tech-readout overflow-hidden">
              {[0, 1, 2, 3].map(rowIdx => (
                <div key={rowIdx} className="flex gap-3">
                  {componentStatus.slice(rowIdx * 2, rowIdx * 2 + 2).map((comp, colIdx) => {
                    const idx = rowIdx * 2 + colIdx;
                    return (
                      <div key={idx} className={`flex-1 rounded border ${
                        comp.status === 'OK' ? 'border-green-400/40 bg-green-900/10' :
                        comp.status === 'WARNING' ? 'border-yellow-400/40 bg-yellow-900/10' :
                        comp.status === 'STANDBY' ? 'border-gray-400/40 bg-gray-900/10' :
                        'border-red-400/40 bg-red-900/10'
                      }`} style={{fontSize: '9px', lineHeight: '10px', padding: '2px', margin: '1px'}}>
                        <div className="flex items-center justify-between mb-0">
                          <span className="text-white font-medium">{comp.name}</span>
                          <div className={`w-1.5 h-1.5 rounded-full ${
                            comp.status === 'OK' ? 'bg-green-400 animate-pulse' :
                            comp.status === 'WARNING' ? 'bg-yellow-400 animate-pulse' :
                            comp.status === 'STANDBY' ? 'bg-gray-400' :
                            comp.status === 'ERROR' ? 'bg-red-400 animate-pulse' : 'bg-gray-400'
                          }`}></div>
                        </div>
                        <div className="space-y-0">
                          <div className="flex justify-between">
                            <span className="text-gray-400">PWR:</span>
                            <span className={`font-mono ${comp.power > 0 ? 'text-green-400' : 'text-gray-500'}`}>{comp.power}W</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">TEMP:</span>
                            <span className={`font-mono ${
                              comp.temp > 60 ? 'text-red-400' :
                              comp.temp > 45 ? 'text-yellow-400' : 'text-cyan-400'
                            }`}>{comp.temp}°C</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">EFF:</span>
                            <span className={`font-mono ${
                              comp.efficiency > 95 ? 'text-green-400' :
                              comp.efficiency > 90 ? 'text-yellow-400' : 'text-red-400'
                            }`}>{comp.efficiency}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">STATUS:</span>
                            <span className={`font-mono ${
                              comp.status === 'OK' ? 'text-green-400' :
                              comp.status === 'WARNING' ? 'text-yellow-400' :
                              comp.status === 'STANDBY' ? 'text-gray-400' : 'text-red-400'
                            }`}>{comp.status}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm rounded border border-orange-400/30 px-2 pt-1 pb-0" style={{height: '127px'}}>
            <h3 className="text-orange-400 font-bold text-sm mb-0 terminal-text flex items-center">
              <Compass className="w-4 h-4 mr-1" />
              🧭NAVIGATION
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs tech-readout">
              <div className="space-y-1">
                <div className="text-gray-300">LAT: <span className="text-cyan-400 font-mono">{missionStats.position.lat.toFixed(6)}°</span></div>
                <div className="text-gray-300">LON: <span className="text-cyan-400 font-mono">{missionStats.position.lon.toFixed(6)}°</span></div>
                <div className="text-gray-300">ALT: <span className="text-cyan-400 font-mono">{missionStats.position.alt}m</span></div>
                <div className="text-gray-300">HEADING: <span className="text-orange-400 font-mono">{missionStats.heading}°</span></div>
              </div>
              <div className="space-y-1">
                <div className="text-gray-300">SPEED: <span className="text-green-400 font-mono">{missionStats.speed}m/h</span></div>
                <div className="text-gray-300">SLOPE: <span className="text-yellow-400 font-mono">{missionStats.slope}°</span></div>
                <div className="text-gray-300">DIST TODAY: <span className="text-blue-400 font-mono">{missionStats.distanceToday}m</span></div>
                <div className="text-gray-300">TOTAL: <span className="text-purple-400 font-mono">{missionStats.totalDistance}km</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Header */}
        <div className="col-span-12 col-start-7 row-span-1 row-start-2 bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm rounded border border-blue-400/30 flex items-center justify-center">
          <span className="text-blue-400 font-bold text-sm terminal-text">
            🗺️ LIDAR TERRAIN MAPPING
          </span>
        </div>

        {/* Center - 3D Map */}
        <div className="col-span-12 col-start-7 row-span-14 row-start-3 bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm rounded border border-blue-400/30 overflow-hidden relative">
          <Scene3D roverPosition={roverPosition} roverRotation={roverRotation} />
          <div className="absolute bottom-2 left-2 z-10 bg-slate-900/90 backdrop-blur-sm rounded px-2 py-1 border border-blue-400/30 text-xs">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Camera className="w-3 h-3 text-blue-400" />
                <span className="text-slate-400">VIEW:</span>
                <span className="text-blue-400 font-mono">15.2m ALT</span>
              </div>
              <div className="flex items-center space-x-1">
                <Target className="w-3 h-3 text-green-400" />
                <span className="text-slate-400">ROVER:</span>
                <span className="text-green-400 font-mono">LOCKED</span>
              </div>
              <div className="flex items-center space-x-1">
                <Signal className="w-3 h-3 text-cyan-400" />
                <span className="text-slate-400">POINTS:</span>
                <span className="text-cyan-400 font-mono">2,847</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Advanced Monitoring */}
        <div className="col-span-6 row-span-15 row-start-2 flex flex-col space-y-1">

          {/* Multi-System Charts */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm rounded border border-yellow-400/30 p-2 flex-shrink-0" style={{height: '260px'}}>
            <h3 className="text-white font-bold mb-1 flex items-center terminal-text" style={{fontSize: '14px'}}>
              <TrendingUp className="w-4 h-4 mr-1 text-yellow-400" />
              SYSTEM TELEMETRY
            </h3>
            <div className="h-52">
              {/* Headers in single row */}
              <div className="flex gap-6 mb-1">
                <div className="flex-1 text-slate-400 text-left" style={{fontSize: '12px'}}>POWER CONSUMPTION (W)</div>
                <div className="flex-1 text-slate-400 text-left" style={{fontSize: '12px'}}>TEMPERATURE (°C)</div>
              </div>

              {/* Charts in single row below headers */}
              <div className="flex gap-2 h-32">
                <div className="flex-1 bg-slate-800/20 rounded border p-2">
                  {/* Simple SVG Line Chart */}
                  <svg className="w-full h-full" viewBox="0 0 200 120">
                    {/* Grid lines */}
                    <defs>
                      <pattern id="grid" width="20" height="12" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 12" fill="none" stroke="#374151" strokeWidth="0.5" opacity="0.3"/>
                      </pattern>
                    </defs>
                    <rect width="200" height="120" fill="url(#grid)" />

                    {/* Power consumption lines */}
                    <polyline
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2"
                      points="10,80 50,75 90,78 130,72 170,74"
                    />
                    <polyline
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="2"
                      points="10,90 50,88 90,85 130,87 170,84"
                    />
                    <polyline
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth="2"
                      points="10,95 50,93 90,90 130,92 170,89"
                    />
                  </svg>
                </div>
                <div className="flex-1 bg-slate-800/20 rounded border p-2">
                  {/* Simple SVG Area Chart */}
                  <svg className="w-full h-full" viewBox="0 0 200 120">
                    <defs>
                      <pattern id="grid2" width="20" height="12" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 12" fill="none" stroke="#374151" strokeWidth="0.5" opacity="0.3"/>
                      </pattern>
                    </defs>
                    <rect width="200" height="120" fill="url(#grid2)" />

                    {/* Temperature areas */}
                    <polygon
                      fill="#ef4444"
                      fillOpacity="0.3"
                      stroke="#ef4444"
                      strokeWidth="1"
                      points="10,120 10,60 50,58 90,55 130,57 170,56 170,120"
                    />
                    <polygon
                      fill="#f59e0b"
                      fillOpacity="0.3"
                      stroke="#f59e0b"
                      strokeWidth="1"
                      points="10,120 10,85 50,83 90,80 130,82 170,81 170,120"
                    />
                    <polygon
                      fill="#3b82f6"
                      fillOpacity="0.3"
                      stroke="#3b82f6"
                      strokeWidth="1"
                      points="10,120 10,95 50,93 90,90 130,92 170,91 170,120"
                    />
                  </svg>
                </div>
              </div>

              {/* Legend labels below charts */}
              <div className="flex gap-2 mt-2">
                <div className="flex-1 flex justify-center">
                  <div className="flex flex-col text-white" style={{gap: '2px'}}>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-1"></div>
                      <span style={{fontSize: '10px'}}>MAIN</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mr-1"></div>
                      <span style={{fontSize: '10px'}}>LIDAR</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-violet-400 rounded-full mr-1"></div>
                      <span style={{fontSize: '10px'}}>CPU</span>
                    </div>
                  </div>
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="flex flex-col text-white" style={{gap: '2px'}}>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-red-400 rounded-full mr-1"></div>
                      <span style={{fontSize: '10px'}}>CPU</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mr-1"></div>
                      <span style={{fontSize: '10px'}}>GPU</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mr-1"></div>
                      <span style={{fontSize: '10px'}}>BATT</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Real-time values */}
              <div className="grid grid-cols-2 gap-8 mt-2 text-xs px-8">
                <div className="text-center">
                  <div className="bg-slate-700/50 rounded px-4 py-2 mx-auto inline-block">
                    <span className="text-slate-400">CURRENT: </span>
                    <span className="text-green-400 font-mono">47.2W</span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-slate-700/50 rounded px-4 py-2 mx-auto inline-block">
                    <span className="text-slate-400">AVG TEMP: </span>
                    <span className="text-yellow-400 font-mono">42.1°C</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission Alerts */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm rounded border border-red-400/30 p-2" style={{height: '160px'}}>
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-white font-bold flex items-center terminal-text" style={{fontSize: '14px'}}>
                <AlertTriangle className="w-4 h-4 mr-1 text-red-400" />
                MISSION ALERTS
              </h3>
              <div className="flex space-x-1">
                <div className="bg-red-400/20 text-red-400 px-1 py-0.5 rounded" style={{fontSize: '12px'}}>1 HIGH</div>
                <div className="bg-yellow-400/20 text-yellow-400 px-1 py-0.5 rounded" style={{fontSize: '12px'}}>2 MED</div>
              </div>
            </div>
            <div className="space-y-1">
              {alerts.map((alert) => (
                <div key={alert.id} className={`p-1 rounded border-l-2 flex items-center justify-between ${
                  alert.type === 'error' ? 'border-red-400 bg-red-400/10' :
                  alert.type === 'warning' ? 'border-yellow-400 bg-yellow-400/10' :
                  alert.type === 'success' ? 'border-green-400 bg-green-400/10' :
                  'border-blue-400 bg-blue-400/10'
                }`}>
                  <div className="flex items-center space-x-2 flex-1 min-w-0">
                    <Clock className="w-4 h-4 text-slate-500 flex-shrink-0" />
                    <span className="text-slate-500 font-mono" style={{fontSize: '12px'}}>{alert.time}</span>
                    <span className={`font-semibold ${
                      alert.type === 'error' ? 'text-red-400' :
                      alert.type === 'warning' ? 'text-yellow-400' :
                      alert.type === 'success' ? 'text-green-400' :
                      'text-blue-400'
                    }`} style={{fontSize: '12px'}}>{alert.component}</span>
                    <span className={`px-1 rounded ${
                      alert.priority === 'high' ? 'bg-red-400/20 text-red-400' :
                      alert.priority === 'medium' ? 'bg-yellow-400/20 text-yellow-400' :
                      'bg-blue-400/20 text-blue-400'
                    }`} style={{fontSize: '12px'}}>{alert.priority.toUpperCase()}</span>
                  </div>
                  <button className="bg-slate-700 hover:bg-slate-600 px-1 py-0.5 rounded transition-colors flex-shrink-0" style={{fontSize: '12px'}}>
                    ACK
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Mission Statistics */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm rounded border border-green-400/30 p-2 flex-shrink-0" style={{height: '180px'}}>
            <h3 className="text-white font-bold mb-1 flex items-center terminal-text" style={{fontSize: '14px'}}>
              <HardDrive className="w-4 h-4 mr-1 text-green-400" />
              MISSION STATISTICS
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs tech-readout">
              <div className="space-y-1">
                <div className="text-gray-300">DISTANCE: <span className="text-green-400 font-mono">{missionStats.totalDistance}km</span></div>
                <div className="text-gray-300">SAMPLES: <span className="text-cyan-400 font-mono">{missionStats.samplesCollected}</span></div>
                <div className="text-gray-300">DATA TX: <span className="text-blue-400 font-mono">{missionStats.dataTransmitted}GB</span></div>
                <div className="text-gray-300">SPEED: <span className="text-yellow-400 font-mono">{missionStats.speed}m/h</span></div>
              </div>
              <div className="space-y-1">
                <div className="text-gray-300">SOL: <span className="text-purple-400 font-mono">{missionStats.sol}</span></div>
                <div className="text-gray-300">UPTIME: <span className="text-green-400 font-mono">99.8%</span></div>
                <div className="text-gray-300">SLOPE: <span className="text-orange-400 font-mono">{missionStats.slope}°</span></div>
                <div className="text-gray-300">STATUS: <span className="text-green-400 font-mono">NOMINAL</span></div>
              </div>
            </div>

            {/* Modern Control Buttons */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button className="group relative bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/40 rounded-lg p-3 text-green-400 hover:from-green-500/30 hover:to-emerald-500/30 hover:border-green-400/60 transition-all duration-300 hover:shadow-lg hover:shadow-green-400/20 active:scale-95">
                <div className="flex items-center justify-center space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm font-semibold tracking-wide">START</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-green-400/0 via-green-400/5 to-green-400/0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>

              <button className="group relative bg-gradient-to-r from-red-500/20 to-rose-500/20 border border-red-400/40 rounded-lg p-3 text-red-400 hover:from-red-500/30 hover:to-rose-500/30 hover:border-red-400/60 transition-all duration-300 hover:shadow-lg hover:shadow-red-400/20 active:scale-95">
                <div className="flex items-center justify-center space-x-2">
                  <XCircle className="w-4 h-4" />
                  <span className="text-sm font-semibold tracking-wide">STOP</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-red-400/0 via-red-400/5 to-red-400/0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>

              <button className="group relative bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-400/40 rounded-lg p-3 text-blue-400 hover:from-blue-500/30 hover:to-cyan-500/30 hover:border-blue-400/60 transition-all duration-300 hover:shadow-lg hover:shadow-blue-400/20 active:scale-95">
                <div className="flex items-center justify-center space-x-2">
                  <Gauge className="w-4 h-4" />
                  <span className="text-sm font-semibold tracking-wide">AUTO</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 via-blue-400/5 to-blue-400/0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>

              <button className="group relative bg-gradient-to-r from-purple-500/20 to-violet-500/20 border border-purple-400/40 rounded-lg p-3 text-purple-400 hover:from-purple-500/30 hover:to-violet-500/30 hover:border-purple-400/60 transition-all duration-300 hover:shadow-lg hover:shadow-purple-400/20 active:scale-95">
                <div className="flex items-center justify-center space-x-2">
                  <Settings className="w-4 h-4" />
                  <span className="text-sm font-semibold tracking-wide">CONFIG</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400/0 via-purple-400/5 to-purple-400/0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionControlLayout;
