
const initialFileSystem = {
  name: "root",
  type: "folder",
  children: [
    {
      name: "src",
      type: "folder",
      children: [
        { name: "App.js", type: "file" },
        { name: "index.js", type: "file" },
      ],
    },
    {
      name: "public",
      type: "folder",
      children: [{ name: "index.html", type: "file" }],
    },
    { name: "package.json", type: "file" },
    { name: "README.md", type: "file" },
  ],
};

export default initialFileSystem;
