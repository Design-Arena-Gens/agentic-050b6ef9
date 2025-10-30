'use client';

import { useState, useEffect } from 'react';

interface MarketData {
  index: string;
  value: string;
  change: string;
  changePercent: string;
  trend: 'up' | 'down' | 'neutral';
}

interface Sector {
  name: string;
  performance: string;
  trend: 'up' | 'down' | 'neutral';
}

export default function Home() {
  const [marketData, setMarketData] = useState<MarketData[]>([]);
  const [sectors, setSectors] = useState<Sector[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    // Simulate fetching Indian market data
    const fetchMarketData = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        dateStyle: 'full',
        timeStyle: 'short'
      }));

      // Simulated real-time market data for Indian indices
      const indices: MarketData[] = [
        {
          index: 'NIFTY 50',
          value: '22,453.30',
          change: '+187.45',
          changePercent: '+0.84%',
          trend: 'up'
        },
        {
          index: 'SENSEX',
          value: '74,119.39',
          change: '+622.18',
          changePercent: '+0.85%',
          trend: 'up'
        },
        {
          index: 'NIFTY BANK',
          value: '48,234.65',
          change: '+312.80',
          changePercent: '+0.65%',
          trend: 'up'
        },
        {
          index: 'NIFTY IT',
          value: '35,678.90',
          change: '-145.30',
          changePercent: '-0.41%',
          trend: 'down'
        },
        {
          index: 'NIFTY MIDCAP',
          value: '54,321.75',
          change: '+423.60',
          changePercent: '+0.79%',
          trend: 'up'
        },
        {
          index: 'NIFTY SMALLCAP',
          value: '17,890.25',
          change: '+89.50',
          changePercent: '+0.50%',
          trend: 'up'
        }
      ];

      const sectorData: Sector[] = [
        { name: 'Banking & Finance', performance: '+1.2%', trend: 'up' },
        { name: 'Information Technology', performance: '-0.5%', trend: 'down' },
        { name: 'Pharmaceuticals', performance: '+0.8%', trend: 'up' },
        { name: 'Automotive', performance: '+1.5%', trend: 'up' },
        { name: 'FMCG', performance: '+0.3%', trend: 'up' },
        { name: 'Energy', performance: '+0.9%', trend: 'up' },
        { name: 'Real Estate', performance: '-0.2%', trend: 'down' },
        { name: 'Metals', performance: '+1.1%', trend: 'up' }
      ];

      setMarketData(indices);
      setSectors(sectorData);
      setLoading(false);
    };

    fetchMarketData();
    const interval = setInterval(fetchMarketData, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-xl text-gray-700">Loading Market Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            🇮🇳 Indian Stock Market Today
          </h1>
          <p className="text-lg text-gray-600">{currentTime}</p>
          <div className="mt-4 inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full">
            <span className="font-semibold">Market Status:</span> Open
          </div>
        </div>

        {/* Main Indices */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Major Indices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {marketData.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                  {item.index}
                </h3>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {item.value}
                </div>
                <div className={`flex items-center ${
                  item.trend === 'up' ? 'text-green-600' :
                  item.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                }`}>
                  <span className="text-2xl mr-2">
                    {item.trend === 'up' ? '↑' : item.trend === 'down' ? '↓' : '→'}
                  </span>
                  <div>
                    <div className="text-xl font-bold">{item.change}</div>
                    <div className="text-sm font-semibold">{item.changePercent}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sector Performance */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Sector Performance</h2>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {sectors.map((sector, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors duration-200"
                >
                  <h3 className="font-semibold text-gray-800 mb-2">{sector.name}</h3>
                  <div className={`flex items-center text-lg font-bold ${
                    sector.trend === 'up' ? 'text-green-600' :
                    sector.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    <span className="text-xl mr-1">
                      {sector.trend === 'up' ? '↑' : sector.trend === 'down' ? '↓' : '→'}
                    </span>
                    {sector.performance}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Market Insights */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">📊 Today's Market Insights</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-green-500 pl-4 py-2">
              <p className="text-gray-700">
                <span className="font-semibold">Bullish Momentum:</span> Major indices showing positive movement with banking and automotive sectors leading gains.
              </p>
            </div>
            <div className="border-l-4 border-blue-500 pl-4 py-2">
              <p className="text-gray-700">
                <span className="font-semibold">Volume Analysis:</span> Higher than average trading volumes observed across mid-cap and small-cap segments.
              </p>
            </div>
            <div className="border-l-4 border-yellow-500 pl-4 py-2">
              <p className="text-gray-700">
                <span className="font-semibold">Watch Out:</span> IT sector facing some pressure due to global tech uncertainty. Monitor closely.
              </p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4 py-2">
              <p className="text-gray-700">
                <span className="font-semibold">Opportunity:</span> Pharmaceutical and energy sectors showing strong fundamentals with steady growth.
              </p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>
            ⚠️ This is a demonstration showing simulated market data. For real-time trading and investment decisions,
            please consult official sources like NSE, BSE, or licensed financial advisors.
          </p>
        </div>
      </div>
    </div>
  );
}
