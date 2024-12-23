import express from 'express';
import cors from 'cors';
import axios from 'axios';
import rateLimit from 'express-rate-limit';

const app = express();

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(limiter);

app.post('/api/validate-amplivo', async (req, res) => {
  try {
    const { username } = req.body;
    console.log('Received validation request for username:', username);

    if (!username || typeof username !== 'string') {
      return res.status(400).json({ error: 'Invalid username provided' });
    }

    // First get the CSRF token and cookies
    console.log('Fetching Amplivo signup page...');
    const pageResponse = await axios.get('https://amplivo.com/sign-up', {
      timeout: 5000,
      validateStatus: status => status < 500,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
        'Accept-Language': 'fr-FR,fr;q=0.9,en-US;q=0.8,en;q=0.7'
      }
    });

    // Extract CSRF token from the response
    const csrfMatch = pageResponse.data.match(/name="csrf-token" content="([^"]+)"/);
    const csrfToken = csrfMatch ? csrfMatch[1] : '';

    if (!csrfToken) {
      console.log('Could not extract CSRF token from page');
      return res.status(503).json({ error: 'Unable to validate username at this time' });
    }

    console.log('Extracted CSRF token:', csrfToken);

    // Get cookies from initial request
    const cookies = pageResponse.headers['set-cookie'];
    const cookieString = cookies ? cookies.join('; ') : '';
    console.log('Received cookies:', cookieString);

    // Create the form data exactly as Amplivo expects it
    const formData = new URLSearchParams();
    formData.append('_csrf-frontend', csrfToken);
    formData.append('RegistrationForm[username]', username);
    formData.append('RegistrationForm[birthdate]', '');
    formData.append('RegistrationForm[gender]', '');
    formData.append('RegistrationForm[email]', '');
    formData.append('RegistrationForm[password]', '');
    formData.append('RegistrationForm[password_confirm]', '');
    formData.append('RegistrationForm[sponsor_username]', '');
    formData.append('RegistrationForm[sponsor_hash]', '');
    formData.append('RegistrationForm[terms]', '0');
    formData.append('RegistrationForm[sponsorConfirmation]', '0');
    formData.append('ajax', 'registration-form');

    console.log('Making validation request to Amplivo...');
    const response = await axios.post('https://amplivo.com/sign-up', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'X-Requested-With': 'XMLHttpRequest',
        'X-CSRF-Token': csrfToken,
        'Origin': 'https://amplivo.com',
        'Referer': 'https://amplivo.com/sign-up',
        'Accept': 'application/json, text/javascript, */*; q=0.01',
        'Cookie': cookieString,
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
      },
      timeout: 5000,
      validateStatus: status => status < 500,
      maxRedirects: 0
    });

    console.log('Amplivo Response:', {
      status: response.status,
      headers: response.headers,
      data: response.data
    });

    // Check if the response contains username error
    const usernameErrors = response.data?.['registrationform-username'] || [];
    const isTaken = usernameErrors.some(error => 
      error.toLowerCase().includes('this username is already registered')
    );

    console.log('Username validation result:', { exists: isTaken, errors: usernameErrors });
    res.json({ exists: isTaken });
  } catch (error) {
    console.error('Error validating username:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
      headers: error.response?.headers
    });
    
    if (error.code === 'ECONNABORTED') {
      return res.status(504).json({ error: 'Request timed out' });
    }
    
    if (error.response?.status >= 500) {
      return res.status(503).json({ error: 'Service temporarily unavailable' });
    }
    
    res.status(500).json({ error: 'Unable to validate username' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
