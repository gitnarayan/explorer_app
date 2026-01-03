// import { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { selectNode} from "../features/fileSystem/fileSystemSlice.jsx";
// import { FaFolder, FaFolderOpen, FaFile } from "react-icons/fa";

// export default function TreeNode({ node }) {
//     const [isOpen, setIsOpen] = useState(false);
//     const dispatch = useDispatch();
//     // const currentNode = useSelector((state) => state.fileSystem.currentNode);

//     const handleClick = () => {
//         dispatch(selectNode(node));
//         if (node.type === "folder") {
//             setIsOpen(!isOpen);
//         }
//     };

//     return(

//         <div style ={{ marginLeft: 20 }}>
//             <div className="node"
//                 onClick={handleClick}>

//                 {node.type === "folder" ? 
//                     isOpen ? <FaFolderOpen /> : <FaFolder />
//                  : <FaFile />}
//                 {node.name}
//             </div>

//             {isOpen && node.children?.map((child) => (
//                 <TreeNode key={child.id} node={child} />
//             ))}
//         </div>



//     );
// }



import { FaFolder, FaFile } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { selectNode } from "../features/fileSystem/fileSystemSlice";

export default function TreeNode({ node }) {
  const dispatch = useDispatch();

  return (
    <div className="tree-node">
      <div
        className="node-label"
        onClick={() => dispatch(selectNode(node))}
      >
        {node.type === "folder" ? <FaFolder /> : <FaFile />}
        <span>{node.name}</span>
      </div>

      {/* ✅ KEY FIX IS HERE */}
      {node.children?.map((child) => (
        <TreeNode
          key={child.id}   // 🔥 REQUIRED
          node={child}
        />
      ))}
    </div>
  );
}
