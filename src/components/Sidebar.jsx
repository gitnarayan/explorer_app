import { useSelector } from "react-redux";
import TreeNode from "./TreeNode.jsx";


export default function Sidebar() {
    const tree = useSelector((state) => state.fileSystem.tree);

    return (
        <div className="sidebar">
            <h2>Explorer</h2>
            <TreeNode node={tree} />

        </div>
    );
}