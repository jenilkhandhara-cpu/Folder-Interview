import "./App.css";
import Header from "./Header";
import Folder from "./FolderUI";
import { useState } from "react";

function App() {
  const [currentFolderId, setCurrentFolderId] = useState(1);
  const [navigation, setNavigation] = useState([1]);

  return (
    <div className="App">
      <Header 
        navigation={navigation}
        setNavigation={setNavigation}
        setCurrentFolderId={setCurrentFolderId}
      />
      <Folder 
        navigation={navigation}
        currentFolderId={currentFolderId} 
        setCurrentFolderId={setCurrentFolderId} 
        setNavigation={setNavigation}
      />
    </div>
  );
}

export default App;
