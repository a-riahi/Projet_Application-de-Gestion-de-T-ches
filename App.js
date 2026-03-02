import React, { useState } from 'react';
import Navigation from './Navigation/Navigation';

export default function App() {
  const [token, setToken] = useState(null);
  const [username, setUsername] = useState(null);

  return (
    <Navigation
      token={token}
      setToken={setToken}
      username={username}
      setUsername={setUsername}
    />
  );
}
