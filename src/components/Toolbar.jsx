import {useDispatch, useSelector } from "react-redux";

import { addNode , deleteNode , renameNode } from "../features/fileSystem/fileSystemSlice";

export default function Toolbar() {
    const dispatch = useDispatch();
    const selectNode = useSelector((state) => state.fileSystem.selectNode);

    const handleAddFile = () => {
        if (!selectNode || selectNode.type !== "folder") {
            alert("select a folder first");
            return;
        }
        const name = prompt("Enter file name:");
        if (!name) {
            dispatch(addNode({ parentId: selectNode.id, name, type: "file" }));
        }
    };
    const handleAddFolder = () => {
        if (selectNode && selectNode.type === "folder") {
            alert("select a folder first");
            return;
        }
        const name = prompt("Enter folder name:");
        if (name) {
            dispatch(addNode({ parentId: selectNode.id, name, type: "folder" }));
        }
    };
    const handleDelete = () => {
        if (!selectNode) {
            alert("select a node first");
            return;
        }
        dispatch(deleteNode(selectNode.id));
    }
    const handleRename = () => {
        if (!selectNode) {
            alert("select a node first");
            return;
        }
    };

        return (
            <div className="toolbar">
                <button onClick={handleAddFile}>Add File</button>
                <button onClick={handleAddFolder}>Add Folder</button>
                <button onClick={handleDelete}>Delete</button>
                <button onClick={handleRename}>Rename</button>

            </div>
        )
    }; 