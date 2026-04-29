import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, TrendingUp, TrendingDown, Globe, Award } from 'lucide-react';
import CoinChart from '../components/CoinChart';

function CoinDetail() {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);

  useEffect(() => {
    fetch(`https://api.coingecko.com/api/v3/coins/${id}`)
      .then(res => res.json())
      .then(data => setCoin(data));
  }, [id]);

  if (!coin) return <div className="p-10 text-center text-white">Loading details...</div>;

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <Link to="/" className="flex items-center text-blue-400 mb-8 hover:underline w-fit">
        <ChevronLeft size={20} /> Back to Market
      </Link>

      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Side: Basic Info */}
          <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700">
            <div className="flex items-center gap-4 mb-6">
              <img src={coin.image.large} alt={coin.name} className="w-16 h-16" />
              <div>
                <h1 className="text-3xl font-bold">{coin.name}</h1>
                <span className="bg-slate-700 px-3 py-1 rounded text-sm uppercase text-slate-400">
                  Rank #{coin.market_cap_rank}
                </span>
              </div>
            </div>
            
            <p className="text-slate-400 text-sm leading-relaxed mb-6" 
               dangerouslySetInnerHTML={{ __html: coin.description?.en?.split(". ")[0] ? coin.description.en.split(". ")[0] + "." : "No description available." }}>
            </p>

            <div className="flex gap-4">
              {coin.links?.homepage?.[0] && (
                <a href={coin.links.homepage[0]} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-slate-700 px-4 py-2 rounded-lg hover:bg-slate-600 transition-colors">
                  <Globe size={18}/> Website
                </a>
              )}
            </div>
          </div>

          {/* Right Side: Market Stats */}
          <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Award className="text-blue-400" /> Market Stats
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between border-b border-slate-700 pb-2">
                <span className="text-slate-400">Current Price</span>
                <span className="font-mono">${coin.market_data?.current_price?.usd?.toLocaleString() ?? 'N/A'}</span>
              </div>
              <div className="flex justify-between border-b border-slate-700 pb-2">
                <span className="text-slate-400">24h High</span>
                <span className="text-green-400 font-mono">${coin.market_data?.high_24h?.usd?.toLocaleString() ?? 'N/A'}</span>
              </div>
              <div className="flex justify-between border-b border-slate-700 pb-2">
                <span className="text-slate-400">24h Low</span>
                <span className="text-red-400 font-mono">${coin.market_data?.low_24h?.usd?.toLocaleString() ?? 'N/A'}</span>
              </div>
              <div className="flex justify-between border-b border-slate-700 pb-2">
                <span className="text-slate-400">Market Cap</span>
                <span className="font-mono">${coin.market_data?.market_cap?.usd?.toLocaleString() ?? 'N/A'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chart Section */}
        <CoinChart coinId={id} />
      </div>
    </div>
  );
}

export default CoinDetail;