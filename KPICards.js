import React from 'react';

function KPICards({ data }) {

  // safety check - wait for data to load
  if (!data || !data.total_revenue) {
    return <div style={{ padding: '20px', color: '#E75480' }}>Loading...</div>;
  }

  return (
    <div style={gridStyle}>

      {/* Card 1 - Total Revenue */}
      <div style={cardStyle}>
        <p style={labelStyle}>Total Revenue</p>
        <h2 style={{ ...valueStyle, color: '#E75480' }}>
          ₹{(data.total_revenue / 1e7).toFixed(0)} Cr
        </h2>
        <p style={subStyle}>All campaigns combined</p>
      </div>

      {/* Card 2 - Total Conversions */}
      <div style={cardStyle}>
        <p style={labelStyle}>Total Conversions</p>
        <h2 style={{ ...valueStyle, color: '#CFAF7B' }}>
          {(data.total_conversions / 1e7).toFixed(2)} Cr
        </h2>
        <p style={subStyle}>Successful purchases</p>
      </div>

      {/* Card 3 - Total Clicks */}
      <div style={cardStyle}>
        <p style={labelStyle}>Total Clicks</p>
        <h2 style={{ ...valueStyle, color: '#c9607a' }}>
          {(data.total_clicks / 1e7).toFixed(2)} Cr
        </h2>
        <p style={subStyle}>Across all channels</p>
      </div>

      {/* Card 4 - Campaigns */}
      <div style={cardStyle}>
        <p style={labelStyle}>Campaigns Tracked</p>
        <h2 style={{ ...valueStyle, color: '#b8975e' }}>
          {data.total_records.toLocaleString()}
        </h2>
        <p style={subStyle}>In the dataset</p>
      </div>

    </div>
  );
}

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: '14px',
  marginBottom: '20px',
};

const cardStyle = {
  background: 'white',
  border: '1px solid #F8C8DC',
  borderRadius: '16px',
  padding: '20px',
  boxShadow: '0 4px 16px rgba(231,84,128,0.07)',
};

const labelStyle = {
  fontSize: '10px',
  letterSpacing: '1.5px',
  textTransform: 'uppercase',
  color: '#E75480',
  marginBottom: '10px',
};

const valueStyle = {
  fontFamily: 'Playfair Display, Georgia, serif',
  fontSize: '26px',
  fontWeight: 'bold',
  margin: '0 0 6px 0',
};

const subStyle = {
  fontSize: '11px',
  color: '#E75480',
  margin: 0,
};

export default KPICards;