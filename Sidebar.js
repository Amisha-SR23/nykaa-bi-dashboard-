import React from 'react';

const SUGGESTIONS = [
  "Which campaign type makes the most revenue?",
  "Show me ROI by marketing channel",
  "What is the monthly revenue trend?",
  "Which audience has the lowest acquisition cost?",
  "Compare conversions by language",
];

function Sidebar({ onQuery, isLoading, messages }) {

  const [input, setInput] = React.useState('');
  const chatRef = React.useRef(null);

  React.useEffect(function() {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  function handleSend() {
    if (input.trim() === '') return;
    onQuery(input);
    setInput('');
  }

  function handleKey(e) {
    if (e.key === 'Enter') handleSend();
  }

  return (
    <div style={sidebarStyle}>

      <div style={titleStyle}>💬 Ask Your Data</div>

      <div style={chatStyle} ref={chatRef}>
        {messages && messages.map(function(msg, i) {
          return (
            <div key={i} style={msg.from === 'user' ? userMsgStyle : aiMsgStyle}>
              <div style={labelStyle}>
                {msg.from === 'user' ? 'You' : 'Nykaa AI'}
              </div>
              {msg.text}
            </div>
          );
        })}
      </div>

      <div style={suggestionsStyle}>
        <div style={suggestLabelStyle}>✦ Try asking</div>
        {SUGGESTIONS.map(function(q, i) {
          return (
            <button key={i} style={chipStyle}
              onClick={function() { onQuery(q); }}
              onMouseEnter={function(e) {
                e.target.style.background = '#FFF5F7';
                e.target.style.borderColor = '#E75480';
                e.target.style.color = '#E75480';
              }}
              onMouseLeave={function(e) {
                e.target.style.background = 'white';
                e.target.style.borderColor = '#F8C8DC';
                e.target.style.color = '#333333';
              }}
            >
              {q}
            </button>
          );
        })}
      </div>

      <div style={inputAreaStyle}>
        <div style={inputWrapStyle}>
          <input
            type="text"
            value={input}
            onChange={function(e) { setInput(e.target.value); }}
            onKeyDown={handleKey}
            placeholder="Ask anything about campaigns..."
            style={inputStyle}
            disabled={isLoading}
          />
          <button onClick={handleSend} style={sendBtnStyle}>➤</button>
        </div>
      </div>

    </div>
  );
}

const sidebarStyle = {
  width: '290px',
  flexShrink: 0,
  background: 'white',
  borderRight: '1px solid #F8C8DC',
  display: 'flex',
  flexDirection: 'column',
  boxShadow: '2px 0 12px rgba(231,84,128,0.06)',
};

const titleStyle = {
  padding: '16px 20px',
  fontSize: '11px',
  letterSpacing: '2px',
  textTransform: 'uppercase',
  color: '#E75480',
  borderBottom: '1px solid #F8C8DC',
  background: '#FFF5F7',
};

const chatStyle = {
  flex: 1,
  overflowY: 'auto',
  padding: '14px',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  background: '#FFF5F7',
};

const labelStyle = {
  fontSize: '9px',
  letterSpacing: '1.5px',
  textTransform: 'uppercase',
  color: '#E75480',
  marginBottom: '4px',
};

const aiMsgStyle = {
  padding: '11px 14px',
  borderRadius: '12px',
  fontSize: '13px',
  lineHeight: '1.55',
  background: 'white',
  border: '1px solid #F8C8DC',
  marginRight: '16px',
  color: '#333333',
};

const userMsgStyle = {
  padding: '11px 14px',
  borderRadius: '12px',
  fontSize: '13px',
  lineHeight: '1.55',
  background: 'linear-gradient(135deg, #FFF5F7, #F8C8DC)',
  border: '1px solid #F8C8DC',
  marginLeft: '16px',
  color: '#333333',
};

const suggestionsStyle = {
  padding: '12px 14px',
  borderTop: '1px solid #F8C8DC',
  background: 'white',
};

const suggestLabelStyle = {
  fontSize: '9px',
  letterSpacing: '2px',
  textTransform: 'uppercase',
  color: '#E75480',
  marginBottom: '8px',
};

const chipStyle = {
  display: 'block',
  width: '100%',
  textAlign: 'left',
  background: 'white',
  border: '1px solid #F8C8DC',
  color: '#333333',
  fontSize: '12px',
  padding: '9px 12px',
  borderRadius: '8px',
  cursor: 'pointer',
  marginBottom: '6px',
  lineHeight: '1.4',
  transition: 'all 0.2s',
};

const inputAreaStyle = {
  padding: '14px',
  borderTop: '1px solid #F8C8DC',
  background: 'white',
};

const inputWrapStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  background: '#FFF5F7',
  border: '1.5px solid #F8C8DC',
  borderRadius: '12px',
  padding: '9px 12px',
};

const inputStyle = {
  flex: 1,
  background: 'transparent',
  border: 'none',
  outline: 'none',
  color: '#333333',
  fontSize: '13px',
};

const sendBtnStyle = {
  width: '32px',
  height: '32px',
  borderRadius: '8px',
  background: 'linear-gradient(135deg, #E75480, #F8C8DC)',
  border: 'none',
  color: 'white',
  cursor: 'pointer',
  fontSize: '14px',
  boxShadow: '0 4px 12px rgba(231,84,128,0.3)',
};

export default Sidebar;