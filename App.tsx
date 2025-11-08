
import React, { useState } from 'react';
import { Page } from './types';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Characters from './components/Characters';
import Environments from './components/Environments';
import Scenes from './components/Scenes';
import Gallery from './components/Gallery';
import Settings from './components/Settings';


const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.DASHBOARD);

  const renderCurrentPage = () => {
    switch (currentPage) {
      case Page.DASHBOARD:
        return <Dashboard setPage={setCurrentPage} />;
      case Page.CHARACTERS:
        return <Characters />;
      case Page.ENVIRONMENTS:
        return <Environments />;
       case Page.SCENES:
        return <Scenes />;
       case Page.GALLERY:
        return <Gallery />;
       case Page.SETTINGS:
        return <Settings />;
      default:
        return <Dashboard setPage={setCurrentPage} />;
    }
  };

  return (
    <Layout
      currentPage={currentPage}
      setPage={setCurrentPage}
    >
      {renderCurrentPage()}
    </Layout>
  );
};

export default App;
