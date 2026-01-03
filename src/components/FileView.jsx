
import { useSelector, useDispatch } from "react-redux";
import { selectNode } from "../features/fileSystem/fileSystemSlice";
import { FaFolder, FaFile } from "react-icons/fa";

export default function FileView() {
  const dispatch = useDispatch();

  const selectedNode = useSelector(
    (state) => state.fileSystem.selectNode
  );

  if (!selectedNode) {
    return <div className="file-view">Select a node to view</div>;
  }

  if (selectedNode.type === "file") {
    return (
      <div className="file-view">
        <h3>{selectedNode.name}</h3>
        <textarea
          value={selectedNode.content || ""}
          readOnly
          style={{ width: "100%", height: "400px" }}
        />
      </div>
    );
  }

  return (
    <div className="file-view">
      <h3>{selectedNode.name}</h3>
      {selectedNode.children?.map((item) => (
        <div
          key={item.id}
          className="file-item"
          onClick={() => dispatch(selectNode(item))}
        >
          {item.type === "folder" ? <FaFolder /> : <FaFile />}
          <span>{item.name}</span>
        </div>
      ))}
    </div>
  );
}
