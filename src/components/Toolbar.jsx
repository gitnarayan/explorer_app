import { useDispatch, useSelector } from "react-redux";
import { addNode, deleteNode, renameNode } from "../features/fileSystem/fileSystemSlice";

export default function Toolbar() {
    const dispatch = useDispatch();
    const selectedNode = useSelector((state) => state.fileSystem.selectNode);

    const handleAddFile = () => {
        if (!selectedNode || selectedNode.type !== "folder") {
            alert("Select a folder first");
            return;
        }
        const name = prompt("Enter file name:");
        if (name) {
            dispatch(addNode({ parentId: selectedNode.id, name, type: "file" }));
        }
    };

    const handleAddFolder = () => {
        if (!selectedNode || selectedNode.type !== "folder") {
            alert("Select a folder first");
            return;
        }
        const name = prompt("Enter folder name:");
        if (name) {
            dispatch(addNode({ parentId: selectedNode.id, name, type: "folder" }));
        }
    };

    const handleDelete = () => {
        if (!selectedNode) {
            alert("Select a node first");
            return;
        }
        if (confirm(`Are you sure you want to delete ${selectedNode.name}?`)) {
            dispatch(deleteNode(selectedNode.id));
        }
    };

    const handleRename = () => {
        if (!selectedNode) {
            alert("Select a node first");
            return;
        }
        const newName = prompt("Enter new name:", selectedNode.name);
        if (newName && newName !== selectedNode.name) {
            dispatch(renameNode({ id: selectedNode.id, newName }));
        }
    };

    return (
        <div className="toolbar">
            <button onClick={handleAddFile}>Add File</button>
            <button onClick={handleAddFolder}>Add Folder</button>
            <button onClick={handleDelete}>Delete</button>
            <button onClick={handleRename}>Rename</button>
        </div>
    );
};
