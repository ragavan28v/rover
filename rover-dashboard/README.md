# 🌌 Ultimate Rover Monitoring Dashboard

A professional, modern dashboard for rover mission control built with React, Tailwind CSS, and Three.js.

## ✨ Features

### 🎯 System Overview
- **Health Summary**: Real-time rover status with color-coded indicators
- **Communication Status**: Live connection monitoring with latency display
- **System Uptime**: Continuous operation time tracking

### ⚡ Power & Battery Monitoring
- **Component Power Cards**: Individual power consumption for motors, sensors, computers, and communications
- **Circular Battery Gauge**: Animated battery level with charging/discharging indicators
- **Power Consumption Trends**: Interactive charts showing power usage over time
- **Detailed Metrics**: Voltage, current, capacity, and estimated time remaining

### 🗺️ Position & Navigation
- **3D LIDAR Map**: Interactive Three.js visualization with point cloud data
- **Rover Position**: Real-time position marker with heading indicator
- **Path Tracking**: Historical path overlay with toggle controls
- **Navigation Stats**: GPS coordinates, speed, heading, and distance traveled

### 🚨 Mission Health & Alerts
- **System Alerts**: Color-coded alert log with acknowledgment system
- **Live Activity Feed**: Real-time system activity monitoring
- **Component Status**: Detailed status tracking for all rover systems

### 📊 Component Details
- **Sortable Table**: Comprehensive component listing with sorting and filtering
- **Real-time Metrics**: Power draw, temperature, data rates, and last check-in times
- **Status Indicators**: Visual status indicators for quick system assessment

## 🎨 Design Features

- **Dark Theme**: Professional mission control aesthetic
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Smooth Animations**: Pulse effects, data flow animations, and smooth transitions
- **Color-coded Status**: Green (OK), Yellow (Warning), Red (Error)
- **Live Data Simulation**: Realistic data updates every few seconds

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 🛠️ Technology Stack

- **React 18**: Modern React with hooks
- **Tailwind CSS**: Utility-first CSS framework
- **Three.js**: 3D graphics for LIDAR visualization
- **@react-three/fiber**: React renderer for Three.js
- **@react-three/drei**: Useful helpers for Three.js
- **Recharts**: Beautiful charts and graphs
- **Lucide React**: Modern icon library
- **Framer Motion**: Smooth animations
- **Vite**: Fast build tool and dev server

## 📱 Responsive Design

The dashboard is fully responsive and adapts to different screen sizes:

- **Desktop**: Full layout with sidebar and all components
- **Tablet**: Collapsible sidebar with optimized grid layouts
- **Mobile**: Mobile-first design with touch-friendly controls

## 🎯 Mock Data

The dashboard includes realistic mock data for demonstration:

- Battery levels and power consumption
- Component status and metrics
- Navigation data and coordinates
- System alerts and activity logs
- LIDAR point cloud visualization

## 🔧 Customization

### Colors
The color palette can be customized in `tailwind.config.js`

### Components
Each component is modular and can be easily customized or extended.

---

**Built with ❤️ for rover mission control**
