
import { useState } from "react";
import { FaFolder, FaFolderOpen, FaFile } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { selectNode } from "../features/fileSystem/fileSystemSlice";

export default function TreeNode({ node }) {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(selectNode(node));
    if (node.type === "folder") {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div className="tree-node" style={{ marginLeft: 20 }}>
      <div
        className="node-label"
        onClick={handleClick}
      >
        {node.type === "folder" ?
          (isOpen ? <FaFolderOpen /> : <FaFolder />) :
          <FaFile />}
        <span>{node.name}</span>
      </div>

      {isOpen && node.children?.map((child) => (
        <TreeNode
          key={child.id}
          node={child}
        />
      ))}
    </div>
  );
}
