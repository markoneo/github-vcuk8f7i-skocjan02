import React from 'react';

const StructuredData = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "name": "Škocjan Shuttle",
    "description": "Reliable round-trip transfers to Škocjan Caves from Trieste, Ljubljana, Koper & Divača. Door-to-door shuttle service with fixed prices.",
    "url": "https://skocjanskecaves-shuttle.com",
    "telephone": "+38670832530",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Ljubljana",
      "addressRegion": "Ljubljana",
      "addressCountry": "Slovenia"
    },
    "availableLanguage": ["English", "Slovenian", "Italian"],
    "areaServed": [
      {
        "@type": "City",
        "name": "Trieste"
      },
      {
        "@type": "City",
        "name": "Ljubljana"
      },
      {
        "@type": "City",
        "name": "Koper"
      },
      {
        "@type": "City",
        "name": "Divača"
      }
    ],
    "priceRange": "€€",
    "currenciesAccepted": "EUR",
    "paymentAccepted": "Cash, Credit Card",
    "openingHours": "Mo-Su 00:00-23:59",
    "offers": [
      {
        "@type": "Offer",
        "name": "Private Shuttle from Trieste to Škocjan Caves",
        "price": "90",
        "priceCurrency": "EUR",
        "description": "Private round-trip transfer from Trieste to Škocjan Caves for up to 8 passengers"
      },
      {
        "@type": "Offer",
        "name": "Shared Shuttle from Trieste to Škocjan Caves",
        "price": "25",
        "priceCurrency": "EUR",
        "description": "Shared round-trip transfer from Trieste to Škocjan Caves, price per seat"
      },
      {
        "@type": "Offer",
        "name": "Private Shuttle from Ljubljana to Škocjan Caves",
        "price": "120",
        "priceCurrency": "EUR",
        "description": "Private round-trip transfer from Ljubljana to Škocjan Caves for up to 8 passengers"
      },
      {
        "@type": "Offer",
        "name": "Shared Shuttle from Ljubljana to Škocjan Caves",
        "price": "45",
        "priceCurrency": "EUR",
        "description": "Shared round-trip transfer from Ljubljana to Škocjan Caves, price per seat"
      },
      {
        "@type": "Offer",
        "name": "Private Shuttle from Koper to Škocjan Caves",
        "price": "90",
        "priceCurrency": "EUR",
        "description": "Private round-trip transfer from Koper to Škocjan Caves for up to 8 passengers"
      },
      {
        "@type": "Offer",
        "name": "Shared Shuttle from Koper to Škocjan Caves",
        "price": "25",
        "priceCurrency": "EUR",
        "description": "Shared round-trip transfer from Koper to Škocjan Caves, price per seat"
      },
      {
        "@type": "Offer",
        "name": "Private Shuttle from Divača to Škocjan Caves",
        "price": "60",
        "priceCurrency": "EUR",
        "description": "Private round-trip transfer from Divača to Škocjan Caves for up to 8 passengers"
      },
      {
        "@type": "Offer",
        "name": "Shared Shuttle from Divača to Škocjan Caves",
        "price": "15",
        "priceCurrency": "EUR",
        "description": "Shared round-trip transfer from Divača to Škocjan Caves, price per seat"
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

export default StructuredData;