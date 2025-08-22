import { folders } from "./data";

function Folder({ currentFolderId, setCurrentFolderId, navigation, setNavigation }) {
  return (
  <div style={{
    display: 'flex',
    align: 'center',
    justifyContent: 'center'
  }}>
    {folders[currentFolderId].children.map((id) => {
      return (
        <div key={id} 
        style={{
          width: "100px",
          height: "100px",
          backgroundColor: "grey",
          margin: '10px'
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          if (folders[id].type === 'file') {
            return;
          }
          // add folder to navigation
          setNavigation([
            ...navigation,
            id
          ]);
          // set currentfolder to this one
          setCurrentFolderId(id);
        }}>
          {folders[id].name}
        </div>
      );
    })}
  </div>
  );
}
export default Folder;
