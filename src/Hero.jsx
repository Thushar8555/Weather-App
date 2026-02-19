import React, { useState } from 'react'



const apikey = "ec5333b925a7b557d7cf3239ccda82b9";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

function Hero() {

    const [weather, setweather] = useState(null);
    const [city, setCity] = useState('');


    async function getWeather() {
        try {
            const responce = await fetch(apiurl + city + '&appid=' + apikey);
            const jdata = await responce.json();
            setweather(jdata)
            if(!responce.ok){
                alert('pnf')
                setweather(null)
                return
            }
        }
        catch (err) {
            console.log(err);
           

        }

    }




    return (
        <div>
            <div className="min-h-screen w-full bg-[#0f172a] flex items-center justify-center p-0 sm:p-4 font-sans antialiased">
                {/* The Main App Canvas */}
                <div className="relative w-full max-w-[450px] h-screen sm:h-[850px] overflow-hidden sm:rounded-[3.5rem] bg-gradient-to-b from-sky-400 to-blue-700 shadow-[0_0_80px_rgba(0,0,0,0.4)] flex flex-col" style={{height:"700px"}}>

                    {/* Decorative Ambient Light */}
                    <div className="absolute -top-20 -left-20 w-64 h-64 bg-white/20 rounded-full blur-[80px]"></div>

                    <div className="relative z-10 flex flex-col h-full p-8 pt-12">

                        {/* Search Input Bar */}
                        <div className="group flex items-center bg-white/20 backdrop-blur-xl rounded-3xl p-1.5 border border-white/30 focus-within:bg-white/30 transition-all duration-300">
                            <input
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                placeholder="Search City..."
                                className="bg-transparent border-none outline-none flex-1 px-4 text-white placeholder-blue-100 font-medium"
                            />
                            <button
                                onClick={getWeather}
                                className="bg-white text-blue-600 p-3 rounded-[1.25rem] shadow-lg hover:scale-105 active:scale-95 transition-transform"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </button>
                        </div>

                        {weather ? (
                            <div className="flex-1 flex flex-col mt-10">

                                {/* Main Weather Display */}
                                <div className="text-center text-white mb-12">
                                    <h1 className="text-4xl font-bold tracking-tight drop-shadow-sm">{weather.name}</h1>
                                    <p className="text-blue-100 font-medium opacity-80 uppercase tracking-widest text-xs mt-2">Current Forecast</p>

                                    <div className="relative inline-flex mt-10">
                                        <span className="text-[120px] leading-none font-thin tracking-tighter italic">
                                            {Math.round(weather.main.temp)}
                                        </span>
                                        <span className="text-4xl font-light mt-4 italic">°C</span>
                                    </div>

                                    <p className="text-2xl font-medium mt-4 capitalize drop-shadow-md">
                                        {weather.weather?.[0]?.description || "Clear Skies"}
                                    </p>
                                </div>

                                {/* Stats Glass Card */}
                                <div className="mt-auto bg-white/10 backdrop-blur-2xl rounded-[2.5rem] p-8 border border-white/10 shadow-xl">
                                    <div className="grid grid-cols-2 gap-y-10 gap-x-6 text-white">

                                        {/* Humidity */}
                                        <div className="flex flex-col items-center text-center">
                                            <span className="text-blue-200 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Humidity</span>
                                            <div className="flex items-center gap-2">
                                                <span className="text-2xl font-semibold">{weather.main.humidity}%</span>
                                            </div>
                                        </div>

                                        {/* Pressure */}
                                        <div className="flex flex-col items-center text-center">
                                            <span className="text-blue-200 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Pressure</span>
                                            <div className="flex items-center gap-2">
                                                <span className="text-2xl font-semibold">{weather.main.pressure}</span>
                                            </div>
                                        </div>

                                        {/* Feels Like */}
                                        <div className="flex flex-col items-center text-center col-span-2 pt-4 border-t border-white/10">
                                            <span className="text-blue-200 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Thermal Sensation</span>
                                            <span className="text-3xl font-light italic">Feels like {Math.round(weather.main.feels_like)}°C</span>
                                        </div>

                                    </div>
                                </div>

                                <p className="text-center text-white/40 text-[10px] mt-6 tracking-widest uppercase">Precision Weather Data</p>
                            </div>
                        ) : (
                            /* Welcome State */
                            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
                                <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center border border-white/20 animate-pulse">
                                    <span className="text-5xl">☁️</span>
                                </div>
                                <div className="space-y-2">
                                    <h2 className="text-3xl font-bold text-white">Weatherly</h2>
                                    <p className="text-blue-100 opacity-60 max-w-[200px]">Enter a city to explore the local atmosphere.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

        </div>
    )
}
export default Hero
