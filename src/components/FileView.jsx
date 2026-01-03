// import { useSelector , useDispatch} from "react-redux";
// import { selectNode } from "../features/fileSystem/fileSystemSlice";
// import {FaFolder , FaFile} from "react-icons/fa";




// export default function FileView() {
//      const dispatch = useDispatch();

//     const selectNode = useSelector((state) => state.fileSystem.selectNode);

//     if (!selectNode || selectNode.type !== "folder") 
        
//         return <div className="Content">select a file</div>;


//         // if(nodetype==="folder"){
//         //     return <div className="Content">{node.name}</div>;
//         // }

//         return (
//             <div className="file-view">
//                 {selectNode.children?.map((item)=>
//                 (

//                     <div
//                     key={item.id}
//                     className="file-item"
//                     onClick={() => dispatch(selectNode(item))}
//                 >
//                     {item.type === "folder" ? <FaFolder /> : <FaFile />}
//                     {item.name}
//                 </div>
//                 ))}
                
//             </div>

//         );
//     }


import { useSelector, useDispatch } from "react-redux";
import { selectNode } from "../features/fileSystem/fileSystemSlice";
import { FaFolder, FaFile } from "react-icons/fa";

export default function FileView() {
  const dispatch = useDispatch();

  // ✅ correct state name
  const selectedNode = useSelector(
    (state) => state.fileSystem.selectedNode
  );

  if (!selectedNode || selectedNode.type !== "folder") {
    return <div className="Content">Select a folder</div>;
  }

  return (
    <div className="file-view">
      {selectedNode.children?.map((item) => (
        <div
          key={item.id}   // ✅ unique key
          className="file-item"
          onClick={() => dispatch(selectNode(item))} // ✅ action function
        >
          {item.type === "folder" ? <FaFolder /> : <FaFile />}
          <span>{item.name}</span>
        </div>
      ))}
    </div>
  );
}
