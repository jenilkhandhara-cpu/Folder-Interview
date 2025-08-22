import { folders } from "./data";

function Header({navigation, setNavigation, setCurrentFolderId}) {

  return (
    <h1>
    {
      navigation.map((id, navIndex) => {
        return (
          <span key={id} onClick={(event) => {
            event.stopPropagation();
            // set current folder to this
            setCurrentFolderId(id);
            // remove all the folders from front
            let newNavigation = [...navigation];
            const folderIndex = newNavigation.findIndex((curId) => curId === id);
            // newNavigation.slice()
            newNavigation = newNavigation.filter((id, index) => {
              return index <= folderIndex;
            })
            setNavigation(newNavigation);
          }}>
            {folders[id].name} 
            {navIndex !== navigation.length-1 && " >> "}
          </span>
        )
      })
    }
    </h1>
  );
}
export default Header;