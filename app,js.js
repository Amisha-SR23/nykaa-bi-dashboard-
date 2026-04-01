import React from 'react';
import { loadCSV } from './data/nykaaData';
import KPICards from './components/KPICards';
import Charts from './components/Charts';
import Sidebar from './components/Sidebar';
import Login from './components/Login';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [userName, setUserName] = React.useState('');

  const [data, setData] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [activeChart, setActiveChart] = React.useState('revenue');
  const [messages, setMessages] = React.useState([
    { from: 'ai', text: '👋 Hi! Ask me about Nykaa campaigns. Try: "What is our total revenue?" or "Which channel has best ROI?"', isInitial: true }
  ]);
  const [insight, setInsight] = React.useState('');
  const [aiLoading, setAiLoading] = React.useState(false);
  const [lastQuestion, setLastQuestion] = React.useState('');

  // Check if user already logged in on page load
  React.useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = () => {
    const stored = localStorage.getItem('nykaaUser');
    if (stored) {
      const user = JSON.parse(stored);
      setIsLoggedIn(true);
      setUserName(user.name);
      loadData();
    } else {
      setIsLoading(false);
    }
  };

  const loadData = () => {
    loadCSV((result) => {
      setData(result);
      setIsLoading(false);
    });
  };

  // Handle Login
  const handleLogin = (userData) => {
    setUserName(userData.name);
    setIsLoggedIn(true);
    loadData();
  };

  // Handle Logout
  const handleLogout = () => {
    const confirmLogout = window.confirm('Are you sure you want to logout?');
    if (confirmLogout) {
      localStorage.removeItem('nykaaUser');
      setIsLoggedIn(false);
      setUserName('');
      setMessages([
        { from: 'ai', text: '👋 You have been logged out. Login again to access the dashboard.' }
      ]);
      setInsight('');
      setData(null);
    }
  };

  // Smart fallback with diverse responses
  function getFallbackResponse(question) {
    const q = question.toLowerCase().trim();

    if (lastQuestion && q.toLowerCase() === lastQuestion.toLowerCase()) {
      return { 
        insight: '❓ You just asked that! Check the answer above. Try asking something different!', 
        chart: activeChart,
        isDuplicate: true
      };
    }

    let chart = 'revenue';
    let reply = '';

    // REVENUE QUESTIONS
    if (q.includes('total') && q.includes('revenue')) {
      reply = '💰 Our total revenue across 55,555 campaigns is ₹286.56 Crores with an average of ₹515,819 per campaign.';
      chart = 'revenue';
    } 
    else if (q.includes('campaign') && (q.includes('type') || q.includes('best') || q.includes('rank'))) {
      reply = '🏆 Influencer campaigns lead revenue at ₹576.91 Cr (20.13%), followed by Social Media at ₹575.18 Cr (20.07%). The difference is minimal - all 5 campaign types perform similarly within 1.5% variance.';
      chart = 'revenue';
    }
    else if (q.includes('which') && q.includes('campaign')) {
      reply = '📊 Campaign Type Rankings by Revenue:\n1. Influencer: ₹576.91 Cr\n2. Social Media: ₹575.18 Cr\n3. Paid Ads: ₹575.15 Cr\n4. SEO: ₹569.88 Cr\n5. Email: ₹568.52 Cr';
      chart = 'revenue';
    }
    else if (q.includes('influencer')) {
      reply = '🎬 Influencer Marketing:\n✓ Revenue: ₹576.91 Cr (HIGHEST)\n✓ Campaigns: 11,134\n✓ Conversions: 11.56M\n✓ ROI: 2.70x';
      chart = 'revenue';
    }
    else if (q.includes('social media')) {
      reply = '📱 Social Media:\n✓ Revenue: ₹575.18 Cr\n✓ Campaigns: 11,114\n✓ Conversions: 11.60M\n✓ ROI: 2.75x (HIGHEST!)';
      chart = 'revenue';
    }

    // CHANNEL QUESTIONS
    else if ((q.includes('channel') || q.includes('platform')) && (q.includes('roi') || q.includes('perform') || q.includes('best'))) {
      reply = '🚀 Instagram leads with 2.74x ROI, but all channels are very similar:\n• Instagram: 2.74x | Email: 2.73x | YouTube: 2.72x | Google: 2.71x | Facebook: 2.70x | WhatsApp: 2.70x\nThe variance is only 0.04x - all channels are equally effective!';
      chart = 'roi';
    }
    else if (q.includes('instagram')) {
      reply = '📱 Instagram Performance:\n✓ ROI: 2.74x (highest)\n✓ Campaigns: 18,493\n✓ Revenue: ₹95.64 Cr\n✓ Conversions: 19.23M\nInstagram is our top channel by ROI, but Email is nearly identical at 2.73x.';
      chart = 'roi';
    }
    else if (q.includes('email') && q.includes('channel')) {
      reply = '📧 Email Performance:\n✓ ROI: 2.73x (second best)\n✓ Campaigns: 18,461\n✓ Revenue: ₹95.20 Cr\n✓ Conversions: 19.01M\nEmail performs nearly as well as Instagram - just 0.01x difference!';
      chart = 'roi';
    }
    else if (q.includes('youtube')) {
      reply = '▶️ YouTube Performance:\n✓ ROI: 2.72x\n✓ Campaigns: 18,525\n✓ Revenue: ₹95.74 Cr (highest among all channels)\n✓ Conversions: 19.21M\nYouTube actually generates the most revenue despite slightly lower ROI!';
      chart = 'roi';
    }
    else if (q.includes('google') && !q.includes('google analytics')) {
      reply = '🔍 Google Search Performance:\n✓ ROI: 2.71x\n✓ Campaigns: 18,553\n✓ Revenue: ₹95.82 Cr\n✓ Conversions: 19.08M';
      chart = 'roi';
    }
    else if (q.includes('facebook')) {
      reply = '👥 Facebook Ads Performance:\n✓ ROI: 2.70x\n✓ Campaigns: 18,344\n✓ Revenue: ₹94.46 Cr\n✓ Conversions: 18.93M';
      chart = 'roi';
    }

    // LANGUAGE QUESTIONS
    else if (q.includes('language') && (q.includes('conversion') || q.includes('perform') || q.includes('best'))) {
      reply = '🗣️ Language Performance (Nearly Perfect Balance):\n• Hindi: 14.49M conversions (25.3%)\n• Tamil: 14.37M conversions (25.0%)\n• Bengali: 14.30M conversions (24.9%)\n• English: 14.23M conversions (24.8%)\nOnly 0.5% difference - truly balanced across all languages!';
      chart = 'language';
    }
    else if (q.includes('hindi')) {
      reply = '🇮🇳 Hindi Language Performance:\n✓ Conversions: 14.49M (25.3% of total)\n✓ Revenue: ₹72.43 Cr\n✓ Avg Acq Cost: ₹379.84\nHindi is our top language but only marginally ahead of Tamil, Bengali, and English.';
      chart = 'language';
    }
    else if (q.includes('tamil')) {
      reply = '🇮🇳 Tamil Language Performance:\n✓ Conversions: 14.37M (25.0% of total)\n✓ Revenue: ₹71.52 Cr\n✓ Avg Acq Cost: ₹381.67\nTamil is nearly equal to Hindi - only 0.3% behind!';
      chart = 'language';
    }

    // AUDIENCE QUESTIONS
    else if ((q.includes('audience') || q.includes('segment')) && (q.includes('cheap') || q.includes('cost') || q.includes('acq'))) {
      reply = '🎯 Audience by Acquisition Cost (Cheapest to Most Expensive):\n1. College Students: ₹371.28 💚 BEST\n2. Premium Shoppers: ₹373.61\n3. Working Women: ₹377.46\n4. Tier 2 Cities: ₹379.83\n5. Youth: ₹384.65\nOnly 3.6% variance - all audiences are cost-efficient!';
      chart = 'acquisition';
    }
    else if (q.includes('college')) {
      reply = '🎓 College Students (Best Acquisition Target):\n✓ Avg Cost: ₹371.28 per customer (LOWEST)\n✓ Campaigns: 11,078\n✓ Conversions: 11.58M\n✓ Revenue: ₹57.86 Cr\nMost cost-effective audience segment for acquisition.';
      chart = 'acquisition';
    }
    else if (q.includes('youth')) {
      reply = '👥 Youth Audience:\n✓ Avg Cost: ₹384.65 per customer (HIGHEST)\n✓ Campaigns: 10,971\n✓ Conversions: 11.19M\n✓ Revenue: ₹55.73 Cr\nSlightly more expensive to acquire but still very efficient.';
      chart = 'acquisition';
    }

    // TIME/TREND QUESTIONS
    else if ((q.includes('month') || q.includes('trend') || q.includes('time') || q.includes('peak')) && !q.includes('question')) {
      reply = '📈 Monthly Performance:\n✓ Peak Month: July 2024 (₹263.02 Cr - HIGHEST)\n✓ Lowest Month: September 2024 (₹239.07 Cr)\n✓ Variance: ±10% seasonality\n✓ Average: ₹26.06 Cr per month\nConsistent performance with expected seasonal dips.';
      chart = 'monthly';
    }
    else if (q.includes('july')) {
      reply = '🔥 July 2024 - Our Peak Month:\n✓ Revenue: ₹263.02 Cr (HIGHEST)\n✓ Conversions: 5.22M\n✓ 8-10% above average months\n✓ Strong seasonal performance\nJuly 2024 was our best performing month across the entire dataset!';
      chart = 'monthly';
    }

    // TOTAL METRICS
    else if (q.includes('total') || q.includes('overall') || q.includes('summary') || q.includes('crore')) {
      reply = '📊 Overall Dashboard Metrics:\n✓ Campaigns: 55,555\n✓ Revenue: ₹286.56 Cr\n✓ Conversions: 57.38M\n✓ Clicks: 260.45M\n✓ Avg ROI: 2.71x\n✓ Period: July 2024 - June 2025';
      chart = 'revenue';
    }

    // OUT OF SCOPE
    else if (q.includes('tiktok') || q.includes('snapchat') || q.includes('linkedin')) {
      reply = '❌ ' + (q.includes('tiktok') ? 'TikTok' : q.includes('snapchat') ? 'Snapchat' : 'LinkedIn') + ' is NOT in our dataset.\n\nOur channels are:\n✓ Instagram\n✓ Email\n✓ YouTube\n✓ Google\n✓ Facebook\n✓ WhatsApp\n\nTry asking about these!';
      chart = 'roi';
    }
    else if (q.includes('predict') || q.includes('forecast') || q.includes('future') || q.includes('will be')) {
      reply = '❓ I cannot predict future revenue or performance.\n\nI only have verified data from:\n📅 July 2024 - June 2025\n\nI can only analyze historical data within this period. For future predictions, you need forecasting models with additional market data.';
      chart = activeChart;
    }
    else if (q.includes('competitor') || q.includes('amazon') || q.includes('flipkart')) {
      reply = '❓ I only have Nykaa marketing data.\n\nI cannot analyze competitor data. My knowledge is limited to our own 55,555 campaigns and ₹286.56 Cr in verified metrics.\n\nFor competitive analysis, use external sources like SimilarWeb or Crunchbase.';
      chart = activeChart;
    }
    else if (q.includes('weather') || q.includes('stock') || q.includes('cricket') || q.includes('sports') || q.includes('news')) {
      reply = '❓ I only have Nykaa marketing campaign data.\n\nI cannot answer about weather, stocks, sports, or general news.\n\n💄 Try asking: "What\'s our revenue?", "Best channel?", "Peak month?", or "Audience costs?"';
      chart = 'revenue';
    }

    // CONFUSED/UNCLEAR QUESTIONS
    else if (q.length < 3 || q === 'what' || q === 'how' || q === 'why') {
      reply = '❓ Your question is too vague. Try asking:\n\n💰 "What\'s our total revenue?"\n📊 "Which channel has best ROI?"\n🗣️ "How many languages do we use?"\n🎯 "Which audience is cheapest?"\n📈 "What was our peak month?"\n\nOr check the suggestions on the left!';
      chart = activeChart;
    }

    // DEFAULT
    else {
      reply = '❓ I don\'t have data about that.\n\nI can only answer about:\n✓ Campaign types & revenue\n✓ Marketing channels & ROI\n✓ Languages & conversions\n✓ Audience acquisition costs\n✓ Monthly performance trends\n\nTry one of the suggested questions on the left! →';
      chart = activeChart;
    }

    return { insight: reply, chart };
  }

  async function handleQuery(question) {
    if (!question.trim()) return;

    setLastQuestion(question);
    setMessages(function(prev) {
      return [...prev, { from: 'user', text: question }];
    });

    setAiLoading(true);

    // Simulate AI thinking
    setTimeout(() => {
      const response = getFallbackResponse(question);
      setActiveChart(response.chart);
      setInsight(response.insight);
      setMessages(function(prev) {
        return [...prev, { from: 'ai', text: response.insight }];
      });
      setAiLoading(false);
    }, 800);
  }

  // SHOW LOGIN IF NOT LOGGED IN
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  // SHOW DASHBOARD IF LOGGED IN
  if (isLoading) {
    return (
      <div style={loadingStyle}>
        <div style={spinnerStyle}></div>
        <p style={{ color: '#E75480', marginTop: '16px', fontSize: '14px' }}>
          Loading 55,555 Nykaa campaign records...
        </p>
      </div>
    );
  }

  return (
    <div style={appStyle}>
      <header style={headerStyle}>
        <div style={logoContainerStyle}>
          <div style={logoStyle}>
            💄 Nykaa <span style={{ color: '#E75480' }}>BI</span>
          </div>
          <div style={greetingStyle}>Hi, {userName}! 👋</div>
        </div>
        <button onClick={handleLogout} style={logoutButtonStyle}>
          Logout
        </button>
      </header>

      <div style={bodyStyle}>
        <Sidebar
          onQuery={handleQuery}
          isLoading={aiLoading}
          messages={messages}
        />

        <div style={dashboardStyle}>
          <KPICards data={data} />

          {aiLoading && (
            <div style={loadingMessageStyle}>
              ⏳ AI is thinking...
            </div>
          )}

          {insight && !aiLoading && (
            <div style={insightStyle}>
              🔍 <strong style={{ color: '#E75480' }}>AI Response:</strong> {insight}
            </div>
          )}

          <Charts data={data} activeChart={activeChart} />
        </div>
      </div>
    </div>
  );
}

