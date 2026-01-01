import emailjs from '@emailjs/browser';

// Initialize EmailJS with your Public Key
const initializeEmailJS = () => {
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  
  if (!publicKey) {
    console.warn(
      'EmailJS Public Key is missing. Please add your EmailJS Public Key to the .env file as VITE_EMAILJS_PUBLIC_KEY. ' +
      'You can find this key at https://dashboard.emailjs.com/admin/account'
    );
    return false;
  }
  
  try {
    emailjs.init(publicKey);
    console.log('EmailJS initialized successfully');
    return true;
  } catch (error) {
    console.error('Failed to initialize EmailJS:', error);
    return false;
  }
};

const isInitialized = initializeEmailJS();

export const sendEmail = async (templateParams: any, templateId: string = 'template_default') => {
  if (!isInitialized) {
    console.error('EmailJS is not initialized. Please check your public key in the .env file.');
    return { 
      success: false, 
      error: new Error('EmailJS is not initialized. Please check your public key in the .env file.') 
    };
  }

  try {
    // Use environment variable for service ID with a fallback
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_k64n56r';
    
    if (!serviceId) {
      console.error('EmailJS Service ID is missing. Please add it to your .env file as VITE_EMAILJS_SERVICE_ID.');
      return { 
        success: false, 
        error: new Error('EmailJS Service ID is missing. Please add it to your .env file as VITE_EMAILJS_SERVICE_ID.') 
      };
    }
    
    const response = await emailjs.send(
      serviceId,
      templateId,
      templateParams
    );
    
    console.log('Email sent successfully:', response);
    return { success: true, response };
  } catch (error) {
    console.error('Failed to send email:', error);
    return { success: false, error };
  }
};

export const sendBookingEmail = async (bookingData: any) => {
  const templateParams = {
    to_email: 'skocjanshuttle@gmail.com',
    from_name: 'Škocjan Shuttle Website',
    subject: `New Booking: ${bookingData.pickupLocation || bookingData.location} to Škocjan Caves`,
    booking_type: bookingData.vehicleType === 'private' ? 'Private Shuttle' : 'Shared Shuttle',
    pickup_location: bookingData.pickupLocation || bookingData.location,
    phone_number: bookingData.phoneNumber,
    date: bookingData.date,
    time: bookingData.time,
    passengers: bookingData.passengers,
    price: bookingData.price || bookingData.totalPrice,
    message: `
      New booking details:
      - Pickup: ${bookingData.pickupLocation || bookingData.location}
      - Phone: ${bookingData.phoneNumber}
      - Date: ${bookingData.date}
      - Time: ${bookingData.time}
      - Passengers: ${bookingData.passengers}
      - Vehicle Type: ${bookingData.vehicleType === 'private' ? 'Private Shuttle' : 'Shared Shuttle'}
      - Total Price: €${(bookingData.price || bookingData.totalPrice).toFixed(2)}
    `
  };
  
  return sendEmail(templateParams, 'template_w7qkor9');
};

export const sendQuoteEmail = async (quoteData: any) => {
  const templateParams = {
    to_email: 'skocjanshuttle@gmail.com',
    from_name: 'Škocjan Shuttle Website',
    subject: 'New Quote Request',
    address: quoteData.quoteAddress,
    email: quoteData.quoteEmail,
    phone: quoteData.quotePhone,
    date: quoteData.quoteDate,
    time: quoteData.quoteTime,
    passengers: quoteData.quotePeople,
    message: `
      New quote request details:
      - Address/Hotel: ${quoteData.quoteAddress}
      - Email: ${quoteData.quoteEmail}
      - Phone: ${quoteData.quotePhone}
      - Date: ${quoteData.quoteDate}
      - Time: ${quoteData.quoteTime}
      - Passengers: ${quoteData.quotePeople}
    `
  };
  
  return sendEmail(templateParams, 'template_ivu1819');
};