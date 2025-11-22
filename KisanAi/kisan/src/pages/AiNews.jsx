import React, { useState, useEffect, useCallback } from 'react';
import TranslatorText from '../components/TranslatorText'; // ⭐ IMPORTANT

// --- SECURE API KEY EXTRACTION ---
const NEWDATA_API_KEY = import.meta.env.VITE_NEWDATA_API_KEY;

// --- DYNAMIC INPUT VARIABLES (FARMER PROFILE) ---
const farmerProfile = {
    location: "National Focus",
    crops: ["General Agriculture", "PM-KISAN", "MSP"]
};

// Helper function to format time ago
const formatTimeAgo = (dateString) => {
    if (!dateString) return 'Date unknown';
    try {
        const now = new Date();
        const past = new Date(dateString);
        const diffMs = now - past;
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        if (diffHours < 24) {
            return diffHours <= 1 ? "Just now" : `${diffHours} hr ago`;
        }
        if (diffDays === 1) return "Yesterday";
        if (diffDays < 7) return `${diffDays} days ago`;

        return past.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
        return dateString.substring(0, 10);
    }
};

// Local filtering + mapping
const formatNews = (rawArticles) => {
    return rawArticles
        .filter(article => article.title && article.link)
        .map((item, index) => ({
            id: item.link + index + (item.pubDate || ''),
            title: item.title,
            summary: item.description || 'Click to read the full article.', 
            link: item.link,
            pubDate: item.pubDate
        }));
};