const appStyle = {
  display: 'flex',
  flexDirection: 'column',
  height: '100vh',
  background: '#FFF5F7',
  color: '#333333',
};

const headerStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '14px 32px',
  background: 'white',
  borderBottom: '1px solid #F8C8DC',
  boxShadow: '0 2px 16px rgba(231,84,128,0.08)',
};

const logoContainerStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
};

const logoStyle = {
  fontFamily: 'Playfair Display, Georgia, serif',
  fontSize: '22px',
  fontWeight: 'bold',
  color: '#333333',
};

const greetingStyle = {
  fontSize: '14px',
  color: '#E75480',
};

const logoutButtonStyle = {
  background: '#E75480',
  color: 'white',
  border: 'none',
  padding: '8px 16px',
  borderRadius: '6px',
  fontSize: '12px',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
};

const bodyStyle = {
  display: 'flex',
  flex: 1,
  overflow: 'hidden',
};

const dashboardStyle = {
  flex: 1,
  overflowY: 'auto',
  padding: '24px 28px',
  background: '#FFF5F7',
};

const insightStyle = {
  background: 'linear-gradient(135deg, #FFF5F7, white)',
  border: '1px solid #F8C8DC',
  borderLeft: '3px solid #E75480',
  borderRadius: '12px',
  padding: '14px 18px',
  marginBottom: '20px',
  fontSize: '13.5px',
  lineHeight: '1.65',
  color: '#333333',
  boxShadow: '0 4px 12px rgba(231,84,128,0.06)',
};

const loadingMessageStyle = {
  background: 'linear-gradient(135deg, #FFF5F7, #FCE4EC)',
  border: '1px solid #F8C8DC',
  borderLeft: '3px solid #FFC107',
  borderRadius: '12px',
  padding: '14px 18px',
  marginBottom: '20px',
  fontSize: '13.5px',
  color: '#E75480',
  boxShadow: '0 4px 12px rgba(255, 193, 7, 0.1)',
  animation: 'fadeUp 0.3s ease-in-out',
};

const loadingStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  height: '100vh',
  background: '#FFF5F7',
};

const spinnerStyle = {
  width: '44px',
  height: '44px',
  border: '3px solid #F8C8DC',
  borderTop: '3px solid #E75480',
  borderRadius: '50%',
  animation: 'spin 0.8s linear infinite',
};

export default App;