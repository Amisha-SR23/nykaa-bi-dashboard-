export function loadCSV(callback) {
  fetch('/Nykaa Digital Marketing.csv')
    .then(function(response) {
      return response.text();
    })
    .then(function(text) {
      // remove weird windows characters and split into lines
// the csv file has html wrapper, strip it out first
let cleanText = text;
if (text.includes('<html>') || text.includes('<pre')) {
  // extract only the csv part starting from Campaign_ID
  const startIndex = text.indexOf('Campaign_ID');
  cleanText = text.substring(startIndex);
  // remove any trailing html tags
  cleanText = cleanText.replace(/<\/pre>.*/g, '').trim();
}
const allRows = cleanText.replace(/\r/g, '').split('\n');
      // first row has the column names
const headers = allRows[0].replace(/"/g, '').split(',');
      const col = {
        revenue:     headers.indexOf('Revenue'),
        conversions: headers.indexOf('Conversions'),
        clicks:      headers.indexOf('Clicks'),
        roi:         headers.indexOf('ROI'),
        acqCost:     headers.indexOf('Acquisition_Cost'),
        type:        headers.indexOf('Campaign_Type'),
        lang:        headers.indexOf('Language'),
        audience:    headers.indexOf('Target_Audience'),
        channel:     headers.indexOf('Channel_Used'),
        date:        headers.indexOf('Date'),
      };
      let total_revenue     = 0;
      let total_conversions = 0;
      let total_clicks      = 0;
      let rev_by_type       = {};
      let conv_by_lang      = {};
      let monthly_revenue   = {};
      let acq_by_audience   = {};
      let acq_count         = {};
      let roi_by_channel    = {};
      let roi_count         = {};
      console.log("First data row:", allRows[1]);
      for (let i = 1; i < allRows.length; i++) {
        const row = allRows[i].split(',');
        if (row.length < 5) continue;
        const revenue     = parseFloat(row[col.revenue])  || 0;
        const conversions = parseInt(row[col.conversions]) || 0;
        const clicks      = parseInt(row[col.clicks])     || 0;
        const roi         = parseFloat(row[col.roi])      || 0;
        const acqCost     = parseFloat(row[col.acqCost])  || 0;
        const type        = row[col.type]     ? row[col.type].trim()     : null;
        const lang        = row[col.lang]     ? row[col.lang].trim()     : null;
        const audience    = row[col.audience] ? row[col.audience].trim() : null;
        const channel     = row[col.channel]  ? row[col.channel].trim()  : null;
        const date        = row[col.date]     ? row[col.date].trim()     : null;
        total_revenue     += revenue;
        total_conversions += conversions;
        total_clicks      += clicks;
        if (type) {
          rev_by_type[type] = (rev_by_type[type] || 0) + revenue;
        }
        if (lang) {
          conv_by_lang[lang] = (conv_by_lang[lang] || 0) + conversions;
        }
        if (audience) {
          acq_by_audience[audience] = (acq_by_audience[audience] || 0) + acqCost;
          acq_count[audience]       = (acq_count[audience] || 0) + 1;
        }
        if (channel) {
          const channels = channel.replace(/"/g, '').split(',');
          channels.forEach(function(ch) {
            ch = ch.trim();
            if (ch) {
              roi_by_channel[ch] = (roi_by_channel[ch] || 0) + roi;
              roi_count[ch]      = (roi_count[ch] || 0) + 1;
            }
          });
        }
        if (date) {
          const parts = date.split('-');
          if (parts.length === 3) {
            const monthKey = parts[2] + '-' + parts[1];
            monthly_revenue[monthKey] = (monthly_revenue[monthKey] || 0) + revenue;
          }
        }
      }
      let avg_acq_cost = {};
      Object.keys(acq_by_audience).forEach(function(aud) {
        avg_acq_cost[aud] = parseFloat((acq_by_audience[aud] / acq_count[aud]).toFixed(2));
      });
      let avg_roi_channel = {};
      Object.keys(roi_by_channel).forEach(function(ch) {
        avg_roi_channel[ch] = parseFloat((roi_by_channel[ch] / roi_count[ch]).toFixed(2));
      });
      callback({
        total_records:     allRows.length - 1,
        total_revenue:     total_revenue,
        total_conversions: total_conversions,
        total_clicks:      total_clicks,
        rev_by_type:       rev_by_type,
        conv_by_lang:      conv_by_lang,
        monthly_revenue:   monthly_revenue,
        avg_acq_cost:      avg_acq_cost,
        avg_roi_channel:   avg_roi_channel,
      });
    });
} 