const AiNews = () => {

    // --- State replacing useReducer ---
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPageToken, setCurrentPageToken] = useState(null);
    const [hasNextPage, setHasNextPage] = useState(true);
    // ----------------------------------

    const [searchTermInput, setSearchTermInput] = useState('');
    const [finalSearchTerm, setFinalSearchTerm] = useState('');

    // Debounce the search term
    useEffect(() => {
        const delaySearch = setTimeout(() => {
            setFinalSearchTerm(searchTermInput.trim());
        }, 500); 

        return () => clearTimeout(delaySearch);
    }, [searchTermInput]);


    const fetchNewData_News = useCallback(async (pageCode = null, newQuery = null) => {

        if (!NEWDATA_API_KEY) {
            setLoading(false);
            setError("🚨 API Key Error: Please set your NEWDATA_API_KEY in the .env file.");
            return;
        }
        
        const baseQueryTerms = 'Indian Agriculture Policy OR Farmer Welfare OR PM-KISAN OR MSP OR subsidy OR digital reforms';
        let query = baseQueryTerms;
        
        if (newQuery && newQuery.trim()) {
            query = `(${baseQueryTerms}) AND (${newQuery.trim()})`; 
        }

        const baseUrl = "https://newsdata.io/api/1/latest?";
        const baseParams = {
            apikey: NEWDATA_API_KEY,
            language: 'en',
            country: 'in',
            size: 10,
            q: query
        };

        if (pageCode) baseParams.page = pageCode;

        const params = new URLSearchParams(baseParams).toString();
        const apiUrl = baseUrl + params;

        const isNewSearch = pageCode === null;
        
        // Start loading
        if (!loading) { 
            setLoading(true);
        }

        try {
            const response = await fetch(apiUrl);
            
            // Handle specific error codes
            if (response.status === 429) throw new Error("429 TOO MANY REQUESTS: You have hit the API rate limit. Please wait 1-2 minutes and try again.");
            if (response.status === 422) throw new Error("422 Unprocessable Entity: Your search query is too complex or invalid. Try a simpler search.");
            if (response.status !== 200) throw new Error(`API Request Failed: Status ${response.status}`);

            const data = await response.json();
            if (data.status === "error") throw new Error(data.message);

            const curatedNews = formatNews(data.results || []);

            // Success state updates
            setNews(prevNews => isNewSearch ? curatedNews : [...prevNews, ...curatedNews]);
            setCurrentPageToken(data.nextPage || null);
            setHasNextPage(!!data.nextPage);
            setError(null);
            
        } catch (err) {
            setError(`Failed to fetch news. ${err.message}`);
        } finally {
            setLoading(false); // Stop loading regardless of success/fail
        }

    }, [NEWDATA_API_KEY, loading]);


    // Effect for initial load and search term changes
    useEffect(() => {
        // Reset state for a new search
        setNews([]);
        setCurrentPageToken(null);
        setHasNextPage(true);
        setLoading(true);
        setError(null);
        
        fetchNewData_News(null, finalSearchTerm);
        
    }, [finalSearchTerm, fetchNewData_News]); 

    // Handle "Load More" button click
    const handleLoadMore = () => {
        if (currentPageToken && !loading) {
            fetchNewData_News(currentPageToken, finalSearchTerm);
        }
    };
    
    // --- RENDER LOGIC ---

    const handleNewsClick = (link) => window.open(link, "_blank");

    return (
        <div className="max-w-4xl w-full min-h-screen mx-auto p-6 bg-white">

            {/* ---------- PROFILE/FOCUS CARD ---------- */}
            <div className="mb-4 p-3 bg-yellow-100 border-l-4 border-yellow-300 rounded-sm">
                <span className="font-semibold text-gray-800 text-sm">
                    <TranslatorText>National Focus | General Agriculture, PM-KISAN, MSP</TranslatorText>
                </span>
            </div>

            {/* ---------- SEARCH BAR ---------- */}
            <div className="relative mb-6">
                <input
                    type="text"
                    placeholder="🔍 Search articles (MSP, subsidy, digital reforms...)"
                    className="w-full p-3 pl-10 border border-gray-300 rounded-md shadow-sm text-gray-700 placeholder-gray-500 focus:ring-green-500 focus:border-green-500"
                    onChange={(e) => setSearchTermInput(e.target.value)}
                    value={searchTermInput}
                />
            </div>
            
            <div className='mb-6 border-b border-gray-100'></div>

            {/* ---------- LOADING & ERROR ---------- */}
            {error && (
                <div className="text-center col-span-full p-4 mb-6 bg-red-100 text-red-700 border border-red-300 rounded-md">
                    {error}
                </div>
            )}
            
            {loading && news.length === 0 && (
                <div className="text-center p-6 bg-green-50 text-green-700 rounded-md">
                    <TranslatorText>Loading latest agriculture news...</TranslatorText>
                </div>
            )}


            {/* ---------- NEWS LIST ---------- */}
            <div className="grid gap-6 md:grid-cols-2">

                {!loading && news.length === 0 && !error && (
                    <div className="text-center col-span-full p-6 bg-gray-50 rounded-md shadow text-gray-500">
                        <TranslatorText>No relevant agriculture news found for your current filter/search.</TranslatorText>
                    </div>
                )}

                {news.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white p-4 border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition duration-200 cursor-pointer"
                        onClick={() => handleNewsClick(item.link)}
                    >
                        <p className="text-sm text-gray-600 mb-1 font-medium">
                            {formatTimeAgo(item.pubDate)}
                        </p>
                    </div>
                ))}
            </div>

            {/* ---------- LOAD MORE (Only if not searching locally) ---------- */}
            {hasNextPage && finalSearchTerm.length === 0 && (
                <div className="col-span-full text-center mt-8">
                    <button
                        onClick={handleLoadMore}
                        disabled={loading}
                        className={`px-6 py-3 font-semibold rounded-lg shadow-md transition-all ${
                            loading
                                ? "bg-gray-400 text-gray-200"
                                : "bg-green-600 text-white hover:bg-green-700"
                        }`}
                    >
                        {loading && news.length > 0 ? (
                            <TranslatorText>Loading more...</TranslatorText>
                        ) : (
                            <TranslatorText>Load More News</TranslatorText>
                        )}
                    </button>
                </div>
            )}

            {!hasNextPage && news.length > 0 && finalSearchTerm.length === 0 && (
                <div className="col-span-full text-center text-gray-500 mt-8">
                    <TranslatorText>That's all the latest news for now!</TranslatorText>
                </div>
            )}

            {/* ---------- FOOTER ---------- */}
            <div className="text-center mt-12 text-xs text-gray-400">
                <TranslatorText>*News is sourced from NewData.io (Latest Endpoint) and queried for relevant national agriculture topics.</TranslatorText>
            </div>
        </div>
    );
};

export default AiNews;