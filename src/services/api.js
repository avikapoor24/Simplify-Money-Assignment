import axios from 'axios';

const API_KEY = 'YOUR_API_KEY'; // optional

export const fetchMetalPrice = async (symbol) => {
  try {
    // Uncomment if using real API
    /*
    const response = await axios.get(
      `https://www.goldapi.io/api/${symbol}/INR`,
      {
        headers: { 'x-access-token': API_KEY },
      }
    );
    return response.data;
    */

    // Mock fallback
    await new Promise(res => setTimeout(res, 1000 + Math.random() * 1000));

    return {
      price: (Math.random() * 100000).toFixed(2),
      open: (Math.random() * 100000).toFixed(2),
      prev_close: (Math.random() * 100000).toFixed(2),
      timestamp: new Date().toISOString(),
    };

  } catch (error) {
    throw new Error('Failed to fetch metal price');
  }
};