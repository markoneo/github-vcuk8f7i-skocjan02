import React from 'react';
import { Route, Switch } from 'wouter';
import ModernHome from './pages/ModernHome';
import CaveMap from './pages/CaveMap';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import BookingPage from './pages/BookingPage';

function App() {
  return (
    <Switch>
      <Route path="/" component={ModernHome} />
      <Route path="/cave-map" component={CaveMap} />
      <Route path="/booking" component={BookingPage} />
      <Route>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
            <p className="text-gray-600 mb-6">Page not found</p>
            <a href="/" className="text-blue-600 hover:text-blue-700">Return to Home</a>
          </div>
        </div>
      </Route>
    </Switch>
  );
}

export default App;