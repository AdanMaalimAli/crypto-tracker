import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Star, TrendingUp, TrendingDown, RefreshCw, BarChart3 } from 'lucide-react';
import { fetchCoins } from '../api/coinService';

function Home() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showWatchlistOnly, setShowWatchlistOnly] = useState(false);
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem("crypto_watchlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    fetchCoins().then(data => {
      setCoins(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    localStorage.setItem("crypto_watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  const toggleWatchlist = (e, coinId) => {
    e.preventDefault(); // Prevents clicking the star from triggering the Link
    setWatchlist(prev => 
      prev.includes(coinId) ? prev.filter(id => id !== coinId) : [...prev, coinId]
    );
  };

  const filteredCoins = coins.filter(coin => {
    const matchesSearch = coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          coin.symbol.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesWatchlist = showWatchlistOnly ? watchlist.includes(coin.id) : true;
    return matchesSearch && matchesWatchlist;
  });

  if (loading) return (
    <div className="h-screen bg-slate-900 flex items-center justify-center">
      <RefreshCw className="animate-spin text-blue-500" size={40} />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 md:p-8">
      <header className="max-w-6xl mx-auto mb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-blue-400 mb-2">
              <BarChart3 size={24} />
              <span className="font-bold tracking-widest uppercase text-sm">Market Terminal</span>
            </div>
            <h1 className="text-4xl font-black">CryptoWatch</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="text" 
                placeholder="Search assets..." 
                className="bg-slate-800 border border-slate-700 rounded-xl py-2 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 outline-none w-full md:w-64"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button 
              onClick={() => setShowWatchlistOnly(!showWatchlistOnly)}
              className={`p-2.5 rounded-xl border transition-all ${
                showWatchlistOnly ? 'bg-yellow-500/20 border-yellow-500 text-yellow-500' : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}
            >
              <Star size={20} fill={showWatchlistOnly ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto">
        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl">
          <table className="w-full text-left">
            <thead className="bg-slate-800 text-slate-400 text-xs uppercase">
              <tr>
                <th className="px-6 py-4">Asset</th>
                <th className="px-6 py-4 text-right">Price</th>
                <th className="px-6 py-4 text-right">24h Change</th>
                <th className="px-6 py-4 text-center">Watch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {filteredCoins.map(coin => (
                <tr key={coin.id} className="hover:bg-slate-700/30 transition-all group">
                  <td className="px-6 py-4">
                    <Link to={`/coin/${coin.id}`} className="flex items-center gap-4">
                      <img src={coin.image} alt="" className="w-8 h-8 rounded-full" />
                      <div>
                        <div className="font-bold group-hover:text-blue-400 transition-colors">{coin.name}</div>
                        <div className="text-xs text-slate-500 uppercase font-mono">{coin.symbol}</div>
                      </div>
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-right font-mono">
                    ${coin.current_price?.toLocaleString(undefined, { minimumFractionDigits: 2 }) ?? '0.00'}
                  </td>
                  <td className={`px-6 py-4 text-right font-medium ${coin.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {coin.price_change_percentage_24h?.toFixed(2)}%
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={(e) => toggleWatchlist(e, coin.id)}
                      className={`hover:scale-110 transition-transform ${watchlist.includes(coin.id) ? 'text-yellow-400' : 'text-slate-600'}`}
                    >
                      <Star size={18} fill={watchlist.includes(coin.id) ? "currentColor" : "none"} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredCoins.length === 0 && (
            <div className="p-20 text-center text-slate-500">No assets matching your criteria.</div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Home;