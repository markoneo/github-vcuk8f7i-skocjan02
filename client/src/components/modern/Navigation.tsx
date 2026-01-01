import React from 'react';
import StaggeredMenu from './StaggeredMenu';

export default function Navigation() {
  const menuItems = [
    { label: 'Home', link: '/', ariaLabel: 'Go to home page' },
    { label: 'Book Now', link: '/booking', ariaLabel: 'Book shuttle service' },
    { label: 'About Caves', link: '#unesco-info', ariaLabel: 'Learn about Škocjan Caves' },
    { label: 'Cave Map', link: '/cave-map', ariaLabel: 'View cave map' }
  ];

  const socialItems = [
    { label: 'Email', link: 'mailto:skocjanshuttle@gmail.com' },
    { label: 'WhatsApp', link: 'https://wa.me/38670832530' }
  ];

  return (
    <StaggeredMenu
      position="right"
      colors={['#3b82f6', '#1e40af', '#667eea']}
      items={menuItems}
      socialItems={socialItems}
      displaySocials={true}
      displayItemNumbering={true}
      logoUrl="/skocjan_shuttle_logo_transparent.png"
      menuButtonColor="#1f2937"
      openMenuButtonColor="#ffffff"
      accentColor="#3b82f6"
      changeMenuColorOnOpen={true}
      isFixed={true}
      closeOnClickAway={true}
    />
  );
}