
const initialFileSystem = {
  id: "root",
  name: "root",
  type: "folder",
  children: [
    {
      id: "src",
      name: "src",
      type: "folder",
      children: [
        { id: "App.js", name: "App.js", type: "file" },
        { id: "index.js", name: "index.js", type: "file" },
      ],
    },
    {
      id: "public",
      name: "public",
      type: "folder",
      children: [{ id: "index.html", name: "index.html", type: "file" }],
    },
    { id: "package.json", name: "package.json", type: "file" },
    { id: "README.md", name: "README.md", type: "file" },
  ],
};

export default initialFileSystem;
